import React from "react";
import { Car, MapPin, Clock, ShieldCheck } from "lucide-react";

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen font-sans">

      {/* HERO */}
      <section className="relative flex items-center justify-center h-screen px-4">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556122071-e404eaedb77f')",
          }}
        ></div>

        {/* Glass Card */}
        <div className="relative backdrop-blur-xl bg-white/30 border border-white/40 shadow-xl rounded-3xl p-10 text-center max-w-xl">

          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Sri Go 🚖
          </h1>

          <p className="text-gray-700 mb-6">
            Experience smart, safe, and seamless travel across Sri Lanka.
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 bg-black text-white rounded-full shadow hover:scale-105 transition">
              Book Ride
            </button>
            <button className="px-6 py-3 bg-white/70 backdrop-blur rounded-full shadow hover:scale-105 transition">
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto backdrop-blur-lg bg-white/50 p-8 rounded-3xl shadow-lg border border-white/40 text-center">
          <h2 className="text-2xl font-semibold mb-4">About Sri Go</h2>
          <p className="text-gray-700">
            Sri Go is a next-generation ride-hailing platform designed for
            modern travelers. With intelligent routing, real-time tracking,
            and secure payments, we redefine how you move.
          </p>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="px-6 py-10">
        <h2 className="text-2xl font-semibold text-center mb-10">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {[
            { icon: <MapPin />, title: "Set Location", desc: "Choose pickup & destination" },
            { icon: <Car />, title: "Choose Ride", desc: "Select your vehicle" },
            { icon: <Clock />, title: "Enjoy Ride", desc: "Fast & safe travel" },
          ].map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/40 border border-white/30 rounded-2xl p-6 text-center shadow-md hover:scale-105 transition"
            >
              <div className="flex justify-center mb-3 text-black">
                {item.icon}
              </div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-16">
        <h2 className="text-2xl font-semibold text-center mb-10">
          Services
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">

          {[
            { icon: <Car />, title: "Ride Booking" },
            { icon: <MapPin />, title: "Live Tracking" },
            { icon: <ShieldCheck />, title: "Secure Trips" },
            { icon: <Clock />, title: "24/7 Service" },
          ].map((service, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/40 border border-white/30 rounded-2xl p-6 text-center shadow-md hover:scale-105 transition"
            >
              <div className="flex justify-center mb-3 text-black">
                {service.icon}
              </div>
              <h3 className="font-medium">{service.title}</h3>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto backdrop-blur-xl bg-black text-white p-10 rounded-3xl text-center shadow-lg">
          <h2 className="text-2xl mb-4">Ready to Ride?</h2>
          <button className="px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition">
            Download App
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;