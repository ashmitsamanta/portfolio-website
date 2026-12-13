import React, { useState, useEffect } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio.config';
import ScrollProgress from './ScrollProgress';
import StaggeredMenu from './StaggeredMenu';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'service', label: 'SERVICE' },
  { id: 'project', label: 'PROJECT' },
  { id: 'contact', label: 'CONTACT' }
];

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'HOME', link: '#home', ariaLabel: 'Go to Home section' },
  { id: 'about', label: 'ABOUT', link: '#about', ariaLabel: 'Go to About section' },
  { id: 'service', label: 'SERVICE', link: '#service', ariaLabel: 'Go to Services section' },
  { id: 'project', label: 'PROJECT', link: '#project', ariaLabel: 'Go to Projects section' },
  { id: 'game', label: 'ARCADE', link: '#game', ariaLabel: 'Go to Arcade section' },
  { id: 'contact', label: 'CONTACT', link: '#contact', ariaLabel: 'Go to Contact section' }
];

const SOCIAL_ITEMS = [
  { label: 'Instagram', link: 'https://www.instagram.com/ashmit_07s' },
  { label: 'GitHub', link: 'https://github.com/ashmitsamanta' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/ashmit-samanta/' }
];

export default function Navbar({
  config = PORTFOLIO_CONFIG,
  activeNav = 'home',
  scrollToSection,
  heroControlsVisible = true
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for navbar transparency transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    if (scrollToSection) {
      scrollToSection(id);
    }
    setMobileMenuOpen(false);
  };

  // Fixed Top Navigation Bar (Transparent at top, smooth backdrop when scrolled)
  return (
    <>
      <header
        style={{
          opacity: heroControlsVisible ? 1 : 0,
          pointerEvents: heroControlsVisible ? 'auto' : 'none',
          transform: heroControlsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -16px, 0)',
          transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), background-color 300ms ease, border-color 300ms ease, backdrop-filter 300ms ease'
        }}
        className={`fixed top-0 left-0 w-full z-40 ${
          scrolled || mobileMenuOpen
            ? 'bg-black/70 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="hidden lg:flex font-black tracking-tight text-sm sm:text-base uppercase text-white hover:opacity-80 transition-opacity text-left whitespace-nowrap items-center shrink-0"
          >
            {config.personal.name}
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id || (item.id === 'project' && activeNav === 'game');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-mono text-[11px] tracking-[0.18em] uppercase transition-colors pb-1 ${
                    isActive
                      ? 'text-white font-bold border-b border-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {false && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden px-3 py-1.5 rounded-full border border-white/15 font-mono text-xs uppercase"
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          )}
        </div>

        {false && mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0A0A] border-b border-white/10 px-4 py-3 flex flex-wrap gap-2">
            {MOBILE_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs uppercase text-neutral-200"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <ScrollProgress />
      </header>

      <StaggeredMenu
        className="lg:hidden"
        position="right"
        items={MOBILE_NAV_ITEMS}
        socialItems={SOCIAL_ITEMS}
        displaySocials
        displayItemNumbering
        accentColor={config.accentColor || '#FF5C3D'}
        colors={['#1A1A1A', config.accentColor || '#FF5C3D']}
        brandName={config.personal.name}
        activeId={activeNav}
        onSelect={handleNavClick}
        visible={heroControlsVisible}
        closeOnClickAway
      />
    </>
  );
}
