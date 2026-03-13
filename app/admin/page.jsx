"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  User,
  LogOut,
  LayoutDashboard,
  Users,
  ShoppingBag,
  CheckCircle2,
  PlusCircle,
  Send,
  X,
  AlertTriangle,
} from "lucide-react";

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [users, setUsers] = useState([]);
  const [credentials, setCredentials] = useState({
    fullName: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);

  const ADMIN_NAME = "Xatamov Mirshoxid";
  const ADMIN_PASS = "999999";
  const API_BASE_URL = "http://localhost:5000";

  // Foydalanuvchilarni bazadan yuklash
  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users`);
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error("Ma'lumot yuklashda xato:", err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchUsers();
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      credentials.fullName === ADMIN_NAME &&
      credentials.password === ADMIN_PASS
    ) {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Ism yoki parol noto'g'ri!");
    }
  };

  const handleSendCashback = async (userId) => {
    if (!amount || isNaN(amount)) return alert("To'g'ri summa kiriting!");

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/add-cashback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          amount: parseInt(amount),
          shopName: "Admin (Manual)",
        }),
      });

      if (res.ok) {
        alert("Keshbek muvaffaqiyatli tushirildi!");
        setAmount("");
        setSelectedUserId(null);
        fetchUsers(); // Ro'yxatni yangilash
      }
    } catch (err) {
      alert("Xatolik yuz berdi!");
    }
  };

  // --- LOGIN SAHIFASI ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 text-white font-sans">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl shadow-2xl"
        >
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
              <Lock size={32} />
            </div>
            <h1 className="text-2xl font-black italic">
              ADMIN <span className="text-blue-500">PANEL</span>
            </h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <input
              type="text"
              className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-blue-500"
              placeholder="Ism Familya"
              onChange={(e) =>
                setCredentials({ ...credentials, fullName: e.target.value })
              }
            />
            <input
              type="password"
              className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-blue-500"
              placeholder="Parol"
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
            />
            {error && (
              <p className="text-red-400 text-xs font-bold text-center">
                {error}
              </p>
            )}
            <button className="w-full bg-blue-600 h-16 rounded-2xl font-black active:scale-95 transition-all">
              KIRISH
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-8 flex flex-col justify-between hidden md:flex">
        <div className="space-y-10">
          <h1 className="text-xl font-black italic text-blue-500 tracking-tighter">
            ADMIN PANEL
          </h1>
          <nav className="space-y-4">
            <NavItem
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
              active
            />
            <NavItem icon={<Users size={20} />} label="Foydalanuvchilar" />
          </nav>
        </div>
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-3 text-red-400 font-black text-sm uppercase p-4 hover:bg-red-500/10 rounded-2xl transition-all"
        >
          <LogOut size={20} /> Chiqish
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-black tracking-tight italic">
              Salom, {ADMIN_NAME}
            </h2>
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">
              Boshqaruv markazi
            </p>
          </div>
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-black shadow-lg shadow-blue-500/30">
            XM
          </div>
        </header>

        {/* Foydalanuvchilar Ro'yxati */}
        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
          <h3 className="text-lg font-black mb-8 uppercase tracking-widest text-slate-400 flex items-center gap-3">
            <Users size={20} /> Foydalanuvchilar va Keshbek
          </h3>

          <div className="space-y-4">
            {users.length > 0 ? (
              users.map((u) => (
                <div
                  key={u.id}
                  className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500 font-black">
                      {u.fullName?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-base">{u.fullName}</p>
                      <p className="text-xs text-slate-500 font-bold">
                        {u.phone} | ID: {u.id}
                      </p>
                      <p className="text-emerald-400 font-black text-sm mt-1">
                        Balans: {u.balance} so'm
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <input
                      type="number"
                      placeholder="Summa"
                      className="flex-1 md:w-32 bg-black/50 border border-white/10 p-3 rounded-xl outline-none focus:border-blue-500 text-sm font-bold"
                      value={selectedUserId === u.id ? amount : ""}
                      onChange={(e) => {
                        setSelectedUserId(u.id);
                        setAmount(e.target.value);
                      }}
                    />
                    <button
                      onClick={() => handleSendCashback(u.id)}
                      className="bg-emerald-600 p-3 rounded-xl font-black hover:bg-emerald-500 transition-all active:scale-90"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-slate-600 italic py-10">
                Foydalanuvchilar hali mavjud emas...
              </p>
            )}
          </div>
        </div>
      </main>

      {/* --- LOGOUT CONFIRMATION MODAL --- */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1e293b] border border-white/10 p-8 rounded-[2.5rem] max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={40} />
              </div>
              <h2 className="text-xl font-black mb-2">
                Chiqishni xohlaysizmi?
              </h2>
              <p className="text-slate-400 text-sm font-medium mb-8">
                Rostan ham admin panelidan chiqib ketmoqchimisiz?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 bg-white/5 hover:bg-white/10 h-14 rounded-2xl font-black transition-all"
                >
                  YO'Q
                </button>
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setShowLogoutConfirm(false);
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 h-14 rounded-2xl font-black transition-all shadow-lg shadow-red-600/20"
                >
                  HA, CHIQISH
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${active ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "text-slate-500 hover:text-white hover:bg-white/5"}`}
    >
      {icon} <span className="font-bold text-sm">{label}</span>
    </div>
  );
}
