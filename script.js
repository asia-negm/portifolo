(() => {
  const start = () => {
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const pin = document.querySelector('.assembly-pin');
    const group = document.querySelector('.puzzle-group');
    const first = document.querySelector('.piece-one');
    const second = document.querySelector('.piece-two');
    const glow = document.querySelector('.connection-glow');
    const mobile = matchMedia('(max-width: 760px)');

    if (!pin || !group || !first || !second) return;

    const layout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const pieceW = Math.min(w * (mobile.matches ? 1.08 : .95), 1800);
      const pieceH = pieceW * (mobile.matches ? 1.4 : 760 / 1070);

      const scale = Math.min(
        (w * (mobile.matches ? .83 : .48)) / pieceW,
        (h * .67) / pieceH
      );

      const dx = pieceW * scale * (500 / 1070);
      const cover = Math.max(w / (pieceW * (1000 / 1070)), h / pieceH);
      const startScale = mobile.matches ? cover : (w * .98) / pieceW;
      const startX = mobile.matches ? 0 : -w * .008;
      const zoom = mobile.matches ? cover : (w * .92) / pieceW;
      const whiteX = w * .1 + (pieceW * zoom) / 2 - w / 2;

      return { scale, dx, startScale, startX, zoom, whiteX };
    };
gsap.set(first, {
  xPercent: -50,
  yPercent: -50,
  scale: layout().startScale,
  x: layout().startX
});
gsap.set(group, {
  scale: 1,
  x: 0,
  y: 0
});
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.assembly',
        pin,
        start: 'top top',
        end: '+=180%',
        scrub: 0.32,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    tl.to(first, {
      scale: () => layout().scale,
      x: () => -layout().dx,
      duration: .24
    }, 0)
    .set(second, {
      visibility: 'visible',
      xPercent: -50,
yPercent: -50,
      x: () => layout().dx + innerWidth * .78,
      scale: () => layout().scale
    }, .16)
    .to(second, {
      x: () => layout().dx,
      duration: .26
    }, .16)
    .to(glow, {
      opacity: .9,
      scale: 1.12,
      duration: .06
    }, .42)
    .to(glow, {
      opacity: 0,
      scale: .78,
      duration: .1
    }, .48)
    .to(group, {
      scale: () => layout().zoom / layout().scale,
      x: () => layout().whiteX -
        (layout().zoom / layout().scale) * layout().dx,
      duration: .27
    }, .46);

    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();


(() => {
  const startBecoming = () => {
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector('.becoming-assembly');
    const pin = document.querySelector('.becoming-pin');
    const group = document.querySelector('.becoming-group');
    const first = document.querySelector('.section-three-piece');
    const second = document.querySelector('.section-four-piece');

    if (!section || !pin || !group || !first || !second) return;

    gsap.set(second, {
      visibility: 'visible',
      x: () => second.offsetWidth
    });

    gsap.set(group, {
      scale: 1,
      x: 0
    });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        pin: pin,
        start: 'top top',
        end: '+=180%',
        scrub: 0.32,
        markers: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

   tl.to(first, {
  scale: 0.55,
  duration: 0.25
}, 0.10)

.set(second, {
  visibility: 'visible',
  x: () => window.innerWidth
}, 0.35)

    .to(second, {
      x: 0,
      duration: 0.35
    }, 0.35)

    .to(group, {
      scale: 1.08,
      duration: 0.25
    }, 0.75);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startBecoming, {
      once: true
    });
  } else {
    startBecoming();
  }
})();


