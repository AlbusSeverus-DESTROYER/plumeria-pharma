import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/products', label: 'Products' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#dcf8ee]/80 backdrop-blur-lg border-b border-emerald-900/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Small Rounded Logo + Two-Line Company Name */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-white border-2 border-[#059669] shadow-sm flex items-center justify-center p-1.5">
            <img
              src="/images/logo.png"
              alt="Plumeria Pharmaceutical Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-[#0f172a]">
              Plumeria
            </span>
            <span className="block text-[10px] font-bold tracking-[0.2em] text-[#059669] uppercase">
              Pharmaceutical Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10 mx-auto pr-8">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#059669]'
                      : 'text-slate-700 hover:text-[#059669]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#0f172a] p-1.5 rounded-lg hover:bg-white/60"
          aria-label="Toggle Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white/95 backdrop-blur-lg border-t border-emerald-900/10 px-6 py-4 space-y-3 shadow-lg">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block text-[15px] font-medium py-1 ${
                    isActive ? 'text-[#059669]' : 'text-slate-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}