import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import logoImg from '../assets/foto-selfi.jpeg'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/blog', label: 'Blog' },
  { path: '/resources', label: 'Resources' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { isDark, toggleTheme } = useTheme()

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      isDark
        ? 'bg-dark-bg/80 border-dark-border'
        : 'bg-white/80 border-border'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logoImg} alt="Oswald Tito" className="w-9 h-9 rounded-lg object-cover" />
            <span className={`font-heading font-semibold text-lg hidden sm:block transition-colors ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Oswald Tito
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? isDark
                      ? 'bg-primary/20 text-primary-light'
                      : 'bg-primary/10 text-primary'
                    : isDark
                      ? 'text-dark-text hover:text-dark-text-heading hover:bg-dark-surface'
                      : 'text-text-muted hover:text-text-heading hover:bg-surface-alt'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-dark-text hover:bg-dark-surface'
                  : 'text-text-muted hover:bg-surface-alt'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-dark-text hover:bg-dark-surface'
                  : 'text-text-muted hover:bg-surface-alt'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden border-t transition-colors ${
          isDark ? 'bg-dark-bg border-dark-border' : 'bg-white border-border'
        }`}>
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.path
                    ? isDark
                      ? 'bg-primary/20 text-primary-light'
                      : 'bg-primary/10 text-primary'
                    : isDark
                      ? 'text-dark-text hover:bg-dark-surface'
                      : 'text-text-muted hover:bg-surface-alt'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
