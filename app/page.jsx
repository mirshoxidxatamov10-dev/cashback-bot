"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  User,
  Wallet,
  History,
  X,
  Zap,
  Bell,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";

export default function VercelPremium() {
  const [user, setUser] = useState(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    const userId = tg?.initDataUnsafe?.user?.id || "8723173606";

    fetch(`https://cashbackk-backend.vercel.app/api/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => console.log("Backend error"));
  }, []);

  const handleScanner = () => {
    setIsScannerOpen(true);
    setTimeout(() => {
      const html5QrCode = new Html5Qrcode("reader");
      html5QrCode.start(
        { facingMode: "environment" },
        { fps: 15, qrbox: 250 },
        (text) => {
          alert("KOD: " + text);
          setIsScannerOpen(false);
          html5QrCode.stop();
        },
        () => {},
      );
    }, 500);
  };

  if (!user)
    return (
      <div className="h-screen bg-[#020617] flex items-center justify-center text-blue-400 font-black animate-pulse">
        KUTING...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#020617] text-white p-5 pb-32 overflow-x-hidden">
      {/* Glow Effect */}
      <div className="fixed top-[-100px] left-[-100px] w-64 h-64 bg-blue-600/30 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Header */}
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-[2px]">
            <div className="w-full h-full bg-[#020617] rounded-[14px] flex items-center justify-center">
              <User size={20} className="text-blue-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight">
              {user.fullName}
            </h2>
            <p className="text-[10px] text-green-400 font-bold flex items-center gap-1 uppercase tracking-tighter">
              <ShieldCheck size={12} /> Tasdiqlangan Profil
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center backdrop-blur-md">
            <Bell size={18} className="text-slate-400" />
          </div>
        </div>
      </div>

      {/* Modern Card  */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10 backdrop-blur-2xl mb-8 overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <CreditCard size={120} />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-4">
            Balans
          </p>
          <div className="flex items-end gap-3 mb-8">
            <h1 className="text-5xl font-black text-white">{user.balance}</h1>
            <span className="text-xl font-bold text-blue-500/80 mb-2">UZS</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#020617] bg-slate-800"
                />
              ))}
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase">
              Platinum Member
            </p>
          </div>
        </div>
      </motion.div>

      {/* Grid Services */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 flex flex-col gap-3 group active:bg-blue-600/20 transition-all">
          <Zap
            size={24}
            className="text-yellow-400 group-hover:animate-bounce"
          />
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Elektr
          </span>
        </div>
        <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 flex flex-col gap-3 group active:bg-blue-600/20 transition-all">
          <Droplets
            size={24}
            className="text-blue-400 group-hover:animate-bounce"
          />
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">
            Suv
          </span>
        </div>
      </div>

      {/* History List */}
      <div className="flex items-center gap-2 mb-6">
        <History size={18} className="text-blue-500" />
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">
          Oxirgi xaridlar (15)
        </h3>
      </div>

      <div className="space-y-4">
        {user.history.map((h, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex justify-between items-center p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 font-bold">
                K
              </div>
              <div>
                <p className="text-sm font-bold">{h.shop}</p>
                <p className="text-[10px] text-slate-500">{h.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-black text-sm">{h.amount}</p>
              <p className="text-[8px] text-slate-600 font-bold uppercase tracking-tighter">
                Muvaffaqiyatli
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fixed Bottom Scanner Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#020617] to-transparent backdrop-blur-sm">
        <button
          onClick={handleScanner}
          className="w-full h-18 bg-white text-black rounded-[2rem] font-black text-sm tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95 transition-all"
        >
          <QrCode size={24} className="text-blue-600" /> SKANERLASH
        </button>
      </div>

      {/* Scanner Modal */}
      <AnimatePresence>
        {isScannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[100] p-10 flex flex-col items-center justify-center"
          >
            <X
              size={32}
              className="absolute top-10 right-10"
              onClick={() => setIsScannerOpen(false)}
            />
            <div
              id="reader"
              className="w-full max-w-sm aspect-square border-2 border-blue-500 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-500/20"
            />
            <p className="mt-8 text-slate-500 text-xs font-bold uppercase tracking-widest animate-pulse">
              Kodni qidirilmoqda...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
