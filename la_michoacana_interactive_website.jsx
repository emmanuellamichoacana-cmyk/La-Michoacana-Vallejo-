import React, { useEffect, useMemo, useState } from "react";

const heroSlides = [
  {
    emoji: "🍦",
    title: "Made From Scratch Ice Cream",
    subtitle: "Creamy flavors made with La Michoacana style.",
    gradient: "from-pink-300 via-yellow-100 to-cyan-200",
  },
  {
    emoji: "🥤",
    title: "Fresh Made Juices",
    subtitle: "Fresh juices, smoothies, aguas frescas, and more.",
    gradient: "from-orange-200 via-pink-200 to-yellow-100",
  },
  {
    emoji: "🎂",
    title: "Custom Cakes & Desserts",
    subtitle: "Sweet treats for birthdays, parties, and celebrations.",
    gradient: "from-purple-200 via-pink-200 to-yellow-100",
  },
  {
    emoji: "🥪",
    title: "Tortas & Bakery Favorites",
    subtitle: "Pan dulce, tortas, and fresh bakery favorites.",
    gradient: "from-yellow-200 via-orange-100 to-pink-200",
  },
];

const locations = [
  {
    name: "La Michoacana Vallejo",
    address: "504 Broadway St, Vallejo, CA",
    phone: "707-649-2140",
    map: "https://www.google.com/maps/search/?api=1&query=504+Broadway+St+Vallejo+CA",
    tag: "Original Location",
  },
  {
    name: "La Michoacana Vacaville",
    address: "153C Peabody Rd, Vacaville, CA",
    phone: "Coming soon",
    map: "https://www.google.com/maps/search/?api=1&query=153C+Peabody+Rd+Vacaville+CA",
    tag: "New Location",
  },
];

const categories = [
  {
    key: "icecream",
    label: "Ice Cream",
    emoji: "🍦",
    items: ["Made from scratch ice cream", "Paletas", "Milkshakes", "Sundaes"],
  },
  {
    key: "bakery",
    label: "Bakery",
    emoji: "🥐",
    items: ["Pan dulce", "Custom cakes", "Cupcakes", "Seasonal treats"],
  },
  {
    key: "drinks",
    label: "Drinks",
    emoji: "🥤",
    items: ["Aguas frescas", "Fresh juices", "Smoothies", "Coffee"],
  },
  {
    key: "food",
    label: "Tortas",
    emoji: "🥪",
    items: [
      "Torta Loca",
      "Hawaiana",
      "Milanesa",
      "Torta Ahogada",
      "Choice of meats available",
      "Fresh baked bread",
      "Homemade sauces",
      "Authentic Mexican tortas",
    ],
  },
];

const iceCreamFlavors = [
  "Mamey",
  "Pistachio with Nutella",
  "Gansito",
  "Bubble Gum",
  "Peach Yogurt",
  "Cappuccino",
  "Mexican Vanilla",
  "Strawberry",
  "Strawberry Sorbet",
  "Creamy Coconut",
  "Mazapan",
  "Walnuts",
  "Creamy Mango",
  "Mango Sorbet",
  "Cheese",
  "Chocolate",
  "Lemon Lime Sorbet",
  "Tequila",
  "Passion Fruit",
  "Caramel",
  "Strawberries and Cream",
  "Guava",
  "Oreo",
  "Chongos",
];

const paletaFlavors = [
  "Hibiscus",
  "Soursop",
  "Tamarind",
  "Oreo",
  "Watermelon",
  "Walnut",
  "Hogberry",
  "Chongos",
  "Yogurt with Fruits",
  "Pistachio with Nutella",
  "Guava",
  "Caramel",
  "Chamoy",
  "Coffee",
  "Mango with Chile",
  "Arroz con Leche",
  "Coconut",
  "Bubble Gum",
  "Mango",
  "Creamy Strawberry",
  "Lemon Lime",
  "Creamy Coconut",
  "Spicy Fruit Cocktail",
  "Strawberries and Cream",
  "Strawberry",
  "Chocolate",
  "Pineapple",
  "Mexican Vanilla",
];

const flavors = [...iceCreamFlavors, ...paletaFlavors];

const galleryCards = [
  { title: "Fresh Paletas", emoji: "🍓", text: "Paleta flavors include Hibiscus, Tamarind, Mango with Chile, Coconut, Chamoy, Oreo, and more." },
  { title: "Pan Dulce", emoji: "🥐", text: "Pick up your favorites fresh from the bakery." },
  { title: "Custom Cakes", emoji: "🎂", text: "Celebrate birthdays, parties, and special moments." },
  { title: "Aguas Frescas", emoji: "🥭", text: "Fresh, colorful drinks made for every craving." },
];

function SimpleButton({ children, href, onClick, outline = false }) {
  const classes = outline
    ? "inline-flex items-center justify-center rounded-full border border-pink-300 bg-white px-6 py-3 font-bold text-slate-900 shadow-sm hover:bg-pink-50"
    : "inline-flex items-center justify-center rounded-full bg-pink-600 px-6 py-3 font-bold text-white shadow-sm hover:bg-pink-700";

  if (href) {
    return (
      <a className={classes} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

function MenuFilter() {
  const [selected, setSelected] = useState("icecream");
  const current = useMemo(() => categories.find((cat) => cat.key === selected), [selected]);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="mb-2 text-xs font-black uppercase tracking-widest text-pink-600">Explore</p>
        <h2 className="mb-4 text-4xl font-black text-slate-900">Explore our menu</h2>
        <p className="mb-6 text-lg text-slate-600">Click a category to preview some of our customer favorites at La Michoacana.</p>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelected(cat.key)}
              className={`rounded-3xl border p-5 text-left transition hover:-translate-y-1 ${
                selected === cat.key
                  ? "border-pink-600 bg-pink-600 text-white shadow-xl"
                  : "border-pink-100 bg-white text-slate-900 shadow-sm hover:border-pink-300"
              }`}
            >
              <div className="mb-2 text-4xl">{cat.emoji}</div>
              <div className="font-black">{cat.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] bg-gradient-to-br from-white to-pink-50 p-8 shadow-xl">
        <div className="mb-4 text-6xl">{current.emoji}</div>
        <h3 className="mb-4 text-3xl font-black text-slate-900">{current.label}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {current.items.map((item) => (
            <div key={item} className="rounded-2xl bg-white p-4 font-bold text-slate-700 shadow-sm">
              ⭐ {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlavorSpinner() {
  const [flavor, setFlavor] = useState("Mango");
  const [spinning, setSpinning] = useState(false);

  function pickFlavor() {
    setSpinning(true);
    const nextFlavor = flavors[Math.floor(Math.random() * flavors.length)];
    setTimeout(() => {
      setFlavor(nextFlavor);
      setSpinning(false);
    }, 350);
  }

  return (
    <div className="rounded-[2rem] bg-white p-6 text-center shadow-xl">
      <p className="mb-2 text-xs font-black uppercase tracking-widest text-pink-600">Can’t decide?</p>
      <h3 className="mb-4 text-2xl font-black text-slate-900">Spin for a flavor</h3>
      <div className={`mx-auto mb-5 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 via-pink-200 to-cyan-200 text-6xl shadow-inner ${spinning ? "animate-spin" : ""}`}>
        🍦
      </div>
      <div className="mb-4 text-3xl font-black text-pink-700">{flavor}</div>
      <SimpleButton onClick={pickFlavor}>Surprise Me</SimpleButton>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home" className="min-h-screen scroll-smooth bg-gradient-to-b from-pink-50 via-yellow-50 to-white text-slate-900">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="text-xl font-black tracking-tight text-pink-700">La Michoacana</a>
          <div className="hidden items-center gap-6 text-sm font-bold text-slate-700 md:flex">
            <a href="#about" className="hover:text-pink-700">About Us</a>
            <a href="#menu" className="hover:text-pink-700">Menu</a>
            <a href="#flavors" className="hover:text-pink-700">Flavors</a>
            <a href="#locations" className="hover:text-pink-700">Locations</a>
            <a href="#order" className="hover:text-pink-700">Order</a>
            <SimpleButton href="#order">Order Online</SimpleButton>
          </div>
          <button className="rounded-xl bg-pink-100 px-3 py-2 font-black text-pink-700 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "X" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="flex flex-col gap-3 bg-white px-4 pb-4 font-bold text-slate-700 md:hidden">
            <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
            <a href="#flavors" onClick={() => setMenuOpen(false)}>Flavors</a>
            <a href="#locations" onClick={() => setMenuOpen(false)}>Locations</a>
            <a href="#order" onClick={() => setMenuOpen(false)}>Order</a>
          </div>
        )}
      </nav>

      <section className="relative overflow-hidden px-4 pb-16 pt-28">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-10 top-24 rotate-12 text-6xl">🍧</div>
          <div className="absolute right-16 top-48 -rotate-12 text-7xl">🥭</div>
          <div className="absolute bottom-6 left-1/4 rotate-6 text-6xl">🎂</div>
        </div>

        <div className="relative mx-auto mb-6 max-w-6xl">
          <div className="animate-pulse rounded-full bg-gradient-to-r from-pink-600 via-orange-400 to-yellow-300 px-6 py-4 text-center shadow-2xl">
            <div className="text-lg font-black uppercase tracking-widest text-white md:text-2xl">
              🎉 Coming to Vacaville Soon! 🎉
            </div>
            <div className="mt-1 text-sm font-bold text-white/95 md:text-lg">
              Fresh ice cream, paletas, tortas, bakery favorites, aguas frescas & more!
            </div>
          </div>
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-bold text-pink-700 shadow-sm">✨ Made from scratch treats</div>
            <h1 className="mb-5 text-5xl font-black leading-tight tracking-tight md:text-7xl">Fresh flavors. Sweet moments. La Michoacana style.</h1>
            <p className="mb-7 max-w-xl text-xl text-slate-700">Ice cream, paletas, pan dulce, cakes, aguas frescas, fresh made juices, tortas, smoothies, and more at our Vallejo and Vacaville locations.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <SimpleButton href="#menu">Explore Menu</SimpleButton>
              <SimpleButton href="#locations" outline>Find a Location</SimpleButton>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl rotate-1">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-pink-100">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.title}
                  className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${slide.gradient} p-8 text-center transition-opacity duration-1000 ${
                    currentSlide === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="mb-5 text-8xl drop-shadow-sm">{slide.emoji}</div>
                  <h2 className="mb-3 text-4xl font-black leading-tight text-pink-900">{slide.title}</h2>
                  <p className="max-w-sm text-lg font-bold text-slate-700">{slide.subtitle}</p>
                </div>
              ))}

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/30 px-3 py-2 backdrop-blur-sm">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-3 w-3 rounded-full transition ${
                      currentSlide === index ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <MenuFilter />
        </div>
      </section>

      <section id="flavors" className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-cyan-700">Favorites</p>
            <h2 className="mb-5 text-4xl font-black">Popular flavors & treats</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {galleryCards.map((card) => (
                <div key={card.title} className="rounded-[2rem] border border-pink-100 bg-gradient-to-br from-pink-50 to-yellow-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-4 text-5xl">{card.emoji}</div>
                  <h3 className="mb-2 text-2xl font-black">{card.title}</h3>
                  <p className="text-slate-600">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
          <FlavorSpinner />
        </div>
      </section>

      <section className="bg-gradient-to-r from-pink-600 to-cyan-600 px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mb-4 text-4xl font-black">Planning a party or event?</h2>
          <p className="mb-7 text-xl opacity-95">Ask about paletas, ice cream, cakes, desserts, and catering-style orders.</p>
          <a className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-black text-pink-700 shadow-sm hover:bg-yellow-50" href="tel:7076492140">📞 Call Vallejo</a>
        </div>
      </section>

      <section id="locations" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-2 text-center text-xs font-black uppercase tracking-widest text-pink-600">Visit us</p>
          <h2 className="mb-10 text-center text-4xl font-black">Two locations, same family flavor</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((loc) => (
              <div key={loc.name} className="rounded-[2rem] bg-white p-7 shadow-lg">
                <div className="mb-4 inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-800">{loc.tag}</div>
                <h3 className="mb-3 text-2xl font-black">{loc.name}</h3>
                <p className="mb-3 text-slate-700">📍 {loc.address}</p>
                <p className="mb-5 text-slate-700">📞 {loc.phone}</p>
                <SimpleButton href={loc.map}>Get Directions</SimpleButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="order" className="bg-pink-50 px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 text-5xl">🛍️</div>
          <h2 className="mb-4 text-4xl font-black">Order online</h2>
          <p className="mb-7 text-lg text-slate-700">Order La Michoacana Vallejo through DoorDash, or call us for cakes and special orders.</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <SimpleButton href="https://www.doordash.com/store/la-michoacana-vallejo-vallejo-35776937/79078146/">DoorDash Vallejo</SimpleButton>
            <SimpleButton href="tel:7076492140" outline>Call for Orders</SimpleButton>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-pink-50 to-yellow-50 p-8 shadow-xl">
          <p className="mb-2 text-xs font-black uppercase tracking-widest text-pink-600">About Us</p>
          <h2 className="mb-8 text-4xl font-black text-slate-900">Our Story / Nuestra Historia</h2>

          <div className="space-y-6 text-lg font-semibold leading-relaxed text-slate-700">
            <p>
              Paletas were first invented in the 1940s by Ignacio Alcázar in Tocumbo, Michoacán, the birthplace of Mexico’s paletero tradition. Carrying that same last name, Ubaldo Alcázar took over his family’s “La Michoacana” in Jalos, Jalisco, in the 1980s, continuing a trade that runs deep in his family.
            </p>

            <p>
              He ran the shop until the 1990s, when he married Marisa, sold the business, and returned to his hometown of Cotija, Michoacán. Together they opened their panadería in Los Reyes, where Ubaldo made the pan dulce and cakes and Marisa decorated them.
            </p>

            <p>
              By the mid-1990s they immigrated to the U.S., where they saw the need for authentic Mexican ice cream, paletas, and pan dulce. With hard work and passion, they started over.
            </p>

            <p>
              In 2004, they began building a new shop in their new hometown of Vallejo, California, and by 2006 opened La Michoacana Vallejo.
            </p>

            <p>
              Since then, they’ve proudly served the community with fresh, high-quality treats made with the same family passion and tradition that began in Mexico. Today, we are excited to continue growing and bring La Michoacana to Vacaville, sharing our family recipes, authentic flavors, and passion for fresh made desserts, bakery items, tortas, aguas frescas, and ice cream with a whole new community.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <div className="text-2xl font-black">La Michoacana</div>
            <div className="text-slate-400">Vallejo • Vacaville</div>
          </div>
          <div className="text-slate-300">🕒 Hours can be updated here</div>
        </div>
      </footer>
    </div>
  );
}
