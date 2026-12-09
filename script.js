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
      "?autoplay=1&title=0&byline=0&portrait=0" +
      (video.hash ? "&h=" + video.hash : "");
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
      var iframe = document.createElement("iframe");
      iframe.src = playerUrl(video);
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.title = video.titolo;
      thumb.replaceWith(iframe);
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
