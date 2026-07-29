(function () {
  "use strict";

  var root = document.documentElement;
  var progress = document.querySelector(".reading-progress span");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var ticking = false;

  root.classList.add("js");

  document.querySelectorAll('a[href^="http"]').forEach(function (link) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  function updateScrollState() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var percentage = scrollable > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollable) * 100)) : 0;

    progress.style.width = percentage + "%";

    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollState();

  var revealTargets = document.querySelectorAll(
    ".abstract, .timeline, .block, .video, .tablewrap, .reslist .g, footer"
  );

  revealTargets.forEach(function (element) {
    element.classList.add("reveal");
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (element) {
      element.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      }
    );

    revealTargets.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  function loadVideo(frame) {
    if (frame.dataset.loaded === "true") {
      return;
    }

    var videoId = frame.getAttribute("data-yt");
    var start = Number.parseInt(frame.getAttribute("data-start"), 10);
    var end = Number.parseInt(frame.getAttribute("data-end"), 10);
    var parameters = new URLSearchParams({
      autoplay: "1",
      rel: "0",
    });
    var iframe = document.createElement("iframe");

    if (Number.isFinite(start) && start > 0) {
      parameters.set("start", String(start));
    }

    if (Number.isFinite(end) && end > (Number.isFinite(start) ? start : 0)) {
      parameters.set("end", String(end));
    }

    iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?" + parameters.toString();
    iframe.title = frame.getAttribute("aria-label") || "YouTube video player";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    frame.dataset.loaded = "true";
    frame.removeAttribute("role");
    frame.removeAttribute("tabindex");
    frame.removeAttribute("aria-label");
    frame.style.cursor = "default";
    frame.replaceChildren(iframe);
  }

  document.querySelectorAll(".frame[data-yt]").forEach(function (frame) {
    var caption = frame.querySelector(".cap");
    var label = caption ? caption.textContent.trim() : "영상 재생";

    frame.setAttribute("role", "button");
    frame.setAttribute("tabindex", "0");
    frame.setAttribute("aria-label", label + " 재생");

    frame.addEventListener("click", function () {
      loadVideo(frame);
    });

    frame.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadVideo(frame);
      }
    });
  });

  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".block, .m, .reslist .g").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var bounds = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - bounds.left + "px");
        card.style.setProperty("--my", event.clientY - bounds.top + "px");
      });

      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
      });
    });
  }
})();
