/* Muted looping previews; load and run only when visible. */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const containers = Array.from(document.querySelectorAll(".motion-preview"));
  if (!containers.length) return;
  const visible = new Set();
  const videoState = new WeakMap();
  const animationState = new WeakMap();
  const youtubeState = new WeakMap();

  function setup(box) {
    const video = box.querySelector("[data-motion-video]");
    if (video) {
      const state = { manualPause: false, automaticPause: false, failed: false };
      videoState.set(box, state);
      video.muted = true;
      video.addEventListener("pause", () => {
        if (state.automaticPause) state.automaticPause = false;
        else if (visible.has(box) && !document.hidden) state.manualPause = true;
      });
      video.addEventListener("play", () => { state.manualPause = false; });
      const failed = () => {
        state.failed = true;
        const fallback = box.querySelector(".motion-fallback");
        if (fallback) fallback.hidden = false;
      };
      video.addEventListener("error", failed);
      video.querySelectorAll("source").forEach(source => source.addEventListener("error", failed));
      return;
    }
    const img = box.querySelector("[data-motion-animation]");
    if (img) {
      const button = box.querySelector("[data-animation-toggle]");
      const state = { running: false, manualPause: false, manualPlay: false, failed: false };
      animationState.set(box, state);
      function setRunning(next) {
        if (state.running === next) return;
        state.running = next;
        img.src = next ? img.dataset.motionAnimation : img.dataset.motionStill;
        button.textContent = next ? "Pause animation" : "Play animation";
        button.setAttribute("aria-pressed", String(next));
      }
      state.setRunning = setRunning;
      button.addEventListener("click", () => {
        state.manualPause = state.running;
        state.manualPlay = !state.running;
        if (!state.failed) setRunning(!state.running);
      });
      img.addEventListener("error", () => {
        if (!state.running) return;
        state.failed = true;
        setRunning(false);
        button.textContent = "Animation unavailable";
        button.disabled = true;
      });
      return;
    }
    const frame = box.querySelector("[data-motion-embed]");
    if (frame) {
      const button = box.querySelector(".motion-youtube-start");
      const state = { loaded: false, manualPlay: false };
      youtubeState.set(box, state);
      state.show = () => {
        if (state.loaded) return;
        state.loaded = true;
        frame.hidden = false;
        button.hidden = true;
        frame.src = frame.dataset.motionEmbed;
      };
      state.hide = () => {
        if (!state.loaded) return;
        state.loaded = false;
        frame.removeAttribute("src");
        frame.hidden = true;
        button.hidden = false;
      };
      button.addEventListener("click", () => {
        state.manualPlay = true;
        state.show();
      });
    }
  }

  function sync(box) {
    const present = visible.has(box) && !document.hidden;
    const video = box.querySelector("[data-motion-video]");
    if (video) {
      const state = videoState.get(box);
      if (!present || reduced.matches) {
        if (!video.paused) {
          state.automaticPause = true;
          video.pause();
        }
      } else if (!state.failed && !state.manualPause && video.paused) {
        video.muted = true;
        video.play().catch(() => {});
      }
      return;
    }
    const animation = animationState.get(box);
    if (animation) {
      animation.setRunning(present && !animation.failed && !animation.manualPause &&
        (!reduced.matches || animation.manualPlay));
      return;
    }
    const youtube = youtubeState.get(box);
    if (youtube) {
      if (present && (!reduced.matches || youtube.manualPlay)) youtube.show();
      else youtube.hide();
    }
  }

  containers.forEach(setup);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) visible.add(entry.target);
        else visible.delete(entry.target);
        sync(entry.target);
      });
    }, { threshold: [0, 0.15] });
    containers.forEach(box => observer.observe(box));
  } else {
    // Do not autoplay every clip on browsers without viewport observation.
    containers.forEach(box => {
      if (box.getBoundingClientRect().bottom > 0 &&
          box.getBoundingClientRect().top < window.innerHeight) visible.add(box);
      sync(box);
    });
    window.addEventListener("scroll", () => {
      containers.forEach(box => {
        const rect = box.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) visible.add(box);
        else visible.delete(box);
        sync(box);
      });
    }, { passive: true });
  }
  document.addEventListener("visibilitychange", () => containers.forEach(sync));
  const onMotionChange = () => {
    if (reduced.matches) {
      containers.forEach(box => {
        const animation = animationState.get(box);
        if (animation) animation.manualPlay = false;
        const youtube = youtubeState.get(box);
        if (youtube) youtube.manualPlay = false;
      });
    }
    containers.forEach(sync);
  };
  if (reduced.addEventListener) reduced.addEventListener("change", onMotionChange);
  else if (reduced.addListener) reduced.addListener(onMotionChange);
})();
