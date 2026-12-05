import React, { useState, useEffect } from 'react';
import { InventoryItem, VendorStall, SubscriptionPlan, UserRole, LeadInquiry } from './types';
import { initialInventory, initialStalls, subscriptionPlans } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { InventoryView } from './components/InventoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { VendorDashboard } from './components/VendorDashboard';
import { PricingView } from './components/PricingView';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole>('haj_reza');
  const [activePersona, setActivePersona] = useState<'sarah' | 'haj_reza'>('haj_reza');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [cartCount, setCartCount] = useState<number>(0);
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);

  // Inventory state
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('timcheh_inventory');
    return saved ? JSON.parse(saved) : initialInventory;
  });

  // Stalls state
  const [stalls, setStalls] = useState<VendorStall[]>(() => {
    const saved = localStorage.getItem('timcheh_stalls');
    return saved ? JSON.parse(saved) : initialStalls;
  });

  // Sync inventory & stalls to localStorage
  useEffect(() => {
    localStorage.setItem('timcheh_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('timcheh_stalls', JSON.stringify(stalls));
  }, [stalls]);

  // Handle hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (!hash || hash === '') {
        setCurrentRoute('home');
      } else if (hash.startsWith('product/')) {
        const id = hash.split('/')[1];
        setSelectedItemId(id);
        setCurrentRoute('product_detail');
      } else if (hash === 'inventory') {
        setCurrentRoute('inventory');
      } else if (hash === 'vendor_dashboard' || hash === 'vendor') {
        setCurrentRoute('vendor_dashboard');
      } else if (hash === 'pricing') {
        setCurrentRoute('pricing');
      } else {
        setCurrentRoute('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: string, itemId?: string) => {
    if (route === 'product_detail' && itemId) {
      setSelectedItemId(itemId);
      window.location.hash = `#/product/${itemId}`;
    } else if (route === 'vendor') {
      window.location.hash = '#/vendor_dashboard';
      setCurrentRoute('vendor_dashboard');
    } else {
      window.location.hash = `#/${route === 'home' ? '' : route}`;
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdatePrice = (itemId: string, newPrice: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          previousPricePerKg: item.pricePerKg,
          pricePerKg: newPrice,
          updatedAt: 'همین الان'
        };
      }
      return item;
    }));
  };

  const handleAddItem = (newItem: Omit<InventoryItem, 'id' | 'updatedAt' | 'vendorId' | 'vendorName' | 'isVerified'>) => {
    const created: InventoryItem = {
      ...newItem,
      id: 'item_' + Date.now(),
      vendorId: 'stall_haj_reza',
      vendorName: 'حاج رضا',
      isVerified: true,
      updatedAt: 'همین الان'
    };
    setInventory(prev => [created, ...prev]);
  };

  const handleDeleteItem = (itemId: string) => {
    setInventory(prev => prev.filter(i => i.id !== itemId));
  };

  const handleSelectPlan = (planId: 'bronze' | 'gold') => {
    // Simulated subscription update
  };

  const handleSelectProduct = (product: InventoryItem) => {
    setSelectedItemId(product.id);
    navigateTo('product_detail', product.id);
  };

  const handleSelectStall = (stall: VendorStall) => {
    navigateTo('inventory');
  };

  const handleOpenLeadGate = (item: InventoryItem) => {
    setCartCount(prev => prev + 1);
    const newInquiry: LeadInquiry = {
      id: 'inq_' + Date.now(),
      itemId: item.id,
      itemTitle: item.title,
      buyerName: activePersona === 'sarah' ? 'مهندس سارا' : 'خریدار محترم',
      buyerPhone: '09120000000',
      tonnage: item.minOrderTons,
      status: 'pending',
      createdAt: 'همین الان'
    };
    setInquiries(prev => [newInquiry, ...prev]);
    alert('درخواست لید شما ثبت شد. شماره تماس مستقیم تامین‌کننده فعال شد.');
  };

  const activeItem = inventory.find(i => i.id === selectedItemId) || inventory[0];

  return (
    <div className="min-h-dvh bg-[#2B303A] text-[#F4F4F9] flex flex-col font-sans selection:bg-[#D65A31] selection:text-white" dir="rtl">
      {/* Navbar */}
      <Navbar
        currentView={currentRoute === 'vendor_dashboard' ? 'vendor' : currentRoute}
        setCurrentView={(view) => {
          if (view === 'vendor') navigateTo('vendor_dashboard');
          else navigateTo(view);
        }}
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartCount}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomeView
            stalls={stalls}
            products={inventory}
            onSelectStall={handleSelectStall}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentRoute === 'inventory' && (
          <InventoryView
            inventory={inventory}
            onSelectProduct={handleSelectProduct}
            onSelectStall={handleSelectStall}
          />
        )}

        {currentRoute === 'product_detail' && activeItem && (
          <ProductDetailView
            item={activeItem}
            stalls={stalls}
            onBack={() => navigateTo('inventory')}
            onOpenLeadGate={() => handleOpenLeadGate(activeItem)}
          />
        )}

        {currentRoute === 'vendor_dashboard' && (
          <VendorDashboard
            inventory={inventory.filter(i => i.vendorId === 'stall_haj_reza')}
            onUpdatePrice={handleUpdatePrice}
            onAddItem={handleAddItem}
            onDeleteItem={handleDeleteItem}
            inquiries={inquiries}
          />
        )}

        {currentRoute === 'pricing' && (
          <PricingView
            plans={subscriptionPlans}
            onSelectPlan={handleSelectPlan}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
