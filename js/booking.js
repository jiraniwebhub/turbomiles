/* ==========================================================================
   Booking enquiry: validation and WhatsApp message.
   Nothing is stored in the browser or sent to a server.
   ========================================================================== */
(function () {
  "use strict";

  var form = document.getElementById("booking-form");
  if (!form) return;

  var SITE = window.SITE, T = window.TMC;
  var f = form.elements;
  var result = document.getElementById("booking-result");
  var params = new URLSearchParams(window.location.search);

  /* Today in the visitor's own time zone, as yyyy-mm-dd. */
  function today() {
    var d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function readable(iso) {
    return new Date(iso + "T12:00:00").toLocaleDateString("en-GB",
      { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }
  function findCar(slug) {
    return window.VEHICLES.filter(function (v) { return v.slug === slug; })[0];
  }

  f.pickupDate.min = today();
  f.returnDate.min = today();
  f.pickupDate.addEventListener("change", function () {
    f.returnDate.min = f.pickupDate.value || today();
  });

  /* Pre-fill from links such as ?vehicle=toyota-prado&pickup=2026-12-28 */
  if (findCar(params.get("vehicle"))) f.vehicle.value = params.get("vehicle");
  ["pickupDate", "returnDate"].forEach(function (name) {
    var value = params.get(name);
    if (/^\d{4}-\d{2}-\d{2}$/.test(value || "")) f[name].value = value;
  });
  f.returnDate.min = f.pickupDate.value || today();

  var priceSummary = document.getElementById("booking-price");
  function updatePrice() {
    var vehicle = findCar(f.vehicle.value);
    if (!vehicle) { priceSummary.hidden = true; return; }
    var p = T.price(vehicle);
    document.getElementById("booking-price-name").textContent = vehicle.displayName;
    document.getElementById("booking-price-amount").textContent = p.main;
    document.getElementById("booking-price-period").textContent = p.confirmed
      ? p.sub : "Rental period and final charges are agreed directly before booking.";
    priceSummary.hidden = false;
  }
  f.vehicle.addEventListener("change", updatePrice);
  updatePrice();

  /* Each rule returns an error message, or "" when the field is fine. */
  var rules = {
    fullName: function (v) { return v.length >= 2 ? "" : "Enter your full name."; },
    phone: function (v) {
      var digits = v.replace(/[\s()-]/g, "");
      /* Kenyan 07.. / 01.. / +254.. or another international number starting with + */
      return /^(0[17]\d{8}|(\+?254)[17]\d{8}|\+(?!254)[1-9]\d{7,14})$/.test(digits) ? "" :
        "Enter a valid phone number, for example 0712 345 678 or +44 7700 900123.";
    },
    vehicle: function (v) { return findCar(v) ? "" : "Choose a vehicle from the list."; },
    pickupDate: function (v) {
      if (!v) return "Choose a pickup date.";
      return v >= today() ? "" : "The pickup date can't be in the past.";
    },
    returnDate: function (v) {
      if (!v) return "Choose a return date.";
      if (v < today()) return "The return date can't be in the past.";
      return f.pickupDate.value && v < f.pickupDate.value ? "The return date can't be before the pickup date." : "";
    },
    pickupLocation: function (v) { return v.length >= 2 ? "" : "Tell us where you'd like to pick up."; },
    returnLocation: function (v) { return v.length >= 2 ? "" : "Tell us where you'd like to return."; }
  };

  function check(name) {
    var input = f[name];
    var message = rules[name](input.value.trim());
    var error = document.getElementById(input.id + "-error");
    error.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  Object.keys(rules).forEach(function (name) {
    f[name].addEventListener("blur", function () { if (f[name].value) check(name); });
    f[name].addEventListener("input", function () {
      if (f[name].getAttribute("aria-invalid") === "true") check(name);
    });
  });

  f.sameLocation.addEventListener("change", sync);
  f.pickupLocation.addEventListener("input", sync);
  function sync() {
    f.returnLocation.readOnly = f.sameLocation.checked;
    if (f.sameLocation.checked) f.returnLocation.value = f.pickupLocation.value;
  }

  function buildMessage() {
    var vehicle = findCar(f.vehicle.value);
    return [
      "Hello Turbo Miles Cars,",
      "",
      "I would like to make a booking enquiry.",
      "",
      "Name: " + f.fullName.value.trim(),
      "Phone: " + f.phone.value.trim(),
      "Vehicle: " + vehicle.displayName,
      "Hire price: " + T.priceMessage(vehicle),
      "Pickup date: " + readable(f.pickupDate.value),
      "Return date: " + readable(f.returnDate.value),
      "Pickup location: " + f.pickupLocation.value.trim(),
      "Return location: " + f.returnLocation.value.trim(),
      "Additional information: " + (f.notes.value.trim() || "None"),
      "",
      "Kindly confirm availability and advise on the next steps.",
      "",
      "Thank you."
    ].join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    sync();
    var invalid = Object.keys(rules).filter(function (name) { return !check(name); });
    if (invalid.length) {
      result.hidden = true;
      f[invalid[0]].focus();
      return;
    }
    var message = buildMessage();
    var link = T.url.whatsapp(message);
    document.getElementById("result-link").href = link;
    document.getElementById("result-message").textContent = message;
    result.hidden = false;
    result.focus();
    result.scrollIntoView({ block: "start" });
    window.open(link, "_blank", "noopener");
  });

  /* If the customer edits anything, the old message is out of date. */
  form.addEventListener("input", function () { result.hidden = true; });

  var copy = document.getElementById("result-copy");
  copy.addEventListener("click", function () {
    var text = document.getElementById("result-message").textContent;
    var done = function (ok) { copy.textContent = ok ? "Message copied" : "Select the text above to copy it"; };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });
})();
