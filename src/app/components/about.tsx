// components/About.tsx
import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <section className="bg-white py-16 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div className="grid grid-cols-2 gap-2">
          <Image src="/gambar3.svg" alt="About 1" width={300} height={200} className="rounded" />
          <Image src="/gambar2.svg" alt="About 2" width={300} height={200} className="rounded" />
          <Image src="/gambar4.svg" alt="About 3" width={300} height={300} className="rounded col-span-2" />
        </div>
        <div>
          <p className="text-sm text-orange-500">About CawKondangin →</p>
          <h2 className="text-2xl md:text-4xl font-bold mt-2">
            Most trusted <br />
            <span className="text-orange-500">Wedding Digital Invitation</span>
          </h2>
          <p className="mt-4 text-gray-600">
            mendekatkan yang jauh, memudahkan silahturahmi
          </p>
          <Link
            href="/about"
            className="inline-block mt-6 bg-orange-500 text-white px-5 py-2 rounded font-semibold hover:bg-orange-600 transition"
          >
            Read more
          </Link>
        </div>
      </div>
    </section>
  );
}
