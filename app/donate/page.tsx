import { Heart, Coffee, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function DonatePage() {
  const perks = [
    {
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      text: "Support faster content updates",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-blue-400" />,
      text: "Keep the servers running smoothly",
    },
    {
      icon: <Coffee className="w-5 h-5 text-amber-400" />,
      text: "Fuel many more late-night coding sessions",
    },
  ];

  return (
    <div>
      <Navbar/>
      <div className="max-w-4xl mx-auto px-6 py-12 pt-28">
      <div className="text-center space-y-6 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-soft border border-brand-soft text-brand-primary text-sm font-semibold">
          <Heart className="w-4 h-4 fill-brand-primary" /> Support My Work
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Fuel the <span className="text-brand-primary">Innovation</span>
        </h1>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          If you've found my blogs or projects helpful, consider supporting my independent development journey. Your contributions directly help me maintain this site and create more high-quality technical content.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-neutral-900/50 border border-neutral-800 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 -m-20 w-40 h-40 bg-brand-soft rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-8 relative z-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Coffee className="w-6 h-6 text-brand-primary" /> Why Support?
            </h2>
            <p className="text-neutral-500 text-sm">Every donation, no matter how small, makes a huge difference.</p>
          </div>

          <div className="space-y-4">
            {perks.map((perk, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-neutral-950/50 border border-neutral-800/50 rounded-2xl">
                <div className="shrink-0 p-2 bg-neutral-900 rounded-lg">
                  {perk.icon}
                </div>
                <span className="text-neutral-300 font-medium">{perk.text}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link 
              href="/about"
              className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:gap-3 transition-all"
            >
              Learn more about me <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-brand-soft blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-500" />
          <div className="relative bg-neutral-950 border-2 border-neutral-800 p-6 rounded-2xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
            <div className="aspect-square w-full rounded-xl overflow-hidden bg-white mb-6 p-2">
              <img 
                src="/donationQR.png" 
                alt="Donation QR Code" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-white mb-1 uppercase tracking-widest">Scan to Support</p>
              <p className="text-xs text-neutral-500">Scan this QR code with any payment app</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-neutral-500 text-sm">
          Thank you for being part of this journey. ❤️
        </p>
      </div>
    </div>
    </div>
  );
}
