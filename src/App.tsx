import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CartItem, Currency, OrderRecord, Product, PromoCode } from './types';
import { PRODUCTS } from './data/storeData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShopSection } from './components/ShopSection';
import { IngredientsSection } from './components/IngredientsSection';
import { HarmattanCareSection } from './components/HarmattanCareSection';
import { ScienceSection } from './components/ScienceSection';
import { CommunityHub } from './components/CommunityHub';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

const CART_STORAGE_KEY = 'dermacare_cart_v1';
const CURRENCY_STORAGE_KEY = 'dermacare_currency_v1';
const ORDERS_STORAGE_KEY = 'dermacare_orders_v1';

export const App: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved === 'USD' ? 'USD' : 'NGN';
    } catch {
      return 'NGN';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Array<{ productId: string; quantity: number }>;
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.productId);
          if (!product || entry.quantity < 1) return null;
          return { product, quantity: entry.quantity };
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const serialized = cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage quota errors
    }
  }, [currency]);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2800);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} (${product.size}) to your bag`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleApplyReferralPromo = (promo: PromoCode) => {
    setAppliedPromo(promo);
    showToast(`Code ${promo.code} applied — ${promo.discountPercent}% off at checkout`);
  };

  const handleOrderComplete = (order: OrderRecord) => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const previous = raw ? (JSON.parse(raw) as OrderRecord[]) : [];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...previous]));
    } catch {
      // Ignore storage errors
    }
    setCart([]);
    setAppliedPromo(null);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A211B]">
      <Navbar
        cartCount={totalCartItems}
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero
          currency={currency}
          onQuickAddFlagship={() => {
            handleAddToCart(PRODUCTS[0], 1);
            setCartOpen(true);
          }}
        />

        <ShopSection
          currency={currency}
          onAddToCart={handleAddToCart}
          onSelectProduct={setSelectedProduct}
        />

        <IngredientsSection />

        <HarmattanCareSection />

        <ScienceSection />

        <CommunityHub onApplyReferralPromo={handleApplyReferralPromo} />

        <FaqSection />
      </main>

      <Footer />

      {/* Product Detail Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Shopping Bag */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        currency={currency}
        appliedPromo={appliedPromo}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={setAppliedPromo}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {/* Order Checkout & Confirmation Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        currency={currency}
        appliedPromo={appliedPromo}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#4A5D4E]/20 bg-[#2A211B] px-4 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[#A5C0AA]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
