
import { Link } from 'react-router-dom'
import { Gift, Heart } from 'lucide-react'

const currentYear = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="bg-[#352A2B] text-white pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F16A79] to-[#B85BD5] flex items-center justify-center">
                <Gift size={24} />
              </div>

              <span className="text-2xl font-bold">
                Gift<span className="text-[#F3A4B1]">Galaxy</span>
              </span>
            </Link>

            <p className="text-white/65 max-w-sm leading-7 text-sm">
              Every gift tells a story. Discover meaningful gifts
              and make every special moment unforgettable.
            </p>

            {/* Social Media Links */}
            <div className="flex flex-wrap gap-3 mt-6">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 text-sm hover:bg-[#E96A88] transition-colors"
              >
                Instagram
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 text-sm hover:bg-[#E96A88] transition-colors"
              >
                Pinterest
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 text-sm hover:bg-[#E96A88] transition-colors"
              >
                Facebook
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/65">
              <Link to="/" className="hover:text-[#F3A4B1] transition-colors">
                Home
              </Link>

              <Link to="/recommendations" className="hover:text-[#F3A4B1] transition-colors">
                Explore Gifts
              </Link>

              <Link to="/gift-finder" className="hover:text-[#F3A4B1] transition-colors">
                Gift Finder
              </Link>

              <Link to="/wishlist" className="hover:text-[#F3A4B1] transition-colors">
                Wishlist
              </Link>
            </div>
          </div>

          {/* Discover */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Discover
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/65">
              <Link to="/about" className="hover:text-[#F3A4B1] transition-colors">
                About Us
              </Link>

              <Link to="/contact" className="hover:text-[#F3A4B1] transition-colors">
                Contact Us
              </Link>

              <Link to="/recommendations" className="hover:text-[#F3A4B1] transition-colors">
                Popular Gifts
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/15 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">

          <p>
            © {currentYear} GiftGalaxy. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Made with
            <Heart
              size={13}
              className="text-[#F17A91] fill-[#F17A91]"
            />
            for thoughtful gifting.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
