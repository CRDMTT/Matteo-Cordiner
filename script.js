(function () {
  var S = window.SITE || {};
  var V = window.VIDEOS || [];
  var LABELS = { motorsport: "Motorsport", weddings: "Weddings", brand: "Brand & Social", color: "Color Grading" };

  function $(id) { return document.getElementById(id); }

  function bindProtectedContact(id, createUrl, newTab) {
    var link = $(id);
    if (!link) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var url = createUrl();
      if (newTab) window.open(url, "_blank", "noopener");
      else window.location.href = url;
    });
  }

  function createMailUrl() {
    var email = S.email[0] + "@" + S.email[1];
    return "mailto:" + email + "?subject=" + encodeURIComponent("Project inquiry");
  }

  function createWhatsappUrl() {
    return "https://wa.me/" + S.whatsapp.join("");
  }

  bindProtectedContact("c-mail", createMailUrl, false);
  bindProtectedContact("c-wa", createWhatsappUrl, true);
  if ($("c-wa-number")) $("c-wa-number").textContent = S.whatsapp.join(" ");
  if ($("c-ig")) $("c-ig").href = "https://instagram.com/" + S.instagram;
  if ($("c-vimeo") && S.vimeo) $("c-vimeo").href = S.vimeo;
  if ($("home-ig")) $("home-ig").href = "https://instagram.com/" + S.instagram;
  if ($("home-vimeo") && S.vimeo) $("home-vimeo").href = S.vimeo;
  if ($("year")) $("year").textContent = new Date().getFullYear();
  if ($("f-city")) $("f-city").textContent = S.citta || "";

  var homeTitle = $("home-title");
  var homeTitleLine = $("home-title-line");
  if (homeTitle && homeTitleLine && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var titlePhrases = ["MATTEO CORDINER", "VIDEOGRAPHER", "COLORIST"];
    var phraseIndex = 0;
    var characterIndex = titlePhrases[0].length;
    var deleting = true;
    var titleCanvas = document.createElement("canvas");
    var titleContext = titleCanvas.getContext("2d");
    var titleCaret = homeTitleLine.querySelector(".typewriter-caret");

    function measureTitle(text, letterSpacing) {
      return titleContext.measureText(text).width + letterSpacing * Math.max(0, text.length - 1);
    }

    function positionTitleCaret() {
      var titleStyle = window.getComputedStyle(homeTitle);
      titleContext.font = titleStyle.font;
      var letterSpacing = parseFloat(titleStyle.letterSpacing) || 0;
      homeTitleLine.style.setProperty("--caret-x", measureTitle(homeTitle.textContent, letterSpacing) + "px");
    }

    if (titleContext) {
      function sizeHomeTitle() {
        var titleStyle = window.getComputedStyle(homeTitle);
        titleContext.font = titleStyle.font;
        var letterSpacing = parseFloat(titleStyle.letterSpacing) || 0;
        var textWidth = titlePhrases.reduce(function (widest, phrase) {
          return Math.max(widest, measureTitle(phrase, letterSpacing));
        }, 0);
        var caretWidth = parseFloat(window.getComputedStyle(titleCaret).width);
        homeTitleLine.style.width = Math.ceil(textWidth + caretWidth) + "px";
        positionTitleCaret();
      }

      sizeHomeTitle();
      window.addEventListener("resize", sizeHomeTitle);
    } else {
      console.error("Unable to measure the homepage title for the typewriter effect.");
    }

    function typeTitle() {
      if (deleting) {
        characterIndex -= 1;
        homeTitle.textContent = titlePhrases[phraseIndex].slice(0, characterIndex);
        positionTitleCaret();
        if (characterIndex === 0) {
          phraseIndex = (phraseIndex + 1) % titlePhrases.length;
          deleting = false;
          window.setTimeout(typeTitle, 1400);
          return;
        }
        window.setTimeout(typeTitle, 105);
        return;
      }

      var phrase = titlePhrases[phraseIndex];
      characterIndex += 1;
      homeTitle.textContent = phrase.slice(0, characterIndex);
      positionTitleCaret();
      if (characterIndex === phrase.length) {
        deleting = true;
        window.setTimeout(typeTitle, 2400);
        return;
      }
      window.setTimeout(typeTitle, 165);
    }

    if (titleContext) window.setTimeout(typeTitle, 2400);
  }

  if (S.heroVideo && $("hero-media")) {
    var heroUrl = new URL(S.heroVideo, window.location.href);
    if (/(^|\.)vimeo\.com$/i.test(heroUrl.hostname)) {
      var heroMatch = heroUrl.pathname.match(/\/(?:video\/)?(\d+)/);
      if (heroMatch) {
        var heroHash = heroUrl.pathname.match(/\/\d+\/([a-zA-Z0-9]+)/);
        var heroFrame = $("hero-frame");
        var heroSrc = "https://player.vimeo.com/video/" + heroMatch[1] +
          "?background=1&autoplay=1&loop=1&muted=1&controls=0&title=0&byline=0&portrait=0&app_id=122963" +
          (heroHash ? "&h=" + encodeURIComponent(heroHash[1]) : "");
        var videoId = heroMatch[1];
        var videoHash = heroHash ? heroHash[1] : "";
        if (heroFrame) {
          if (heroFrame.getAttribute("data-video-id") !== videoId ||
              heroFrame.getAttribute("data-video-hash") !== videoHash) {
            heroFrame.setAttribute("data-video-id", videoId);
            heroFrame.setAttribute("data-video-hash", videoHash);
            heroFrame.src = heroSrc;
          }
        } else {
          heroFrame = document.createElement("iframe");
          heroFrame.id = "hero-frame";
          heroFrame.title = "Background video";
          heroFrame.tabIndex = -1;
          heroFrame.setAttribute("aria-hidden", "true");
          heroFrame.setAttribute("loading", "eager");
          heroFrame.setAttribute("fetchpriority", "high");
          heroFrame.allow = "autoplay; fullscreen; picture-in-picture";
          heroFrame.setAttribute("data-video-id", videoId);
          heroFrame.setAttribute("data-video-hash", videoHash);
          heroFrame.src = heroSrc;
          $("hero-media").appendChild(heroFrame);
        }
      } else {
        var invalidHeroFrame = $("hero-frame");
        if (invalidHeroFrame) invalidHeroFrame.remove();
        console.error("Invalid Vimeo URL for the hero video:", S.heroVideo);
      }
    } else {
      var previousHeroFrame = $("hero-frame");
      if (previousHeroFrame) previousHeroFrame.remove();
      var heroVideo = document.createElement("video");
      heroVideo.src = S.heroVideo;
      heroVideo.autoplay = true;
      heroVideo.muted = true;
      heroVideo.loop = true;
      heroVideo.playsInline = true;
      heroVideo.setAttribute("muted", "");
      heroVideo.setAttribute("playsinline", "");
      $("hero-media").appendChild(heroVideo);
    }
  } else {
    var disabledHeroFrame = $("hero-frame");
    if (disabledHeroFrame) disabledHeroFrame.remove();
  }

  var burger = document.querySelector(".burger");
  var menu = $("menu");
  if (burger && menu) {
    function setMenuOpen(open) {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
      if (open) menu.querySelector("a").focus();
      else (window.innerWidth <= 760 ? burger : menu.querySelector("a")).focus();
    }

    burger.addEventListener("click", function () {
      setMenuOpen(!menu.classList.contains("open"));
    });
    menu.addEventListener("click", function (e) {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest("a") || e.target === menu) setMenuOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) setMenuOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && menu.classList.contains("open")) setMenuOpen(false);
    });
  }

  var grid = $("video-grid");

  function vimeoUrl(video) {
    return "https://vimeo.com/" + video.id + (video.hash ? "/" + video.hash : "");
  }

  function playerUrl(video) {
    return "https://player.vimeo.com/video/" + video.id +
      "?controls=0&title=0&byline=0&portrait=0&app_id=122963&playsinline=1" +
      (video.hash ? "&h=" + video.hash : "");
  }

  var vimeoSdkPromise;
  function loadVimeoPlayer() {
    if (window.Vimeo && window.Vimeo.Player) {
      return Promise.resolve(window.Vimeo.Player);
    }
    if (!vimeoSdkPromise) {
      vimeoSdkPromise = new Promise(function (resolve, reject) {
        var sdk = document.createElement("script");
        sdk.src = "https://player.vimeo.com/api/player.js";
        sdk.onload = function () {
          if (window.Vimeo && window.Vimeo.Player) resolve(window.Vimeo.Player);
          else reject(new Error("Vimeo Player API is unavailable."));
        };
        sdk.onerror = function () { reject(new Error("Failed to load the Vimeo Player API.")); };
        document.head.appendChild(sdk);
      });
    }
    return vimeoSdkPromise;
  }

  function formatTime(seconds) {
    var total = Math.floor(seconds || 0);
    return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
  }

  function createPlayer(thumb, video) {
    var shell = document.createElement("div");
    shell.className = "player-shell";

    var iframe = document.createElement("iframe");
    iframe.src = playerUrl(video);
    iframe.allow = "autoplay; fullscreen; picture-in-picture";
    iframe.title = video.titolo;

    var controls = document.createElement("div");
    controls.className = "player-controls";
    controls.innerHTML =
      '<button class="player-toggle" type="button" aria-label="Play video">▶</button>' +
      '<span class="player-time"><span class="player-current">0:00</span><span aria-hidden="true"> / </span><span class="player-duration">0:00</span></span>' +
      '<input class="player-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Posizione del video">' +
      '<button class="player-mute" type="button" aria-label="Mute audio">♫</button>' +
      '<button class="player-fullscreen" type="button" aria-label="Schermo intero">⛶</button>' +
      '<span class="player-status" aria-live="polite"></span>';
    shell.append(iframe, controls);
    thumb.replaceWith(shell);

    var toggle = controls.querySelector(".player-toggle");
    var mute = controls.querySelector(".player-mute");
    var fullscreen = controls.querySelector(".player-fullscreen");
    var seek = controls.querySelector(".player-seek");
    var current = controls.querySelector(".player-current");
    var duration = controls.querySelector(".player-duration");
    var status = controls.querySelector(".player-status");
    var player;
    var isPlaying = false;
    var isMuted = false;
    var playerButtons = [toggle, mute, fullscreen, seek];
    function setControlsEnabled(enabled) {
      playerButtons.forEach(function (control) {
        control.disabled = !enabled;
      });
    }

    setControlsEnabled(false);
    status.textContent = "Loading video...";

    function showError() {
      status.textContent = "Unable to play this video.";
    }

    function showFatalError() {
      showError();
      setControlsEnabled(false);
    }

    function handleAction(action) {
      action.catch(showError);
    }

    toggle.addEventListener("click", function () {
      if (!player) return;
      handleAction(isPlaying ? player.pause() : player.play());
    });
    mute.addEventListener("click", function () {
      if (!player) return;
      var nextMuted = !isMuted;
      handleAction(player.setMuted(nextMuted).then(function () {
        isMuted = nextMuted;
        mute.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");
        mute.textContent = isMuted ? "♪" : "♫";
      }));
    });
    fullscreen.addEventListener("click", function () {
      if (player && typeof player.requestFullscreen === "function") {
        handleAction(player.requestFullscreen());
      }
    });
    seek.addEventListener("change", function () {
      if (player) handleAction(player.getDuration().then(function (length) {
        return player.setCurrentTime(length * Number(seek.value) / 100);
      }));
    });

    loadVimeoPlayer().then(function (Player) {
      player = new Player(iframe);
      player.on("play", function () {
        isPlaying = true;
        toggle.textContent = "Ⅱ";
        toggle.setAttribute("aria-label", "Pause video");
        status.textContent = "";
      });
      player.on("pause", function () {
        isPlaying = false;
        toggle.textContent = "▶";
        toggle.setAttribute("aria-label", "Play video");
      });
      player.on("ended", function () {
        isPlaying = false;
        toggle.textContent = "▶";
        toggle.setAttribute("aria-label", "Play video");
      });
      player.on("timeupdate", function (data) {
        current.textContent = formatTime(data.seconds);
        duration.textContent = formatTime(data.duration);
        seek.value = data.duration ? String(data.percent * 100) : "0";
      });
      player.on("error", showError);
      return player.ready().then(function () {
        status.textContent = "";
        setControlsEnabled(true);
        return player.getMuted().then(function (muted) {
          isMuted = muted;
          mute.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");
          mute.textContent = isMuted ? "♪" : "♫";
        });
      });
    }).catch(showFatalError);
  }

  if (grid) V.forEach(function (video) {
    var card = document.createElement("article");
    card.className = "video reveal";
    card.dataset.cat = video.cat;

    var thumb = document.createElement("a");
    thumb.className = "thumb";
    thumb.href = "project.html?id=" + encodeURIComponent(video.id);
    thumb.setAttribute("aria-label", "Open project: " + video.titolo);
    thumb.innerHTML = '<span class="play" aria-hidden="true"></span>';

    fetch("https://vimeo.com/api/oembed.json?width=1200&url=" + encodeURIComponent(vimeoUrl(video)))
      .then(function (response) {
        return response.ok ? response.json() : Promise.reject();
      })
      .then(function (data) {
        if (data.thumbnail_url) thumb.style.backgroundImage = "url(" + data.thumbnail_url + ")";
      })
      .catch(function () {});

    var info = document.createElement("div");
    info.className = "video-info";
    var category = document.createElement("span");
    category.className = "tag";
    category.textContent = LABELS[video.cat] || video.cat;
    var title = document.createElement("h3");
    title.textContent = video.titolo;
    info.append(category, title);
    card.append(thumb, info);
    grid.appendChild(card);
  });

  document.querySelectorAll(".about-shot[data-video-id]").forEach(function (shot) {
    var video = V.find(function (item) { return item.id === shot.dataset.videoId; });
    if (!video) {
      console.error("Featured video not found in the configuration:", shot.dataset.videoId);
      return;
    }

    fetch("https://vimeo.com/api/oembed.json?width=1200&url=" + encodeURIComponent(vimeoUrl(video)))
      .then(function (response) {
        return response.ok ? response.json() : Promise.reject(new Error("Vimeo preview unavailable."));
      })
      .then(function (data) {
        if (!data.thumbnail_url) throw new Error("Vimeo did not return a preview image.");
        shot.style.backgroundImage = "url(" + data.thumbnail_url + ")";
      })
      .catch(function (error) {
        console.error("Unable to load the featured project preview.", error);
      });
  });

  if (grid) document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (item) {
        item.classList.remove("active");
      });
      chip.classList.add("active");
      var filter = chip.dataset.filter;
      grid.querySelectorAll(".video").forEach(function (card) {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.cat !== filter);
      });
    });
  });

  var overviewList = $("overview-list");
  if (overviewList) V.forEach(function (video, index) {
    var row = document.createElement("li");
    row.className = "overview-row";

    var number = document.createElement("span");
    number.className = "overview-number";
    number.textContent = String(index + 1).padStart(2, "0");

    var title = document.createElement("a");
    title.className = "overview-title";
    title.href = "project.html?id=" + encodeURIComponent(video.id);
    title.textContent = video.titolo;

    var category = document.createElement("span");
    category.className = "overview-category";
    category.textContent = LABELS[video.cat] || video.cat;

    var arrow = document.createElement("span");
    arrow.className = "overview-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    row.append(number, title, category, arrow);
    overviewList.appendChild(row);
  });

  function renderProject() {
    var mount = $("project-player-mount");
    if (!mount) return;

    var projectId = new URLSearchParams(window.location.search).get("id");
    var video = V.find(function (item) { return item.id === projectId; });
    var title = $("project-title");
    var category = $("project-category");
    var gallery = $("project-still-grid");
    var empty = $("project-stills-empty");

    if (!video) {
      document.title = "Project not found — Matteo Cordiner";
      title.textContent = "Project not found";
      category.textContent = "Portfolio";
      mount.textContent = "This project is unavailable.";
      $("project-detail").classList.add("project-not-found");
      return;
    }

    title.textContent = video.titolo;
    category.textContent = LABELS[video.cat] || video.cat;
    document.title = video.titolo + " — Matteo Cordiner";
    createPlayer(mount, video);

    function appendStill(src, alt, caption) {
      var figure = document.createElement("figure");
      figure.className = "project-still";
      var image = document.createElement("img");
      image.src = src;
      image.alt = alt;
      image.loading = "lazy";
      var figcaption = document.createElement("figcaption");
      figcaption.textContent = caption;
      figure.append(image, figcaption);
      gallery.appendChild(figure);
    }

    if (Array.isArray(video.stills) && video.stills.length) {
      video.stills.forEach(function (still, index) {
        appendStill(still, video.titolo + " — still " + (index + 1), "Frame " + String(index + 1).padStart(2, "0"));
      });
      empty.hidden = true;
    } else {
      fetch("https://vimeo.com/api/oembed.json?width=1600&url=" + encodeURIComponent(vimeoUrl(video)))
        .then(function (response) {
          return response.ok ? response.json() : Promise.reject(new Error("Vimeo preview unavailable."));
        })
        .then(function (data) {
          if (!data.thumbnail_url) throw new Error("Vimeo did not return a preview image.");
          appendStill(data.thumbnail_url, video.titolo + " — preview", "Vimeo preview");
          empty.hidden = true;
        })
        .catch(function (error) {
          console.error("Unable to load the project preview.", error);
          empty.hidden = false;
        });
    }
  }

  renderProject();

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("in"); });
  }
})();
