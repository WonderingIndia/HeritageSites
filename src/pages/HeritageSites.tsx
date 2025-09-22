import { useNavigate } from "react-router-dom";
import React from "react";

// Define a type for your heritage site
type HeritageSite = {
  id: number;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
};

// Sample data for heritage sites
const heritageSites: HeritageSite[] = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    description: "A symbol of love, built by Mughal emperor Shah Jahan in 1632.",
    imageUrl: "/imgs/tajmahal.jpg",
  },
  {
    id: 2,
    name: "Qutub Minar",
    location: "Delhi",
    description: "A UNESCO World Heritage Site and tallest brick minaret in the world.",
    imageUrl: "/imgs/qutubminar.jpg",
  },
  {
    id: 3,
    name: "Konark Sun Temple",
    location: "Odisha",
    description: "Famous 13th-century temple known for its intricate stone carvings.",
    imageUrl: "/imgs/suntemple.jpg",
  },
];

export default function HeritageSites() {
  const navigate = useNavigate();

  return (
    <section
      id="heritage-sites"
      className="min-h-screen bg-white px-8 py-16 mt-8"
    >
      <button
        onClick={() => navigate("/")}
        className="mb-8 px-6 py-2 bg-orange-600 text-white rounded-lg shadow hover:bg-orange-700 transition"
      >
        Return Home
      </button>
      <h1 className="text-4xl font-bold mb-6 text-orange-700">Heritage Sites</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {heritageSites.map((site) => (
          <div
            key={site.id}
            className="border rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={site.imageUrl}
              alt={site.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{site.name}</h2>
              <p className="text-gray-600 mb-2">{site.location}</p>
              <p className="text-gray-700 text-sm">{site.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}