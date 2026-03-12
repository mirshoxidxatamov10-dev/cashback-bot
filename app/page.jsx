"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  ShoppingBag,
  User,
  Zap,
  Droplets,
  History,
  X,
  Wallet,
  ChevronRight,
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";

export default function KorzinkaPremium() {
  const [user, setUser] = useState(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  useEffect(() => {
    const userId = "8116315330"; // O'z ID-ingizni yozing
    fetch(`http://localhost:5000/api/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error("Xato:", err));
  }, []);

  const handleScanner = async () => {
    setIsScannerOpen(true);
    setTimeout(() => {
      const html5QrCode = new Html5Qrcode("reader");
      html5QrCode
        .start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 250 },
          () => {
            alert("Keshbek qabul qilindi!");
            setIsScannerOpen(false);
          },
          () => {},
        )
        .catch(() => {
          alert("Kamera topilmadi (NotFoundError)");
          setIsScannerOpen(false);
        });
    }, 500);
  };

  if (!user)
    return (
      <div className="h-screen bg-[#050811] flex items-center justify-center text-blue-500 font-bold">
        Yuklanmoqda...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#050811] text-white p-5 pb-32">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center border-2 border-blue-400/30">
            <User size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">
              Xush kelibsiz
            </p>
            <h2 className="text-xl font-black text-white leading-tight">
              {user.fullName || "Foydalanuvchi"}
            </h2>
          </div>
        </div>
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10 relative">
          <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <ShoppingBag size={20} className="text-blue-400" />
        </div>
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-br from-[#1e40af] to-[#1e1b4b] p-8 rounded-[3rem] shadow-2xl mb-8 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={120} />
        </div>
        <p className="text-[10px] font-black uppercase text-blue-200/50 tracking-[0.3em] mb-2">
          Jami Keshbek
        </p>
        <div className="flex items-baseline gap-2">
          <h1 className="text-5xl font-black tracking-tighter">
            {user.balance}
          </h1>
          <span className="text-lg font-bold text-blue-300">so'm</span>
        </div>
      </motion.div>

      {/* Quick Services */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-[#0f172a] p-6 rounded-[2.5rem] border border-white/5 flex flex-col items-center gap-2 active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-500">
            <Zap size={20} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">
            Elektr
          </span>
        </div>
        <div className="bg-[#0f172a] p-6 rounded-[2.5rem] border border-white/5 flex flex-col items-center gap-2 active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
            <Droplets size={20} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">
            Suv
          </span>
        </div>
      </div>

      {/* History List */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">
          Xaridlar Tarixi
        </h3>
        <ChevronRight size={16} className="text-slate-700" />
      </div>

      <div className="space-y-3">
        {user.history &&
          user.history.map((h) => (
            <motion.div
              key={h.id}
              whileTap={{ scale: 0.98 }}
              className="bg-[#0f172a]/50 p-5 rounded-[2rem] border border-white/5 flex justify-between items-center hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500">
                  <History size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm text-white">{h.shop}</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase">
                    {h.type}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-400 font-black text-sm">{h.amount}</p>
                <p className="text-[8px] text-slate-600 font-bold">{h.date}</p>
              </div>
            </motion.div>
          ))}
      </div>

      {/* Footer Scanner */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-[#050811]/90 backdrop-blur-xl border-t border-white/5">
        <button
          onClick={handleScanner}
          className="w-full bg-white text-black h-16 rounded-[2rem] font-black flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95 transition-all"
        >
          <QrCode size={24} className="text-blue-600" />
          SKANERLASH
        </button>
      </div>

      {/* Scanner Modal */}
      <AnimatePresence>
        {isScannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[100] flex flex-col p-10"
          >
            <div className="flex justify-end mb-10">
              <X size={32} onClick={() => setIsScannerOpen(false)} />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div
                id="reader"
                className="w-full max-w-sm aspect-square border-4 border-blue-500 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.5)]"
              ></div>
              <p className="mt-10 text-slate-400 font-bold text-center">
                QR-kodni ramka ichiga joylashtiring
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
