"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  User,
  Wallet,
  Store,
  X,
  Zap,
  Bell,
  ShieldCheck,
  Smartphone,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  History,
  CreditCard,
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";

export default function CashbackApp() {
  const [user, setUser] = useState(null);
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("main");
  const [paymentStatus, setPaymentStatus] = useState(null);

  // Backend manzilingiz (Vercel-ga yuklaganda o'zgartirishni unutmang)
  const API_BASE_URL = "http://localhost:5000";

  useEffect(() => {
    const tg = typeof window !== "undefined" ? window.Telegram?.WebApp : null;
    const userId = tg?.initDataUnsafe?.user?.id || "1731337735";

    if (tg) {
      tg.expand();
      tg.ready();
    }

    const fetchData = async () => {
      try {
        const [uRes, pRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/user/${userId}`),
          fetch(`${API_BASE_URL}/api/partners`),
        ]);

        if (uRes.ok) setUser(await uRes.json());
        if (pRes.ok) setPartners(await pRes.json());
      } catch (error) {
        console.error("Ulanishda xato:", error);
        setUser({ fullName: "Mehmon", balance: "0", history: [] });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [paymentStatus]);

  const handleScanner = () => {
    setIsScannerOpen(true);
    setTimeout(() => {
      const html5QrCode = new Html5Qrcode("reader");
      html5QrCode
        .start(
          { facingMode: "environment" },
          { fps: 15, qrbox: { width: 250, height: 250 } },
          (text) => {
            alert("Keshbek qabul qilindi: " + text);
            setIsScannerOpen(false);
            html5QrCode.stop();
          },
          () => {},
        )
        .catch(() => setIsScannerOpen(false));
    }, 300);
  };

  if (loading)
    return (
      <div className="h-screen bg-[#020617] flex items-center justify-center font-black text-blue-500 animate-pulse">
        YUKLANMOQDA...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#020617] text-white p-5 pb-32">
      <AnimatePresence mode="wait">
        {/* --- ASOSIY SAHIFA --- */}
        {activeTab === "main" ? (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <header className="flex justify-between items-center mb-8">
              <div
                className="flex items-center gap-3"
                onClick={() => setActiveTab("profil")}
              >
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <User size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-black">
                    {user?.fullName || "Foydalanuvchi"}
                  </h2>
                  <p className="text-[10px] text-green-400 font-bold flex items-center gap-1 uppercase">
                    <ShieldCheck size={12} /> Premium
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("partners")}
                className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center"
              >
                <Store size={18} className="text-blue-400" />
              </button>
            </header>

            <div className="relative p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-800 border border-white/20 shadow-2xl mb-10 overflow-hidden">
              <p className="text-[10px] font-black text-blue-100/70 uppercase tracking-widest mb-2">
                Mavjud Keshbek
              </p>
              <div className="flex items-baseline gap-2">
                <h1 className="text-5xl font-black tracking-tighter">
                  {user?.balance || 0}
                </h1>
                <span className="text-xl font-bold text-blue-200 uppercase">
                  so'm
                </span>
              </div>
            </div>

            {/* OXIRGI HARIDLAR (20 TA LIMIT) */}
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <History size={14} /> Oxirgi xaridlar (Top 20)
            </h3>
            <div className="space-y-3">
              {user?.history?.slice(0, 20).map((h) => (
                <div
                  key={h.id}
                  className="bg-white/5 p-4 rounded-2xl flex justify-between items-center border border-white/5 active:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 font-black text-xs uppercase">
                      {h.shop?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{h.shop}</p>
                      <p className="text-[10px] text-slate-500 font-medium">
                        {h.date}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-black text-sm ${String(h.amount).startsWith("-") ? "text-red-400" : "text-emerald-400"}`}
                  >
                    {h.amount}
                  </p>
                </div>
              ))}
              {(!user?.history || user.history.length === 0) && (
                <p className="text-center text-slate-600 text-xs italic py-10">
                  Hali haridlar amalga oshirilmagan
                </p>
              )}
            </div>
          </motion.div>
        ) : (
          /* --- SUB-PAGES (PROFIL VA HAMKORLAR) --- */
          <motion.div
            key="sub"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
          >
            <button
              onClick={() => setActiveTab("main")}
              className="flex items-center gap-2 text-blue-500 font-black mb-10 uppercase text-xs tracking-widest"
            >
              <ArrowLeft size={18} /> Orqaga qaytish
            </button>

            {activeTab === "profil" && (
              <div className="space-y-6">
                <div className="text-center mb-10">
                  <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 mx-auto rounded-[2.5rem] flex items-center justify-center text-4xl font-black shadow-2xl mb-4">
                    {user?.fullName?.charAt(0)}
                  </div>
                  <h2 className="text-2xl font-black">{user?.fullName}</h2>
                  <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">
                    {user?.username || "@user"}
                  </p>
                </div>

                <div className="bg-white/5 rounded-3xl border border-white/5 divide-y divide-white/5">
                  <div className="p-6 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">
                      Telefon
                    </span>
                    <span className="font-black text-sm">
                      {user?.phone || "+998 90 --- -- --"}
                    </span>
                  </div>
                  <div className="p-6 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">
                      Ro'yxatdan o'tdi
                    </span>
                    <span className="font-black text-sm">
                      {user?.registeredDate || "12.01.2026"}
                    </span>
                  </div>
                  <div className="p-6 flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-bold uppercase">
                      ID Raqam
                    </span>
                    <span className="font-mono text-xs text-blue-500">
                      {user?.id}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "partners" && (
              <div className="space-y-4">
                <h2 className="text-2xl font-black mb-8 italic">
                  HAMKORLARIMIZ
                </h2>
                {partners.map((shop) => (
                  <div
                    key={shop.id}
                    className="bg-white/5 p-5 rounded-3xl border border-white/5 flex justify-between items-center"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 ${shop.color} rounded-2xl flex items-center justify-center text-xl shadow-lg`}
                      >
                        {shop.icon}
                      </div>
                      <div>
                        <p className="font-black text-sm">{shop.name}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">
                          {shop.type}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-400 font-black text-lg leading-none">
                        {shop.cashback}
                      </p>
                      <span className="text-[8px] text-slate-500 font-black">
                        BONUS
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIXED FOOTER SCANNER */}
      {activeTab === "main" && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#020617] via-[#020617]/90 to-transparent">
          <button
            onClick={handleScanner}
            className="w-full bg-white text-black h-16 rounded-2xl font-black flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-all"
          >
            <QrCode size={24} className="text-blue-600" /> KESHBEKNI SCANNERLASH
          </button>
        </div>
      )}

      {/* QR SCANNER OVERLAY */}
      <AnimatePresence>
        {isScannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[100] flex flex-col p-8"
          >
            <div className="flex justify-end mb-10">
              <button
                onClick={() => setIsScannerOpen(false)}
                className="p-3 bg-white/10 rounded-full active:scale-90"
              >
                <X size={28} />
              </button>
            </div>
            <div
              id="reader"
              className="w-full aspect-square border-4 border-blue-500 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.5)]"
            />
            <p className="text-center mt-10 text-slate-400 font-bold animate-pulse uppercase text-xs tracking-widest">
              QR kodni kvadrat ichiga joylang
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
