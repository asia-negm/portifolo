(() => {
  const start = () => {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const pin = document.querySelector('.assembly-pin');
    const sourcePair = document.querySelector('.puzzle-group');
    const first = document.querySelector('.piece-one');
    const second = document.querySelector('.piece-two');
    const sourceThree = document.querySelector('.piece-three');
    const glow = document.querySelector('.connection-glow');
    const flowSectionTwo = document.querySelector('.flow-section-two');
    const flowSectionThree = document.querySelector('.flow-section-three');
    const flowStageTwo = document.querySelector('.flow-stage-two');
    const flowStageThree = document.querySelector('.flow-stage-three');
    const mobile = matchMedia('(max-width: 760px)');

    const layout = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const pieceW = Math.min(w * (mobile.matches ? 1.08 : .95), 1800);
      const pieceH = pieceW * (mobile.matches ? 1.4 : 760 / 1070);
      const scale = Math.min((w * (mobile.matches ? .83 : .48)) / pieceW, (h * .67) / pieceH);
      const dx = pieceW * scale * (500 / 1070);
      const cover = Math.max(w / (pieceW * (1000 / 1070)), h / pieceH);
      const startScale = mobile.matches ? cover : (w * .98) / pieceW;
      const startX = mobile.matches ? 0 : -w * .008;
      const zoom = mobile.matches ? cover : (w * .92) / pieceW;
      const whiteX = w * .1 + (pieceW * zoom) / 2 - w / 2;
      return { w, h, pieceW, pieceH, scale, dx, startScale, startX, zoom, whiteX };
    };

    const pairCopy = sourcePair.cloneNode(true);
    pairCopy.classList.add('flow-pair');
    const thirdCopy = sourceThree.cloneNode(true);
    thirdCopy.classList.add('flow-piece-three');
    thirdCopy.style.visibility = 'visible';
    const rekeyClips = (root, suffix) => {
      const ids = new Map();
      root.querySelectorAll('[id]').forEach((node) => {
        ids.set(node.id, `${node.id}-${suffix}`);
        node.id = `${node.id}-${suffix}`;
      });
      root.querySelectorAll('*').forEach((node) => {
        [...node.attributes].forEach((attr) => {
          let value = attr.value;
          ids.forEach((newId, oldId) => { value = value.replaceAll(`#${oldId}`, `#${newId}`); });
          if (value !== attr.value) node.setAttribute(attr.name, value);
        });
      });
    };
    rekeyClips(pairCopy, 'flow');
    rekeyClips(thirdCopy, 'flow');
    flowStageTwo.append(pairCopy);
    flowStageThree.append(thirdCopy);

    gsap.set(first, { scale: layout().startScale, x: layout().startX });
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.assembly', pin, pinSpacing: false, start: 'top top',
        end: '+=180%', scrub: 0.32, anticipatePin: 1, invalidateOnRefresh: true
      }
    });

    // Preserve the existing horizontal Section 1 -> 2 assembly.
    tl.to(first, { scale: () => layout().scale, x: () => -layout().dx, duration: .24 }, 0)
      .set(second, { visibility: 'visible', x: () => layout().dx + innerWidth * .78, scale: () => layout().scale }, .16)
      .to(second, { x: () => layout().dx, duration: .26 }, .16)
      .to(glow, { opacity: .9, scale: 1.12, duration: .06 }, .42)
      .to(glow, { opacity: 0, scale: .78, duration: .1 }, .48)
      .to(sourcePair, {
        scale: () => layout().zoom / layout().scale,
        x: () => layout().whiteX - (layout().zoom / layout().scale) * layout().dx,
        duration: .27
      }, .46);

    const syncFlowScene = () => {
      const l = layout();
      const pairScale = l.zoom / l.scale;
      const pieceHeight = l.pieceH * l.zoom;
      gsap.set(pairCopy, {
        scale: pairScale,
        x: l.whiteX - pairScale * l.dx,
        y: 0
      });
      gsap.set(pairCopy.querySelector('.piece-one'), { scale: l.scale, x: -l.dx, y: 0 });
      gsap.set(pairCopy.querySelector('.piece-two'), {
        visibility: 'visible', scale: l.scale, x: l.dx, y: 0
      });
      gsap.set(thirdCopy, { scale: l.zoom, x: l.whiteX, y: 0 });
      thirdCopy.style.left = '50%';
      thirdCopy.style.top = '50%';
      flowStageTwo.style.height = `${l.h}px`;
      flowStageThree.style.height = `${pieceHeight}px`;
      flowSectionTwo.style.height = `${l.h / 2 + pieceHeight / 2}px`;
      flowSectionThree.style.height = `${pieceHeight}px`;
    };
    syncFlowScene();
    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
      syncFlowScene();
    }, { passive: true });
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
      syncFlowScene();
    }, { once: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
