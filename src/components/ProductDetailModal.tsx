import { useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MenuItem } from '../data/menuData';
import CafeImage from './CafeImage';

interface ProductDetailModalProps {
  item: MenuItem | null;
  currentQuantity: number;
  onClose: () => void;
  onAddMultiple: (item: MenuItem, count: number) => void;
}

export default function ProductDetailModal({
  item,
  currentQuantity,
  onClose,
  onAddMultiple,
}: ProductDetailModalProps) {
  const [count, setCount] = useState(1);

  const displayName = item ? item.popularDisplayName ?? item.name : '';

  const handleAdd = () => {
    if (!item) return;
    onAddMultiple(item, count);
    setCount(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={displayName}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#09274F]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-[#FFF8EC] rounded-2xl overflow-hidden shadow-2xl border border-[#09274F]/15 grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close item details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-[#09274F] hover:bg-[#123B75] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[#F5EFE3]">
              <CafeImage
                src={item.image}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#795548]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>COCOCHICO Kitchen</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#09274F] leading-tight">
                  {displayName}
                </h3>

                <div className="mt-3">
                  {item.price !== null ? (
                    <span className="text-xl font-semibold text-[#123B75] tabular-nums">
                      ₹{item.price}
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-[#795548]">
                      Price pending owner verification
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#30231C]/85 leading-relaxed">
                  {item.description}
                </p>

                {currentQuantity > 0 && (
                  <p className="mt-4 text-xs font-medium text-[#123B75] tabular-nums">
                    Currently in your order: {currentQuantity}
                  </p>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-[#09274F]/10 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#795548]">Quantity</span>
                  <div className="inline-flex items-center gap-1 bg-[#F5EFE3] rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => setCount((c) => Math.max(1, c - 1))}
                      aria-label="Decrease selection quantity"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#09274F]">
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCount((c) => c + 1)}
                      aria-label="Increase selection quantity"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Add to Order
                    {item.price !== null ? ` · ₹${item.price * count}` : ''}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
