const categories = [
  { name: "Fashion", description: "Pieces to express you", icon: "✳", color: "bg-[#F0E4DF]" },
  { name: "Jewellery", description: "Little details, lasting beauty", icon: "✧", color: "bg-[#EEE8D9]" },
  { name: "Beauty", description: "Your everyday glow", icon: "❋", color: "bg-[#F1E5E7]" },
  { name: "Accessories", description: "The finishing touches", icon: "◇", color: "bg-[#E9E7DF]" },
  { name: "Home Décor", description: "Make your space yours", icon: "⌂", color: "bg-[#E9E2D9]" },
  { name: "Gifts", description: "Something worth unwrapping", icon: "♡", color: "bg-[#F0E4DF]" },
];

const products = [
  { name: "The Everyday Edit", category: "FASHION", price: "£28.00", color: "bg-[#EADDD4]", symbol: "✳" },
  { name: "Golden Hour Earrings", category: "JEWELLERY", price: "£18.00", color: "bg-[#E8DFC9]", symbol: "✧" },
  { name: "The Self-Care Set", category: "BEAUTY", price: "£24.00", color: "bg-[#EAD9DD]", symbol: "❋" },
  { name: "Little Moments Gift Box", category: "GIFTS", price: "£32.00", color: "bg-[#E5DED2]", symbol: "♡" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FCFAF7] text-[#382C29]">
      {/* Announcement */}
      <div className="bg-[#493632] px-4 py-2.5 text-center text-[10px] tracking-[0.2em] text-white sm:text-xs">
        A LITTLE SOMETHING FOR EVERY YOU · DISCOVER HEMILA&apos;S
      </div>

      {/* Header */}
      <header className="border-b border-[#EDE5DF] bg-[#FCFAF7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <nav className="hidden items-center gap-7 text-[11px] tracking-[0.13em] md:flex">
            <a href="#categories" className="hover:text-[#A87570]">SHOP ALL</a>
            <a href="#new-arrivals" className="hover:text-[#A87570]">NEW ARRIVALS</a>
            <a href="#story" className="hover:text-[#A87570]">OUR STORY</a>
          </nav>

          <a href="#" className="absolute left-1/2 -translate-x-1/2 text-center">
            <span className="font-serif text-3xl tracking-[0.12em] sm:text-4xl">Hemila&apos;s</span>
            <span className="mt-1 block text-[8px] tracking-[0.35em] text-[#A87570]">STYLE · BEAUTY · LIVING</span>
          </a>

          <div className="ml-auto flex items-center gap-5 text-xs">
            <button aria-label="Search" className="text-lg">⌕</button>
            <button aria-label="Account" className="hidden text-lg sm:block">♙</button>
            <button aria-label="Shopping bag" className="text-lg">♧ <span className="text-[10px]">BAG (0)</span></button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl overflow-hidden md:min-h-[560px] md:grid-cols-2">
        <div className="flex flex-col justify-center px-7 py-20 sm:px-14 lg:px-24">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-[#A87570]">A WORLD OF LITTLE LOVELY THINGS</p>
          <h1 className="max-w-xl font-serif text-5xl leading-[1.13] sm:text-6xl lg:text-7xl">
            Find your kind
            <br />
            of <span className="italic text-[#B47E79]">beautiful.</span>
          </h1>
          <p className="mt-7 max-w-md text-sm leading-7 text-[#766864]">
            From everyday essentials to thoughtful little luxuries, discover pieces that make life feel a little more special.
          </p>
          <div className="mt-9">
            <a href="#categories" className="inline-block bg-[#493632] px-9 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#A87570]">
              EXPLORE THE COLLECTION
            </a>
          </div>
          <p className="mt-12 font-serif text-sm italic text-[#A87570]">A little something for every you.</p>
        </div>

        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#EDE1DA] md:min-h-[560px]">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#D9BDB5]/50 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-80 w-80 rounded-full bg-[#F8F0E8]/80 blur-2xl" />
          <div className="relative flex h-[290px] w-[75%] items-center justify-center border border-white/70 bg-[#F7F0E9]/70 sm:h-[390px]">
            <div className="text-center">
              <span className="block font-serif text-7xl text-[#B58A7D]">H</span>
              <span className="mt-4 block text-[9px] tracking-[0.35em] text-[#80635C]">YOUR EVERYDAY, ELEVATED</span>
            </div>
          </div>
          <span className="absolute bottom-7 right-7 font-serif text-sm italic text-[#80635C]">Curated with love</span>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-[10px] tracking-[0.3em] text-[#A87570]">A LITTLE BIT OF EVERYTHING</p>
          <h2 className="mt-3 font-serif text-4xl">Explore our world</h2>
          <p className="mt-3 text-sm text-[#887A74]">Thoughtfully chosen, just for you.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {categories.map((category) => (
            <a href="#new-arrivals" key={category.name} className="group">
              <div className={`${category.color} flex aspect-[1/1.05] items-center justify-center transition duration-500 group-hover:brightness-95`}>
                <span className="font-serif text-6xl text-[#98736B] transition duration-500 group-hover:scale-110">{category.icon}</span>
              </div>
              <div className="py-4 text-center">
                <h3 className="font-serif text-xl">{category.name}</h3>
                <p className="mt-1 text-[10px] text-[#887A74]">{category.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Brand story */}
      <section id="story" className="bg-[#F1E9E3] px-6 py-16 text-center sm:py-20">
        <p className="text-[10px] tracking-[0.3em] text-[#A87570]">MORE THAN JUST SHOPPING</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-snug sm:text-4xl">
          The little things make life beautiful.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#766864]">
          We believe style has no rules and beauty has no boundaries. Hemila&apos;s brings together fashion, beauty and lifestyle finds for every kind of you.
        </p>
      </section>

      {/* New arrivals */}
      <section id="new-arrivals" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#A87570]">FRESH FINDS</p>
            <h2 className="mt-3 font-serif text-4xl">A little something new</h2>
          </div>
          <a href="#categories" className="hidden border-b border-[#A87570] pb-1 text-[10px] tracking-widest sm:block">VIEW ALL</a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {products.map((product) => (
            <article key={product.name}>
              <div className={`${product.color} flex aspect-[3/4] items-center justify-center`}>
                <span className="font-serif text-6xl text-[#98736B]">{product.symbol}</span>
              </div>
              <p className="mt-4 text-[9px] tracking-[0.2em] text-[#A87570]">{product.category}</p>
              <h3 className="mt-2 font-serif text-lg">{product.name}</h3>
              <p className="mt-2 text-xs text-[#766864]">{product.price}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-[10px] text-[#A87570]">DEMO PRODUCTS · SAMPLE PRICES</p>
      </section>

      {/* Newsletter */}
      <section className="bg-[#493632] px-6 py-16 text-center text-white sm:py-20">
        <p className="text-[10px] tracking-[0.3em] text-[#E4BDB4]">A NOTE FROM US TO YOU</p>
        <h2 className="mt-4 font-serif text-4xl">Stay in the lovely loop.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#E5D8D2]">
          Be the first to discover new collections, special finds and little surprises.
        </p>
        <p className="mt-7 text-xs text-[#E5D8D2]">Newsletter sign-up coming soon.</p>
      </section>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-serif text-2xl tracking-wider">Hemila&apos;s</p>
            <p className="mt-2 text-[10px] tracking-widest text-[#887A74]">A LITTLE SOMETHING FOR EVERY YOU.</p>
          </div>
          <div className="flex gap-6 text-[10px] tracking-widest text-[#766864]">
            <a href="#story">ABOUT</a>
            <a href="#categories">SHOP</a>
            <a href="mailto:hello@hemilas.com">CONTACT</a>
          </div>
          <p className="text-[10px] text-[#887A74]">© 2026 Hemila&apos;s. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}