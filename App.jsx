import { motion } from "framer-motion";
import { MessageCircle, Globe, Video, PenTool, Megaphone } from "lucide-react";

export default function AgencyWebsite() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans">
      {/* HERO */}
      <section className="text-center px-6 py-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold"
        >
          ALL-IN-ONE DIGITAL GROWTH PARTNER
        </motion.h1>

        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          From content to website—we handle everything so you can focus on scaling your business.
        </p>

        <button className="mt-8 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
          Get Started
        </button>
      </section>

      {/* SERVICES */}
      <section className="grid md:grid-cols-4 gap-6 px-10 py-16">
        <ServiceCard icon={<Megaphone />} title="Social Media" items={["Strategy", "Content Creation", "Growth", "Ads"]} />
        <ServiceCard icon={<Video />} title="Video" items={["Production", "Reels & Shorts", "Motion Graphics", "Ads"]} />
        <ServiceCard icon={<PenTool />} title="Design" items={["Brand Identity", "UI/UX", "Social Media Design", "Print Assets"]} />
        <ServiceCard icon={<Globe />} title="Web" items={["Web Development", "E-Commerce", "Landing Pages", "Maintenance"]} />
      </section>

      {/* STATS */}
      <section className="grid md:grid-cols-3 gap-6 px-10 py-10 text-center">
        <Stat number="100+" label="Happy Clients" />
        <Stat number="300+" label="Projects Delivered" />
        <Stat number="20+" label="Countries Served" />
      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold">Let’s grow your business</h2>
        <a
          href="https://wa.me/923114484730"
          className="inline-block mt-6 px-6 py-3 bg-green-500 rounded-full"
        >
          Contact on WhatsApp
        </a>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-gray-800">
        <p className="text-gray-400">FAM N GROUP — Grow Together. Win Together.</p>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, items }) {
  return (
    <div className="p-6 bg-[#111] rounded-xl border border-gray-800">
      <div className="text-blue-400 mb-3">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <ul className="text-gray-400 text-sm space-y-1">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ number, label }) {
  return (
    <div className="p-6 bg-[#111] rounded-xl border border-gray-800">
      <h3 className="text-2xl font-bold text-blue-400">{number}</h3>
      <p className="text-gray-400 mt-2">{label}</p>
    </div>
  );
}
