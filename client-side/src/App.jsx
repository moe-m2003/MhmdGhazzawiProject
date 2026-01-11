import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Report from './pages/Report'
import Login from './pages/Login'
import Signup from './pages/Signup'
import UserDashboard from './pages/UserDashboard'
import NotFound from './pages/NotFound'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfUse from './pages/TermsOfUse'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import LoadingScreen from './components/LoadingScreen'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import { PopupProvider } from './context/PopupContext'
import { ToastProvider } from './context/ToastContext'
import { AuthProvider } from './context/AuthContext'
import Popup from './components/Popup'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
// Admin Pages
import UsersPage from './pages/Admin/UsersPage'   
import MessagesPage from './pages/Admin/MessagesPage'
import ReportsPage from './pages/Admin/ReportsPage';
import UsersConsumptionPage from './pages/Admin/UsersConsumptionPage';
import DollarRatePage from './pages/Admin/DollarRatePage'
import KWPricePage from './pages/Admin/KWPricePage'
import PaymentsPage from './pages/Admin/PaymentsPage'
import SettingsPage from './pages/Admin/SettingsPage'

function NavbarControl() {
  const location = useLocation();
  if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/dashboard')) return null;
  return <Navbar />;
}
function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/consumption-tracking-and-analytics" element={<Services />} />
        <Route path="/services/payment-and-subscription-management" element={<Services />} />
        <Route path="/services/problem-reporting-and-maintenance" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/report" element={<Report />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="consumption" element={<UsersConsumptionPage />} />
          <Route path="dollar-rate" element={<DollarRatePage />} />
          <Route path="kw-price" element={<KWPricePage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

// Component to conditionally render Footer based on current route
function FooterWithRouteControl() {
  const location = useLocation();
  // Don't render Footer on login, signup, admin pages, or user dashboard
  if (['/login', '/signup'].includes(location.pathname) || 
      location.pathname.startsWith('/admin') || 
      location.pathname.startsWith('/dashboard')) {
    return null;
  }
  
  return <Footer />;
}


function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Hide loading screen after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);
  return (
    <ToastProvider>
      <AuthProvider>
        <PopupProvider>
          <Router>
            <LoadingScreen isLoading={isLoading} />
            <div className={`flex flex-col min-h-screen ${isLoading ? 'hidden' : 'block'}`}>
              <NavbarControl />
              <main className="flex-grow">
                <AnimatedRoutes />
              </main>
              <FooterWithRouteControl />
              <Popup />
            </div>
          </Router>
        </PopupProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;