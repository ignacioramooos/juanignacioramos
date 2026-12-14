import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import Index from "./pages/Index";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const ProtectedRoute = lazy(() =>
  import("./components/ProtectedRoute").then((m) => ({ default: m.ProtectedRoute })),
);
const NotFound = lazy(() => import("./pages/NotFound"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const CollegesPage = lazy(() => import("./pages/CollegesPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const SpaceCampAnniversaryPage = lazy(() => import("./pages/SpaceCampAnniversaryPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const DocumentsPage = lazy(() => import("./pages/DocumentsPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const LabPage = lazy(() => import("./pages/LabPage"));
const IdeasPage = lazy(() => import("./pages/IdeasPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const BuyGasPage = lazy(() => import("./pages/BuyGasPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const ResumePrivatePage = lazy(() => import("./pages/ResumePrivatePage"));

const queryClient = new QueryClient();

const isGallerySubdomain = () =>
  typeof window !== "undefined" && window.location.hostname.startsWith("gallery.");

const AnimatedRoutes = () => {
  const location = useLocation();
  const galleryHost = isGallerySubdomain();

  // gallery.juanignacioramos.com → only shows the gallery
  if (galleryHost) {
    return (
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          <Route path="*" element={<PageTransition><GalleryPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Index /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
        <Route path="/resume" element={<PageTransition><ResumePage /></PageTransition>} />
        <Route path="/resume/private" element={<PageTransition><ResumePrivatePage /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><ProjectsPage /></PageTransition>} />
        <Route path="/colleges" element={<PageTransition><CollegesPage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/blog/space-camp-un-ano" element={<PageTransition><SpaceCampAnniversaryPage /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogPostPage /></PageTransition>} />
        <Route path="/documents" element={<PageTransition><DocumentsPage /></PageTransition>} />
        <Route path="/services" element={<PageTransition><ServicesPage /></PageTransition>} />
        <Route path="/services/:slug" element={<PageTransition><ServiceDetailPage /></PageTransition>} />
        <Route path="/lab" element={<PageTransition><LabPage /></PageTransition>} />
        <Route path="/ideas" element={<PageTransition><IdeasPage /></PageTransition>} />
        <Route path="/buygas" element={<PageTransition><BuyGasPage /></PageTransition>} />
        <Route path="/buygas/:amount" element={<PageTransition><BuyGasPage /></PageTransition>} />
        {/* Gallery is only accessible via gallery.juanignacioramos.com */}
        <Route path="/gallery" element={<Navigate to="/" replace />} />
        <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const galleryHost = isGallerySubdomain();
  return (
    <ThemeProvider>
      <LanguageProvider>
        {!galleryHost && <StarfieldBackground />}
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <MotionConfig reducedMotion="user">
                <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
                  <AnimatedRoutes />
                </Suspense>
              </MotionConfig>
              {!galleryHost && <MobileBottomNav />}
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
