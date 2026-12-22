/* ==========================================================================
   Wayfarer — Field Notes, Vol. 04
   Gallery filtering, lazy-lightbox behaviour, keyboard and touch controls.
   ========================================================================== */
(() => {
  "use strict";

  /* Each entry powers both the static gallery markup and the lightbox. */
  const PHOTOS = [
    {
      "slug": "alpine-dawn",
      "title": "Above the Sea of Clouds",
      "category": "mountains",
      "location": "Swiss Alps, Switzerland",
      "description": "Before the valley wakes, the peaks catch the first ember of morning and hold it. For a few minutes, the whole range seems to hover.",
      "alt": "Snow-dusted alpine peaks rising above a thick blanket of clouds at sunrise.",
      "width": 2400,
      "height": 1600
    },
    {
      "slug": "green-cathedral",
      "title": "The Green Cathedral",
      "category": "forests",
      "location": "Columbia River Gorge, Oregon",
      "description": "A thin ribbon of water threads between ferns and moss, with a stone bridge keeping watch overhead. The air here tastes like rain.",
      "alt": "A tall waterfall framed by lush green forest, with a stone footbridge crossing in front of it.",
      "width": 2400,
      "height": 3600
    },
    {
      "slug": "emerald-shore",
      "title": "First Light, Emerald Coast",
      "category": "coast",
      "location": "Gulf Coast, Florida",
      "description": "The tide pulls back to reveal a mirror of peach and turquoise. Nothing to do but stand at the edge and watch the day begin.",
      "alt": "Gentle turquoise waves washing onto a pale sandy beach beneath a soft pastel sunrise.",
      "width": 2400,
      "height": 1595
    },
    {
      "slug": "painted-valley",
      "title": "Where the Valley Opens",
      "category": "mountains",
      "location": "Banff National Park, Canada",
      "description": "A glacial lake sits cupped between evergreens and limestone giants. Every turn in the trail opens a view worth stopping for.",
      "alt": "An alpine valley with a calm lake, evergreen forest and rugged, snow-streaked mountains under a blue sky.",
      "width": 2400,
      "height": 1600
    },
    {
      "slug": "sea-of-sand",
      "title": "Sea of Sand",
      "category": "desert",
      "location": "Sahara Desert, Morocco",
      "description": "The wind writes its signature across the dunes, then erases it by morning. The desert keeps no record of our footprints.",
      "alt": "Golden sand dunes with wind-rippled ridges glowing beneath a hazy desert sun.",
      "width": 2400,
      "height": 1600
    },
    {
      "slug": "afterglow",
      "title": "Afterglow",
      "category": "coast",
      "location": "Big Sur, California",
      "description": "For a brief moment after sunset, the sky turns to watercolor and the coast goes quiet. This is the blue hour's warmer twin.",
      "alt": "A dramatic pink and blue twilight sky reflected over a rocky shoreline with distant lights on the horizon.",
      "width": 2400,
      "height": 1600
    },
    {
      "slug": "open-water",
      "title": "Salt & Starlight",
      "category": "coast",
      "location": "Oregon Coast, USA",
      "description": "A wave folds over itself in the last warm light and throws salt into the air. The ocean never repeats the same sentence twice.",
      "alt": "A close-up of a small ocean wave cresting and splashing in soft golden light, with a pale sky behind it.",
      "width": 2400,
      "height": 3595
    },
    {
      "slug": "canopy-walk",
      "title": "Skywalk",
      "category": "forests",
      "location": "North Vancouver, British Columbia",
      "description": "Suspended high above the forest floor, the bridge narrows the world to planks, railing and the smell of cedar. Look down — or don't.",
      "alt": "A narrow wooden suspension bridge with metal railings leading into a dense, misty green forest.",
      "width": 2400,
      "height": 1600
    },
    {
      "slug": "starlit-summit",
      "title": "Written in Starlight",
      "category": "mountains",
      "location": "Dolomites, Italy",
      "description": "We stayed until the last light left the ridge. Above us, the Milky Way spilled from horizon to horizon, and nobody spoke.",
      "alt": "Snow-covered mountain peaks silhouetted beneath a vivid purple and blue Milky Way night sky.",
      "width": 2400,
      "height": 1601
    },
    {
      "slug": "forest-light",
      "title": "Where the Light Lands",
      "category": "forests",
      "location": "Black Forest, Germany",
      "description": "Late sun finds a way through the trunks and lays a path of gold at our feet. Even the forest seems to walk more slowly here.",
      "alt": "A quiet dirt path winding through tall pine trees with warm golden sunlight filtering between the trunks.",
      "width": 2400,
      "height": 1598
    },
    {
      "slug": "valley-of-giants",
      "title": "Valley of the Giants",
      "category": "desert",
      "location": "Monument Valley, Utah",
      "description": "Sandstone monoliths stand like patient giants over a rust-colored plain. In this light, you can feel how small and lucky you are.",
      "alt": "Towering red sandstone buttes and mesas across an arid desert plain under a clear blue sky.",
      "width": 2400,
      "height": 1590
    },
    {
      "slug": "red-silence",
      "title": "Red Silence",
      "category": "desert",
      "location": "Wadi Rum, Jordan",
      "description": "At dusk, the cliffs of the desert soften into velvet and the sand glows ember-red. Silence feels physical here — wide, warm, complete.",
      "alt": "Jagged desert rock formations and red sand under a soft, hazy dusk sky.",
      "width": 2400,
      "height": 1594
    }
  ];

  const CATEGORY_LABELS = {
    mountains: "Mountains",
    forests: "Forests",
    coast: "Coast",
    desert: "Desert"
  };

  const COMPACT_QUERY = "(max-width: 1080px)";
  const LIGHTBOX_SIZES = "(min-width: 1081px) 60vw, 94vw";

  const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

  const FILTER_COPY = {
    all: (count) => `Showing all ${plural(count, "photograph")}`,
    mountains: (count) => `Showing ${count} mountain photograph${count === 1 ? "" : "s"}`,
    forests: (count) => `Showing ${count} forest photograph${count === 1 ? "" : "s"}`,
    coast: (count) => `Showing ${count} coastal photograph${count === 1 ? "" : "s"}`,
    desert: (count) => `Showing ${count} desert photograph${count === 1 ? "" : "s"}`
  };

  const imagePath = (slug, width, ext) => `assets/images/${slug}-${width}.${ext}`;
  const imageSrcset = (slug, ext) =>
    [480, 960, 1800].map((width) => `${imagePath(slug, width, ext)} ${width}w`).join(", ");
  const padTwo = (value) => String(value).padStart(2, "0");
  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Page elements ---------- */
  const header = document.getElementById("site-header");
  const main = document.querySelector("main");
  const siteFooter = document.querySelector(".site-footer");
  const cards = Array.from(document.querySelectorAll(".photo-card"));
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const galleryCount = document.getElementById("gallery-count");
  const galleryOutro = document.querySelector("[data-outro]");
  const pageRegions = [header, main, siteFooter].filter(Boolean);

  /* ---------- Lightbox elements ---------- */
  const lightbox = document.getElementById("lightbox");
  const canvas = document.getElementById("lightbox-canvas");
  const stage = document.getElementById("lightbox-stage");
  const placeholder = document.getElementById("lightbox-placeholder");
  const image = document.getElementById("lightbox-image");
  const sourceAvif = document.getElementById("lightbox-source-avif");
  const sourceWebp = document.getElementById("lightbox-source-webp");
  const closeButton = document.getElementById("lightbox-close");
  const prevButton = document.getElementById("lightbox-prev");
  const nextButton = document.getElementById("lightbox-next");
  const currentCounter = document.getElementById("lightbox-current");
  const totalCounter = document.getElementById("lightbox-total");
  const eyebrow = document.getElementById("lightbox-eyebrow");
  const categoryLabel = document.getElementById("lightbox-category");
  const titleLabel = document.getElementById("lightbox-title");
  const descriptionLabel = document.getElementById("lightbox-description");
  const locationLabel = document.getElementById("lightbox-location");
  const formatLabel = document.getElementById("lightbox-format");
  const setCount = document.getElementById("lightbox-set-count");
  const thumbs = document.getElementById("lightbox-thumbs");
  const statusRegion = document.getElementById("lightbox-status");

  /* ---------- State ---------- */
  let activeFilter = "all";
  let lightboxOpen = false;
  let visibleIndices = [];
  let currentPos = 0;
  let lastFocused = null;
  let closeTimer = 0;
  let preloadTimer = 0;
  let loadToken = 0;
  let resizeFrame = 0;
  let swipeStart = null;
  const preloaded = new Set();

  /* ---------- Header ---------- */
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ---------- Filtering ---------- */
  function indicesForFilter(filter) {
    return PHOTOS.reduce((indices, photo, index) => {
      if (filter === "all" || photo.category === filter) indices.push(index);
      return indices;
    }, []);
  }

  function applyFilter(filter, { animate = true } = {}) {
    if (!FILTER_COPY[filter]) filter = "all";
    activeFilter = filter;

    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });

    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;

      if (show) {
        if (card.hidden) {
          card.hidden = false;
          if (animate) {
            card.classList.remove("is-entering");
            void card.offsetWidth; // restart the entrance animation
            card.classList.add("is-entering");
          }
        }
      } else {
        card.hidden = true;
        card.classList.remove("is-entering");
      }
    });

    if (galleryOutro) galleryOutro.hidden = filter !== "all";

    const count = indicesForFilter(filter).length;
    galleryCount.textContent = FILTER_COPY[filter](count);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.filter === activeFilter) return;
      applyFilter(button.dataset.filter);
    });
  });

  /* ---------- Lightbox helpers ---------- */
  function frameCopy(photo) {
    const ratio = photo.width / photo.height;
    if (ratio > 1.05) return "Landscape · 3:2";
    if (ratio < 0.95) return "Portrait · 2:3";
    return "Square · 1:1";
  }

  function currentPhoto() {
    return visibleIndices.length ? PHOTOS[visibleIndices[currentPos]] : null;
  }

  function setPageInert(inert) {
    pageRegions.forEach((region) => {
      region.inert = inert;
      if (inert) region.setAttribute("aria-hidden", "true");
      else region.removeAttribute("aria-hidden");
    });
  }

  function fitCanvas(photo) {
    if (!photo || !lightboxOpen) return;

    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    if (!stageWidth || !stageHeight) return;

    const compact = window.matchMedia(COMPACT_QUERY).matches;
    const padX = compact ? 14 : 28;
    const padY = compact ? 12 : 28;
    const maxWidth = Math.max(140, stageWidth - padX * 2);
    const maxHeight = Math.max(140, stageHeight - padY * 2);
    const ratio = photo.width / photo.height;

    let width = maxWidth;
    let height = width / ratio;
    if (height > maxHeight) {
      height = maxHeight;
      width = height * ratio;
    }

    canvas.style.width = `${Math.round(width)}px`;
    canvas.style.height = `${Math.round(height)}px`;
  }

  function buildThumbs(indices) {
    const fragment = document.createDocumentFragment();
    thumbs.replaceChildren();

    indices.forEach((photoIndex, position) => {
      const photo = PHOTOS[photoIndex];
      const button = document.createElement("button");
      const thumbImage = document.createElement("img");

      button.type = "button";
      button.className = "lightbox__thumb";
      button.dataset.photoIndex = String(photoIndex);
      button.setAttribute("aria-label", `View frame ${position + 1} of ${indices.length}: ${photo.title}`);

      thumbImage.src = imagePath(photo.slug, 480, "webp");
      thumbImage.alt = "";
      thumbImage.width = 480;
      thumbImage.height = 480;
      thumbImage.loading = "lazy";
      thumbImage.decoding = "async";
      thumbImage.draggable = false;

      button.appendChild(thumbImage);
      button.addEventListener("click", () => {
        if (!lightboxOpen) return;
        const nextPos = visibleIndices.indexOf(photoIndex);
        if (nextPos !== -1 && nextPos !== currentPos) showPhoto(nextPos);
      });

      fragment.appendChild(button);
    });

    thumbs.appendChild(fragment);
  }

  function centerActiveThumb() {
    const active = thumbs.children[currentPos];
    if (!active) return;

    const overflowing = thumbs.scrollWidth > thumbs.clientWidth + 1;
    if (!overflowing) return;

    const trackRect = thumbs.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const target = thumbs.scrollLeft + (activeRect.left - trackRect.left) - (trackRect.width - activeRect.width) / 2;

    thumbs.scrollTo({
      left: Math.max(0, target),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function warmNeighbor(position, total) {
    const index = ((position % total) + total) % total;
    const photo = PHOTOS[visibleIndices[index]];
    if (!photo || preloaded.has(photo.slug)) return;
    preloaded.add(photo.slug);

    /* A detached <picture> lets the browser pick AVIF or WebP before the
       real lightbox image asks for it, so stepping through feels instant. */
    const picture = document.createElement("picture");
    [["avif", "image/avif"], ["webp", "image/webp"]].forEach(([ext, type]) => {
      const source = document.createElement("source");
      source.type = type;
      source.srcset = imageSrcset(photo.slug, ext);
      source.sizes = LIGHTBOX_SIZES;
      picture.appendChild(source);
    });

    const img = new Image();
    img.decoding = "async";
    img.sizes = LIGHTBOX_SIZES;
    img.srcset = imageSrcset(photo.slug, "jpg");
    img.src = imagePath(photo.slug, 960, "jpg");
    picture.appendChild(img);
  }

  /* ---------- Showing a photograph ---------- */
  function showPhoto(position) {
    const total = visibleIndices.length;
    if (!total) return;

    currentPos = ((position % total) + total) % total;
    const photo = PHOTOS[visibleIndices[currentPos]];
    const token = ++loadToken;

    currentCounter.textContent = padTwo(currentPos + 1);
    totalCounter.textContent = padTwo(total);
    eyebrow.dataset.category = photo.category;
    categoryLabel.textContent = CATEGORY_LABELS[photo.category];
    titleLabel.textContent = photo.title;
    descriptionLabel.textContent = photo.description;
    locationLabel.textContent = photo.location;
    formatLabel.textContent = frameCopy(photo);
    statusRegion.textContent = `Photograph ${currentPos + 1} of ${total}: ${photo.title}. ${photo.location}.`;

    /* Lets the phone layout give landscape frames a tighter stage. */
    stage.dataset.orientation = photo.width >= photo.height ? "landscape" : "portrait";

    fitCanvas(photo);

    Array.from(thumbs.children).forEach((thumb, index) => {
      if (index === currentPos) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    centerActiveThumb();

    /* Show a blurred 480px copy immediately while the sharp image travels. */
    placeholder.src = imagePath(photo.slug, 480, "webp");

    sourceAvif.srcset = imageSrcset(photo.slug, "avif");
    sourceWebp.srcset = imageSrcset(photo.slug, "webp");

    image.classList.remove("is-loaded");
    image.alt = photo.alt;
    image.sizes = LIGHTBOX_SIZES;
    image.src = imagePath(photo.slug, 960, "jpg");
    image.srcset = imageSrcset(photo.slug, "jpg");

    const reveal = () => {
      if (token !== loadToken) return;
      image.classList.add("is-loaded");
    };

    image.onload = reveal;
    image.onerror = reveal;

    if (image.complete && image.naturalWidth > 0) {
      window.requestAnimationFrame(reveal);
    }

    window.clearTimeout(preloadTimer);
    preloadTimer = window.setTimeout(() => {
      if (!lightboxOpen) return;
      warmNeighbor(currentPos + 1, total);
      warmNeighbor(currentPos - 1, total);
    }, 500);
  }

  /* ---------- Opening and closing ---------- */
  function openLightbox(photoIndex, trigger) {
    visibleIndices = indicesForFilter(activeFilter);
    const position = visibleIndices.indexOf(photoIndex);
    if (position === -1) return;

    window.clearTimeout(closeTimer);
    lastFocused = trigger || document.activeElement;
    lightboxOpen = true;

    buildThumbs(visibleIndices);
    setCount.textContent = plural(visibleIndices.length, "frame");

    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeButton.focus({ preventScroll: true });
    setPageInert(true);

    /* Force a style flush so the fade-and-rise transition always plays. */
    void lightbox.offsetWidth;
    lightbox.classList.add("is-open");

    showPhoto(position);
  }

  function finishClose() {
    closeTimer = 0;
    if (lightboxOpen) return;

    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    setPageInert(false);

    image.classList.remove("is-loaded");
    placeholder.removeAttribute("src");
    window.clearTimeout(preloadTimer);

    if (lastFocused && typeof lastFocused.focus === "function" && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  function closeLightbox() {
    if (!lightboxOpen) return;

    lightboxOpen = false;
    loadToken += 1;
    swipeStart = null;
    lightbox.classList.remove("is-open");

    if (prefersReducedMotion()) {
      finishClose();
    } else {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(finishClose, 320);
    }
  }

  /* ---------- Focus trap ---------- */
  function trapFocus(event) {
    const focusable = Array.from(
      lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter((element) => element.getClientRects().length > 0);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !lightbox.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !lightbox.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Event wiring ---------- */
  cards.forEach((card) => {
    const trigger = card.querySelector("[data-lightbox-open]");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      openLightbox(Number(card.dataset.index), trigger);
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  prevButton.addEventListener("click", () => {
    if (lightboxOpen) showPhoto(currentPos - 1);
  });

  nextButton.addEventListener("click", () => {
    if (lightboxOpen) showPhoto(currentPos + 1);
  });

  /* Clicking the dim area outside the lightbox shell closes it. */
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightboxOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(currentPos + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(currentPos - 1);
    } else if (event.key === "Tab") {
      trapFocus(event);
    }
  });

  /* Touch and pen swipe gestures on the stage. */
  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipeStart = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      id: event.pointerId
    };
  });

  stage.addEventListener("pointerup", (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;

    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    const elapsed = performance.now() - swipeStart.time;
    swipeStart = null;

    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (absX >= 42 && absX > absY * 1.25 && elapsed < 900) {
      if (deltaX < 0) showPhoto(currentPos + 1);
      else showPhoto(currentPos - 1);
    }
  });

  stage.addEventListener("pointercancel", () => {
    swipeStart = null;
  });

  stage.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  window.addEventListener("resize", () => {
    if (!lightboxOpen) return;
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      if (lightboxOpen) fitCanvas(currentPhoto());
    });
  });
})();
