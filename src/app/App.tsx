import { useState } from "react";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";

const bikes = [
  {
    name: "Ducati Panigale V4",
    category: "Superbike",
    power: "214 hp",
    weight: "175 kg",
    torque: "124 Nm",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format",
    desc: "Track-bred, road-legal. Desmosedici Stradale engine derived directly from MotoGP machinery.",
  },
  {
    name: "BMW R 1250 GS",
    category: "Adventure",
    power: "136 hp",
    weight: "249 kg",
    torque: "143 Nm",
    img: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&auto=format",
    desc: "The benchmark adventure tourer. ShiftCam technology delivers power and efficiency in equal measure.",
  },
  {
    name: "Royal Enfield INT 650",
    category: "Café Racer",
    power: "47 hp",
    weight: "202 kg",
    torque: "52 Nm",
    img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&h=600&fit=crop&auto=format",
    desc: "Classic twin-cylinder soul. Built for the rider who values character over horsepower figures.",
  },
];

const stats = [
  { value: "220+", label: "Countries with registered riders" },
  { value: "1,400", label: "CC in the biggest production engine" },
  { value: "304", label: "km/h — Kawasaki H2R top speed" },
  { value: "1894", label: "Year the first production motorcycle launched" },
];

const navLinks = ["Bikes", "Culture", "Gear", "Events"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Superbike");

  const filteredBikes =
    activeTab === "All" ? bikes : bikes.filter((b) => b.category === activeTab);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Barlow', sans-serif" }}
    >
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 border-b border-border bg-background/90 backdrop-blur-sm">
        <div
          className="text-xl tracking-[0.25em] font-bold uppercase"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          MOTO<span className="text-accent">CREED</span>
        </div>
        <ul className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="hidden md:block border border-border px-5 py-2 text-xs tracking-widest uppercase hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-200"
          aria-label="Find a dealer"
        >
          Find a Dealer
        </button>
        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-20 px-6 flex flex-col gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-4xl font-bold uppercase tracking-widest border-b border-border pb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section className="relative h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 bg-zinc-900">
          <img
            src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1800&h=1200&fit=crop&auto=format"
            alt="Motorcycle rider on open road at dusk"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        {/* diagonal accent stripe */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-accent"
          style={{ zIndex: 2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

        <div className="relative z-10 px-6 md:px-12 pb-20 md:pb-28">
          <p
            className="text-accent text-xs tracking-[0.4em] uppercase mb-4 font-medium"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Est. 1894 — The Machine Lives
          </p>
          <h1
            className="text-[clamp(4rem,12vw,10rem)] font-black uppercase leading-[0.9] tracking-tight mb-8"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            BORN TO
            <br />
            <span className="text-accent">RIDE</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <button className="flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-orange-600 transition-colors duration-200 group">
              Explore Bikes
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>
            <button className="flex items-center gap-3 border border-foreground/30 text-foreground px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:border-foreground transition-colors duration-200">
              Watch Film
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 md:right-12 z-10 flex items-center gap-2 text-muted-foreground text-xs tracking-widest uppercase">
          <span>Scroll</span>
          <ChevronDown size={14} className="animate-bounce" />
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-border">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-8 py-10 ${i < stats.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""} ${i % 2 === 0 && i < 2 ? "border-r md:border-r-0 border-border" : ""}`}
            >
              <div
                className="text-4xl md:text-5xl font-black text-accent mb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground tracking-wide leading-relaxed uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED BIKES */}
      <section className="px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p
              className="text-accent text-xs tracking-[0.4em] uppercase mb-3"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              02 / Featured
            </p>
            <h2
              className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none tracking-tight"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              THE MACHINES
            </h2>
          </div>
          <div className="flex gap-1">
            {["Superbike", "Adventure", "Café Racer", "All"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-accent text-accent-foreground"
                    : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {(filteredBikes.length > 0 ? filteredBikes : bikes).map((bike) => (
            <div
              key={bike.name}
              className="bg-card group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-zinc-900">
                <img
                  src={bike.img}
                  alt={bike.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="text-xs tracking-widest uppercase text-accent border border-accent px-2 py-1"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {bike.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4 flex-1">
                <h3
                  className="text-2xl font-black uppercase tracking-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {bike.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {bike.desc}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                  {[
                    ["Power", bike.power],
                    ["Weight", bike.weight],
                    ["Torque", bike.torque],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <div
                        className="text-lg font-bold text-foreground"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        {val}
                      </div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-xs tracking-widest uppercase text-accent group-hover:gap-4 transition-all duration-200 font-semibold mt-2">
                  View Specs <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CULTURE SPLIT */}
      <section className="grid md:grid-cols-2 border-t border-border">
        <div className="relative overflow-hidden aspect-square md:aspect-auto bg-zinc-900 min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=900&h=900&fit=crop&auto=format"
            alt="Motorcycle close-up engine detail"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60 hidden md:block" />
        </div>
        <div className="px-8 md:px-16 py-20 flex flex-col justify-center bg-card">
          <p
            className="text-accent text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            03 / Culture
          </p>
          <h2
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-none tracking-tight mb-8"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            THE ROAD IS
            <br />
            YOUR RELIGION
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Motorcycling is not a hobby. It is a disposition — a willingness to
            meet the world with nothing between you and it. The engine is not
            just power; it is a conversation with physics.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            From the mountain passes of the Alps to the salt flats of Utah,
            riders carry a shared vocabulary of lean angles and throttle control,
            of morning cold and afternoon heat shimmering off tarmac.
          </p>
          <div className="flex flex-col gap-0 border-t border-border">
            {[
              "Technical riding clinics",
              "Group rally coordination",
              "Restoration workshops",
              "Track day events",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between py-4 border-b border-border group cursor-pointer"
              >
                <span className="text-sm tracking-wide">{item}</span>
                <ArrowRight
                  size={14}
                  className="text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-200"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-accent py-28 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <p
            className="text-accent-foreground/60 text-xs tracking-[0.4em] uppercase mb-3"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            04 / Join
          </p>
          <h2
            className="text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-none tracking-tight text-accent-foreground"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            RIDE WITH US
          </h2>
        </div>
        <div className="flex flex-col gap-4 w-full md:w-auto md:min-w-[380px]">
          <p className="text-accent-foreground/80 text-sm leading-relaxed max-w-md">
            Get route recommendations, event alerts, and machine features
            delivered to your inbox. No noise — only the ride.
          </p>
          <div className="flex gap-0">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-black/20 border border-white/20 text-accent-foreground placeholder:text-white/40 px-4 py-3 text-sm outline-none focus:border-white/60 transition-colors"
            />
            <button className="bg-background text-foreground px-6 py-3 text-xs tracking-widest uppercase font-semibold hover:bg-foreground hover:text-background transition-colors duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div
              className="text-xl tracking-[0.25em] font-bold uppercase mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              MOTO<span className="text-accent">CREED</span>
            </div>
            <p className="text-xs text-muted-foreground tracking-wide">
              For those who know the road is never long enough.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 text-xs text-muted-foreground tracking-widest uppercase">
            {["Privacy", "Terms", "Sitemap", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-foreground transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
          <p
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            © 2026 MotoCreed. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
