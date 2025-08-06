// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold">Coder</h3>
          <p className="mt-2 text-gray-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <div className="mt-4 flex gap-4">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Get in touch</h4>
          <p className="text-gray-400 mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <form className="mt-4 flex">
            <input type="email" placeholder="Your E-mail" className="px-4 py-2 rounded-l bg-white text-gray-900" />
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r text-white font-semibold">Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  );
}