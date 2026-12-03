/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AboutSection from './components/AboutSection';
import BrandLoader from './components/BrandLoader';
import CartDrawer, { CartEntry } from './components/CartDrawer';
import CoffeeVideoSection from './components/CoffeeVideoSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import Navbar from './components/Navbar';
import PopularItemsSection from './components/PopularItemsSection';
import ProductDetailModal from './components/ProductDetailModal';
import ReservationSection from './components/ReservationSection';
import SignatureDrinksSection from './components/SignatureDrinksSection';
import WhyCocoChicoSection from './components/WhyCocoChicoSection';
import { MENU_ITEMS, MenuItem } from './data/menuData';
import { RealPhotoKey } from './data/realMedia';

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [toastItemName, setToastItemName] = useState<string | null>(null);
  const [photoOverrides, setPhotoOverrides] = useState<Partial<Record<RealPhotoKey, string>>>(
    {},
  );

  useEffect(() => {
    if (!toastItemName) return;
    const timer = window.setTimeout(() => setToastItemName(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastItemName]);

  const cartEntries = useMemo<CartEntry[]>(() => {
    return Object.entries(quantities)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [quantities]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries],
  );

  const verifiedSubtotal = useMemo(
    () =>
      cartEntries.reduce((sum, entry) => {
        if (entry.item.price === null) return sum;
        return sum + entry.item.price * entry.quantity;
      }, 0),
    [cartEntries],
  );

  const hasUnpricedItems = useMemo(
    () => cartEntries.some((entry) => entry.item.price === null),
    [cartEntries],
  );

  const handleAddItem = (item: MenuItem, count = 1) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + count,
    }));
    setToastItemName(item.popularDisplayName ?? item.name);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handleRemoveItem = (id: string) => {
    setQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleClearCart = () => {
    setQuantities({});
  };

  const handleUploadRealPhoto = (key: RealPhotoKey, url: string) => {
    setPhotoOverrides((prev) => ({ ...prev, [key]: url }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#30231C]">
      <BrandLoader />
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection
          exteriorOverride={photoOverrides.exterior}
          onUploadRealPhoto={handleUploadRealPhoto}
        />
        <AboutSection
          interiorOverride={photoOverrides.interior}
          onUploadRealPhoto={handleUploadRealPhoto}
        />
        <SignatureDrinksSection
          coldCoffeeOverride={photoOverrides.coldCoffee}
          onUploadRealPhoto={handleUploadRealPhoto}
          onAddItem={(item) => handleAddItem(item, 1)}
          onSelectItem={(item) => setSelectedItem(item)}
        />
        <PopularItemsSection
          quantities={quantities}
          onAddItem={(item) => handleAddItem(item, 1)}
          onUpdateQuantity={handleUpdateQuantity}
          onSelectItem={(item) => setSelectedItem(item)}
        />
        <MenuSection
          quantities={quantities}
          cartCount={cartCount}
          verifiedSubtotal={verifiedSubtotal}
          hasUnpricedInCart={hasUnpricedItems}
          onAddItem={(item) => handleAddItem(item, 1)}
          onUpdateQuantity={handleUpdateQuantity}
          onSelectItem={(item) => setSelectedItem(item)}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <CoffeeVideoSection />
        <WhyCocoChicoSection />
        <GallerySection
          photoOverrides={photoOverrides}
          onUploadRealPhoto={handleUploadRealPhoto}
        />
        <ReservationSection />
        <ContactSection />
      </main>

      <Footer />

      <ProductDetailModal
        item={selectedItem}
        currentQuantity={selectedItem ? quantities[selectedItem.id] ?? 0 : 0}
        onClose={() => setSelectedItem(null)}
        onAddMultiple={(item, count) => handleAddItem(item, count)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        entries={cartEntries}
        verifiedSubtotal={verifiedSubtotal}
        hasUnpricedItems={hasUnpricedItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-intrusive Add-to-Order Toast */}
      <AnimatePresence>
        {toastItemName && !isCartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#09274F] text-white shadow-xl border border-white/10"
          >
            <ShoppingBag className="w-4 h-4 text-[#FFF8EC] shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium">
              Added {toastItemName}
            </span>
            <button
              type="button"
              onClick={() => {
                setToastItemName(null);
                setIsCartOpen(true);
              }}
              className="ml-1 px-2.5 py-1 rounded-md bg-[#FFF8EC] text-[#09274F] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              View Order ({cartCount})
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
