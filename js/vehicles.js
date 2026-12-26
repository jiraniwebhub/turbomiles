/* ==========================================================================
   TURBO MILES CARS: FLEET DATA
   Every car on the site comes from this list.

   ADD A CAR:     copy one line, change the values, keep the slug unique.
   REMOVE A CAR:  delete its line.
   CHANGE PRICE:  edit the number after price (no commas).
   ADD PHOTOS:    put files in images/vehicles/ and list them, e.g.
                  images: ["toyota-prado-front.jpg", "toyota-prado-interior.jpg"]
                  The first photo is the cover.
   OPTIONAL:      year: 2019, specifications: { "Transmission": "Automatic" }
                  Add these only when the client has verified them.
   ========================================================================== */

/* Categories, in the order they appear. "shape" picks the placeholder drawing. */
window.CATEGORIES = [
  { id: "economy", name: "Economy", note: "Compact cars for everyday trips" },
  { id: "sedans", name: "Sedans and wagons", note: "Saloons and estates for town and highway" },
  { id: "suv", name: "SUVs", note: "Higher-riding vehicles in several sizes" },
  { id: "family", name: "Family vehicles", note: "Vans for travelling together" },
  { id: "luxury", name: "Luxury", note: "Premium cars for occasions that call for them" }
];

/* Helper: keeps each vehicle to one readable line. */
function car(slug, make, model, displayName, category, shape, price, extra) {
  return Object.assign({
    id: slug, slug: slug, make: make, model: model, displayName: displayName,
    category: category, shape: shape, price: price,
    currency: "", pricingUnit: "",     // leave empty to use the settings in config.js
    images: [], description: "", featured: false
  }, extra || {});
}

window.VEHICLES = [
  car("mazda-demio", "Mazda", "Demio", "Mazda Demio", "economy", "hatch", 3500,
      { featured: true, images: ["mazda-demio.jpg"], description: "A compact hatchback from our economy range, suited to getting around town." }),
  car("nissan-note", "Nissan", "Note", "Nissan Note", "economy", "hatch", 3500,
      { images: ["nissan-note.jpg"], description: "A compact hatchback from our economy range for everyday journeys." }),
  car("honda-fit", "Honda", "Fit", "Honda Fit", "economy", "hatch", 3500,
      { images: ["honda-fit.jpg", "honda-fit-2.jpg"], description: "A compact hatchback from our economy range that is easy to park." }),

  car("toyota-fielder", "Toyota", "Fielder", "Toyota Fielder", "sedans", "wagon", 4000,
      { featured: true, images: ["toyota-fielder.jpg"], description: "A Toyota estate car, a practical choice when you are carrying bags." }),
  car("toyota-premio", "Toyota", "Premio", "Toyota Premio", "sedans", "sedan", 4000,
      { images: ["toyota-premio.jpg"], description: "A Toyota saloon for town driving and longer road trips." }),
  car("toyota-axio", "Toyota", "Axio", "Toyota Axio", "sedans", "sedan", 4000,
      { images: ["toyota-axio.jpg"], description: "A neat Toyota saloon for everyday travel." }),
  car("toyota-mark-x", "Toyota", "Mark X", "Toyota Mark X", "sedans", "sedan", 6500,
      { images: ["toyota-mark-x.jpg"], description: "A Toyota saloon with a sportier look, for drivers who want more presence." }),

  car("nissan-x-trail", "Nissan", "X-Trail", "Nissan X-Trail", "suv", "suv", 6500,
      { images: ["nissan-x-trail.jpg"], description: "A Nissan SUV with a raised driving position." }),
  car("mazda-cx-5", "Mazda", "CX-5", "Mazda CX-5", "suv", "suv", 7500,
      { images: ["mazda-cx-5.jpg"], description: "A Mazda SUV with clean, modern styling." }),
  car("toyota-harrier", "Toyota", "Harrier", "Toyota Harrier", "suv", "suv", 9000,
      { featured: true, images: ["toyota-harrier.jpg"], description: "A Toyota SUV known for its smooth, refined styling." }),
  car("toyota-rav4", "Toyota", "RAV4", "Toyota RAV4", "suv", "suv", 9000,
      { images: ["toyota-rav4.jpg"], description: "A Toyota SUV that works well for city driving and road trips." }),
  car("toyota-prado", "Toyota", "Prado", "Toyota Prado", "suv", "offroad", 14000,
      { featured: true, images: ["toyota-prado.jpg"], description: "A large Toyota SUV with an upright, commanding shape." }),
  car("toyota-v8", "Toyota", "V8", "Toyota V8", "suv", "offroad", 25000,
      { images: ["toyota-v8.jpg"], description: "Toyota's large V8 SUV, for travel with real road presence." }),

  car("toyota-noah", "Toyota", "Noah", "Toyota Noah", "family", "van", 6500,
      { images: ["toyota-noah.jpg"], description: "A Toyota van for families and groups travelling together." }),
  car("toyota-voxy", "Toyota", "Voxy", "Toyota Voxy", "family", "van", 6500,
      { images: ["toyota-voxy.jpg"], description: "A Toyota van with a bold front, for group and family travel." }),
  car("toyota-estima", "Toyota", "Estima", "Toyota Estima", "family", "van", 6500,
      { images: ["toyota-estima.jpg"], description: "A spacious Toyota people carrier for comfortable family and group travel." }),

  car("mercedes-benz-c200", "Mercedes-Benz", "C200", "Mercedes-Benz C200", "luxury", "sedan", 16000,
      { images: ["mercedes-benz-c200.jpg"], description: "A Mercedes-Benz saloon for business meetings and smart occasions." }),
  car("mercedes-benz-e250", "Mercedes-Benz", "E250", "Mercedes-Benz E250", "luxury", "sedan", 20000,
      { featured: true, images: ["mercedes-benz-e250.jpg"], description: "An executive Mercedes-Benz saloon for travel that should feel polished." }),
  car("mercedes-benz-v-class", "Mercedes-Benz", "V-Class", "Mercedes-Benz V-Class", "luxury", "van", 40000,
      { featured: true, images: ["mercedes-benz-v-class.jpg"], description: "A premium Mercedes-Benz van for groups who want to arrive in comfort." }),
  car("mercedes-benz-s550", "Mercedes-Benz", "S550", "Mercedes-Benz S550", "luxury", "sedan", 50000,
      { images: ["mercedes-benz-s550.jpg"], description: "A flagship Mercedes-Benz saloon for important arrivals." }),
  car("range-rover", "Land Rover", "Range Rover", "Range Rover", "luxury", "offroad", 60000,
      { images: ["range-rover.jpg"], description: "A luxury SUV with an unmistakable profile." }),
  car("mercedes-benz-g-wagon", "Mercedes-Benz", "G-Wagon", "Mercedes-Benz G-Wagon", "luxury", "offroad", 100000,
      { images: ["mercedes-benz-g-wagon.jpg"], description: "The square-shouldered Mercedes-Benz SUV that is hard to miss." }),
  car("bentley", "Bentley", "Bentley", "Bentley", "luxury", "sedan", 130000,
      { images: ["bentley.jpg"], description: "Our Bentley, for occasions where the car is part of the moment. Ask us which model it is." })
];
