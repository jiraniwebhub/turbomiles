/* ==========================================================================
   Shared behaviour: header, footer, contact details, vehicle cards, pricing.
   Each page sets <body data-root="" data-page="home"> ("../" for sub-folders).
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE;
  var body = document.body;
  var root = body.getAttribute("data-root") || "";
  var page = body.getAttribute("data-page") || "";

  var url = {
    home: root + "index.html",
    fleet: root + "fleet/index.html",
    vehicle: function (slug) { return root + "fleet/vehicle-details.html?v=" + encodeURIComponent(slug); },
    book: function (slug) { return root + "book/index.html" + (slug ? "?vehicle=" + encodeURIComponent(slug) : ""); },
    page: function (name) { return root + name + "/index.html"; },
    whatsapp: function (text) {
      return "https://wa.me/" + SITE.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
    }
  };

  /* Small DOM builder. Text is always set as text, never as HTML. */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "text") node.textContent = attrs[key];
      else if (key === "html") node.innerHTML = attrs[key];   // fixed, trusted markup only
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) { if (child) node.appendChild(child); });
    return node;
  }

  /* ---------- Pricing ---------- */
  function price(vehicle) {
    var currency = vehicle.currency || SITE.pricing.currency;
    var period = vehicle.pricingUnit || SITE.pricing.period;
    var amount = Number(vehicle.price).toLocaleString("en-KE");
    if (vehicle.price && currency && period) {
      return { main: currency + " " + amount, sub: period, confirmed: true };
    }
    return {
      main: (currency ? currency + " " : "") + amount,
      sub: "Hire price",
      confirmed: false
    };
  }

  function priceMessage(vehicle) {
    var p = price(vehicle);
    return p.main + (p.confirmed ? " (" + p.sub + ")" : " (rental period agreed before booking)");
  }

  /* ---------- Placeholder drawings (generic body shapes, not real models) ---------- */
  var SHAPES = {
    hatch:   "M22 92 C22 76 32 72 50 70 L84 66 C104 48 126 38 160 37 L214 38 C236 40 252 54 262 72 C272 75 278 80 278 92",
    sedan:   "M16 92 C16 76 28 72 48 70 L86 66 C108 48 128 40 158 39 L190 40 C214 43 230 56 244 66 L270 70 C282 73 286 80 286 92",
    wagon:   "M16 92 C16 76 28 72 48 70 L86 66 C106 46 128 39 160 39 L240 41 C258 44 268 58 274 70 C282 74 284 80 284 92",
    suv:     "M20 92 C20 72 30 66 52 64 L86 60 C102 40 122 30 154 30 L228 31 C250 34 260 48 268 62 C278 66 282 74 282 92",
    offroad: "M22 92 L22 62 L80 58 L98 26 L256 26 L268 58 L280 62 L280 92",
    van:     "M18 92 C18 74 26 68 48 62 L90 32 C100 26 112 24 130 24 L244 26 C268 28 278 40 280 62 L282 92"
  };

  function silhouette(shape, className) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 300 130");
    svg.setAttribute("class", "silhouette " + (className || ""));
    svg.setAttribute("aria-hidden", "true");
    var outline = SHAPES[shape] || SHAPES.sedan;
    var start = outline.match(/^M(\d+) (\d+)/);
    var endX = outline.trim().split(/[ ]/).slice(-2)[0];
    /* body line, two wheel arches, two wheels, ground */
    var d = outline + " L" + (Number(String(endX).replace(/\D/g, "")) || 280) + " 98 L250 98" +
            " A28 28 0 0 0 194 98 L106 98 A28 28 0 0 0 50 98 L" + start[1] + " 98 Z";
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
    [78, 222].forEach(function (cx) {
      [21, 9].forEach(function (r) {
        var c = document.createElementNS(ns, "circle");
        c.setAttribute("cx", cx); c.setAttribute("cy", 98); c.setAttribute("r", r);
        svg.appendChild(c);
      });
    });
    var ground = document.createElementNS(ns, "path");
    ground.setAttribute("d", "M0 120 H300");
    ground.setAttribute("class", "ground");
    svg.appendChild(ground);
    return svg;
  }

  /* Model-reference photo if supplied, otherwise a neutral vehicle silhouette. */
  function media(vehicle, file, eager) {
    var box = el("div", { "class": "media" });
    function placeholder() {
      box.textContent = "";
      box.classList.add("media--empty");
      box.appendChild(silhouette(vehicle.shape));
      box.appendChild(el("span", { "class": "media__note", text: "Vehicle illustration" }));
    }
    if (!file) { placeholder(); return box; }
    var img = el("img", {
      src: root + "images/vehicles/" + file,
      alt: "Illustrative " + vehicle.displayName + " vehicle image",
      width: "800", height: "600", decoding: "async",
      loading: eager ? "eager" : "lazy"
    });
    img.addEventListener("error", placeholder);
    box.appendChild(img);
    box.appendChild(el("span", { "class": "media__label", text: "Illustrative image" }));
    return box;
  }

  function vehicleCard(vehicle) {
    var category = window.CATEGORIES.filter(function (c) { return c.id === vehicle.category; })[0];
    var p = price(vehicle);
    var link = el("a", { href: url.vehicle(vehicle.slug), "class": "card__media", tabindex: "-1", "aria-hidden": "true" }, [
      media(vehicle, vehicle.images[0])
    ]);
    return el("article", { "class": "card" }, [
      link,
      el("div", { "class": "card__body" }, [
        el("h3", {}, [el("a", { href: url.vehicle(vehicle.slug), text: vehicle.displayName })]),
        el("p", { "class": "card__category", text: category ? category.name : "" }),
        el("p", { "class": "card__body-type", text: vehicle.bodyType }),
        el("p", { "class": "card__description", text: vehicle.description }),
        el("p", { "class": "price" + (p.confirmed ? "" : " price--pending") }, [
          el("strong", { text: p.main }), p.sub ? el("span", { text: p.sub }) : null
        ]),
        el("div", { "class": "card__actions" }, [
          el("a", { href: url.whatsapp("Hello Turbo Miles Cars, I would like to enquire about the " + vehicle.displayName +
            ". Listed hire price: " + priceMessage(vehicle) + ". Please confirm the arrangements and availability."),
            target: "_blank", rel: "noopener", "class": "btn btn--dark", text: "Enquire on WhatsApp",
            "aria-label": "Enquire about the " + vehicle.displayName + " on WhatsApp" }),
          el("a", { href: url.vehicle(vehicle.slug), "class": "btn btn--line", text: "View details", "aria-label": "View details of the " + vehicle.displayName })
        ])
      ])
    ]);
  }

  window.TMC = { url: url, el: el, price: price, priceMessage: priceMessage, media: media,
    silhouette: silhouette, vehicleCard: vehicleCard, root: root };

  /* ---------- Header ---------- */
  var NAV = [
    ["home", "Home", url.home],
    ["fleet", "Our fleet", url.fleet],
    ["how", "How it works", url.page("how-it-works")],
    ["about", "About us", url.page("about")],
    ["services", "Services", url.page("services")],
    ["contact", "Contact", url.page("contact")]
  ];

  function brand() {
    return el("a", { href: url.home, "class": "brand" }, [
      el("img", { src: root + "images/brand/logo-mark.svg", alt: "", width: "44", height: "44" }),
      el("span", { "class": "brand__name", text: SITE.name })
    ]);
  }

  function navLinks() {
    return NAV.map(function (item) {
      var a = el("a", { href: item[2], text: item[1] });
      if (item[0] === page) a.setAttribute("aria-current", "page");
      return el("li", {}, [a]);
    });
  }

  function buildHeader() {
    var mount = document.getElementById("site-header");
    if (!mount) return;
    var toggle = el("button", { type: "button", "class": "nav-toggle", "aria-expanded": "false", "aria-controls": "site-nav" }, [
      el("span", { "class": "nav-toggle__bars", "aria-hidden": "true" }), el("span", { text: "Menu" })
    ]);
    var nav = el("nav", { id: "site-nav", "class": "site-nav", "aria-label": "Main" }, [
      el("ul", {}, navLinks()),
      el("a", { href: url.book(), "class": "btn btn--gold", text: "Book an enquiry" })
    ]);
    mount.appendChild(el("div", { "class": "wrap header__inner" }, [brand(), toggle, nav]));

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      mount.classList.toggle("is-open", open);
      body.classList.toggle("no-scroll", open);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mount.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Footer and mobile contact bar ---------- */
  function buildFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;
    function list(title, items) {
      return el("div", {}, [el("h2", { text: title }), el("ul", {}, items.map(function (i) {
        return el("li", {}, [el("a", { href: i[1], text: i[0] })]);
      }))]);
    }
    mount.appendChild(el("div", { "class": "wrap footer__grid" }, [
      el("div", { "class": "footer__brand" }, [
        brand(),
        el("p", { text: "Vehicle enquiries are handled directly with our team, who can confirm availability and arrangements." })
      ]),
      list("Explore", [["Our fleet", url.fleet], ["Services", url.page("services")], ["How it works", url.page("how-it-works")], ["About us", url.page("about")], ["FAQ", url.page("faq")]]),
      list("Contact", [["Call " + SITE.phoneDisplay, "tel:" + SITE.phoneLink], ["WhatsApp us", url.whatsapp("Hello Turbo Miles Cars, I would like to ask about hiring a vehicle.")], [SITE.email, "mailto:" + SITE.email], ["Contact page", url.page("contact")]])
    ]));
    mount.appendChild(el("div", { "class": "wrap footer__base" }, [
      el("p", { text: "© " + new Date().getFullYear() + " " + SITE.name + ". All rights reserved." }),
      el("p", {}, [
        el("a", { href: url.page("privacy-policy"), text: "Privacy Policy" }),
        el("a", { href: url.page("terms-and-conditions"), text: "Terms and Conditions" })
      ])
    ]));
    if (page !== "book") {
      body.appendChild(el("div", { "class": "mobile-bar" }, [
        el("a", { href: "tel:" + SITE.phoneLink, "class": "btn btn--line", text: "Call us" }),
        el("a", { href: url.book(), "class": "btn btn--gold", text: "Book an enquiry" })
      ]));
      body.classList.add("has-mobile-bar");
    }
  }

  /* ---------- Fill [data-contact] elements from config.js ---------- */
  function bindContacts() {
    var map = {
      phone: ["tel:" + SITE.phoneLink, SITE.phoneDisplay],
      email: ["mailto:" + SITE.email, SITE.email],
      whatsapp: [url.whatsapp("Hello Turbo Miles Cars, I would like to ask about hiring a vehicle."), SITE.phoneDisplay]
    };
    document.querySelectorAll("[data-contact]").forEach(function (node) {
      var entry = map[node.getAttribute("data-contact")];
      if (!entry) return;
      if (node.tagName === "A") node.href = entry[0];
      if (!node.hasAttribute("data-keep-text")) node.textContent = entry[1];
    });
    document.querySelectorAll("a[data-whatsapp]").forEach(function (a) {
      a.href = url.whatsapp(a.getAttribute("data-whatsapp"));
      a.target = "_blank"; a.rel = "noopener";
    });
  }

  buildHeader();
  buildFooter();
  bindContacts();
  body.classList.toggle("draft", SITE.draftMode);
  if (SITE.legalReviewed) body.classList.add("legal-reviewed");
})();
