"use client";
import { useState } from "react";

export default function Electrical() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-black text-white scroll-smooth">
      {/* Navbar */}
      <nav className="fixed w-full bg-black bg-opacity-90 z-50 flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold text-yellow-400">Phemphetse Electrical</h1>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-yellow-400 text-3xl"
        >
          ☰
        </button>
        <ul
          className={`md:flex space-x-8 ${menuOpen ? "block" : "hidden"} md:block absolute md:static bg-black md:bg-transparent left-0 w-full md:w-auto md:space-y-0 space-y-4 top-16 md:top-auto p-6 md:p-0`}
        >
          {["home", "about", "services", "projects", "contact"].map((item) => (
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

      {/* Sections */}
      <section
        id="home"
        className="h-screen flex items-center justify-center bg-[url('https://www.elettrocolombo.com/media/catalogo/prodotto/0/1374238785927potenza_olio_gallery02.jpg')] bg-cover bg-center"
      >
        <h1 className="text-5xl font-bold bg-black bg-opacity-70 p-6 rounded-xl">
          Electrical Division
        </h1>
      </section>

      <section id="about" className="p-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl mb-4 font-bold text-yellow-400">About Us</h2>
					<p>
						Phemphetse Trading and Projects operates as a black-owned sole proprietorship registered as a close corporation. 
						Specializing in instrumentation, electrical, and mechanical services, the company engages in diverse activities within the industry.
					</p>
					<p>
						To align with organizational goals, a robust management team, efficient communication system, and ongoing personnel training and 
						development programs have been instituted.
					</p>
					<p>
						Since its establishment, the company has consistently demonstrated its capability in delivering effective instrumentation, electrical, 
						and mechanical services, boasting an exceptional track record with both current and past clients
					</p> <br />
				<h4 className="text-3xl mb-4 font-bold text-yellow-400">Our Vision</h4>
					<p>Our vision is to enhance economic growth and improve trading standards within the competitive business industry.</p><br />
				<h4 className="text-3xl mb-4 font-bold text-yellow-400">Our Mission</h4>
					<p>Our mission is to strive for professional business standards and better trading solutions within the services rendered by Phemphetse trading and projects.</p>
      </section>

      <section id="services" className="p-10 bg-gray-900 text-center text-white">
				<h2 className="text-3xl mb-10 font-bold text-yellow-400">Our Services</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<div className="text-4xl mb-4">⚡</div>
						<h3 className="text-xl font-semibold mb-2">Electrical Services</h3>
						<p className="text-sm text-gray-300">We provide comprehensive electrical services tailored to the unique needs of power stations and municipalities.</p>
					</div>
					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<div className="text-4xl mb-4">🏗️</div>
						<h3 className="text-xl font-semibold mb-2">Instrumentation Support</h3>
						<p className="text-sm text-gray-300">Instrumentation support enhances precision and reliability in data acquisition and measurement processes.</p>
					</div>
					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<div className="text-4xl mb-4">⚙️</div>
						<h3 className="text-xl font-semibold mb-2">Mechanical</h3>
						<p className="text-sm text-gray-300">Mechanical services encompass the maintenance and repair of machinery, ensuring optimal functionality and efficiency.</p>
					</div>
					<div className="bg-gray-800 p-6 rounded-lg shadow-md">
						<div className="text-4xl mb-4">🔧</div>
						<h3 className="text-xl font-semibold mb-2">Boilermaking</h3>
						<p className="text-sm text-gray-300">Boilermaking services encompass the fabrication, installation, and maintenance of industrial boilers, ensuring efficient and safe operation for various applications.</p>
					</div>
				</div>
			</section>

      <section id="projects" className="p-10 text-center">
        <h2 className="text-3xl mb-6 font-bold text-yellow-400">Projects</h2>
        <p>Showcase of major completed and ongoing projects coming soon.</p>
      </section>

      <section id="contact" className="p-10 bg-gray-900 text-center">
        <h2 className="text-3xl mb-4 font-bold text-yellow-400">Contact Us</h2>
        <form
          action="https://formsubmit.co/it.department@phemphetsegroup.co.za"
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
