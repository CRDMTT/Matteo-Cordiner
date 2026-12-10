(function () {
  var S = window.SITE || {};
  var V = window.VIDEOS || [];
  var LABELS = { motorsport: "Motorsport", matrimoni: "Matrimoni", brand: "Brand & social" };

  function $(id) { return document.getElementById(id); }

  function bindProtectedContact(id, createUrl, newTab) {
    var link = $(id);
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var url = createUrl();
      if (newTab) window.open(url, "_blank", "noopener");
      else window.location.href = url;
    });
  }

  function createMailUrl() {
    var email = S.email[0] + "@" + S.email[1];
    return "mailto:" + email + "?subject=" + encodeURIComponent("Richiesta preventivo");
  }

  function createWhatsappUrl() {
    return "https://wa.me/" + S.whatsapp.join("");
  }

  bindProtectedContact("c-mail", createMailUrl, false);
  bindProtectedContact("c-wa", createWhatsappUrl, true);
  $("c-ig").href = "https://instagram.com/" + S.instagram;
  $("year").textContent = new Date().getFullYear();
  $("f-city").textContent = S.citta || "";

  if (S.heroVideo) {
    var heroUrl = new URL(S.heroVideo, window.location.href);
    if (/(^|\.)vimeo\.com$/i.test(heroUrl.hostname)) {
      var heroMatch = heroUrl.pathname.match(/\/(?:video\/)?(\d+)/);
      if (heroMatch) {
        var heroHash = heroUrl.pathname.match(/\/\d+\/([a-zA-Z0-9]+)/);
        var heroFrame = document.createElement("iframe");
        heroFrame.src = "https://player.vimeo.com/video/" + heroMatch[1] +
          "?background=1&autoplay=1&loop=1&muted=1&controls=0&title=0&byline=0&portrait=0&app_id=122963" +
          (heroHash ? "&h=" + encodeURIComponent(heroHash[1]) : "");
        heroFrame.title = "Video di sfondo";
        heroFrame.tabIndex = -1;
        heroFrame.setAttribute("aria-hidden", "true");
        heroFrame.allow = "autoplay; fullscreen; picture-in-picture";
        $("hero-media").appendChild(heroFrame);
      } else {
        console.error("URL Vimeo non valido per il video hero:", S.heroVideo);
      }
    } else {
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
  }

  var burger = document.querySelector(".burger");
  var menu = $("menu");
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    }
  });

  var grid = $("video-grid");

  function vimeoUrl(video) {
    return "https://vimeo.com/" + video.id + (video.hash ? "/" + video.hash : "");
  }

  function playerUrl(video) {
    return "https://player.vimeo.com/video/" + video.id +
      "?autoplay=1&controls=0&title=0&byline=0&portrait=0&app_id=122963&playsinline=1" +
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
          else reject(new Error("Vimeo Player API non disponibile."));
        };
        sdk.onerror = function () { reject(new Error("Caricamento Vimeo Player API non riuscito.")); };
        document.head.appendChild(sdk);
      });
    }
    return vimeoSdkPromise;
  }

  loadVimeoPlayer().catch(function (error) {
    console.error("Impossibile inizializzare il player Vimeo.", error);
  });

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
      '<button class="player-toggle" type="button" aria-label="Riproduci video">▶</button>' +
      '<span class="player-time"><span class="player-current">0:00</span><span aria-hidden="true"> / </span><span class="player-duration">0:00</span></span>' +
      '<input class="player-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Posizione del video">' +
      '<button class="player-mute" type="button" aria-label="Disattiva audio">♫</button>' +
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
    status.textContent = "Caricamento video...";

    function showError() {
      status.textContent = "Impossibile riprodurre questo video.";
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
        mute.setAttribute("aria-label", isMuted ? "Attiva audio" : "Disattiva audio");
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
        toggle.setAttribute("aria-label", "Metti in pausa");
        status.textContent = "";
      });
      player.on("pause", function () {
        isPlaying = false;
        toggle.textContent = "▶";
        toggle.setAttribute("aria-label", "Riproduci video");
      });
      player.on("ended", function () {
        isPlaying = false;
        toggle.textContent = "▶";
        toggle.setAttribute("aria-label", "Riproduci video");
      });
      player.on("timeupdate", function (data) {
        current.textContent = formatTime(data.seconds);
        duration.textContent = formatTime(data.duration);
        seek.value = data.duration ? String(data.percent * 100) : "0";
      });
      player.on("error", showError);
      return player.ready().then(function () {
        return player.play().then(function () {
          status.textContent = "";
          setControlsEnabled(true);
          return player.getMuted().then(function (muted) {
            isMuted = muted;
            mute.setAttribute("aria-label", isMuted ? "Attiva audio" : "Disattiva audio");
            mute.textContent = isMuted ? "♪" : "♫";
          });
        });
      });
    }).catch(showFatalError);
  }

  V.forEach(function (video) {
    var card = document.createElement("article");
    card.className = "video reveal";
    card.dataset.cat = video.cat;

    var thumb = document.createElement("button");
    thumb.className = "thumb";
    thumb.setAttribute("aria-label", "Riproduci: " + video.titolo);
    thumb.innerHTML = '<span class="play"></span>';

    fetch("https://vimeo.com/api/oembed.json?width=1200&url=" + encodeURIComponent(vimeoUrl(video)))
      .then(function (response) {
        return response.ok ? response.json() : Promise.reject();
      })
      .then(function (data) {
        if (data.thumbnail_url) thumb.style.backgroundImage = "url(" + data.thumbnail_url + ")";
      })
      .catch(function () {});

    thumb.addEventListener("click", function () {
      createPlayer(thumb, video);
    });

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

  document.querySelectorAll(".chip").forEach(function (chip) {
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
