
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isMarathi = window.location.pathname.startsWith('/mr');
  const homePath = isMarathi ? '/mr' : '/';

  const links = isMarathi
    ? [
        { name: 'मुख्यपृष्ठ', href: '/mr#home' },
        { name: 'आमच्याबद्दल', href: '/mr#foundation' },
        { name: 'आमचे तत्त्वज्ञान', href: '/mr#philosophy' },
        { name: 'बुद्धांचे विचार', href: '/mr#teaching' },
        { name: 'डॉ. बाबासाहेब आंबेडकर', href: '/mr#teaching' },
        { name: 'उपक्रम', href: '/mr#our-work' },
        { name: 'संपर्क', href: '/mr#contact' },
      ]
    : [
        { name: 'Home', href: '/#home' },
        { name: 'About Us', href: '/#foundation' },
        { name: 'Our Philosophy', href: '/#philosophy' },
        { name: 'Buddha Teachings', href: '/#teaching' },
        { name: 'Dr. B. R. Ambedkar', href: '/ambedkar' },
        { name: 'Activities', href: '/#our-work' },
        { name: 'Contact', href: '/#contact' },
      ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const switchLanguage = () => {
    const isAmbedkarPage = window.location.pathname.endsWith('/ambedkar');
    window.location.href = isMarathi
      ? (isAmbedkarPage ? '/ambedkar' : '/')
      : (isAmbedkarPage ? '/mr#teaching' : '/mr');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed left-0 top-0 z-[100] w-full border-b border-[#344D68]/10 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F8F6EF]/95 py-3 shadow-sm backdrop-blur-xl'
            : 'bg-[#F8F6EF]/90 py-5 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-10">

          {/* LOGO */}
          <a
            href={homePath}
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C49C] bg-[#344D68] text-[#F8F6EF] transition-transform duration-300 group-hover:rotate-12">
              <span className="text-2xl">☸</span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-[0.13em] text-[#344D68] md:text-xl">
                EK MAHANAYAK
              </span>
              <span className="text-[9px] font-medium tracking-[0.36em] text-[#A98755]">
                FOUNDATION
              </span>
            </div>
          </a>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center gap-5">

            {/* LANGUAGE SWITCHER */}
            <button
              onClick={switchLanguage}
              className="flex items-center gap-2 text-sm font-medium text-[#344D68] transition-colors hover:text-[#A98755]"
              aria-label="Switch language"
            >
              <Globe size={17} strokeWidth={1.6} />
              <span>{isMarathi ? 'मराठी' : 'EN'}</span>
            </button>

            {/* HAMBURGER - ALL SCREEN SIZES */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#344D68]/20 text-[#344D68] transition-all duration-300 hover:bg-[#344D68] hover:text-white"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* FULL SCREEN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex min-h-screen flex-col justify-center overflow-y-auto bg-[#344D68] px-8 pb-12 pt-28 text-[#F8F6EF] md:px-20"
          >
            <div className="mx-auto w-full max-w-[1200px]">

              <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.4em] text-[#D8C49C]">
                {isMarathi ? 'एक महानायक फाउंडेशन' : 'EK MAHANAYAK FOUNDATION'}
              </p>

              <nav className="flex flex-col">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                    }}
                    className="group flex items-center justify-between border-b border-white/15 py-3 text-2xl font-light transition-colors hover:text-[#D8C49C] md:py-4 md:text-4xl"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={22}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-10 flex items-center justify-between text-xs tracking-wider text-white/50">
                <span>{isMarathi ? 'प्रज्ञा · समता · मानवता' : 'WISDOM · EQUALITY · HUMANITY'}</span>
                <span>{isMarathi ? 'एक महानायक फाउंडेशन' : 'EK MAHANAYAK FOUNDATION'}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
