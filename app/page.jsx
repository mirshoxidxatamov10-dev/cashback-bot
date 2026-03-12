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
  Droplets,
  Bell,
  ArrowUpRight,
  Smartphone,
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";

export default function KorzinkaPremium() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      // Telegram WebApp orqali ID olish
      const tg = window.Telegram?.WebApp;
      const userId = tg?.initDataUnsafe?.user?.id || "8723173606";

      if (tg) {
        tg.expand();
        tg.headerColor = "#0f172a";
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/user/${userId}`,
        );
        const data = await response.json();
        setUser(data);
      } catch (err) {
        console.error("Backend ulanishda xato!");
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  const handleScanner = async () => {
    setIsScannerOpen(true);
    setTimeout(() => {
      try {
        const html5QrCode = new Html5Qrcode("reader");
        html5QrCode
          .start(
            { facingMode: "environment" },
            { fps: 10, qrbox: 250 },
            (text) => {
              alert("Keshbek muvaffaqiyatli: " + text);
              setIsScannerOpen(false);
              html5QrCode.stop();
            },
            () => {},
          )
          .catch(() => {
            alert("Kamera topilmadi! Iltimos ruxsat bering.");
            setIsScannerOpen(false);
          });
      } catch (e) {
        setIsScannerOpen(false);
      }
    }, 500);
  };

  if (loading)
    return (
      <div className="h-screen bg-[#0f172a] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 p-6 pb-32">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <User className="text-white" size={28} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-[#0f172a] rounded-full" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                Xush kelibsiz
              </p>
              <h2 className="text-xl font-black text-white">
                {user?.fullName || "Mijoz"}
              </h2>
            </div>
          </div>
          <button className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
            <Bell size={20} className="text-slate-400" />
          </button>
        </header>

        {/* Main Card (Glassmorphism) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-600/90 to-indigo-700/90 p-8 rounded-[2.5rem] shadow-2xl shadow-blue-900/40 mb-8 relative overflow-hidden border border-white/20 backdrop-blur-md"
        >
          <div className="absolute top-0 right-0 p-6 opacity-20">
            <Wallet size={80} />
          </div>
          <p className="text-blue-100/70 text-xs font-medium mb-1">
            Umumiy balansingiz
          </p>
          <div className="flex items-baseline gap-2">
            <h1 className="text-5xl font-black text-white tracking-tight">
              {user?.balance || "0"}
            </h1>
            <span className="text-xl font-bold text-blue-200 italic font-serif">
              so'm
            </span>
          </div>

          <div className="mt-8 flex gap-3">
            <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-2">
              <ArrowUpRight size={14} className="text-green-300" />
              <span className="text-[10px] font-bold text-white tracking-wider">
                +12% BU OYDA
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: <Zap size={22} />,
              label: "Elektr",
              color: "text-yellow-400",
            },
            {
              icon: <Droplets size={22} />,
              label: "Suv",
              color: "text-blue-400",
            },
            {
              icon: <Smartphone size={22} />,
              label: "Aloqa",
              color: "text-purple-400",
            },
            {
              icon: <Settings size={22} />,
              label: "Barchasi",
              color: "text-slate-400",
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] border border-white/10 flex items-center justify-center hover:border-blue-500/50 transition-all active:scale-90">
                <span className={item.color}>{item.icon}</span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Transactions */}
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-sm font-black text-white flex items-center gap-2 tracking-wide uppercase">
            <History size={18} className="text-blue-500" /> Oxirgi xaridlar
          </h3>
          <span className="text-[10px] font-bold text-blue-500 border-b border-blue-500/30 pb-0.5">
            HAMMASI
          </span>
        </div>

        <div className="space-y-3">
          {user?.history?.map((h) => (
            <motion.div
              key={h.id}
              whileTap={{ scale: 0.98 }}
              className="group bg-white/5 hover:bg-white/[0.08] p-5 rounded-[2rem] flex justify-between items-center border border-white/5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-blue-500 font-black border border-white/5 group-hover:border-blue-500/30 transition-colors">
                  {h.shop[0]}
                </div>
                <div>
                  <p className="font-bold text-sm text-white">{h.shop}</p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {h.type} • {h.date}
                  </p>
                </div>
              </div>
              <p className="text-green-400 font-black text-sm tracking-tight">
                {h.amount} so'm
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/95 to-transparent backdrop-blur-sm">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleScanner}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white h-18 py-5 rounded-[2rem] font-black text-sm tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl shadow-blue-500/40 border border-white/10"
        >
          <QrCode size={24} /> SKANERLASH
        </motion.button>
      </div>

      {/* Modern Scanner Overlay */}
      <AnimatePresence>
        {isScannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950 z-[100] flex flex-col items-center justify-center p-10"
          >
            <button
              onClick={() => setIsScannerOpen(false)}
              className="absolute top-10 right-10 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"
            >
              <X size={24} />
            </button>
            <div className="text-center mb-8">
              <h2 className="text-xl font-black mb-2">QR Skaner</h2>
              <p className="text-slate-500 text-xs">
                Keshbek olish uchun kodni kvadrat ichiga yo'naltiring
              </p>
            </div>
            <div
              id="reader"
              className="w-full max-w-sm aspect-square border-4 border-blue-500/50 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-500/20"
            />
            <div className="mt-10 w-10 h-1 bg-white/20 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
