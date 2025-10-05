"use client";
import { useState } from "react";

export default function Academy() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white text-black scroll-smooth">
      {/* Navbar */}
      <nav className="fixed w-full bg-black text-white z-50 flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold text-yellow-500">Phemphetse Academy</h1>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-yellow-400 text-3xl">
          ☰
        </button>
        <ul
          className={`md:flex space-x-8 ${menuOpen ? "block" : "hidden"} md:block absolute md:static bg-black md:bg-transparent left-0 w-full md:w-auto md:space-y-0 space-y-4 top-16 md:top-auto p-6 md:p-0`}
        >
          {["home", "about", "courses", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400 capitalize block text-center"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        id="home"
        className="h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1606761568499-6d2451b23c67?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center text-white"
      >
        <h1 className="text-5xl font-bold bg-black bg-opacity-70 p-6 rounded-xl">
          Empowering Future Technicians
        </h1>
      </section>

      <section id="about" className="p-10 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-yellow-600 mb-4">About Us</h2>
        <p>
          Our Academy provides professional training in Electrical, Electronics, PLC, and Welding
          trades. We offer practical and theoretical knowledge to prepare students for industry success.
        </p>
      </section>

      <section id="courses" className="p-10 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-yellow-600 mb-6">Courses Offered</h2>
        <ul className="space-y-2">
          <li>⚡ Electrical Trade</li>
          <li>💡 PLC Programming</li>
          <li>🔩 Welding & Fabrication</li>
          <li>🔧 Electronics & Instrumentation</li>
        </ul>
      </section>

      <section id="contact" className="p-10 bg-black text-white text-center">
        <h2 className="text-3xl mb-4 font-bold text-yellow-400">Contact Us</h2>
        <form
          action="https://formsubmit.co/your@email.com"
          method="POST"
          className="max-w-md mx-auto flex flex-col space-y-3"
        >
          <input name="name" placeholder="Your Name" className="p-2 rounded bg-gray-800 border border-yellow-400" required />
          <input type="email" name="email" placeholder="Your Email" className="p-2 rounded bg-gray-800 border border-yellow-400" required />
          <textarea name="message" rows="4" placeholder="Message" className="p-2 rounded bg-gray-800 border border-yellow-400" required />
          <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 rounded">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
