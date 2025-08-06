// components/Features.tsx
import { Briefcase, Cloud, Search } from 'lucide-react';

export default function Features() {
  const features = [
    { icon: <Briefcase size={32} />, title: 'Deafult Theme', desc: 'terdapat 16 tema pilihan.' },
    { icon: <Cloud size={32} />, title: 'Customize Your Taste', desc: 'kami merealisasikan idemu.' },
    { icon: <Search size={32} />, title: 'Simple And Easy', desc: 'dapat dengan mudah di akses tanpa lemot.' },
  ];

  return (
    <section className="bg-white py-12 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-around text-center gap-8">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="text-orange-500">{f.icon}</div>
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}