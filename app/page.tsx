import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* HERO with overlay */}
      <section className="relative">
        <div className="band">
          <div className="container relative">
            <div className="relative h-[320px] md:h-[420px] rounded-b-xl2 overflow-hidden">
              <Image src="/hero-farm.jpg" alt="Farm field" fill className="object-cover opacity-90" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute left-6 right-6 bottom-8 md:left-10 md:right-10">
                <h1 className="text-2xl md:text-4xl font-bold">Your Ever Fresh and Green Farm Produce</h1>
                <p className="max-w-xl mt-2 text-white/85">
                  Eggs, poultry, fruits and more. Fresh from the GreenPoult farm.
                </p>
                <Link href="/produce" className="btn mt-5">Make Purchase</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome / three feature cards */}
      <section className="container py-12">
        <h2 className="section-title text-center">Welcome To</h2>
        <p className="text-center max-w-2xl mx-auto mt-2 text-neutral-600">
          GreenPoult welcomes you to the farm-fresh world…
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { title: "Planting", text: "Sustainable seed selection & soil health." },
            { title: "Sales", text: "Eggs, poultry, fruit produce direct to you." },
            { title: "Training", text: "Hands-on farm training & consultancy." },
          ].map((c) => (
            <div className="card p-6 text-center" key={c.title}>
              <div className="kicker">{c.title}</div>
              <p className="mt-2 text-neutral-600">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About with rounded image + text */}
      <section className="container py-8 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative h-[300px] md:h-[360px] rounded-xl2 overflow-hidden">
          <Image src="/about.jpg" alt="About GreenPoult" fill className="object-cover" />
        </div>
        <div>
          <h3 className="section-title">About Us</h3>
          <p className="mt-3 text-neutral-700">
            GreenPoult was established in 2017…
          </p>
          <Link href="/about" className="btn mt-5">Read More</Link>
        </div>
      </section>

      {/* Our Farm Produce dark-green band with 4 images */}
      <section className="band mt-8">
        <div className="container py-10">
          <h3 className="section-title">Our Farm Produce</h3>
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            {["/eggs.jpg", "/oranges.jpg", "/poultry.jpg", "/plantain.jpg"].map((src) => (
              <div key={src} className="relative h-44 md:h-56 rounded-xl2 overflow-hidden">
                <Image src={src} alt="produce" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services block with CTA */}
      <section className="container py-12 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative h-[260px] rounded-xl2 overflow-hidden">
          <Image src="/service.jpg" alt="Service" fill className="object-cover" />
        </div>
        <div>
          <h3 className="section-title">Our Service</h3>
          <ul className="mt-3 space-y-2 text-neutral-700 list-disc pl-5">
            <li>Seed and soil diagnostics</li>
            <li>Best cultivation & farm management</li>
            <li>Training for modern best practices</li>
          </ul>
          <Link href="/services" className="btn mt-5">Read More</Link>
        </div>
      </section>

      {/* “Top Notch / Soil Testing” band with image */}
      <section className="band mt-8">
        <div className="container py-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="section-title">Soil Testing</h3>
            <ol className="mt-3 list-decimal pl-5 space-y-1 text-white/90">
              <li>Check pH & organic matter</li>
              <li>Amendments recommendation</li>
              <li>Yield-boosting practices</li>
            </ol>
            <Link href="/services" className="btn mt-5">Learn More</Link>
          </div>
          <div className="relative h-[260px] rounded-xl2 overflow-hidden">
            <Image src="/top-notch.jpg" alt="Soil Testing" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="container py-12">
        <div className="card p-6 md:p-8">
          <div className="flex items-center gap-4">
            <Image src="/testimonial.jpg" alt="Client" width={56} height={56} className="rounded-full object-cover" />
            <div className="font-medium">Happy Client</div>
          </div>
          <p className="mt-4 text-neutral-700">
            “GreenPoult has always come through for me…”
          </p>
        </div>
      </section>

      {/* Newsfeed preview grid */}
      <section className="container py-12">
        <h3 className="section-title">Our Newsfeed</h3>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[1,2,3].map(i => (
            <article key={i} className="card overflow-hidden">
              <div className="relative h-40">
                <Image src="/eggs.jpg" alt="" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h4 className="font-semibold">A title of an article #{i}</h4>
                <p className="mt-2 text-neutral-600 line-clamp-3">Short teaser text…</p>
                <Link href="/newsfeed" className="text-gp-500 mt-3 inline-block">Read More →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact/Subscribe cards like Figma */}
      <section className="container py-12 grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="font-semibold">Contact Us</div>
          <p className="mt-2 text-neutral-600">PMB 234, Awolowo Street, Umunede </p>
          <p className="text-neutral-600">+234 812 345 6789</p>
          <p className="text-neutral-600">info@greenpoult.com</p>
        </div>
        <div className="card p-6">
          <div className="font-semibold">Exclusive Offers</div>
          <p className="mt-2 text-neutral-600">Get notified about offers and training.</p>
          <form className="mt-3 flex gap-2">
            <input className="w-full rounded-md px-3 py-2 border border-black/10" placeholder="Enter email address" />
            <button className="btn">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
