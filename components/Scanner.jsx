"use client";
import React, { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X, Zap, ZapOff, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SmartScanner({ onScanSuccess, onClose }) {
  const [flashlight, setFlashlight] = useState(false);
  const [scanner, setScanner] = useState(null);

  useEffect(() => {
    const html5QrCode = new Html5Qrcode("reader");
    setScanner(html5QrCode);

    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode
      .start(
        { facingMode: "environment" },
        config,
        (decodedText) => {
          onScanSuccess(decodedText);
          html5QrCode.stop();
        },
        (errorMessage) => {
          /* Skanerlash davom etmoqda... */
        },
      )
      .catch((err) => console.error("Kamera xatosi:", err));

    return () => {
      if (html5QrCode.isScanning) {
        html5QrCode.stop();
      }
    };
  }, []);

  const toggleFlashlight = async () => {
    if (scanner && scanner.isScanning) {
      const track = scanner.getVideoTrack();
      const capabilities = track.getCapabilities();

      if (capabilities.torch) {
        await track.applyConstraints({
          advanced: [{ torch: !flashlight }],
        });
        setFlashlight(!flashlight);
      } else {
        alert("Sizning qurilmangizda fonar funksiyasi qo'llab-quvvatlanmaydi.");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      {/* Scanner Overlay */}
      <div id="reader" className="w-full h-full object-cover"></div>

      {/* UI Elements */}
      <div className="absolute inset-0 flex flex-col justify-between p-8 pointer-events-none">
        <div className="flex justify-between items-center pointer-events-auto">
          <button
            onClick={onClose}
            className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white"
          >
            <X size={24} />
          </button>
          <h2 className="text-white font-black italic tracking-widest text-lg">
            SCANNER
          </h2>
          <div className="w-12 h-12" /> {/* Balans uchun */}
        </div>

        {/* Skaner Frame */}
        <div className="relative self-center w-64 h-64 border-2 border-blue-500 rounded-3xl">
          <div className="absolute inset-0 bg-blue-500/10 animate-pulse rounded-3xl" />
          {/* Burchak bezaklari */}
          <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl" />
          <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl" />
          <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl" />
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-6 pointer-events-auto pb-10">
          <button
            onClick={toggleFlashlight}
            className={`p-6 rounded-full transition-all ${flashlight ? "bg-yellow-400 text-black" : "bg-white/10 text-white backdrop-blur-md"}`}
          >
            {flashlight ? (
              <ZapOff size={32} />
            ) : (
              <Zap size={32} fill={flashlight ? "black" : "none"} />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
