"use client";
import { useState } from "react";

export default function PlantHire() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white text-black scroll-smooth">
      <nav className="fixed w-full bg-blue-700 text-white z-50 flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold">Phemphetse Plant Hire</h1>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-3xl">
          ☰
        </button>
        <ul
          className={`md:flex space-x-8 ${menuOpen ? "block" : "hidden"} md:block absolute md:static bg-blue-700 left-0 w-full md:w-auto md:space-y-0 space-y-4 top-16 md:top-auto p-6 md:p-0`}
        >
          {["home", "about", "services", "projects", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-gray-300 capitalize block text-center"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        id="home"
        className="h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center text-white"
      >
        <h1 className="text-5xl font-bold bg-blue-800 bg-opacity-70 p-6 rounded-xl">
          Heavy Machinery Solutions
        </h1>
      </section>

      <section id="about" className="p-10 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">About Us</h2>
        <p>
          We offer reliable plant hire services including trucks, excavators, and heavy equipment
          for construction and industrial use.
        </p>
      </section>

      <section id="services" className="p-10 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Our Services</h2>
        <ul className="space-y-2">
          <li>🚜 Excavator Hire</li>
          <li>🏗️ Crane & Lift Equipment</li>
          <li>🛻 Truck and Loader Hire</li>
          <li>🧰 On-Site Maintenance</li>
        </ul>
      </section>

      <section id="projects" className="p-10 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Projects</h2>
        <p>Major project highlights will be added soon.</p>
      </section>

      <section id="contact" className="p-10 bg-blue-700 text-white text-center">
        <h2 className="text-3xl mb-4 font-bold">Contact Us</h2>
        <form
          action="https://formsubmit.co/your@email.com"
          method="POST"
          className="max-w-md mx-auto flex flex-col space-y-3"
        >
          <input name="name" placeholder="Your Name" className="p-2 rounded bg-blue-800 border border-white" required />
          <input type="email" name="email" placeholder="Your Email" className="p-2 rounded bg-blue-800 border border-white" required />
          <textarea name="message" rows="4" placeholder="Message" className="p-2 rounded bg-blue-800 border border-white" required />
          <button type="submit" className="bg-white hover:bg-gray-200 text-blue-700 font-bold py-2 rounded">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
