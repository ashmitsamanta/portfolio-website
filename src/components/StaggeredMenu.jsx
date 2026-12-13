import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const DESKTOP_MIN_WIDTH = 1024;

export const StaggeredMenu = ({
  position = 'right',
  colors = ['#1A1A1A', '#FF5C3D'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  brandName = 'ASHMIT SAMANTA',
  activeId,
  onSelect,
  visible = true,
  menuButtonColor = '#F2EFE9',
  openMenuButtonColor = '#F2EFE9',
  changeMenuColorOnOpen = false,
  accentColor = '#FF5C3D',
  isFixed = true,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}) => {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);

  const plusHRef = useRef(null);
  const plusVRef = useRef(null);
  const iconRef = useRef(null);

  const textInnerRef = useRef(null);
  const textWrapRef = useRef(null);
  const [textLines, setTextLines] = useState(['Menu']);

  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const spinTweenRef = useRef(null);
  const textCycleAnimRef = useRef(null);
  const textPendingAnimRef = useRef(null);
  const colorTweenRef = useRef(null);
  const itemEntranceTweenRef = useRef(null);

  const toggleBtnRef = useRef(null);

  const getPrefersReducedMotion = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const killMenuTweens = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    closeTweenRef.current?.kill();
    closeTweenRef.current = null;
    itemEntranceTweenRef.current?.kill();
    itemEntranceTweenRef.current = null;
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;

      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      let preLayers = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer'));
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      const reduced = getPrefersReducedMotion();

      if (reduced) {
        gsap.set(panel, { xPercent: 0, opacity: 0, visibility: 'hidden' });
        gsap.set(preLayers, { xPercent: 0, opacity: 0, visibility: 'hidden' });
      } else {
        gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1, visibility: 'hidden' });
      }
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1, visibility: 'hidden' });
      }
      panel.inert = true;

      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });

      gsap.set(textInner, { yPercent: 0 });

      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });

    return () => {
      ctx.revert();
      killMenuTweens();
      spinTweenRef.current?.kill();
      textCycleAnimRef.current?.kill();
      colorTweenRef.current?.kill();
    };
  }, [menuButtonColor, position, getPrefersReducedMotion, killMenuTweens]);

  // Keep panel `inert` synced with `open` state immediately
  useEffect(() => {
    const panel = panelRef.current;
    if (panel) {
      panel.inert = !open;
    }
  }, [open]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    const preContainer = preLayersRef.current;
    if (!panel) return null;

    killMenuTweens();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
    const numberEls = Array.from(
      panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
    );
    const socialTitle = panel.querySelector('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

    panel.inert = false;

    if (getPrefersReducedMotion()) {
      gsap.set(panel, { xPercent: 0, visibility: 'visible', opacity: 0 });
      if (preContainer) gsap.set(preContainer, { visibility: 'hidden' });
      if (layers.length) gsap.set(layers, { visibility: 'hidden', opacity: 0 });
      if (itemEls.length) gsap.set(itemEls, { yPercent: 0, rotate: 0 });
      if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 1 });
      if (socialTitle) gsap.set(socialTitle, { opacity: 1 });
      if (socialLinks.length) gsap.set(socialLinks, { y: 0, opacity: 1 });

      const tl = gsap.timeline({ paused: true });
      tl.to(panel, { opacity: 1, duration: 0.12, ease: 'none' });
      openTlRef.current = tl;
      return tl;
    }

    const offscreen = position === 'left' ? -100 : 100;
    const layerStates = layers.map((el) => ({ el, start: offscreen }));
    const panelStart = offscreen;

    gsap.set([panel, ...layers], { visibility: 'visible', opacity: 1 });
    if (preContainer) gsap.set(preContainer, { visibility: 'visible' });

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStartRatio = 0.15;
      const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;

      tl.to(
        itemEls,
        { yPercent: 0, rotate: 0, duration: 1, ease: 'power4.out', stagger: { each: 0.1, from: 'start' } },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          { duration: 0.6, ease: 'power2.out', '--sm-num-opacity': 1, stagger: { each: 0.08, from: 'start' } },
          itemsStart + 0.1
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;

      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position, getPrefersReducedMotion, killMenuTweens]);

  const playOpen = useCallback(() => {
    const tl = buildOpenTimeline();
    if (tl) {
      tl.play(0);
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    killMenuTweens();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    const preContainer = preLayersRef.current;
    if (!panel) return;

    panel.inert = true;

    const resetHiddenContent = () => {
      const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
      const numberEls = Array.from(
        panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
      );
      const socialTitle = panel.querySelector('.sm-socials-title');
      const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

      gsap.set(panel, { visibility: 'hidden' });
      gsap.set(layers, { visibility: 'hidden' });
      if (preContainer) gsap.set(preContainer, { visibility: 'hidden' });

      if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
      if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 });
      if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
      if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
    };

    if (getPrefersReducedMotion()) {
      gsap.set(layers, { opacity: 0, visibility: 'hidden' });
      if (preContainer) gsap.set(preContainer, { visibility: 'hidden' });
      closeTweenRef.current = gsap.to(panel, {
        opacity: 0,
        duration: 0.1,
        ease: 'none',
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(panel, { xPercent: 0, opacity: 0 });
          resetHiddenContent();
        }
      });
      return;
    }

    const all = [...layers, panel];
    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: resetHiddenContent
    });
  }, [position, getPrefersReducedMotion, killMenuTweens]);

  const animateIcon = useCallback((opening) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    spinTweenRef.current?.kill();

    if (getPrefersReducedMotion()) {
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(h, { rotate: opening ? 45 : 0 });
      gsap.set(v, { rotate: opening ? -45 : 90 });
      return;
    }

    if (opening) {
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(h, { rotate: 45, duration: 0.5 }, 0)
        .to(v, { rotate: -45, duration: 0.5 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h, { rotate: 0, duration: 0.35 }, 0)
        .to(v, { rotate: 90, duration: 0.35 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, [getPrefersReducedMotion]);

  const animateColor = useCallback(
    (opening) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen && !getPrefersReducedMotion()) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
      } else {
        const targetColor = changeMenuColorOnOpen && opening ? openMenuButtonColor : menuButtonColor;
        gsap.set(btn, { color: targetColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen, getPrefersReducedMotion]
  );

  useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  // Run pending label cycle right after React renders new textLines
  useLayoutEffect(() => {
    const pending = textPendingAnimRef.current;
    const inner = textInnerRef.current;
    if (!pending || !inner) return;
    textPendingAnimRef.current = null;

    textCycleAnimRef.current?.kill();
    const { targetLabel, lineCount } = pending;

    if (lineCount <= 1 || getPrefersReducedMotion()) {
      gsap.set(inner, { yPercent: 0 });
      return;
    }

    gsap.set(inner, { yPercent: 0 });
    const finalShift = ((lineCount - 1) / lineCount) * 100;
    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + lineCount * 0.07,
      ease: 'power4.out',
      onComplete: () => {
        setTextLines([targetLabel]);
        gsap.set(inner, { yPercent: 0 });
      }
    });
  }, [textLines, getPrefersReducedMotion]);

  const animateText = useCallback((opening) => {
    const inner = textInnerRef.current;
    if (!inner) return;

    textCycleAnimRef.current?.kill();
    const targetLabel = opening ? 'Close' : 'Menu';

    if (getPrefersReducedMotion()) {
      textPendingAnimRef.current = null;
      setTextLines([targetLabel]);
      gsap.set(inner, { yPercent: 0 });
      return;
    }

    const currentLabel = opening ? 'Menu' : 'Close';
    const cycles = 3;

    const seq = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === 'Menu' ? 'Close' : 'Menu';
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);

    textPendingAnimRef.current = { targetLabel, lineCount: seq.length };
    setTextLines(seq);
  }, [getPrefersReducedMotion]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateText(false);
    }
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  // Background scroll lock (StrictMode safe, preserves prior overflow e.g. preloader)
  useEffect(() => {
    if (!open) return;
    let restoreOverflow = document.body.style.overflow;
    let syncing = false;

    const applyLock = () => {
      syncing = true;
      document.body.style.overflow = 'hidden';
      syncing = false;
    };

    applyLock();

    const observer =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            if (syncing) return;
            const current = document.body.style.overflow;
            if (current !== 'hidden') {
              // e.g. PreloaderWordmark finished and cleared its own overflow lock while menu is open
              restoreOverflow = current;
              applyLock();
            }
          })
        : null;

    observer?.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      observer?.disconnect();
      document.body.style.overflow = restoreOverflow;
    };
  }, [open]);

  // Move focus to first focusable link on open; handle Escape and Tab/Shift+Tab trap
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');

    const rafId = requestAnimationFrame(() => {
      const focusable = getFocusable();
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        toggleBtnRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!panel.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus({ preventScroll: true });
          return;
        }

        if (event.shiftKey) {
          if (active === first) {
            event.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else if (active === last) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, closeMenu]);

  // Click/tap away closes menu
  useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);

  // Auto-close when viewport reaches desktop breakpoint or on hashchange
  useEffect(() => {
    if (!open) return;

    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_MIN_WIDTH) {
        closeMenu();
      }
    };

    const handleHashChange = () => {
      closeMenu();
    };

    const mql = window.matchMedia ? window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`) : null;
    const handleMediaChange = (e) => {
      if (e.matches) closeMenu();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    if (mql?.addEventListener) {
      mql.addEventListener('change', handleMediaChange);
    } else if (mql?.addListener) {
      mql.addListener(handleMediaChange);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('hashchange', handleHashChange);
      if (mql?.removeEventListener) {
        mql.removeEventListener('change', handleMediaChange);
      } else if (mql?.removeListener) {
        mql.removeListener(handleMediaChange);
      }
    };
  }, [open, closeMenu]);

  return (
    <div
      className={`sm-scope pointer-events-none z-40 ${isFixed ? 'fixed inset-0 h-[100dvh] overflow-hidden' : 'w-full h-full'} ${className || ''}`}
    >
      <div
        className="staggered-menu-wrapper pointer-events-none relative w-full h-full z-40"
        style={accentColor ? { '--sm-accent': accentColor } : undefined}
        data-position={position}
        data-open={open || undefined}
      >
        <div
          ref={preLayersRef}
          className="sm-prelayers absolute top-0 right-0 bottom-0 pointer-events-none z-[5]"
          aria-hidden="true"
        >
          {(() => {
            const raw = colors && colors.length ? colors.slice(0, 4) : ['#1A1A1A', '#FF5C3D'];
            let arr = [...raw];
            if (arr.length >= 3) {
              const mid = Math.floor(arr.length / 2);
              arr.splice(mid, 1);
            }
            return arr.map((c, i) => (
              <div
                key={i}
                className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0 pointer-events-none"
                style={{ background: c }}
              />
            ));
          })()}
        </div>

        <header
          className="staggered-menu-header absolute top-0 left-0 w-full bg-transparent pointer-events-none z-20"
          aria-label="Main navigation header"
          aria-hidden={!visible || undefined}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -16px, 0)',
            transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 pointer-events-none">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                if (!visible) return;
                closeMenu();
                onSelect?.('home');
              }}
              tabIndex={visible ? undefined : -1}
              className={`sm-logo ${visible ? 'pointer-events-auto' : 'pointer-events-none'} font-black tracking-tight text-sm sm:text-base uppercase text-white hover:opacity-80 transition-opacity text-left whitespace-nowrap flex items-center shrink-0 select-none no-underline`}
            >
              {brandName}
            </a>

            <button
              ref={toggleBtnRef}
              className={`sm-toggle ${visible ? 'pointer-events-auto' : 'pointer-events-none'} relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-transparent font-mono text-xs uppercase tracking-normal text-[#F2EFE9] cursor-pointer leading-4 overflow-visible`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              tabIndex={visible ? undefined : -1}
              disabled={!visible}
              onClick={toggleMenu}
              type="button"
            >
              <span
                ref={textWrapRef}
                className="sm-toggle-textWrap relative inline-block h-4 overflow-hidden whitespace-nowrap w-[var(--sm-toggle-width,auto)] min-w-[var(--sm-toggle-width,auto)]"
                aria-hidden="true"
              >
                <span ref={textInnerRef} className="sm-toggle-textInner flex flex-col leading-4">
                  {textLines.map((l, i) => (
                    <span className="sm-toggle-line block h-4 leading-4 uppercase" key={i}>
                      {l}
                    </span>
                  ))}
                </span>
              </span>

              <span
                ref={iconRef}
                className="sm-icon relative w-[11px] h-[11px] shrink-0 inline-flex items-center justify-center [will-change:transform]"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[1.5px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
                <span
                  ref={plusVRef}
                  className="sm-icon-line sm-icon-line-v absolute left-1/2 top-1/2 w-full h-[1.5px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
              </span>
            </button>
          </div>
        </header>

        {open && closeOnClickAway && (
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/50 pointer-events-auto z-[1]"
            onClick={closeMenu}
          />
        )}

        <aside
          id="staggered-menu-panel"
          ref={panelRef}
          className={`staggered-menu-panel absolute top-0 right-0 h-full bg-[#0B0B0B] flex flex-col px-4 sm:px-8 pt-24 pb-8 overflow-y-auto overscroll-contain z-10 ${
            open ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          aria-hidden={!open}
        >
          <div className="sm-panel-inner flex-1 flex flex-col gap-5">
            <ul
              className="sm-panel-list list-none m-0 p-0 flex flex-col gap-3"
              role="list"
              data-numbering={displayItemNumbering || undefined}
            >
              {items && items.length ? (
                items.map((it, idx) => {
                  const isActive = activeId === it.id;
                  return (
                    <li className="sm-panel-itemWrap relative overflow-hidden leading-none" key={it.id || it.label + idx}>
                      <a
                        className={`sm-panel-item relative font-semibold text-[clamp(2.25rem,12vw,4rem)] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em] ${
                          isActive ? 'is-active' : 'text-[#F2EFE9]'
                        }`}
                        href={it.link}
                        aria-label={it.ariaLabel}
                        aria-current={isActive ? 'location' : undefined}
                        data-index={idx + 1}
                        onClick={(e) => {
                          e.preventDefault();
                          closeMenu();
                          onSelect?.(it.id);
                        }}
                      >
                        <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                          {it.label}
                        </span>
                      </a>
                    </li>
                  );
                })
              ) : (
                <li className="sm-panel-itemWrap relative overflow-hidden leading-none" aria-hidden="true">
                  <span className="sm-panel-item relative text-[#F2EFE9] font-semibold text-[clamp(2.25rem,12vw,4rem)] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em]">
                    <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                      No items
                    </span>
                  </span>
                </li>
              )}
            </ul>

            {displaySocials && socialItems && socialItems.length > 0 && (
              <div className="sm-socials mt-auto pt-8 flex flex-col gap-3" aria-label="Social links">
                <h3 className="sm-socials-title m-0 font-mono text-xs uppercase tracking-widest text-[#8A8A8A]">Socials</h3>
                <ul
                  className="sm-socials-list list-none m-0 p-0 flex flex-row items-center gap-5 flex-wrap"
                  role="list"
                >
                  {socialItems.map((s, i) => (
                    <li key={s.label + i} className="sm-socials-item">
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-socials-link text-base font-medium text-[#F2EFE9] no-underline relative inline-block py-[2px] transition-[color,opacity] duration-300 ease-linear"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      <style>{`
.sm-scope .sm-toggle:focus-visible { outline: 2px solid rgba(242, 239, 233, 0.7); outline-offset: 4px; }
.sm-scope .staggered-menu-panel { width: min(88vw, 520px); overscroll-behavior: contain; }
.sm-scope [data-position='left'] .staggered-menu-panel { right: auto; left: 0; }
.sm-scope .sm-prelayers { width: min(88vw, 520px); }
.sm-scope [data-position='left'] .sm-prelayers { right: auto; left: 0; }
.sm-scope .sm-socials-list .sm-socials-link { opacity: 1; transition: opacity 0.3s ease, color 0.3s ease; }
.sm-scope .sm-socials-list:hover .sm-socials-link:not(:hover) { opacity: 0.35; }
.sm-scope .sm-socials-list:focus-within .sm-socials-link:not(:focus-visible) { opacity: 0.35; }
.sm-scope .sm-socials-list .sm-socials-link:hover,
.sm-scope .sm-socials-list .sm-socials-link:focus-visible { opacity: 1; color: var(--sm-accent, #FF5C3D); }
.sm-scope .sm-socials-link:focus-visible { outline: 2px solid var(--sm-accent, #FF5C3D); outline-offset: 3px; }
.sm-scope .sm-panel-item.is-active,
.sm-scope .sm-panel-item:hover,
.sm-scope .sm-panel-item:focus-visible { color: var(--sm-accent, #FF5C3D); }
.sm-scope .sm-panel-item:focus-visible { outline: 2px solid var(--sm-accent, #FF5C3D); outline-offset: 4px; border-radius: 4px; }
.sm-scope .sm-panel-list[data-numbering] { counter-reset: smItem; }
.sm-scope .sm-panel-list[data-numbering] .sm-panel-item::after { counter-increment: smItem; content: counter(smItem, decimal-leading-zero); position: absolute; top: 0.1em; right: 0.35em; font-size: clamp(12px, 3.5vw, 18px); font-weight: 400; color: var(--sm-accent, #FF5C3D); letter-spacing: 0; pointer-events: none; user-select: none; opacity: var(--sm-num-opacity, 0); }
@media (max-width: 640px) { .sm-scope .staggered-menu-panel { width: 100%; left: 0; right: 0; } .sm-scope .sm-prelayers { width: 100%; } }
      `}</style>
    </div>
  );
};

export default StaggeredMenu;
