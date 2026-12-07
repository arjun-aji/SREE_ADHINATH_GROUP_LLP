import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

function isLowTierDevice(): boolean {
  if (document.documentElement.classList.contains('tier-low')) {
    return true;
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet = Boolean(
    nav.connection?.effectiveType && /(^|-)2g$|3g/.test(nav.connection.effectiveType)
  );

  return lowCores || lowMem || saveData || slowNet;
}

function finalizeReveal(elements: gsap.TweenTarget) {
  const list = gsap.utils.toArray<HTMLElement>(elements);
  for (const el of list) {
    el.classList.add('is-revealed');
  }
  gsap.set(list, { clearProps: 'transform,opacity,willChange' });
}

function setActiveNav(sectionId: string) {
  document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
    const isActive = link.dataset.navLink === sectionId;
    link.classList.toggle('nav-link--active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]').forEach((link) => {
    const isActive = link.dataset.mobileNavLink === sectionId;
    link.classList.toggle('mobile-nav-link--active', isActive);
  });
}

export function initAnimations(): () => void {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(500, 33);
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }

  // Active nav tracking across the 6 scrollable pages (navigational state, always active)
  const navTriggers: ScrollTrigger[] = [];
  document.querySelectorAll<HTMLElement>('[data-page-section]').forEach((section) => {
    const sectionId = section.dataset.pageSection;
    if (!sectionId) return;

    navTriggers.push(
      ScrollTrigger.create({
        trigger: section,
        start: 'top 48%',
        end: 'bottom 48%',
        onEnter: () => setActiveNav(sectionId),
        onEnterBack: () => setActiveNav(sectionId),
      })
    );
  });

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lowTier = isLowTierDevice();
    const yDist = lowTier ? 16 : 30;
    const cardDuration = lowTier ? 0.5 : 0.7;
    const heroDuration = lowTier ? 0.55 : 0.8;
    const textDuration = lowTier ? 0.5 : 0.75;
    const batchStagger = lowTier ? 0.06 : 0.1;

    let floatTween: gsap.core.Tween | null = null;
    let wingObserver: IntersectionObserver | null = null;
    let onVisibilityChange: (() => void) | null = null;
    let preloaderCancelled = false;

    const ctx = gsap.context(() => {
      // 1. Page 1 Hero Entrance (launched right as preloader dismisses)
      const runHeroEntrance = () => {
        const heroLines = gsap.utils.toArray<HTMLElement>('[data-anim="hero-line"]');
        const heroFades = gsap.utils.toArray<HTMLElement>('[data-anim="hero-fade"]');
        const lagoonEl = document.querySelector<HTMLElement>('[data-anim="hero-lagoon"]');
        const wingEl = document.querySelector<HTMLElement>('[data-anim="hero-wing"]');

        if (heroLines.length) {
          gsap.set(heroLines, { willChange: 'transform, opacity' });
          gsap.fromTo(
            heroLines,
            { y: yDist, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: heroDuration,
              stagger: lowTier ? 0.08 : 0.12,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(heroLines),
            }
          );
        }

        if (heroFades.length) {
          gsap.set(heroFades, { willChange: 'transform, opacity' });
          gsap.fromTo(
            heroFades,
            { y: lowTier ? 14 : 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: lowTier ? 0.45 : 0.65,
              stagger: lowTier ? 0.07 : 0.11,
              delay: lowTier ? 0.12 : 0.2,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(heroFades),
            }
          );
        }

        if (lagoonEl) {
          gsap.set(lagoonEl, { willChange: 'transform, opacity' });
          gsap.fromTo(
            lagoonEl,
            { x: lowTier ? 18 : 32, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: heroDuration,
              delay: lowTier ? 0.06 : 0.1,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(lagoonEl),
            }
          );
        }

        if (wingEl) {
          gsap.set(wingEl, { willChange: 'transform, opacity' });
          gsap.fromTo(
            wingEl,
            { scale: 0.9, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: lowTier ? 0.5 : 0.7,
              delay: lowTier ? 0.16 : 0.28,
              ease: 'back.out(1.4)',
              onComplete: () => {
                finalizeReveal(wingEl);

                if (!lowTier) {
                  let isInView = true;

                  const syncFloatState = () => {
                    if (!floatTween) return;
                    if (document.hidden || !isInView) {
                      floatTween.pause();
                      wingEl.style.willChange = 'auto';
                    } else {
                      wingEl.style.willChange = 'transform';
                      floatTween.resume();
                    }
                  };

                  wingEl.style.willChange = 'transform';
                  floatTween = gsap.fromTo(
                    wingEl,
                    { y: -4 },
                    {
                      y: 5,
                      duration: 3.4,
                      ease: 'sine.inOut',
                      repeat: -1,
                      yoyo: true,
                    }
                  );

                  if ('IntersectionObserver' in window) {
                    wingObserver = new IntersectionObserver(
                      (entries) => {
                        isInView = entries[0]?.isIntersecting ?? true;
                        syncFloatState();
                      },
                      { threshold: 0.05 }
                    );
                    wingObserver.observe(wingEl);
                  }

                  onVisibilityChange = () => syncFloatState();
                  document.addEventListener('visibilitychange', onVisibilityChange);
                }
              },
            }
          );
        }
      };

      // Preloader sequence using SA monogram crest
      const preloaderEl = document.querySelector<HTMLElement>('[data-preloader]');
      if (preloaderEl && document.documentElement.classList.contains('has-preloader')) {
        const crestEl = preloaderEl.querySelector<HTMLElement>('[data-preloader-crest]');
        const textEl = preloaderEl.querySelector<HTMLElement>('[data-preloader-text]');
        const barEl = preloaderEl.querySelector<HTMLElement>('[data-preloader-bar]');

        const barDuration = lowTier ? 0.45 : 0.7;

        if (crestEl) {
          gsap.fromTo(
            crestEl,
            { scale: 0.88, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.5)' }
          );
        }

        if (textEl) {
          gsap.fromTo(
            textEl,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, delay: 0.08, ease: 'power3.out' }
          );
        }

        const barReady = new Promise<void>((resolve) => {
          if (!barEl) {
            setTimeout(resolve, barDuration * 1000);
            return;
          }
          gsap.to(barEl, {
            scaleX: 1,
            duration: barDuration,
            ease: 'power2.inOut',
            onComplete: () => resolve(),
          });
        });

        const pageReady =
          document.readyState === 'complete'
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                window.addEventListener('load', () => resolve(), { once: true });
              });

        const fontsReady =
          'fonts' in document
            ? document.fonts.ready.then(() => undefined).catch(() => undefined)
            : Promise.resolve();

        const failsafe = new Promise<void>((resolve) => setTimeout(resolve, 1600));

        Promise.race([Promise.all([barReady, pageReady, fontsReady]), failsafe]).then(() => {
          if (preloaderCancelled) return;

          if (crestEl) {
            gsap.to(crestEl, {
              scale: 0.94,
              duration: lowTier ? 0.3 : 0.42,
              ease: 'power2.in',
            });
          }

          gsap.to(preloaderEl, {
            opacity: 0,
            yPercent: lowTier ? 0 : -4,
            duration: lowTier ? 0.35 : 0.5,
            ease: 'power3.inOut',
            onStart: () => {
              runHeroEntrance();
            },
            onComplete: () => {
              document.documentElement.classList.remove('has-preloader');
              preloaderEl.remove();
              ScrollTrigger.refresh();
            },
          });
        });
      } else {
        document.documentElement.classList.remove('has-preloader');
        runHeroEntrance();
      }

      // 2. Scroll-Triggered Masked Heading Line Animations (Pages 2–6)
      ScrollTrigger.batch('[data-anim="text-line"]', {
        once: true,
        start: 'top 90%',
        onEnter: (batch) => {
          const lines = batch as HTMLElement[];
          gsap.set(lines, { willChange: 'transform, opacity' });
          gsap.fromTo(
            lines,
            { y: yDist, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: textDuration,
              stagger: lowTier ? 0.07 : 0.11,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(lines),
            }
          );
        },
      });

      // 3. Scroll-Triggered Body Copy & CTA Text Reveals (Pages 2–6)
      ScrollTrigger.batch('[data-anim="text-fade"]', {
        once: true,
        start: 'top 90%',
        onEnter: (batch) => {
          const items = batch as HTMLElement[];
          gsap.set(items, { willChange: 'transform, opacity' });
          gsap.fromTo(
            items,
            { y: lowTier ? 14 : 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: lowTier ? 0.45 : 0.65,
              stagger: lowTier ? 0.07 : 0.11,
              delay: lowTier ? 0.08 : 0.12,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(items),
            }
          );
        },
      });

      // 4. Section Photos Reveal (Tours Deck, Forex Passport & About Plane Wing)
      ScrollTrigger.batch('[data-anim="photo"]', {
        once: true,
        start: 'top 88%',
        onEnter: (batch) => {
          const photos = batch as HTMLElement[];
          gsap.set(photos, { willChange: 'transform, opacity' });
          gsap.fromTo(
            photos,
            { scale: 0.96, y: lowTier ? 12 : 20, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: cardDuration,
              stagger: batchStagger,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(photos),
            }
          );
        },
      });

      // 5. Cards & Feature Rows Batch Reveal + Icon Tile Pop
      ScrollTrigger.batch('[data-anim="card"]', {
        once: true,
        start: 'top 92%',
        onEnter: (batch) => {
          const cards = batch as HTMLElement[];
          gsap.set(cards, { willChange: 'transform, opacity' });
          gsap.fromTo(
            cards,
            { y: yDist, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: cardDuration,
              stagger: batchStagger,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(cards),
            }
          );

          cards.forEach((card, index) => {
            const tiles = Array.from(
              card.querySelectorAll<HTMLElement>('[data-anim="tile"]')
            ).filter((tile) => !tile.closest('[data-anim="enquiry-row"]'));

            if (tiles.length) {
              gsap.set(tiles, { willChange: 'transform, opacity' });
              gsap.fromTo(
                tiles,
                { scale: 0.85, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: lowTier ? 0.38 : 0.48,
                  delay: index * batchStagger + (lowTier ? 0.1 : 0.16),
                  ease: 'back.out(1.7)',
                  onComplete: () => finalizeReveal(tiles),
                }
              );
            }
          });
        },
      });

      // 6. Contact Rows Batch Reveal + Small Icon Tile Pop
      ScrollTrigger.batch('[data-anim="enquiry-row"]', {
        once: true,
        start: 'top 94%',
        onEnter: (batch) => {
          const rows = batch as HTMLElement[];
          gsap.set(rows, { willChange: 'transform, opacity' });
          gsap.fromTo(
            rows,
            { y: lowTier ? 12 : 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: lowTier ? 0.42 : 0.58,
              stagger: batchStagger,
              ease: 'power3.out',
              onComplete: () => finalizeReveal(rows),
            }
          );

          rows.forEach((row, index) => {
            const tiles = row.querySelectorAll<HTMLElement>('[data-anim="tile"]');
            if (tiles.length) {
              gsap.set(tiles, { willChange: 'transform, opacity' });
              gsap.fromTo(
                tiles,
                { scale: 0.85, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: lowTier ? 0.34 : 0.44,
                  delay: index * batchStagger + 0.12,
                  ease: 'back.out(1.7)',
                  onComplete: () => finalizeReveal(tiles),
                }
              );
            }
          });
        },
      });
    });

    return () => {
      preloaderCancelled = true;
      document.documentElement.classList.remove('has-preloader');
      floatTween?.kill();
      wingObserver?.disconnect();
      if (onVisibilityChange) {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      ctx.revert();
    };
  });

  return () => {
    navTriggers.forEach((t) => t.kill());
    mm.revert();
  };
}
