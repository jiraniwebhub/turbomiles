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
404.html  robots.txt  sitemap.xml  favicon.ico
```

## Common updates
| Task | Where |
|---|---|
| Phone, WhatsApp, email | `js/config.js` (see note below) |
| Add or remove a vehicle | `js/vehicles.js`: copy or delete one `car(...)` entry |
| Change a price | `js/vehicles.js`: the number, no commas |
| Currency and period | `js/config.js` > `pricing` |
| Vehicle photos | Put files in `images/vehicles/`, list them in that car's `images: [...]` |
| Hero photo | Put it in `images/brand/`, set `heroImage` in `js/config.js` |
| Featured cars | `featured: true` in `js/vehicles.js` (first 6 show) |
| Services | `js/config.js` > `services`, set `confirmed: true` |
| WhatsApp message wording | `buildMessage()` in `js/booking.js` |
| Page text | The page's `index.html` |
| Menu and footer | `js/main.js` |

Example photo entry:
```js
car("toyota-prado", "Toyota", "Prado", "Toyota Prado", "suv", "offroad", 14000,
    { featured: true, images: ["toyota-prado-front.jpg"], description: "..." }),
```

**Changing contact details:** `config.js` updates every page as it loads. The HTML also carries the
numbers as a fallback (for search engines and visitors without JavaScript), so also run
VS Code's Search and Replace (Ctrl+Shift+H) for the old number or email.

## Before publishing
- [ ] Confirm currency and pricing period; fill in `pricing`
- [ ] Add real photos (and the client's logo)
- [ ] Confirm services; set `confirmed: true` for those offered
- [ ] Client answers the policy questions listed on the FAQ and Terms pages
- [ ] Business approves Privacy Policy and Terms; set `legalReviewed: true`
- [ ] Set `draftMode: false`
- [ ] Replace `YOUR-DOMAIN` in `sitemap.xml` and `robots.txt`
- [ ] Add canonical links and full `og:image` URLs (see the comment in each page's `<head>`)
- [ ] Send a real test enquiry from a phone

### Still needed from the client (Tessy)
Vehicle photos (labelled by car), logo, currency and period, what the rate includes, services offered,
business location and areas served, opening hours, document and age requirements, deposit, insurance,
mileage, fuel, cancellation and late-return terms, data retention period, domain name, confirmation that
"Toyota V8" means the Land Cruiser V8, and which Bentley model it is.

## Deploy
Upload the **contents** of the folder to any static host:
- **Netlify:** app.netlify.com/drop, drag the folder in.
- **cPanel hosting:** upload into `public_html`.
- **GitHub Pages:** push to a repository and enable Pages. `404.html` assumes the site is at the domain root.

After publishing, add the domain in Google Search Console and submit `sitemap.xml`.

## Testing checklist after any change
Open the homepage, fleet (search "prado", try a category, Reset), one vehicle page, and the booking form
(try a return date before pickup). Check the browser console (F12) for errors and try a phone-width window.
