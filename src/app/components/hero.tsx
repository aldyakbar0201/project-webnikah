
// components/Hero.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="absolute inset-0">
        <Image 
          src="/img_placeholder.svg" 
          alt="Team working"
          layout="fill"
          objectFit="cover"
          className="opacity-60"
        />
      </div>
      <div className="absolute z-10 text-center px-4 max-w-3xl">
        <p className="text-sm uppercase">Moving your wedding next level</p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">We Code <br /> We Deliver</h1>
        <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
          "Ako bih morao proživjeti deset tisuća života, uvijek bih izabrao tebe."- sore
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/service" legacyBehavior>
            <a className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded font-semibold transition">
              Our Services
            </a>
          </Link>
          <Link href="/footers" legacyBehavior>
            <a className="border border-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded font-semibold transition">
              Contact Us
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}