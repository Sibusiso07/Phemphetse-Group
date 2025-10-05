"use client";
import Link from "next/link";

export default function Home() {
  const sites = [
    {
      name: "Trading & Projects",
      description:
        "Trusted Professionals in Electrical Solutions",
      image:
        "https://www.greenbuildingafrica.co.za/wp-content/uploads/2022/04/power-and-substation.jpeg",
      link: "/electrical",
    },
    {
      name: "Academy",
      description:
        "Where Dreamers Rise",
      image:
        "https://www.phemphetsegroup.co.za/images/20240109_115138.jpg",
      link: "/academy",
    },
    {
      name: "Plant Hire",
      description:
        "Hiring out equipment for plant and industrial operations.",
      image:
        "https://inductoserve.co.za/wp-content/uploads/2020/12/Layer-16-1080x663-1.jpg",
      link: "/plant-hire",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 flex flex-col items-center justify-center px-6 py-10">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6 text-center">
        Phemphetse Group
      </h1>
      <p className="mb-12 text-xl text-gray-600 text-center max-w-2xl">
        Welcome!
        Please select you division from below:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-6xl">
        {sites.map((site) => (
          <Link
            key={site.name}
            href={site.link}
            className="group block rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300 bg-white"
          >
            <div className="relative">
              <img
                src={site.image}
                alt={site.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <span className="text-white text-xl font-semibold">
                  Enter {site.name}
                </span>
              </div>
            </div>
            <div className="p-6 text-center">
              <h2 className="text-2xl font-bold text-gray-800">{site.name}</h2>
              <p className="mt-2 text-gray-600 text-sm">{site.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
