import { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppOrderUrl, CAFE_INFO } from '../data/cafeInfo';
import { MenuItem } from '../data/menuData';
import CafeImage from './CafeImage';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  entries: CartEntry[];
  verifiedSubtotal: number;
  hasUnpricedItems: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  entries,
  verifiedSubtotal,
  hasUnpricedItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway'>('Dine-In');
  const [notes, setNotes] = useState('');
  const [demoConfirmedRef, setDemoConfirmedRef] = useState<string | null>(null);

  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  const whatsappUrl = buildWhatsAppOrderUrl({
    items: entries.map((e) => ({
      name: e.item.name,
      quantity: e.quantity,
      price: e.item.price,
    })),
    verifiedSubtotal,
    hasUnpricedItems,
    customerName,
    orderType,
    notes,
  });

  const handleConfirmDemoOrder = () => {
    const orderCode = `CC-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoConfirmedRef(orderCode);
  };

  const handleResetAfterDemo = () => {
    setDemoConfirmedRef(null);
    onClearCart();
    setCustomerName('');
    setNotes('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your COCOCHICO CAFÉ Order"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#09274F]/60 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FFF8EC] text-[#09274F] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#09274F]/12 flex items-center justify-between gap-4 bg-white">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#09274F]">
                  Your Order
                </h2>
                <p className="text-xs text-[#795548] mt-0.5 tabular-nums">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} · {CAFE_INFO.name}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#09274F] hover:bg-[#F5EFE3] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {demoConfirmedRef ? (
                <div className="py-8 px-5 rounded-2xl bg-white border border-[#09274F]/10 text-center">
                  <CheckCircle2
                    className="w-11 h-11 text-[#123B75] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-semibold text-[#09274F]">
                    Order Summary Ready
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#795548] tabular-nums">
                    Reference {demoConfirmedRef} · {orderType}
                  </p>
                  <p className="mt-3 text-sm text-[#09274F]/80 leading-relaxed">
                    Your demo order summary has been prepared for presentation. You can send these
                    exact items directly to COCOCHICO CAFÉ on WhatsApp or clear the cart.
                  </p>

                  <div className="mt-5 p-4 rounded-xl bg-[#F5EFE3] text-left text-xs space-y-1.5">
                    {entries.map((entry) => (
                      <div key={entry.item.id} className="flex justify-between gap-3">
                        <span>
                          {entry.quantity}x {entry.item.name}
                        </span>
                        <span className="tabular-nums font-medium">
                          {entry.item.price !== null
                            ? `₹${entry.item.price * entry.quantity}`
                            : 'TBD'}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2 mt-2 border-t border-[#09274F]/12 flex justify-between font-semibold text-sm">
                      <span>Verified Total</span>
                      <span className="tabular-nums">₹{verifiedSubtotal}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Order on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetAfterDemo}
                      className="px-5 py-2.5 rounded-lg border border-[#09274F]/20 text-sm font-medium text-[#09274F] hover:bg-[#F5EFE3] transition-colors cursor-pointer"
                    >
                      Done &amp; Clear Cart
                    </button>
                  </div>
                </div>
              ) : entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="w-10 h-10 text-[#795548]/60 mb-3 stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-semibold text-[#09274F]">
                    Your order is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#09274F]/70 max-w-xs">
                    Add coffees, wood-fired pizzas, thick shakes, or waffles from the menu to place
                    an order via WhatsApp.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Items List */}
                  <ul className="divide-y divide-[#09274F]/10 bg-white rounded-2xl border border-[#09274F]/10 px-4">
                    {entries.map(({ item, quantity }) => (
                      <li key={item.id} className="py-4 flex items-center gap-3.5">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5EFE3] shrink-0">
                          <CafeImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-base font-semibold text-[#09274F] truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#795548] tabular-nums mt-0.5">
                            {item.price !== null
                              ? `₹${item.price} each`
                              : 'Price pending verification'}
                          </p>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1 bg-[#F5EFE3] rounded-md p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="w-7 h-7 inline-flex items-center justify-center rounded bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="w-7 h-7 inline-flex items-center justify-center rounded bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#123B75] tabular-nums">
                                {item.price !== null ? `₹${item.price * quantity}` : 'TBD'}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="p-1.5 text-[#795548] hover:text-[#09274F] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Order Details Form */}
                  <div className="bg-white rounded-2xl border border-[#09274F]/10 p-4 space-y-4">
                    <div>
                      <span className="block text-xs font-medium text-[#795548] mb-2">
                        Order Type
                      </span>
                      <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5EFE3] rounded-lg">
                        {(['Dine-In', 'Takeaway'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                              orderType === type
                                ? 'bg-[#123B75] text-white'
                                : 'text-[#09274F] hover:bg-white/60'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cart-customer-name"
                        className="block text-xs font-medium text-[#795548] mb-1"
                      >
                        Your Name (optional)
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Aarav Patel"
                        className="w-full px-3.5 py-2 rounded-lg border border-[#09274F]/15 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cart-notes"
                        className="block text-xs font-medium text-[#795548] mb-1"
                      >
                        Preparation Notes (optional)
                      </label>
                      <input
                        id="cart-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Less sugar, extra crisp waffle..."
                        className="w-full px-3.5 py-2 rounded-lg border border-[#09274F]/15 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer Checkout */}
            {entries.length > 0 && !demoConfirmedRef && (
              <div className="px-6 py-5 bg-white border-t border-[#09274F]/12 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-base font-semibold text-[#09274F]">
                    <span>Verified Subtotal</span>
                    <span className="tabular-nums text-lg text-[#123B75]">
                      ₹{verifiedSubtotal}
                    </span>
                  </div>
                  {hasUnpricedItems && (
                    <p className="text-xs text-[#795548]">
                      * Items marked TBD have prices pending owner verification and will be
                      confirmed on WhatsApp.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Order on WhatsApp ({CAFE_INFO.phoneDisplay})</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleConfirmDemoOrder}
                      className="px-4 py-2.5 rounded-lg bg-[#F5EFE3] text-[#09274F] text-xs font-medium hover:bg-[#EBE2D1] transition-colors cursor-pointer"
                    >
                      Save Order Summary
                    </button>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="px-4 py-2.5 rounded-lg border border-[#09274F]/15 text-[#795548] text-xs font-medium hover:bg-[#F5EFE3] transition-colors cursor-pointer"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
