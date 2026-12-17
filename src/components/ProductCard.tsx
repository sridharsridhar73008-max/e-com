import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { quantity: 1 });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0B1120]/[0.10] hover:border-[#F5B800]"
    >
      {/* Image stage */}
      <div className="relative aspect-square bg-[#F8FAFC] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {product.discountPercent > 0 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-tight bg-[#F5B800] text-[#0B1120] shadow-sm">
              -{product.discountPercent}%
            </span>
          )}
          {product.badge && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0B1120]/95 text-white backdrop-blur-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm border cursor-pointer ${
            wishlisted
              ? 'bg-[#F5B800] text-[#0B1120] border-[#F5B800] scale-105'
              : 'bg-white/95 backdrop-blur-md text-[#0B1120] border-slate-200 hover:bg-[#0B1120] hover:text-[#F5B800] hover:border-[#0B1120]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Overlay on hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleQuickAdd}
            className="w-full py-2.5 px-4 rounded-xl bg-[#F5B800] hover:bg-[#FACC15] text-[#0B1120] text-xs font-extrabold tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-[#0B1120]/20 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3 bg-white">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B2B4B]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-xs font-semibold text-[#0F172A]">
              <Star className="w-3.5 h-3.5 fill-[#F5B800] text-[#F5B800]" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="text-sm font-bold text-[#0F172A] leading-snug line-clamp-2 group-hover:text-[#0B1120] transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{product.categoryName}</p>
        </div>

        {/* Price + Visible Add to Cart / Swatches */}
        <div className="pt-2.5 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-extrabold text-[#0B1120]">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {product.colors.length > 0 && (
              <div className="flex items-center -space-x-1">
                {product.colors.slice(0, 3).map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="w-3.5 h-3.5 rounded-full border border-white ring-1 ring-slate-200"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-full py-2 px-3 rounded-xl bg-[#0B1120] hover:bg-[#F5B800] text-white hover:text-[#0B1120] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};
