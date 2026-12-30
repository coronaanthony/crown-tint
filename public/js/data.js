export const VEHICLES = [
  { id: "sedan", label: "Sedan"},
  { id: "coupe", label: "Coupe"},
  { id: "suv",   label: "SUV" },
  { id: "van", label: "Van"},
  { id: "truck", label: "Truck" },
];
export const FILMS = [
  { id: "standard", label: "Standard" },
  { id: "ceramic",  label: "Ceramic" },
];


export const SERVICES = [
  {
    id: "window-tint",
    name: "Window Tint",
    desc: "Heat, glare and UV protection",
    options: [
      { id: "full",       name: "Full Car",         desc: "All side windows + rear windshield" },
      { id: "front-two",  name: "Front Two",        desc: "Driver and passenger windows only" },
      { id: "rear",       name: "Rear Windshield",  desc: "Back glass only" },
      { id: "strip",      name: "Windshield Strip", desc: "Cuts sun glare" },
      { id: "windshield", name: "Full Windshield",  desc: "Front windshield heat-blocking tint" },   // only if they do it
      { id: "sunroof",    name: "Sunroof",          desc: "Glass roof panels" },
      { id: "removal",    name: "Tint Removal",     desc: "Old or bubbled tint" },
    ],
  },
  {
    id: "vinyl-wrap", 
    name: "Vinyl Wrap", 
    desc: "Color changes, accents and decals", 
  },
  {
    id: "light-tint", 
    name: "Headlight & Taillight Tint", 
    desc: "Smoked look for your lights", 
  },
  {
    id: "windshield-chip", 
    name: "Windshield Chip Repair", 
    desc: "Stop chips before they spread", 
  },
  {
    id: "ceramic-coating", 
    name: "Ceramic Coating", 
    desc: "Long-lasting shine and protection", 
  },
  {
    id: "remote-start", 
    name: "Remote Start", 
    desc: "Warm-up car on cold mornings", 
  }
];