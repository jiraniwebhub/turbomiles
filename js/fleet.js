/* ==========================================================================
   Homepage (featured cars, rate card, quick enquiry), fleet catalogue,
   vehicle detail page and services list.
   ========================================================================== */
(function () {
  "use strict";

  var T = window.TMC, el = T.el, SITE = window.SITE;
  var cars = window.VEHICLES, categories = window.CATEGORIES;
  var params = new URLSearchParams(window.location.search);
  function byId(id) { return document.getElementById(id); }
  function categoryName(id) {
    var found = categories.filter(function (c) { return c.id === id; })[0];
    return found ? found.name : "";
  }

  /* ---------- Homepage: hero photo ---------- */
  var art = byId("hero-art");
  if (art) {
    if (SITE.heroImage) {
      art.textContent = "";
      art.classList.add("hero__art--photo");
      art.appendChild(el("img", { src: T.root + "images/brand/" + SITE.heroImage, alt: SITE.heroImageAlt, fetchpriority: "high" }));
      art.appendChild(el("figcaption", { text: "Illustrative Range Rover image" }));
    } else {
      art.insertBefore(T.silhouette("offroad", "silhouette--hero"), art.firstChild);
    }
  }

  /* ---------- Homepage: featured vehicles ---------- */
  var featured = byId("featured-grid");
  if (featured) {
    cars.filter(function (v) { return v.featured; }).slice(0, 6).forEach(function (v) {
      featured.appendChild(T.vehicleCard(v));
    });
  }

  /* ---------- Homepage: rate card (the whole fleet as a price list) ---------- */
  var rateCard = byId("rate-card");
  if (rateCard) {
    categories.forEach(function (cat) {
      var rows = cars.filter(function (v) { return v.category === cat.id; }).map(function (v) {
        var p = T.price(v);
        return el("li", {}, [el("a", { href: T.url.vehicle(v.slug) }, [
          el("span", { "class": "rate__name", text: v.displayName }),
          el("span", { "class": "rate__leader", "aria-hidden": "true" }),
          el("span", { "class": "rate__price", text: p.main })
        ])]);
      });
      if (!rows.length) return;
      rateCard.appendChild(el("section", { "class": "rate__group" }, [
        el("h3", {}, [el("a", { href: T.url.fleet + "?category=" + cat.id, text: cat.name })]),
        el("p", { text: cat.note }),
        el("ul", {}, rows)
      ]));
    });
    var note = byId("rate-note");
    if (note) {
      var pc = SITE.pricing;
      note.textContent = pc.currency && pc.period
        ? "Rates are in " + pc.currency + ", " + pc.period + ". Availability and final arrangements are confirmed by our team."
        : "Hire prices are shown in KES. The rental period and any other applicable charges are agreed directly before booking.";
    }
  }

  /* ---------- Vehicle <select> menus ---------- */
  document.querySelectorAll("select[data-vehicles]").forEach(function (select) {
    categories.forEach(function (cat) {
      var group = el("optgroup", { label: cat.name });
      cars.filter(function (v) { return v.category === cat.id; }).forEach(function (v) {
        group.appendChild(el("option", { value: v.slug, text: v.displayName }));
      });
      if (group.children.length) select.appendChild(group);
    });
  });

  var quickForm = document.querySelector(".slip");
  if (quickForm) {
    var quickPickup = quickForm.elements.pickupDate, quickReturn = quickForm.elements.returnDate;
    var localToday = new Date();
    localToday = new Date(localToday.getTime() - localToday.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    quickPickup.min = localToday;
    quickReturn.min = localToday;
    quickPickup.addEventListener("change", function () {
      quickReturn.min = quickPickup.value || localToday;
    });
  }

  /* ---------- Fleet page ---------- */
  var grid = byId("fleet-grid");
  if (grid) {
    var search = byId("fleet-search"), sort = byId("fleet-sort"), chips = byId("fleet-chips"),
        count = byId("fleet-count"), empty = byId("fleet-empty");
    var active = categories.some(function (c) { return c.id === params.get("category"); }) ? params.get("category") : "all";

    [{ id: "all", name: "All vehicles" }].concat(categories).forEach(function (c) {
      var chip = el("button", { type: "button", "class": "chip", "data-id": c.id, "aria-pressed": String(c.id === active), text: c.name });
      chip.addEventListener("click", function () { active = c.id; render(); });
      chips.appendChild(chip);
    });

    function clean(text) { return text.toLowerCase().replace(/[^a-z0-9]/g, ""); }

    function render() {
      var words = search.value.trim().split(/\s+/).map(clean).filter(Boolean);
      var list = cars.filter(function (v) {
        var haystack = clean(v.displayName + v.make + v.model + categoryName(v.category));
        return (active === "all" || v.category === active) &&
               words.every(function (w) { return haystack.indexOf(w) !== -1; });
      });
      /* Price sorting only makes sense when prices are visible. */
      if (sort.value === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (sort.value === "high") list.sort(function (a, b) { return b.price - a.price; });
      if (sort.value === "name") list.sort(function (a, b) { return a.displayName.localeCompare(b.displayName); });

      grid.textContent = "";
      list.forEach(function (v) { grid.appendChild(T.vehicleCard(v)); });
      chips.querySelectorAll(".chip").forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-id") === active));
      });
      count.textContent = list.length === 1 ? "1 vehicle" : list.length + " vehicles";
      empty.hidden = list.length > 0;
    }

    if (!SITE.draftMode && !(SITE.pricing.currency && SITE.pricing.period)) {
      sort.querySelectorAll('[value="low"], [value="high"]').forEach(function (o) { o.remove(); });
    }
    search.addEventListener("input", render);
    sort.addEventListener("change", render);
    document.querySelectorAll("[data-reset]").forEach(function (button) {
      button.addEventListener("click", function () {
        search.value = ""; sort.value = "default"; active = "all"; render(); search.focus();
      });
    });
    render();
  }

  /* ---------- Vehicle detail page ---------- */
  var detail = byId("vehicle-detail");
  if (detail) {
    var v = cars.filter(function (c) { return c.slug === params.get("v"); })[0];
    if (!v) {
      detail.appendChild(el("div", { "class": "wrap section" }, [
        el("h1", { text: "We couldn't find that vehicle" }),
        el("p", { text: "It may have been removed or the link may be incomplete." }),
        el("p", {}, [el("a", { "class": "btn btn--dark", href: T.url.fleet, text: "See all vehicles" })])
      ]));
      return;
    }
    document.title = v.displayName + " for hire in Kenya | Turbo Miles Cars";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = "Enquire about the " + v.displayName + " for hire in Kenya from Turbo Miles Cars. View its KES hire price and contact us about availability.";
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.content = document.title;
    if (ogDescription) ogDescription.content = meta ? meta.content : document.title;

    var p = T.price(v);
    var main = el("div", { "class": "gallery__main" }, [T.media(v, v.images[0], true)]);
    var gallery = el("div", { "class": "gallery" }, [main]);
    if (v.images.length > 1) {
      var thumbs = el("div", { "class": "gallery__thumbs" });
      v.images.forEach(function (file, i) {
        var button = el("button", { type: "button", "aria-label": "Show photo " + (i + 1), "aria-pressed": String(i === 0) }, [T.media(v, file)]);
        button.addEventListener("click", function () {
          main.textContent = ""; main.appendChild(T.media(v, file, true));
          thumbs.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
        });
        thumbs.appendChild(button);
      });
      gallery.appendChild(thumbs);
    }

    var specs = Object.assign({ "Body type": v.bodyType }, v.year ? { "Year": v.year } : {}, v.specifications || {});
    var specList = null;
    if (Object.keys(specs).length) {
      specList = el("dl", { "class": "specs" });
      Object.keys(specs).forEach(function (key) {
        specList.appendChild(el("div", {}, [el("dt", { text: key }), el("dd", { text: String(specs[key]) })]));
      });
    }

    detail.appendChild(el("div", { "class": "wrap detail" }, [
      gallery,
      el("div", { "class": "detail__info" }, [
        el("p", { "class": "crumbs" }, [el("a", { href: T.url.fleet, text: "Our fleet" }), el("span", { text: " / " }),
          el("a", { href: T.url.fleet + "?category=" + v.category, text: categoryName(v.category) })]),
        el("h1", { text: v.displayName }),
        el("p", { "class": "price price--large" + (p.confirmed ? "" : " price--pending") }, [
          el("strong", { text: p.main }), p.sub ? el("span", { text: p.sub }) : null]),
        el("p", { text: v.description }),
        specList,
        el("div", { "class": "btn-row" }, [
          el("a", { "class": "btn btn--dark", href: T.url.book(v.slug), text: "Make a booking enquiry" }),
          el("a", { "class": "btn btn--line", target: "_blank", rel: "noopener",
            href: T.url.whatsapp("Hello Turbo Miles Cars, I would like to enquire about the " + v.displayName +
              ". Listed hire price: " + T.priceMessage(v) + ". Please confirm the arrangements and availability."),
            text: "Enquire on WhatsApp" })
        ]),
        el("p", { "class": "small", text: "An enquiry does not reserve the vehicle. Our team checks availability and confirms the arrangements with you." })
      ])
    ]));

    var similar = cars.filter(function (c) { return c.category === v.category && c.slug !== v.slug; }).slice(0, 3);
    if (similar.length) {
      detail.appendChild(el("section", { "class": "section section--sage" }, [el("div", { "class": "wrap" }, [
        el("h2", { text: "Similar vehicles" }),
        el("div", { "class": "grid" }, similar.map(T.vehicleCard))
      ])]));
    }
  }

  /* ---------- Services page ---------- */
  var services = byId("service-list");
  if (services) {
    var shown = SITE.services.filter(function (s) { return s.confirmed || SITE.draftMode; });
    shown.forEach(function (s) {
      services.appendChild(el("li", {}, [
        el("h3", { text: s.title }), el("p", { text: s.text }),
        s.confirmed ? null : el("span", { "class": "flag", text: "To confirm with client" })
      ]));
    });
    byId("services-extra").hidden = shown.length === 0;
  }
})();
