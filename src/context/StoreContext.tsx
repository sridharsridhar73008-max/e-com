import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_USERS,
  PROMO_CODES,
} from '../data/mockData';
import {
  CartItem,
  Category,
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
  ) => void;
  placeOrder: (payload: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  login: (email: string, roleHint?: 'customer' | 'admin') => { ok: boolean; user?: User };
  signup: (name: string, email: string, phone: string) => User;
  logout: () => void;
  toggleUserStatus: (userId: string) => void;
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

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage('shopkart_v1_products', INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage('shopkart_v1_categories', INITIAL_CATEGORIES)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage('shopkart_v1_orders', INITIAL_ORDERS)
  );
  const [users, setUsers] = useState<User[]>(() =>
    loadFromStorage('shopkart_v1_users', INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    loadFromStorage('shopkart_v1_current_user', INITIAL_USERS[0])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage('shopkart_v1_cart', [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage('shopkart_v1_wishlist', ['sk-el-01', 'sk-wt-01', 'sk-sh-01'])
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    loadFromStorage('shopkart_v1_promo', null)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('shopkart_v1_promo', JSON.stringify(appliedPromo));
  }, [appliedPromo]);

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

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      addToast(
        exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
        undefined,
        exists ? 'info' : 'success'
      );
      return next;
    });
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

  const addProductReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified'>
  ) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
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

  const placeOrder = ({
    address,
    paymentMethod,
  }: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
  }): Order => {
    const now = new Date();
    const eta = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const orderId = `SK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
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
      trackingNumber: `1Z999AA10${Math.floor(1000000 + Math.random() * 8999999)}`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    addToast('Order Confirmed', `Order ${orderId} has been placed.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    addToast('Order Updated', `${orderId} marked as ${status}.`, 'info');
  };

  const addProduct = (
    productData: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>
  ) => {
    const newProduct: Product = {
      ...productData,
      id: `sk-${Date.now().toString().slice(-6)}`,
      rating: 4.8,
      reviewCount: 0,
      reviews: [],
    };
    setProducts((prev) => [newProduct, ...prev]);
    addToast('Product Created', `${newProduct.name} added to catalog.`, 'success');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    addToast('Product Updated', 'Catalog changes saved.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast('Product Removed', 'Item deleted from catalog.', 'info');
  };

  const addCategory = (category: Category) => {
    setCategories((prev) => [...prev, category]);
    addToast('Category Added', `${category.name} is now live.`, 'success');
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    addToast('Category Updated', 'Category details saved.', 'success');
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    addToast('Category Deleted', 'Category removed.', 'info');
  };

  const login = (email: string, roleHint?: 'customer' | 'admin') => {
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      setCurrentUser(found);
      addToast('Welcome back', `Signed in as ${found.name}`, 'success');
      return { ok: true, user: found };
    }
    const created: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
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

  const signup = (name: string, email: string, phone: string): User => {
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
    return newUser;
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('Signed Out', 'You have been logged out.', 'info');
  };

  const toggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
      )
    );
  };

  return (
    <StoreContext.Provider
      value={{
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
