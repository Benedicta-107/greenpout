import Image from "next/image";
export default function Produce() {
  return (
    <main className="container py-12">
      <h1 className="section-title">Our Farm Produce</h1>
      <div className="grid md:grid-cols-4 gap-4 mt-6">
        {["/eggs.jpg","/oranges.jpg","/poultry.jpg","/plantain.jpg"].map(src=>(
          <div key={src} className="relative h-44 md:h-56 rounded-xl2 overflow-hidden">
            <Image src={src} alt="" fill className="object-cover"/>
          </div>
        ))}
      </div>
    </main>
  );
}
