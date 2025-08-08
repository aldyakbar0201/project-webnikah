// components/Services.tsx
import Image from 'next/image';

export default function Services() {
  const services = [
    { img: '/responsive.svg', title: 'Customize Design' },
    { img: '/gmaps.svg', title: 'Add Gmaps Your Locations' },
    { img: '/coment.svg', title: 'coment wish' }, 
  ];

  return (
    <section className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-sm text-orange-500">Our services →</p>
        <h2 className="text-2xl md:text-4xl font-bold mt-2">What we do?</h2>
        
        <button className="mt-6 border border-white px-6 py-2 rounded">Content</button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          {services.map((s, i) => (
            <div key={i} className="relative group">
              <Image src={s.img} alt={s.title} width={400} height={300} className="rounded w-full h-auto" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-lg">{s.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}