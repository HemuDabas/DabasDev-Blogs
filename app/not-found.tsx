"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center px-6 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-rotate-slow" />
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none animate-float" />
      
      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Animated 404 Number */}
        <div className="relative mb-8">
          <h1 className="text-[10rem] md:text-[15rem] font-black leading-none tracking-tighter bg-linear-to-b from-white via-neutral-400 to-neutral-800 bg-clip-text text-transparent animate-float select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center blur-2xl opacity-50 select-none">
             <span className="text-[10rem] md:text-[15rem] font-black leading-none tracking-tighter text-blue-500/20">404</span>
          </div>
        </div>

        {/* Content */}
        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
          Page Not Found
        </h2>
        <p className="text-neutral-400 text-lg md:text-xl max-w-md mb-12 leading-relaxed">
          The page you're looking for doesn't exist or has been moved to another universe.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="group relative flex items-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:bg-neutral-800 hover:border-neutral-700 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
