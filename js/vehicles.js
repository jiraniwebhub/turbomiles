/* ==========================================================================
   TURBO MILES CARS: FLEET DATA
   Every vehicle and supplied price is maintained in this list.

   Vehicle specifications and availability are added only after client
   confirmation. Photos currently shown are illustrative, not fleet photos.
   ========================================================================== */

window.CATEGORIES = [
  { id: "economy", name: "Economy", note: "Compact cars for everyday trips" },
  { id: "sedans", name: "Sedans and wagons", note: "Saloons and estates for town and highway" },
  { id: "suv", name: "SUVs", note: "SUVs in several sizes" },
  { id: "family", name: "Family vehicles", note: "MPVs for travelling together" },
  { id: "luxury", name: "Luxury", note: "Premium vehicles for special occasions" }
];

function car(slug, make, model, displayName, category, shape, bodyType, price, description, images, featured) {
  return {
    id: slug, slug: slug, make: make, model: model, displayName: displayName,
    category: category, shape: shape, bodyType: bodyType, price: price,
    currency: "", pricingUnit: "", images: images || [], description: description,
    featured: Boolean(featured), photoStatus: images && images.length ? "illustrative" : "missing"
  };
}

window.VEHICLES = [
  car("mazda-demio", "Mazda", "Demio", "Mazda Demio", "economy", "hatch", "Hatchback", 3500,
      "A compact hatchback suited to convenient everyday travel and city journeys.", ["mazda-demio.jpg"], true),
  car("nissan-note", "Nissan", "Note", "Nissan Note", "economy", "hatch", "Hatchback", 3500,
      "A compact hatchback suited to practical everyday trips around town.", ["nissan-note.jpg"]),
  car("honda-fit", "Honda", "Fit", "Honda Fit", "economy", "hatch", "Hatchback", 3500,
      "A compact hatchback suited to convenient city travel and daily errands.", ["honda-fit.jpg"]),

  car("toyota-fielder", "Toyota", "Fielder", "Toyota Fielder", "sedans", "wagon", "Station wagon", 4000,
      "A practical station wagon offering useful passenger and luggage space for everyday travel.", ["toyota-fielder.jpg"], true),
  car("toyota-premio", "Toyota", "Premio", "Toyota Premio", "sedans", "sedan", "Saloon", 4000,
      "A saloon suited to everyday journeys and comfortable travel between destinations.", ["toyota-premio.jpg"]),
  car("toyota-axio", "Toyota", "Axio", "Toyota Axio", "sedans", "sedan", "Saloon", 4000,
      "A compact saloon suited to everyday travel around town and beyond.", ["toyota-axio.jpg"]),
  car("toyota-mark-x", "Toyota", "Mark X", "Toyota Mark X", "sedans", "sedan", "Saloon", 6500,
      "A distinctive saloon suited to customers looking for a refined option for their journey.", ["toyota-mark-x.jpg"]),

  car("toyota-noah", "Toyota", "Noah", "Toyota Noah", "family", "van", "MPV", 6500,
      "A family-oriented MPV designed to accommodate larger passenger groups.", ["toyota-noah.jpg"]),
  car("toyota-voxy", "Toyota", "Voxy", "Toyota Voxy", "family", "van", "MPV", 6500,
      "A versatile MPV suited to group travel and family journeys.", ["toyota-voxy.jpg"]),

  car("nissan-x-trail", "Nissan", "X-Trail", "Nissan X-Trail", "suv", "suv", "SUV", 6500,
      "A mid-size SUV suited to everyday travel and longer journeys.", []),
  car("mazda-cx-5", "Mazda", "CX-5", "Mazda CX-5", "suv", "suv", "SUV", 7500,
      "A mid-size SUV suited to everyday journeys and travel between destinations.", ["mazda-cx-5.jpg"]),
  car("toyota-harrier", "Toyota", "Harrier", "Toyota Harrier", "suv", "suv", "SUV", 9000,
      "A refined SUV suited to comfortable everyday travel and longer journeys.", ["toyota-harrier.jpg"], true),
  car("toyota-rav4", "Toyota", "RAV4", "Toyota RAV4", "suv", "suv", "SUV", 9000,
      "A versatile SUV suited to city journeys and travel beyond town.", ["toyota-rav4.jpg"]),
  car("toyota-prado", "Toyota", "Prado", "Toyota Prado", "suv", "offroad", "SUV", 14000,
      "A spacious SUV suited to customers seeking a comfortable vehicle for longer journeys.", ["toyota-prado.jpg"], true),
  car("toyota-land-cruiser-v8", "Toyota", "Land Cruiser V8", "Toyota Land Cruiser V8", "suv", "offroad", "SUV", 25000,
      "A full-size SUV suited to spacious, comfortable travel.", ["toyota-v8.jpg"]),

  car("mercedes-benz-v-class", "Mercedes-Benz", "V-Class", "Mercedes-Benz V-Class", "luxury", "van", "Luxury van", 40000,
      "A premium van suited to group travel and occasions calling for extra space.", ["mercedes-benz-v-class.jpg"], true),
  car("range-rover", "Land Rover", "Range Rover", "Range Rover", "luxury", "offroad", "Luxury SUV", 60000,
      "A luxury SUV suited to customers seeking a premium vehicle for their journey.", ["range-rover.jpg"]),
  car("mercedes-benz-g-wagon", "Mercedes-Benz", "G-Wagon", "Mercedes-Benz G-Wagon", "luxury", "offroad", "Luxury SUV", 100000,
      "A distinctive luxury SUV suited to premium travel and special occasions.", ["mercedes-benz-g-wagon.jpg"]),
  car("bentley", "Bentley", "Bentley", "Bentley", "luxury", "sedan", "Luxury vehicle", 130000,
      "A luxury vehicle suited to premium travel and special occasions.", []),

  car("mercedes-benz-c200", "Mercedes-Benz", "C200", "Mercedes-Benz C200", "luxury", "sedan", "Saloon", 16000,
      "An executive saloon suited to business travel and special occasions.", ["mercedes-benz-c200.jpg"]),
  car("mercedes-benz-e250", "Mercedes-Benz", "E250", "Mercedes-Benz E250", "luxury", "sedan", "Saloon", 20000,
      "An executive saloon suited to business journeys and premium travel.", ["mercedes-benz-e250.jpg"], true),
  car("mercedes-benz-s550", "Mercedes-Benz", "S550", "Mercedes-Benz S550", "luxury", "sedan", "Luxury saloon", 50000,
      "A luxury executive saloon suited to premium travel and special occasions.", ["mercedes-benz-s550.jpg"])
];
