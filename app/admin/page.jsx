"use client";
import React, { useState } from "react";
import { Settings, ShieldCheck, ExternalLink } from "lucide-react";

const Admin = () => {
  const [botLink, setBotLink] = useState("https://t.me/bozorlik_bot");

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-[3rem] p-10 shadow-[0_30px_60px_rgba(0,0,0,0.1)] border border-gray-100">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-300">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight italic uppercase">
            Admin <span className="text-blue-600 underline">Panel</span>
          </h1>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase flex items-center gap-2 ml-1">
              <ExternalLink size={12} /> Bot Silkasi (Link)
            </label>
            <input
              type="text"
              value={botLink}
              onChange={(e) => setBotLink(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-2xl p-4 text-slate-900 font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-inner"
            />
          </div>

          <button className="w-full bg-slate-900 hover:bg-blue-700 text-white py-5 rounded-2xl font-black transition-all shadow-xl shadow-slate-300 active:scale-95">
            SOZLAMANI YANGILASH
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400 font-medium">
          Barcha o'zgarishlar darhol botda aks etadi.
        </p>
      </div>
    </div>
  );
};

export default Admin;
