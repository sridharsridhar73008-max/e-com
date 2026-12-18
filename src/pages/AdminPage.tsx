import React, { useMemo, useState } from 'react';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Layers,
  Plus,
  Pencil,
  Trash2,
  X,
  TrendingUp,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Category, CategoryId, OrderStatus, Product } from '../types';

const IMAGE_CHOICES = [
  { label: 'Blazer (Men)', value: '/images/cat-mens.svg' },
  { label: 'Oxford Shirt', value: '/images/prod-mens-shirt.svg' },
  { label: 'Overcoat', value: '/images/prod-mens-jacket.svg' },
  { label: 'Trench & Bag (Women)', value: '/images/cat-womens.svg' },
  { label: 'Wrap Dress', value: '/images/prod-womens-dress.svg' },
  { label: 'Leather Tote', value: '/images/prod-womens-bag.svg' },
  { label: 'ANC Headphones', value: '/images/cat-electronics.jpg' },
  { label: 'Smart Speaker', value: '/images/prod-speaker.svg' },
  { label: 'Wireless Earbuds', value: '/images/prod-earbuds.svg' },
  { label: 'Titanium Smartphone', value: '/images/cat-mobiles.jpg' },
  { label: 'Court Sneaker', value: '/images/cat-shoes.jpg' },
  { label: 'Marathon Runner', value: '/images/prod-runner.svg' },
  { label: 'Chronograph Watch', value: '/images/cat-watches.jpg' },
  { label: 'Smartwatch Ultra', value: '/images/prod-smartwatch.svg' },
  { label: 'Espresso Machine', value: '/images/cat-appliances.svg' },
  { label: 'HEPA Air Purifier', value: '/images/prod-purifier.svg' },
  { label: 'Pour-Over Kettle', value: '/images/prod-kettle.svg' },
  { label: 'Weekender Set', value: '/images/cat-accessories.svg' },
  { label: 'Polarized Sunglasses', value: '/images/prod-sunglasses.svg' },
  { label: 'Commuter Backpack', value: '/images/prod-backpack.svg' },
  { label: 'Water Bottle', value: '/images/daily-bottle.svg' },
  { label: 'Cookware Pot', value: '/images/daily-cookware.svg' },
  { label: 'Glass Meal Prep Set', value: '/images/daily-mealprep.svg' },
  { label: 'Electric Toothbrush', value: '/images/daily-toothbrush.svg' },
  { label: 'Skincare Kit', value: '/images/daily-skincare.svg' },
  { label: 'Ionic Hair Dryer', value: '/images/daily-hairdryer.svg' },
  { label: 'Coffee Beans', value: '/images/daily-coffee.svg' },
  { label: 'Olive Oil', value: '/images/daily-oliveoil.svg' },
  { label: 'Wildflower Honey', value: '/images/daily-honey.svg' },
  { label: 'Cordless Vacuum', value: '/images/daily-vacuum.svg' },
  { label: 'Cotton Bedding Set', value: '/images/daily-bedding.svg' },
  { label: 'Keyboard & Mouse', value: '/images/daily-keyboard.svg' },
  { label: 'Laptop Stand', value: '/images/daily-laptopstand.svg' },
  { label: 'Journal & Pen Set', value: '/images/daily-notebook.svg' },
  { label: 'Yoga Mat', value: '/images/daily-yogamat.svg' },
  { label: 'Travel Umbrella', value: '/images/daily-umbrella.svg' },
  { label: 'Dove Soap', value: '/images/brand-soap-dove.svg' },
  { label: 'Dettol Combo', value: '/images/brand-soap-dettol.svg' },
  { label: 'Lux / Pears Soap', value: '/images/brand-soap-lux.svg' },
  { label: 'Shampoo & Conditioner', value: '/images/brand-shampoo.svg' },
  { label: 'Laundry Detergent', value: '/images/brand-detergent.svg' },
  { label: 'Breakfast Cereal', value: '/images/brand-food-cereal.svg' },
  { label: 'Basmati Rice', value: '/images/brand-food-rice.svg' },
  { label: 'Tea & Ghee', value: '/images/brand-food-tea.svg' },
  { label: 'Snack Box', value: '/images/brand-food-snacks.svg' },
  { label: 'Denim Jeans', value: '/images/brand-cloth-jeans.svg' },
  { label: 'Cotton Polo', value: '/images/brand-cloth-polo.svg' },
  { label: 'Fleece Hoodie', value: '/images/brand-cloth-hoodie.svg' },
];

export const AdminPage: React.FC = () => {
  const {
    backendMode,
    products,
    categories,
    orders,
    users,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    updateOrderStatus,
    toggleUserStatus,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'orders' | 'customers'>('overview');

  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [pName, setPName] = useState('');
  const [pBrand, setPBrand] = useState('SHOPKART STUDIO');
  const [pCategoryId, setPCategoryId] = useState<CategoryId>('electronics');
  const [pPrice, setPPrice] = useState(199);
  const [pOrigPrice, setPOrigPrice] = useState(249);
  const [pStock, setPStock] = useState(25);
  const [pImage, setPImage] = useState('/images/cat-electronics.jpg');
  const [pDesc, setPDesc] = useState('');

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [cName, setCName] = useState('');
  const [cTag, setCTag] = useState('Curated Collection');
  const [cDesc, setCDesc] = useState('');
  const [cImage, setCImage] = useState('/images/cat-accessories.svg');

  const totalSales = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const openNewProductModal = () => {
    setEditingProduct(null);
    setPName('');
    setPBrand('SHOPKART STUDIO');
    setPCategoryId(categories[0]?.id || 'electronics');
    setPPrice(199);
    setPOrigPrice(249);
    setPStock(25);
    setPImage('/images/cat-electronics.jpg');
    setPDesc('Crafted with studio-grade materials and backed by a 2-year warranty.');
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProduct(prod);
    setPName(prod.name);
    setPBrand(prod.brand);
    setPCategoryId(prod.categoryId);
    setPPrice(prod.price);
    setPOrigPrice(prod.originalPrice);
    setPStock(prod.stock);
    setPImage(prod.images[0] || '/images/cat-electronics.jpg');
    setPDesc(prod.description);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const catName = categories.find((c) => c.id === pCategoryId)?.name || 'Electronics';
    const discountPercent =
      pOrigPrice > pPrice ? Math.round(((pOrigPrice - pPrice) / pOrigPrice) * 100) : 0;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: pName,
        brand: pBrand,
        categoryId: pCategoryId,
        categoryName: catName,
        price: Number(pPrice),
        originalPrice: Number(pOrigPrice),
        discountPercent,
        stock: Number(pStock),
        images: [pImage],
        description: pDesc,
      });
    } else {
      addProduct({
        name: pName,
        brand: pBrand,
        categoryId: pCategoryId,
        categoryName: catName,
        price: Number(pPrice),
        originalPrice: Number(pOrigPrice),
        discountPercent,
        stock: Number(pStock),
        images: [pImage],
        description: pDesc,
        highlights: ['Verified ShopKart Studio Edition', '2-Year Manufacturer Warranty'],
        colors: [
          { name: 'Midnight Navy', hex: '#0B1120' },
          { name: 'Warm Gold', hex: '#F5B800' },
        ],
        sizes: ['Standard'],
        isFeatured: true,
      });
    }
    setProductModalOpen(false);
  };

  const openNewCatModal = () => {
    setEditingCat(null);
    setCName('');
    setCTag('New Department');
    setCDesc('');
    setCImage('/images/cat-accessories.svg');
    setCatModalOpen(true);
  };

  const openEditCatModal = (cat: Category) => {
    setEditingCat(cat);
    setCName(cat.name);
    setCTag(cat.accentTag);
    setCDesc(cat.description);
    setCImage(cat.image);
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCat) {
      updateCategory(editingCat.id, {
        name: cName,
        accentTag: cTag,
        description: cDesc,
        image: cImage,
      });
    } else {
      const slug = cName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      addCategory({
        id: slug as CategoryId,
        name: cName,
        slug,
        accentTag: cTag,
        description: cDesc,
        image: cImage,
      });
    }
    setCatModalOpen(false);
  };

  return (
    <div className="bg-[#070B14] min-h-screen py-8 sm:py-10 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800]">
                ShopKart Command Center
              </p>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  backendMode === 'supabase'
                    ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30'
                    : 'bg-white/10 text-slate-300 border border-white/15'
                }`}
              >
                {backendMode === 'supabase' ? 'Supabase Connected' : 'Local Mode (.env pending)'}
              </span>
            </div>
            <h1 className="font-display text-3xl font-extrabold text-white mt-1">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview' as const, label: 'Overview' },
              { id: 'products' as const, label: `Products (${products.length})` },
              { id: 'categories' as const, label: `Categories (${categories.length})` },
              { id: 'orders' as const, label: `Orders (${orders.length})` },
              { id: 'customers' as const, label: `Customers (${users.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#F5B800] text-[#0B1120] font-extrabold shadow-sm'
                    : 'bg-[#111C33] border border-white/10 text-slate-200 hover:border-[#F5B800]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              label: 'Total Sales',
              value: `$${totalSales.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
              delta: '+18.4% vs last month',
              icon: DollarSign,
              accent: 'bg-[#F5B800] text-[#0B1120]',
            },
            {
              label: 'Total Orders',
              value: orders.length.toString(),
              delta: `${orders.filter((o) => o.status !== 'Delivered').length} active shipments`,
              icon: ShoppingCart,
              accent: 'bg-white/10 text-[#F5B800]',
            },
            {
              label: 'Total Customers',
              value: users.length.toString(),
              delta: `${users.filter((u) => u.status === 'Active').length} active accounts`,
              icon: Users,
              accent: 'bg-[#2563EB]/20 text-blue-300',
            },
            {
              label: 'Catalog SKUs',
              value: products.length.toString(),
              delta: `${categories.length} departments live`,
              icon: Package,
              accent: 'bg-[#10B981]/15 text-[#10B981]',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl bg-[#111C33] border border-white/10 p-5 flex items-start justify-between gap-4 shadow-xl"
            >
              <div>
                <p className="text-xs font-semibold text-slate-400">{kpi.label}</p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {kpi.value}
                </p>
                <p className="text-[11px] font-bold text-[#10B981] mt-1">{kpi.delta}</p>
              </div>
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${kpi.accent}`}>
                <kpi.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-[#111C33] border border-white/10 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Monthly Revenue Velocity
                  </h2>
                  <p className="text-xs text-slate-400">Sales performance across 2026 H2</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] bg-[#10B981]/15 px-2.5 py-1 rounded-full">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +24.2%
                </span>
              </div>
              <div className="h-52 flex items-end justify-between gap-3 pt-4">
                {[
                  { month: 'Jul', pct: 48, val: '$18.4k' },
                  { month: 'Aug', pct: 62, val: '$23.1k' },
                  { month: 'Sep', pct: 58, val: '$21.8k' },
                  { month: 'Oct', pct: 74, val: '$28.6k' },
                  { month: 'Nov', pct: 86, val: '$34.2k' },
                  { month: 'Dec', pct: 100, val: '$41.9k' },
                ].map((bar) => (
                  <div key={bar.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[11px] font-bold text-[#F5B800] opacity-0 group-hover:opacity-100 transition-opacity">
                      {bar.val}
                    </span>
                    <div
                      className="w-full max-w-[46px] rounded-t-xl bg-white/15 group-hover:bg-[#F5B800] transition-colors"
                      style={{ height: `${bar.pct}%` }}
                    />
                    <span className="text-xs font-semibold text-slate-400">{bar.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#111C33] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">Recent Orders</h2>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-[#F5B800] hover:underline cursor-pointer"
                >
                  Manage All
                </button>
              </div>
              <div className="divide-y divide-white/10">
                {orders.slice(0, 4).map((o) => (
                  <div key={o.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">{o.customerName}</p>
                      <p className="text-xs font-mono text-slate-400">{o.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">${o.total.toFixed(2)}</p>
                      <span className="text-[11px] font-bold text-[#F5B800]">{o.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Manage Products</h2>
                <p className="text-xs text-slate-400">Add, edit, or delete storefront inventory.</p>
              </div>
              <button
                onClick={openNewProductModal}
                className="px-4 py-2.5 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#0B1120] border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-6">Product</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Price</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/5">
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-11 h-11 rounded-xl object-cover bg-slate-100 border border-white/15"
                          />
                          <div>
                            <p className="font-bold text-white">{p.name}</p>
                            <p className="text-xs text-slate-400">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{p.categoryName}</td>
                      <td className="py-3.5 px-4 font-bold text-white">
                        ${p.price}{' '}
                        {p.discountPercent > 0 && (
                          <span className="text-[11px] text-[#F5B800] ml-1">
                            (-{p.discountPercent}%)
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#10B981] text-xs font-bold">
                          {p.stock} units
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => openEditProductModal(p)}
                            className="p-2 rounded-lg border border-white/15 bg-[#0B1120] text-slate-300 hover:text-[#F5B800] hover:border-[#F5B800] cursor-pointer"
                            aria-label="Edit product"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-2 rounded-lg border border-white/15 bg-[#0B1120] text-slate-300 hover:text-rose-400 hover:border-rose-400 cursor-pointer"
                            aria-label="Delete product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Manage Categories</h2>
                <p className="text-xs text-slate-400">Organize storefront departments.</p>
              </div>
              <button
                onClick={openNewCatModal}
                className="px-4 py-2.5 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-[#0B1120] border border-white/10 p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-white/15"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-white truncate">{cat.name}</p>
                      <p className="text-xs text-slate-400">
                        {products.filter((p) => p.categoryId === cat.id).length} products
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[11px] text-[#F5B800] font-bold">{cat.accentTag}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => openEditCatModal(cat)}
                        className="p-1.5 rounded-lg text-slate-300 hover:text-[#F5B800] hover:bg-white/10 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteCategory(cat.id)}
                        className="p-1.5 rounded-lg text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h2 className="font-display text-lg font-bold text-white">Manage Orders</h2>
              <p className="text-xs text-slate-400">
                Update fulfillment statuses—changes sync live with customer Order Tracking.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#0B1120] border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-6">Order ID</th>
                    <th className="py-3.5 px-4">Customer</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-4">Total</th>
                    <th className="py-3.5 px-6">Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5">
                      <td className="py-4 px-6 font-mono font-bold text-[#F5B800]">{order.id}</td>
                      <td className="py-4 px-4">
                        <p className="font-bold text-white">{order.customerName}</p>
                        <p className="text-xs text-slate-400">{order.customerEmail}</p>
                      </td>
                      <td className="py-4 px-4 text-slate-300">{order.createdAt}</td>
                      <td className="py-4 px-4 font-bold text-white">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-1.5 rounded-xl border border-white/15 bg-[#0B1120] text-xs font-bold text-white focus:outline-none focus:border-[#F5B800] cursor-pointer"
                        >
                          {[
                            'Order Placed',
                            'Packed',
                            'Shipped',
                            'Out for Delivery',
                            'Delivered',
                            'Cancelled',
                          ].map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="rounded-3xl bg-[#111C33] border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h2 className="font-display text-lg font-bold text-white">Manage Customers</h2>
              <p className="text-xs text-slate-400">Customer directory, order volume, and status.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#0B1120] border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-6">Customer</th>
                    <th className="py-3.5 px-4">Phone</th>
                    <th className="py-3.5 px-4">Orders</th>
                    <th className="py-3.5 px-4">Total Spent</th>
                    <th className="py-3.5 px-6 text-right">Account Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {users.map((u) => {
                    const userOrds = orders.filter(
                      (o) =>
                        o.userId === u.id ||
                        o.customerEmail.toLowerCase() === u.email.toLowerCase()
                    );
                    const spent = userOrds.reduce((s, o) => s + o.total, 0);
                    return (
                      <tr key={u.id} className="hover:bg-white/5">
                        <td className="py-4 px-6">
                          <p className="font-bold text-white">{u.name}</p>
                          <p className="text-xs text-slate-400">{u.email}</p>
                        </td>
                        <td className="py-4 px-4 text-slate-300">{u.phone}</td>
                        <td className="py-4 px-4 font-semibold">{userOrds.length}</td>
                        <td className="py-4 px-4 font-bold text-white">${spent.toFixed(2)}</td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => toggleUserStatus(u.id)}
                            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                              u.status === 'Active'
                                ? 'bg-[#10B981]/15 text-[#10B981]'
                                : 'bg-white/10 text-slate-400'
                            }`}
                          >
                            {u.status}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-[#111C33] border border-white/15 p-6 sm:p-7 shadow-2xl space-y-5 text-white">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                onClick={() => setProductModalOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    value={pBrand}
                    onChange={(e) => setPBrand(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={pCategoryId}
                    onChange={(e) => setPCategoryId(e.target.value as CategoryId)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Original ($)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={pOrigPrice}
                    onChange={(e) => setPOrigPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Stock</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={pStock}
                    onChange={(e) => setPStock(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Studio Visual
                </label>
                <select
                  value={pImage}
                  onChange={(e) => setPImage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                >
                  {IMAGE_CHOICES.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-white/15 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-[#111C33] border border-white/15 p-6 shadow-2xl space-y-5 text-white">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">
                {editingCat ? 'Edit Category' : 'New Category'}
              </h3>
              <button
                onClick={() => setCatModalOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline</label>
                <input
                  type="text"
                  required
                  value={cTag}
                  onChange={(e) => setCTag(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Visual</label>
                <select
                  value={cImage}
                  onChange={(e) => setCImage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                >
                  {IMAGE_CHOICES.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B1120] text-sm text-white focus:outline-none focus:border-[#F5B800]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-white/15 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold cursor-pointer"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
