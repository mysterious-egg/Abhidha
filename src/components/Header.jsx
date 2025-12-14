import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'MY WORK', href: '#work', internal: false },
    { label: 'ABOUT', href: '/about', internal: true },
    { label: 'CONTACT', href: '/contact', internal: true },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-transparent pointer-events-none" />
        <nav className="flex justify-center items-center px-6 sm:px-8 md:px-12 lg:px-16 py-5 sm:py-6 md:py-7 relative max-w-screen-2xl mx-auto">
          {/* Logo - Absolute Center */}
          <motion.div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          >
            <Link to="/" className="block group">
              <img 
                src="/assets/images/white_Logo.png" 
                alt="Logo" 
                className="h-8 sm:h-9 md:h-10 w-auto filter drop-shadow-sm opacity-90 group-hover:opacity-100 transition-all duration-300"
                style={{ mixBlendMode: 'screen' }}
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation - Right Side */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12 ml-auto">
            {navItems.map((item, index) => (
              item.internal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-white text-[11px] lg:text-xs font-light tracking-[0.15em] uppercase relative group opacity-90 hover:opacity-100"
                  style={{ mixBlendMode: 'screen' }}
                >
                  <motion.span 
                    className="relative block"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
                    whileHover={{ y: -1 }}
                  >
                    {item.label}
                    <motion.span
                      className="absolute -bottom-0.5 left-0 w-full h-[0.5px] bg-white/60 origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.span>
                </Link>
              ) : (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="text-white text-[11px] lg:text-xs font-light tracking-[0.15em] uppercase relative group opacity-90 hover:opacity-100"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
                  whileHover={{ y: -1 }}
                  style={{ mixBlendMode: 'screen' }}
                >
                  <span className="relative">
                    {item.label}
                    <motion.span
                      className="absolute -bottom-0.5 left-0 w-full h-[0.5px] bg-white/60 origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </span>
                </motion.a>
              )
            ))}
          </div>

          {/* Mobile Hamburger */}
          <motion.button
            className="md:hidden relative w-8 h-6 flex flex-col justify-center items-end z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            aria-label="Toggle menu"
          >
            <motion.span
              className="block h-px w-full bg-white mb-1.5 origin-right"
              animate={{
                rotate: mobileMenuOpen ? -45 : 0,
                y: mobileMenuOpen ? 3 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block h-px w-full bg-white mb-1.5"
              animate={{
                opacity: mobileMenuOpen ? 0 : 1,
              }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-px w-full bg-white origin-right"
              animate={{
                rotate: mobileMenuOpen ? 45 : 0,
                y: mobileMenuOpen ? -3 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black z-40 md:hidden flex items-center justify-center"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                item.internal ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="text-white text-2xl font-light tracking-widest uppercase"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <motion.span
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                ) : (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="text-white text-2xl font-light tracking-widest uppercase"
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    {item.label}
                  </motion.a>
                )
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
