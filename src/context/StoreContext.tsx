import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_USERS,
  PROMO_CODES,
} from '../data/mockData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  CartItem,
  Category,
  CategoryId,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductReview,
  ShippingAddress,
  ToastMessage,
  User,
} from '../types';

interface StoreContextType {
  backendMode: 'supabase' | 'local';
  isLoadingData: boolean;
  products: Product[];
  categories: Category[];
  orders: Order[];
  users: User[];
  currentUser: User | null;
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  appliedPromo: string | null;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartShipping: number;
  cartTax: number;
  cartTotal: number;
  cartCount: number;
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  addToCart: (
    product: Product,
    options?: { color?: string; size?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  updateCartQty: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addProductReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified'>
  ) => Promise<void>;
  placeOrder: (payload: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
  }) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  addProduct: (
    product: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>
  ) => Promise<void>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (category: Category) => Promise<void>;
  updateCategory: (id: string, updates: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  login: (
    email: string,
    password?: string,
    roleHint?: 'customer' | 'admin'
  ) => Promise<{ ok: boolean; message?: string; user?: User }>;
  signup: (
    name: string,
    email: string,
    phone: string,
    password?: string
  ) => Promise<{ ok: boolean; message?: string; user?: User }>;
  sendPasswordReset: (email: string) => Promise<{ ok: boolean; message: string }>;
  logout: () => Promise<void>;
  toggleUserStatus: (userId: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function mapDbCategory(row: Record<string, unknown>): Category {
  return {
    id: String(row.id) as CategoryId,
    name: String(row.name),
    slug: String(row.slug),
    description: String(row.description ?? ''),
    image: String(row.image ?? ''),
    accentTag: String(row.accent_tag ?? 'Department'),
  };
}

function mapDbProduct(
  row: Record<string, unknown>,
  reviewsByProduct: Record<string, ProductReview[]>
): Product {
  const id = String(row.id);
  return {
    id,
    name: String(row.name),
    brand: String(row.brand),
    categoryId: String(row.category_id) as CategoryId,
    categoryName: String(row.category_name),
    price: Number(row.price),
    originalPrice: Number(row.original_price),
    discountPercent: Number(row.discount_percent ?? 0),
    rating: Number(row.rating ?? 4.8),
    reviewCount: Number(row.review_count ?? 0),
    description: String(row.description ?? ''),
    highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    colors: Array.isArray(row.colors) ? (row.colors as Product['colors']) : [],
    sizes: Array.isArray(row.sizes) ? (row.sizes as string[]) : [],
    stock: Number(row.stock ?? 0),
    isFeatured: Boolean(row.is_featured),
    isTrending: Boolean(row.is_trending),
    isSpecialOffer: Boolean(row.is_special_offer),
    isDailyEssential: Boolean(row.is_daily_essential),
    badge: row.badge ? String(row.badge) : undefined,
    reviews: reviewsByProduct[id] ?? [],
  };
}

function mapDbOrder(row: Record<string, unknown>): Order {
  return {
    id: String(row.id),
    userId: row.user_id ? String(row.user_id) : 'guest',
    customerName: String(row.customer_name),
    customerEmail: String(row.customer_email),
    items: Array.isArray(row.items) ? (row.items as Order['items']) : [],
    subtotal: Number(row.subtotal),
    discount: Number(row.discount ?? 0),
    shipping: Number(row.shipping ?? 0),
    tax: Number(row.tax ?? 0),
    total: Number(row.total),
    paymentMethod: String(row.payment_method) as PaymentMethod,
    address: (row.address as ShippingAddress) ?? ({} as ShippingAddress),
    status: String(row.status) as OrderStatus,
    createdAt: String(row.created_at),
    estimatedDelivery: String(row.estimated_delivery),
    trackingNumber: String(row.tracking_number),
  };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const backendMode: 'supabase' | 'local' = isSupabaseConfigured ? 'supabase' : 'local';
  const [isLoadingData, setIsLoadingData] = useState<boolean>(isSupabaseConfigured);

  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage('shopkart_v4_products', INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage('shopkart_v4_categories', INITIAL_CATEGORIES)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    isSupabaseConfigured ? [] : loadFromStorage('shopkart_v1_orders', INITIAL_ORDERS)
  );
  const [users, setUsers] = useState<User[]>(() =>
    isSupabaseConfigured ? [] : loadFromStorage('shopkart_v1_users', INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    isSupabaseConfigured ? null : loadFromStorage('shopkart_v1_current_user', INITIAL_USERS[0])
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage('shopkart_v1_cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    isSupabaseConfigured
      ? []
      : loadFromStorage('shopkart_v2_wishlist', ['sk-a-01', 'sk-c-01', 'sk-s-01'])
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    loadFromStorage('shopkart_v1_promo', null)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToast = (
    title: string,
    description?: string,
    type: ToastMessage['type'] = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 3400);
  };

  // Persist local mode state
  useEffect(() => {
    if (backendMode === 'local') {
      localStorage.setItem('shopkart_v4_products', JSON.stringify(products));
      localStorage.setItem('shopkart_v4_categories', JSON.stringify(categories));
      localStorage.setItem('shopkart_v1_orders', JSON.stringify(orders));
      localStorage.setItem('shopkart_v1_users', JSON.stringify(users));
      localStorage.setItem('shopkart_v1_current_user', JSON.stringify(currentUser));
      localStorage.setItem('shopkart_v2_wishlist', JSON.stringify(wishlist));
    }
  }, [backendMode, products, categories, orders, users, currentUser, wishlist]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_promo', JSON.stringify(appliedPromo));
  }, [appliedPromo]);

  // Load Supabase data & auth session when configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    const sb = supabase;
    let active = true;

    const loadCatalog = async () => {
      setIsLoadingData(true);
      try {
        const [{ data: catRows }, { data: prodRows }, { data: revRows }] = await Promise.all([
          sb.from('categories').select('*').order('created_at', { ascending: true }),
          sb.from('products').select('*').order('created_at', { ascending: true }),
          sb.from('product_reviews').select('*').order('created_at', { ascending: false }),
        ]);

        if (!active) return;

        if (catRows && catRows.length > 0) {
          setCategories(catRows.map((r) => mapDbCategory(r as Record<string, unknown>)));
        }

        const reviewsMap: Record<string, ProductReview[]> = {};
        if (revRows) {
          for (const r of revRows as Record<string, unknown>[]) {
            const pid = String(r.product_id);
            if (!reviewsMap[pid]) reviewsMap[pid] = [];
            reviewsMap[pid].push({
              id: String(r.id),
              author: String(r.author),
              rating: Number(r.rating),
              date: String(r.review_date ?? ''),
              title: String(r.title),
              comment: String(r.comment),
              verified: Boolean(r.verified),
            });
          }
        }

        if (prodRows && prodRows.length > 0) {
          setProducts(
            prodRows.map((r) => mapDbProduct(r as Record<string, unknown>, reviewsMap))
          );
        }
      } finally {
        if (active) setIsLoadingData(false);
      }
    };

    const loadUserContext = async (authUserId: string | null) => {
      if (!authUserId) {
        if (active) {
          setCurrentUser(null);
          setOrders([]);
          setWishlist([]);
          setUsers([]);
        }
        return;
      }

      const [{ data: prof }, { data: wishRows }, { data: orderRows }, { data: allProfiles }] =
        await Promise.all([
          sb.from('profiles').select('*').eq('id', authUserId).maybeSingle(),
          sb.from('wishlist_items').select('product_id').eq('user_id', authUserId),
          sb.from('orders').select('*').order('created_at', { ascending: false }),
          sb.from('profiles').select('*').order('joined_at', { ascending: false }),
        ]);

      if (!active) return;

      if (prof) {
        setCurrentUser({
          id: String(prof.id),
          name: String(prof.name),
          email: String(prof.email),
          phone: String(prof.phone ?? ''),
          role: (prof.role === 'admin' ? 'admin' : 'customer'),
          joinedAt: String(prof.joined_at ?? ''),
          status: (prof.status === 'Inactive' ? 'Inactive' : 'Active'),
        });
      }

      if (wishRows) {
        setWishlist(wishRows.map((w) => String((w as Record<string, unknown>).product_id)));
      }

      if (orderRows) {
        setOrders(orderRows.map((o) => mapDbOrder(o as Record<string, unknown>)));
      }

      if (allProfiles) {
        setUsers(
          allProfiles.map((u) => ({
            id: String(u.id),
            name: String(u.name),
            email: String(u.email),
            phone: String(u.phone ?? ''),
            role: (u.role === 'admin' ? 'admin' : 'customer'),
            joinedAt: String(u.joined_at ?? ''),
            status: (u.status === 'Inactive' ? 'Inactive' : 'Active'),
          }))
        );
      }
    };

    loadCatalog();

    sb.auth.getSession().then(({ data }) => {
      loadUserContext(data.session?.user?.id ?? null);
    });

    const { data: authListener } = sb.auth.onAuthStateChange((_event, session) => {
      loadUserContext(session?.user?.id ?? null);
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const addToCart = (
    product: Product,
    options?: { color?: string; size?: string; quantity?: number; openDrawer?: boolean }
  ) => {
    const color = options?.color ?? product.colors[0]?.name;
    const size = options?.size ?? product.sizes[0];
    const quantity = options?.quantity ?? 1;
    const key = `${product.id}__${color ?? ''}__${size ?? ''}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          color,
          size,
          quantity,
        },
      ];
    });

    addToast('Added to Bag', `${product.name}${size ? ` (${size})` : ''}`, 'success');
    if (options?.openDrawer !== false) {
      setIsCartOpen(true);
    }
  };

  const updateCartQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const toggleWishlist = async (productId: string) => {
    const exists = wishlist.includes(productId);
    const next = exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
    setWishlist(next);

    if (isSupabaseConfigured && supabase && currentUser) {
      if (exists) {
        await supabase
          .from('wishlist_items')
          .delete()
          .eq('user_id', currentUser.id)
          .eq('product_id', productId);
      } else {
        await supabase
          .from('wishlist_items')
          .insert({ user_id: currentUser.id, product_id: productId });
      }
    }

    addToast(
      exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
      undefined,
      exists ? 'info' : 'success'
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartDiscount = useMemo(() => {
    if (!appliedPromo) return 0;
    const promo = PROMO_CODES[appliedPromo];
    if (!promo || cartSubtotal < promo.minSpend) return 0;
    return Number((cartSubtotal * promo.discountRate).toFixed(2));
  }, [appliedPromo, cartSubtotal]);

  const cartShipping = useMemo(() => {
    if (cart.length === 0) return 0;
    return cartSubtotal - cartDiscount >= 150 ? 0 : 12;
  }, [cart.length, cartSubtotal, cartDiscount]);

  const cartTax = useMemo(() => {
    const taxable = Math.max(0, cartSubtotal - cartDiscount);
    return Number((taxable * 0.08).toFixed(2));
  }, [cartSubtotal, cartDiscount]);

  const cartTotal = useMemo(
    () => Number((Math.max(0, cartSubtotal - cartDiscount) + cartShipping + cartTax).toFixed(2)),
    [cartSubtotal, cartDiscount, cartShipping, cartTax]
  );

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const promo = PROMO_CODES[normalized];
    if (!promo) {
      return { ok: false, message: 'Invalid promo code. Try SHOPKART15, WELCOME10, or BLUE20.' };
    }
    if (cartSubtotal < promo.minSpend) {
      return {
        ok: false,
        message: `${normalized} requires a minimum subtotal of $${promo.minSpend}.`,
      };
    }
    setAppliedPromo(normalized);
    addToast('Promo Applied', `${normalized} — ${promo.label}`, 'success');
    return { ok: true, message: `${promo.label} applied!` };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const addProductReview = async (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified'>
  ) => {
    const reviewId = `rev-${Date.now()}`;
    const reviewDate = new Date().toISOString().slice(0, 10);
    const newReview: ProductReview = {
      ...review,
      id: reviewId,
      date: reviewDate,
      verified: true,
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('product_reviews').insert({
        id: reviewId,
        product_id: productId,
        user_id: currentUser?.id ?? null,
        author: review.author,
        rating: review.rating,
        title: review.title,
        comment: review.comment,
        verified: true,
        review_date: reviewDate,
      });
      if (error) {
        addToast('Review Failed', error.message, 'error');
        return;
      }
    }

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextReviews = [newReview, ...p.reviews];
        const totalScore = p.rating * p.reviewCount + review.rating;
        const nextCount = p.reviewCount + 1;
        return {
          ...p,
          reviews: nextReviews,
          reviewCount: nextCount,
          rating: Number((totalScore / nextCount).toFixed(1)),
        };
      })
    );
    addToast('Review Published', 'Thank you for sharing your feedback.', 'success');
  };

  const placeOrder = async ({
    address,
    paymentMethod,
  }: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
  }): Promise<Order> => {
    const now = new Date();
    const eta = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const orderId = `SK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingNumber = `1Z999AA10${Math.floor(1000000 + Math.random() * 8999999)}`;

    const newOrder: Order = {
      id: orderId,
      userId: currentUser?.id ?? 'guest',
      customerName: address.fullName,
      customerEmail: address.email,
      items: cart.map((c) => ({
        productId: c.productId,
        name: c.name,
        image: c.image,
        price: c.price,
        quantity: c.quantity,
        color: c.color,
        size: c.size,
      })),
      subtotal: Number(cartSubtotal.toFixed(2)),
      discount: cartDiscount,
      shipping: cartShipping,
      tax: cartTax,
      total: cartTotal,
      paymentMethod,
      address,
      status: 'Order Placed',
      createdAt: now.toISOString().slice(0, 10),
      estimatedDelivery: eta.toISOString().slice(0, 10),
      trackingNumber,
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('orders').insert({
        id: newOrder.id,
        user_id: currentUser?.id ?? null,
        customer_name: newOrder.customerName,
        customer_email: newOrder.customerEmail,
        items: newOrder.items,
        subtotal: newOrder.subtotal,
        discount: newOrder.discount,
        shipping: newOrder.shipping,
        tax: newOrder.tax,
        total: newOrder.total,
        payment_method: newOrder.paymentMethod,
        address: newOrder.address,
        status: newOrder.status,
        tracking_number: newOrder.trackingNumber,
        estimated_delivery: newOrder.estimatedDelivery,
        created_at: newOrder.createdAt,
      });
      if (error) {
        addToast('Supabase Order Sync Error', error.message, 'error');
      }
    }

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    addToast('Order Confirmed', `Order ${orderId} has been placed.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
      if (error) {
        addToast('Update Denied', error.message, 'error');
        return;
      }
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    addToast('Order Updated', `${orderId} marked as ${status}.`, 'info');
  };

  const addProduct = async (
    productData: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>
  ) => {
    const newProduct: Product = {
      ...productData,
      id: `sk-${Date.now().toString().slice(-6)}`,
      rating: 4.8,
      reviewCount: 0,
      reviews: [],
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('products').insert({
        id: newProduct.id,
        name: newProduct.name,
        brand: newProduct.brand,
        category_id: newProduct.categoryId,
        category_name: newProduct.categoryName,
        price: newProduct.price,
        original_price: newProduct.originalPrice,
        discount_percent: newProduct.discountPercent,
        rating: newProduct.rating,
        review_count: newProduct.reviewCount,
        description: newProduct.description,
        highlights: newProduct.highlights,
        images: newProduct.images,
        colors: newProduct.colors,
        sizes: newProduct.sizes,
        stock: newProduct.stock,
        is_featured: Boolean(newProduct.isFeatured),
        is_trending: Boolean(newProduct.isTrending),
        is_special_offer: Boolean(newProduct.isSpecialOffer),
        is_daily_essential: Boolean(newProduct.isDailyEssential),
        badge: newProduct.badge ?? null,
      });
      if (error) {
        addToast('Database Insert Denied', error.message, 'error');
        return;
      }
    }

    setProducts((prev) => [newProduct, ...prev]);
    addToast('Product Created', `${newProduct.name} added to catalog.`, 'success');
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    if (isSupabaseConfigured && supabase) {
      const dbUpdates: Record<string, unknown> = {};
      if (updates.name !== undefined) dbUpdates.name = updates.name;
      if (updates.brand !== undefined) dbUpdates.brand = updates.brand;
      if (updates.categoryId !== undefined) dbUpdates.category_id = updates.categoryId;
      if (updates.categoryName !== undefined) dbUpdates.category_name = updates.categoryName;
      if (updates.price !== undefined) dbUpdates.price = updates.price;
      if (updates.originalPrice !== undefined) dbUpdates.original_price = updates.originalPrice;
      if (updates.discountPercent !== undefined)
        dbUpdates.discount_percent = updates.discountPercent;
      if (updates.stock !== undefined) dbUpdates.stock = updates.stock;
      if (updates.images !== undefined) dbUpdates.images = updates.images;
      if (updates.description !== undefined) dbUpdates.description = updates.description;

      const { error } = await supabase.from('products').update(dbUpdates).eq('id', id);
      if (error) {
        addToast('Database Update Denied', error.message, 'error');
        return;
      }
    }

    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    addToast('Product Updated', 'Catalog changes saved.', 'success');
  };

  const deleteProduct = async (id: string) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        addToast('Delete Denied', error.message, 'error');
        return;
      }
    }

    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast('Product Removed', 'Item deleted from catalog.', 'info');
  };

  const addCategory = async (category: Category) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('categories').insert({
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image,
        accent_tag: category.accentTag,
      });
      if (error) {
        addToast('Category Insert Denied', error.message, 'error');
        return;
      }
    }
    setCategories((prev) => [...prev, category]);
    addToast('Category Added', `${category.name} is now live.`, 'success');
  };

  const updateCategory = async (id: string, updates: Partial<Category>) => {
    if (isSupabaseConfigured && supabase) {
      const dbUpdates: Record<string, unknown> = {};
      if (updates.name !== undefined) dbUpdates.name = updates.name;
      if (updates.description !== undefined) dbUpdates.description = updates.description;
      if (updates.image !== undefined) dbUpdates.image = updates.image;
      if (updates.accentTag !== undefined) dbUpdates.accent_tag = updates.accentTag;

      const { error } = await supabase.from('categories').update(dbUpdates).eq('id', id);
      if (error) {
        addToast('Category Update Denied', error.message, 'error');
        return;
      }
    }
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    addToast('Category Updated', 'Category details saved.', 'success');
  };

  const deleteCategory = async (id: string) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) {
        addToast('Category Delete Denied', error.message, 'error');
        return;
      }
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    addToast('Category Deleted', 'Category removed.', 'info');
  };

  const login = async (
    email: string,
    password = '',
    roleHint?: 'customer' | 'admin'
  ): Promise<{ ok: boolean; message?: string; user?: User }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        addToast('Login Failed', error.message, 'error');
        return { ok: false, message: error.message };
      }
      addToast('Welcome back', `Signed in as ${data.user.email}`, 'success');
      return { ok: true };
    }

    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      setCurrentUser(found);
      addToast('Welcome back', `Signed in as ${found.name}`, 'success');
      return { ok: true, user: found };
    }
    const created: User = {
      id: `usr-${Date.now()}`,
      name: email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      email: email.trim(),
      phone: '+1 (555) 234-8910',
      role: roleHint ?? 'customer',
      joinedAt: new Date().toISOString().slice(0, 10),
      status: 'Active',
    };
    setUsers((prev) => [...prev, created]);
    setCurrentUser(created);
    addToast('Signed In', `Welcome to ShopKart, ${created.name}`, 'success');
    return { ok: true, user: created };
  };

  const signup = async (
    name: string,
    email: string,
    phone: string,
    password = ''
  ): Promise<{ ok: boolean; message?: string; user?: User }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { name, phone },
        },
      });
      if (error) {
        addToast('Sign Up Failed', error.message, 'error');
        return { ok: false, message: error.message };
      }
      addToast(
        'Account Created',
        data.session
          ? `Welcome to ShopKart, ${name}!`
          : 'Check your email to confirm your ShopKart account.',
        'success'
      );
      return { ok: true };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      role: 'customer',
      joinedAt: new Date().toISOString().slice(0, 10),
      status: 'Active',
    };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    addToast('Account Created', `Welcome to ShopKart, ${name}!`, 'success');
    return { ok: true, user: newUser };
  };

  const sendPasswordReset = async (email: string): Promise<{ ok: boolean; message: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/account`,
      });
      if (error) {
        addToast('Reset Failed', error.message, 'error');
        return { ok: false, message: error.message };
      }
      addToast('Reset Email Sent', `Password reset link sent to ${email}`, 'success');
      return { ok: true, message: 'Check your inbox for the reset link.' };
    }

    addToast('Reset Code Sent', `Verification code sent to ${email}`, 'info');
    return { ok: true, message: 'Demo code sent.' };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
    addToast('Signed Out', 'You have been logged out.', 'info');
  };

  const toggleUserStatus = async (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const nextStatus = target.status === 'Active' ? 'Inactive' : 'Active';

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({ status: nextStatus })
        .eq('id', userId);
      if (error) {
        addToast('Update Denied', error.message, 'error');
        return;
      }
    }

    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        backendMode,
        isLoadingData,
        products,
        categories,
        orders,
        users,
        currentUser,
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        cartSubtotal,
        cartDiscount,
        cartShipping,
        cartTax,
        cartTotal,
        cartCount,
        toasts,
        addToast,
        dismissToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        addProductReview,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        login,
        signup,
        sendPasswordReset,
        logout,
        toggleUserStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
