# Turbo Miles Cars website

A static website in HTML, CSS and vanilla JavaScript. No build step, no installs.

## Open it
- Unzip, then open the `turbo-miles-cars` folder in VS Code (File > Open Folder).
- Double-click `index.html`, or install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server** (better: reloads as you save).
- An internet connection is needed for the Google Fonts; without it, fallback fonts show.

## Structure
```
index.html                  Homepage
fleet/index.html            Fleet with search, filters and sorting
fleet/vehicle-details.html  One page for every vehicle (?v=slug)
book/index.html             Booking enquiry form
about/ services/ how-it-works/ faq/ contact/ privacy-policy/ terms-and-conditions/
css/style.css               Colours, type and components
css/responsive.css          Screen-size rules
js/config.js                Contact details and publishing switches
js/vehicles.js              The fleet
js/main.js                  Header, footer, vehicle cards, pricing display
js/fleet.js                 Homepage lists, fleet, detail and services pages
js/booking.js               Form checks and WhatsApp message
images/brand | logo | vehicles
CLIENT-INFORMATION-REQUIRED.md
404.html  robots.txt  sitemap.xml  favicon.ico
```

## Common updates
| Task | Where |
|---|---|
| Phone, WhatsApp, email | `js/config.js` (see note below) |
| Add or remove a vehicle | `js/vehicles.js`: copy or delete one `car(...)` entry |
| Change a price | `js/vehicles.js`: the number, no commas |
| Pricing period | `js/config.js` > `pricing.period` (set only after client confirmation; currency is KES) |
| Vehicle photos | Put approved, actual vehicle photos in `images/vehicles/` and list them in the matching car's `images` array |
| Hero photo | Put it in `images/brand/`, set `heroImage` in `js/config.js` |
| Featured cars | `featured: true` in `js/vehicles.js` (first 6 show) |
| Services | `js/config.js` > `services`, set `confirmed: true` |
| WhatsApp message wording | `buildMessage()` in `js/booking.js` |
| Page text | The page's `index.html` |
| Menu and footer | `js/main.js` |

Example photo entry:
```js
car("toyota-prado", "Toyota", "Prado", "Toyota Prado", "suv", "offroad", "SUV", 14000,
    "A spacious SUV suited to longer journeys.", ["toyota-prado-front.jpg"], true),
```

**Changing contact details:** `config.js` updates every page as it loads. The HTML also carries the
numbers as a fallback (for search engines and visitors without JavaScript), so also run
VS Code's Search and Replace (Ctrl+Shift+H) for the old number or email.

## Before publishing
- [ ] Confirm the pricing period; currency is confirmed as KES
- [ ] Replace illustrative vehicle images with client-approved actual photos; confirm usage permission and plate treatment
- [ ] Confirm services; set `confirmed: true` for those offered
- [ ] Resolve all items in `CLIENT-INFORMATION-REQUIRED.md`
- [ ] Business approves Privacy Policy and Terms; set `legalReviewed: true`
- [ ] Set `draftMode: false` after review of client-facing copy and unresolved notes
- [ ] Add confirmed-domain canonical, Open Graph image and sitemap URLs
- [ ] Send a real test enquiry from a phone

### Still needed from the client
See [CLIENT-INFORMATION-REQUIRED.md](./CLIENT-INFORMATION-REQUIRED.md) for the per-vehicle
specification/photo checklist and the business-wide questions. The fleet contains the 22
client-supplied vehicles and prices in KES; the pricing period remains unconfirmed.

## Deploy
Upload the **contents** of the folder to any static host:
- **Netlify:** app.netlify.com/drop, drag the folder in.
- **cPanel hosting:** upload into `public_html`.
- **GitHub Pages:** push to a repository and enable Pages. `404.html` assumes the site is at the domain root.

After publishing, add the domain in Google Search Console and submit `sitemap.xml`.

## Testing checklist after any change
Open the homepage, fleet (search "prado", try a category, Reset), one vehicle page, and the booking form
(try a return date before pickup). Check the browser console (F12) for errors and try a phone-width window.
