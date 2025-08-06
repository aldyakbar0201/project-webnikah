// components/Services.tsx
import Image from 'next/image';

export default function Services() {
  const services = [
    { img: '/service1.jpg', title: 'Mobile Application' },
    { img: '/service2.jpg', title: 'Coding' },
    { img: '/service3.jpg', title: 'UX Design' },
    { img: '/service4.jpg', title: 'UI Design' },
    { img: '/service5.jpg', title: 'Web Application' },
  ];

  return (
    <section className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-sm text-orange-500">Our services →</p>
        <h2 className="text-2xl md:text-4xl font-bold mt-2">What we do?</h2>
        <p className="mt-4 text-gray-400 max-w-xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <button className="mt-6 border border-white px-6 py-2 rounded">Portfolio</button>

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