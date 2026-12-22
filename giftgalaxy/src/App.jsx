import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { GiftFinderProvider } from './context/GiftFinderContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import Recommendations from './pages/Recommendations'
import GiftFinder from './pages/GiftFinder'
import GiftDetails from './pages/GiftDetails'
import Wishlist from './pages/Wishlist'
import About from './pages/About'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <GiftFinderProvider>
          <BrowserRouter>
            <div className="min-h-screen bg-[#FFF8F3]">
              <CustomCursor />
              <Navbar />
              <PageTransition>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/recommendations" element={<Recommendations />} />
                  <Route path="/gift-finder" element={<GiftFinder />} />
                  <Route path="/gifts/:id" element={<GiftDetails />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/register" element={<Auth />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PageTransition>
              <Footer />
            </div>
          </BrowserRouter>
        </GiftFinderProvider>
      </WishlistProvider>
    </AuthProvider>
  )
}

export default App
