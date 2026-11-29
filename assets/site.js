(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");

  function reduced() {
    return reduce.matches;
  }

  function label(btn, paused, name) {
    btn.textContent = paused ? "Play" : "Pause";
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.setAttribute("aria-label", (paused ? "Play " : "Pause ") + name);
  }

  function play(v) {
    var pending = v.play();
    if (pending && pending.catch) pending.catch(function () {});
  }

  document.querySelectorAll("video[data-loop]").forEach(function (v) {
    var name = v.getAttribute("data-name") || "video";
    var btn = document.querySelector('[data-pause="' + v.id + '"]');
    var manual = false;
    v.muted = true;
    v.defaultMuted = true;

    function setPaused(paused) {
      if (paused) v.pause();
      else play(v);
      if (btn) label(btn, paused, name);
    }

    if (btn) {
      btn.addEventListener("click", function () {
        manual = true;
        setPaused(!v.paused);
      });
    }

    if (reduced()) {
      v.removeAttribute("autoplay");
      setPaused(true);
      return;
    }

    var hoverOnly = v.hasAttribute("data-hover") && fine.matches;
    if (hoverOnly) {
      v.removeAttribute("autoplay");
      setPaused(true);
      var tile = v.closest(".tile");
      if (tile) {
        tile.addEventListener("pointerenter", function () {
          if (!manual) setPaused(false);
        });
        tile.addEventListener("pointerleave", function () {
          if (!manual) setPaused(true);
        });
      }
      return;
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (manual) return;
          setPaused(!entry.isIntersecting);
        });
      }, { threshold: 0.45 });
      io.observe(v);
    }
  });

  if (fine.matches) {
    document.querySelectorAll("[data-magnet]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        if (reduced()) return;
        var r = el.getBoundingClientRect();
        var x = ((e.clientX - (r.left + r.width / 2)) / r.width) * 8;
        var y = ((e.clientY - (r.top + r.height / 2)) / r.height) * 6;
        el.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      var toggle = document.getElementById("nav-toggle");
      if (toggle) toggle.checked = false;
    });
  });

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']");
    if (!a || reduced() || !document.startViewTransition) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    var go = function () {
      target.scrollIntoView({ behavior: "auto", block: "start" });
      target.focus({ preventScroll: true });
      history.pushState(null, "", "#" + id);
    };
    try {
      document.startViewTransition(go);
    } catch (err) {
      go();
    }
  });
})();
