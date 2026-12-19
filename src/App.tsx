import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyUsSection } from './components/WhyUsSection';
import { WorksGallery } from './components/WorksGallery';
import { ForSaleSection } from './components/ForSaleSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { Toast } from './components/Toast';
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then((module) => ({ default: module.AdminDashboard })));
import { BookingTrackerModal } from './components/BookingTrackerModal';
import { WarrantyCertificateModal } from './components/WarrantyCertificateModal';
import { TroubleshootingGuideModal } from './components/TroubleshootingGuideModal';
import { LandingDetailPage } from './components/LandingDetailPage';
import { FAQSection } from './components/FAQSection';
import { getAreaLandingPage, getServiceLandingPage } from './data/landingPages';
import { ArrowLeft } from 'lucide-react';

import { RepairWork, CustomerReview, ToastNotification, BookingRecord, AppSystemSettings } from './types';
import { INITIAL_WORKS, INITIAL_SETTINGS } from './data/initialData';

export default function App() {
  const [works, setWorks] = useState<RepairWork[]>(INITIAL_WORKS);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [settings, setSettings] = useState<AppSystemSettings>(INITIAL_SETTINGS);

  // Admin Dashboard Modal State
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(() => window.location.hash === '#/admin');

  // Booking Tracker Modal State
  const [isTrackerOpen, setIsTrackerOpen] = useState<boolean>(false);

  // Warranty Certificate Modal State
  const [isWarrantyModalOpen, setIsWarrantyModalOpen] = useState<boolean>(false);
  const [selectedWarrantyBooking, setSelectedWarrantyBooking] = useState<BookingRecord | null>(null);

  // Troubleshooting Guide Modal State
  const [isTroubleshootingOpen, setIsTroubleshootingOpen] = useState<boolean>(false);

  // Booking initial device & issue selected
  const [selectedDeviceForBooking, setSelectedDeviceForBooking] = useState('ديب فريزر');
  const [selectedIssueForBooking, setSelectedIssueForBooking] = useState('');

  // Toast notifications queue
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [hashRoute, setHashRoute] = useState(() => window.location.hash);
  const pendingScrollTargetRef = useRef<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      setHashRoute(nextHash);
      setIsAdminDashboardOpen(nextHash === '#/admin');
      if (nextHash === '#for-sale-section') {
        pendingScrollTargetRef.current = 'for-sale-section';
        return;
      }
      if (nextHash === '#/#services') {
        pendingScrollTargetRef.current = 'services';
        return;
      }
      if (!pendingScrollTargetRef.current) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const targetId = pendingScrollTargetRef.current;
    if (!targetId) return;
    pendingScrollTargetRef.current = null;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hashRoute]);

  // Load from Central Firestore Database on Startup
  useEffect(() => {
    let cancelled = false;
    async function initData() {
      try {
        const dataService = await import('./lib/dbService');
        await dataService.seedInitialDataIfNeeded();
        const [loadedWorks, loadedReviews, loadedSettings] = await Promise.all([
          dataService.fetchAllWorks(),
          dataService.fetchAllReviews(),
          dataService.fetchSystemSettings()
        ]);
        if (cancelled) return;
        if (loadedWorks && loadedWorks.length > 0) {
          setWorks(loadedWorks);
        }
        setReviews(loadedReviews || []);
        if (loadedSettings) {
          setSettings(loadedSettings);
        }
      } catch (err) {
        console.error('Error loading initial data from Firestore:', err);
      }
    }
    const isSmallScreen = window.matchMedia('(max-width: 640px)').matches;
    const idleTimeoutMs = 1200;
    const idleWindow = window as unknown as {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    let idleCallbackId: number | undefined;
    const startupTimer = window.setTimeout(() => {
      if (isSmallScreen && typeof idleWindow.requestIdleCallback === 'function') {
        idleCallbackId = idleWindow.requestIdleCallback(() => void initData(), { timeout: idleTimeoutMs });
      } else {
        void initData();
      }
    }, isSmallScreen ? 600 : 450);
    return () => {
      cancelled = true;
      window.clearTimeout(startupTimer);
      if (idleCallbackId !== undefined) idleWindow.cancelIdleCallback?.(idleCallbackId);
    };
  }, []);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    const newToast: ToastNotification = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add work handler (Persisted to Cloud Firestore)
  const handleAddWork = async (newWorkData: Omit<RepairWork, 'id'>) => {
    try {
      const { addWorkItem } = await import('./lib/dbService');
      const created = await addWorkItem(newWorkData);
      setWorks((prev) => [created, ...prev]);
      showToast('تمت إضافة عمل الصيانة الجديد بنجاح وحفظه في قاعدة البيانات السحابية!', 'success');
    } catch (err) {
      console.error(err);
      showToast('حدث خطأ أثناء حفظ العمل في قاعدة البيانات', 'error');
    }
  };

  // Delete work handler
  const handleDeleteWork = async (id: string) => {
    try {
      const { deleteWorkItem } = await import('./lib/dbService');
      await deleteWorkItem(id);
      setWorks((prev) => prev.filter((w) => w.id !== id));
      showToast('تم حذف عمل الصيانة من قاعدة البيانات بنجاح', 'info');
    } catch (err) {
      showToast('فشل حذف العمل', 'error');
    }
  };

  // Add review handler (Persisted to Cloud Firestore)
  const handleAddReview = async (newReviewData: Omit<CustomerReview, 'id' | 'avatarLetter' | 'verified' | 'status' | 'createdAt'>) => {
    const { addCustomerReview } = await import('./lib/dbService');
    await addCustomerReview(newReviewData);
  };

  // Delete review handler
  const handleDeleteReview = async (id: string) => {
    try {
      const { deleteCustomerReview } = await import('./lib/dbService');
      await deleteCustomerReview(id);
      setReviews((prev) => prev.filter((r) => r.id !== id));
      showToast('تم حذف التقييم بنجاح', 'info');
    } catch (err) {
      showToast('فشل حذف التقييم', 'error');
    }
  };

  // Open Warranty Certificate Modal
  const handleOpenWarrantyCertificate = (booking: BookingRecord) => {
    setSelectedWarrantyBooking(booking);
    setIsWarrantyModalOpen(true);
  };

  // Select diagnostic issue from Troubleshooting Guide
  const handleSelectDiagnosticIssue = (deviceCategory: string, issueText: string) => {
    setSelectedDeviceForBooking(deviceCategory);
    setSelectedIssueForBooking(issueText);
    showToast(`تم اختيار العطل: ${issueText}، يُرجى استكمال بياناتك للتأكيد`, 'info');
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to booking with pre-selected device
  const navigateToBooking = () => {
    pendingScrollTargetRef.current = 'booking';
    if (window.location.hash === '#/reviews-contact') {
      pendingScrollTargetRef.current = null;
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.hash = '#/reviews-contact';
    }
  };

  const handleSelectService = (serviceCategory: string) => {
    setSelectedDeviceForBooking(serviceCategory);
    navigateToBooking();
  };

  const handleOpenBooking = () => {
    navigateToBooking();
  };

  const openServicePage = (serviceId: string) => {
    window.location.hash = `#/service/${serviceId}`;
  };

  const openAreaPage = (areaId: string) => {
    window.location.hash = `#/area/${areaId}`;
  };

  const closeAdminDashboard = () => {
    setIsAdminDashboardOpen(false);
    if (window.location.hash === '#/admin') window.location.hash = '#/';
  };

  const serviceRoute = hashRoute.match(/^#\/service\/([^/]+)$/);
  const areaRoute = hashRoute.match(/^#\/area\/([^/]+)$/);
  const pageRoute = hashRoute === '#/works' ? 'works' : hashRoute === '#/reviews-contact' ? 'reviews-contact' : 'home';
  const detailPage = serviceRoute
    ? getServiceLandingPage(serviceRoute[1])
    : areaRoute
      ? getAreaLandingPage(areaRoute[1])
      : undefined;

  if (detailPage) {
    return (
      <LandingDetailPage
        page={detailPage}
        settings={settings}
        onBook={navigateToBooking}
      />
    );
  }

  const headerProps = {
    onOpenBooking: handleOpenBooking,
    onOpenTracker: () => setIsTrackerOpen(true),
    onOpenTroubleshooting: () => setIsTroubleshootingOpen(true),
    settings,
  };

  return (
    <>
      <div className="min-h-screen bg-[#f8fafc] text-[#1e293b]">
        <Header {...headerProps} />
        <main className="min-h-[60vh]">
          {pageRoute === 'home' && (
            <>
              <Hero onOpenBooking={handleOpenBooking} settings={settings} />
              <ServicesSection onSelectService={handleSelectService} onOpenService={openServicePage} />
              <HowItWorksSection />
              <WhyUsSection settings={settings} />
              <ForSaleSection settings={settings} />
              {works.length > 0 && (
                <section id="home-works-preview" className="py-12 sm:py-16 bg-white border-t border-slate-200/80">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                      <div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#d97706]/10 text-[#d97706] text-xs font-black mb-2">
                          من شغل المركز الحقيقي
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-[#123b4a]">أحدث أعمالنا (قبل وبعد)</h2>
                      </div>
                      <a href="#/works" className="inline-flex items-center gap-2 rounded-xl bg-[#123b4a] px-5 py-2.5 text-xs sm:text-sm font-black text-white shadow-sm transition hover:bg-[#174c5d] self-start sm:self-auto">
                        <span>عرض كل الأعمال ({works.length})</span>
                        <ArrowLeft className="h-4 w-4" />
                      </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                      {works.slice(0, 4).map((work) => (
                        <div
                          key={work.id}
                          className="group rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-[#d97706]/50 hover:shadow-lg transition-all flex flex-col"
                        >
                          {work.beforeImage ? (
                            <BeforeAfterSlider
                              beforeImage={work.beforeImage}
                              afterImage={work.image}
                              alt={work.title}
                              className="aspect-[4/3]"
                            />
                          ) : (
                            <a href="#/works" className="block relative aspect-[4/3] overflow-hidden bg-slate-200">
                              <img src={work.image} alt={work.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-[#123b4a]/90 text-white text-[10px] font-black">{work.category}</span>
                            </a>
                          )}
                          <a href="#/works" className="block p-3.5 text-right flex-1">
                            <h3 className="text-sm font-black text-[#123b4a] leading-snug line-clamp-2 group-hover:text-[#d97706] transition-colors">{work.title}</h3>
                            {work.brand && (
                              <p className="text-[11px] font-bold text-slate-500 mt-1">
                                {work.brand}{work.beforeImage ? ' • اسحب للمقارنة' : ''}
                              </p>
                            )}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {pageRoute === 'works' && (
            <WorksGallery works={works} onAddWork={handleAddWork} onDeleteWork={handleDeleteWork} isAdmin={false} onShowToast={showToast} />
          )}

          {pageRoute === 'reviews-contact' && (
            <>
              <ReviewsSection reviews={reviews} onAddReview={handleAddReview} onDeleteReview={handleDeleteReview} isAdmin={false} onShowToast={showToast} />
              <FAQSection />
              <BookingSection initialDevice={selectedDeviceForBooking} initialIssue={selectedIssueForBooking} onShowToast={showToast} onOpenTracker={() => setIsTrackerOpen(true)} onOpenTroubleshooting={() => setIsTroubleshootingOpen(true)} onViewWarrantyCertificate={handleOpenWarrantyCertificate} />
              <ContactSection settings={settings} onOpenArea={openAreaPage} />
            </>
          )}
        </main>
        <Footer settings={settings} />
        <FloatingActions settings={settings} />
      </div>

      {/* Toast Notification Manager */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Admin Dashboard Modal */}
      {isAdminDashboardOpen && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" role="status" aria-live="polite">
              <div className="rounded-2xl bg-white px-6 py-5 text-center shadow-2xl">
                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[#0f3d5e]" aria-hidden="true" />
                <p className="font-bold text-slate-700">جارٍ تحميل لوحة الإدارة...</p>
              </div>
            </div>
          }
        >
          <AdminDashboard
            onClose={closeAdminDashboard}
            onShowToast={showToast}
            onViewWarrantyCertificate={handleOpenWarrantyCertificate}
            settings={settings}
            onSettingsUpdated={(updatedSettings) => setSettings(updatedSettings)}
          />
        </Suspense>
      )}

      {/* Customer Booking Tracker Modal */}
      <BookingTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        onShowToast={showToast}
        onViewWarrantyCertificate={handleOpenWarrantyCertificate}
      />

      {/* Printable Maintenance Warranty Certificate Modal */}
      <WarrantyCertificateModal
        isOpen={isWarrantyModalOpen}
        onClose={() => setIsWarrantyModalOpen(false)}
        booking={selectedWarrantyBooking}
      />

      {/* Quick Troubleshooting & Diagnostics Guide Modal */}
      <TroubleshootingGuideModal
        isOpen={isTroubleshootingOpen}
        onClose={() => setIsTroubleshootingOpen(false)}
        onSelectIssueForBooking={handleSelectDiagnosticIssue}
      />
    </>
  );
}
