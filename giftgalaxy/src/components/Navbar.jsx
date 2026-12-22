import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Gift, Heart, Menu, X, Sparkles, User, ShieldCheck } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { wishlistCount } = useWishlist()
  const { isAuthenticated, isAdmin, user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore Gifts', path: '/recommendations' },
    { name: 'Gift Finder', path: '/gift-finder' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F2DFD6]/80 bg-[#FFF8F3]/85 py-3 shadow-[0_8px_30px_rgba(95,60,50,0.06)] backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            className="group flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F65C70] to-[#B85BD5] shadow-lg transition-transform duration-300 group-hover:rotate-12">
              <Gift size={22} color="white" />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-[#47302E]">
              Gift<span className="text-[#E46B86]">Galaxy</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-[14px] font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-[#D94F71]'
                      : 'text-[#634C47] hover:text-[#E56B80]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* RIGHT BUTTONS */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#634C47] transition-all hover:bg-white hover:text-[#E45D7A]"
              aria-label={`Wishlist (${wishlistCount} saved)`}
            >
              <Heart size={20} className={wishlistCount > 0 ? 'fill-[#E87989] text-[#E87989]' : ''} />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E45D7A] px-1 text-[10px] font-bold text-white shadow">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to={isAuthenticated ? '/profile' : '/login'}
              className="flex h-10 items-center gap-2 rounded-full bg-white/70 px-3.5 text-sm font-medium text-[#634C47] transition-all hover:bg-white hover:text-[#D94F71]"
              aria-label={isAuthenticated ? 'User Profile' : 'Sign In'}
            >
              <User size={18} />
              <span className="max-w-[90px] truncate text-xs font-semibold">
                {isAuthenticated ? user?.name?.split(' ')[0] : 'Sign In'}
              </span>
            </Link>

            {isAdmin && (
              <Link
                to="/admin"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E6FC] text-[#8E39AC] transition-all hover:bg-[#E9D0F9]"
                aria-label="Admin Panel"
              >
                <ShieldCheck size={18} />
              </Link>
            )}

            <Link
              to="/gift-finder"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F15B70] via-[#E34B9D] to-[#428ED0] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Sparkles size={16} />
              Find Your Gift
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#573D3B] shadow-sm lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="mt-4 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-2 text-sm font-semibold ${
                      isActive ? 'text-[#E45D7A]' : 'text-[#634C47]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-2 text-sm font-semibold text-[#634C47]"
              >
                <span className="flex items-center gap-2">
                  <Heart size={18} />
                  My Wishlist
                </span>
                {wishlistCount > 0 && (
                  <span className="rounded-full bg-[#FDE4EA] px-2.5 py-0.5 text-xs font-bold text-[#D94F71]">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to={isAuthenticated ? '/profile' : '/login'}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 py-2 text-sm font-semibold text-[#634C47]"
              >
                <User size={18} />
                {isAuthenticated ? `Profile (${user?.name?.split(' ')[0]})` : 'Sign In / Register'}
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 py-2 text-sm font-semibold text-[#8E39AC]"
                >
                  <ShieldCheck size={18} />
                  Admin Panel
                </Link>
              )}

              <Link
                to="/gift-finder"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F15B70] to-[#428ED0] py-3 font-semibold text-white"
              >
                <Sparkles size={17} />
                Find Your Gift
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
