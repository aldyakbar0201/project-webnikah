// components/Customers.tsx
import Image from 'next/image';

export default function Customers() {
  const logos = [
    '/logo1.png', '/logo2.png', '/logo3.png', '/logo4.png', '/logo5.png', '/logo6.png', '/logo7.png', '/logo8.png'
  ];

  return (
    <section className="bg-white py-16 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-orange-500">they trust us →</p>
        <h2 className="text-2xl md:text-4xl font-bold mt-2">Our Example Invitation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {logos.map((logo, i) => (
            <Image key={i} src={logo} alt={`logo-${i}`} width={120} height={60} className="mx-auto grayscale" />
          ))}
        </div>
      </div>
    </section>
  );
}