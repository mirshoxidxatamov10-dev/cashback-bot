"use client";
import React from "react";
import { motion } from "framer-motion";
import { User, Phone, ShieldCheck } from "lucide-react";

export default function Register() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col justify-center p-8">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full mx-auto space-y-10"
      >
        <div className="space-y-3">
          <div className="w-14 h-1.5 bg-blue-600 rounded-full"></div>
          <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none">
            YANGI <br /> <span className="text-blue-600">PROFİL</span>
          </h1>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <User
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="text"
              placeholder="Ism va Familiya"
              className="w-full bg-slate-900/50 border border-white/5 rounded-3xl p-6 pl-14 outline-none focus:border-blue-600 transition-all font-bold text-lg"
            />
          </div>
          <div className="relative group">
            <Phone
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="tel"
              placeholder="+998 90 000 00 00"
              className="w-full bg-slate-900/50 border border-white/5 rounded-3xl p-6 pl-14 outline-none focus:border-blue-600 transition-all font-bold text-lg"
            />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 py-6 rounded-3xl font-black text-xl shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 active:scale-95 transition-all">
            TASDIQLASH <ShieldCheck size={24} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
