"use client";

import Image from "next/image";
import heroImage from "@/public/port7.jpg";
import {
  Sparkles,
  ArrowRight,
  MessageSquare,
  Calendar,
  Search,
  User,
  FileText,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  MoreHorizontal,
  Clock,
  Share2,
  Settings,
  GanttChartSquare,
  CheckCircle2,
} from "lucide-react";
import Script from "next/script";

export default function SuperhumanLanding() {
  return (
    <div className="relative min-h-screen font-sans text-white overflow-hidden">
      {/* ================= Background Video ================= */}
      <div id="round"></div>
      <Script src="/js/init-round.js" strategy="beforeInteractive" />

      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="fixed inset-0 w-full h-full object-cover -z-20"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 -z-10" />

      {/* ================= Main Content ================= */}
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center min-h-screen">
        {/* ================= Header ================= */}
        <div className="text-center max-w-4xl mx-auto mt-12 space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            SuperManager AI
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 font-medium">
            Mail, Docs, and AI that works in every app and tab
          </p>

          <div className="flex justify-center mt-8">
            <button className="group flex items-center gap-3 bg-[#1c1c1e] hover:bg-black pl-6 pr-2 py-2 rounded-full border border-white/10 shadow-xl transition hover:scale-105">
              <span className="font-semibold text-lg">Get Superhuman</span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowRight size={20} />
              </div>
            </button>
          </div>
        </div>

        {/* ================= Scene ================= */}
        <div className="relative w-full max-w-6xl h-[650px] flex justify-center">
          {/* ================= Hero Image (BACKGROUND) ================= */}
          <div className="absolute bottom-[-140px] w-[380px] sm:w-[500px] md:w-[650px] h-[550px] sm:h-[620px] md:h-[720px] z-0">
            <Image
              src={heroImage}
              alt="Hero image"
              fill
              priority
              className="object-cover w-full h-full scale-105"
            />
          </div>

          {/* ================= LEFT SIDE ================= */}
          {/* Toolbar */}
          <div className="absolute left-[33%] top-20 hidden md:flex z-20 flex-col gap-6 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full shadow-lg">
            {[Sparkles, MessageSquare, User, Search, Calendar].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="p-2 hover:bg-white/20 rounded-full cursor-pointer"
                >
                  <Icon size={20} />
                </div>
              )
            )}
          </div>

          {/* AI Chat Card */}
          <div className="absolute left-10 top-16 hidden md:block z-20 w-80 bg-[#404050]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl text-sm">
            <div className="flex gap-3 mb-4">
              <Sparkles size={18} />
              <p className="text-blue-50">
                Looks like you’re chatting with Antonio and Laura and need to
                book a meeting. Want me to find a time?
              </p>
            </div>

            <div className="flex justify-end mb-4">
              <span className="bg-indigo-500 px-3 py-1 rounded-lg text-xs">
                yes!
              </span>
            </div>

            <div className="flex gap-2 mb-3">
              <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-md text-xs">
                <Clock size={12} /> Monday 3:00 PM
              </div>
              <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-md text-xs">
                <Clock size={12} /> Tuesday 1:00 PM
              </div>
            </div>

            <div className="relative">
              <input
                readOnly
                value="book it for monday"
                className="w-full bg-white/10 rounded-lg py-2 px-3 text-sm outline-none"
              />
              <div className="absolute right-2 top-2 bg-white rounded-full p-0.5">
                <ArrowRight size={12} className="text-indigo-600" />
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          {/* Docs Editor */}
          <div className="absolute right-10 top-32 hidden md:block z-20 w-96 bg-[#505060]/40 backdrop-blur-xl border border-white/10 rounded-xl p-5 shadow-2xl">
            <div className="flex justify-between text-xs text-blue-200 mb-4">
              <div className="flex items-center gap-2">
                <FileText size={14} />
                Team workspace
              </div>
              {/* <div className="flex gap-2">
                <Share2 size={12} />
                <Settings size={12} />
              </div> */}
            </div>

            <h3 className="text-lg font-bold mb-2">
              Streamlining Team Documentation
            </h3>

            <p className="text-sm text-blue-100 mb-4">
              Centralizing documentation reduces repetitive questions and helps
              new hires ramp up faster.
            </p>

            {/* <div className="flex justify-center gap-4 border-t border-white/10 pt-3">
              <Bold size={16} />
              <Italic size={16} />
              <Underline size={16} />
              <AlignLeft size={16} />
              <MoreHorizontal size={16} />
            </div> */}
          </div>

          {/* ================= Floating Chips ================= */}
          <div className="absolute right-48 bottom-40 hidden md:flex z-20 items-center gap-2 bg-[#505060]/80 px-3 py-2 rounded-full">
            <CheckCircle2 size={14} />
            <span className="text-xs">Proofread with Grammarly</span>
          </div>

          <div className="absolute right-32 top-10 hidden md:flex z-20 items-center gap-2 bg-indigo-500 px-3 py-1.5 rounded-full">
            <GanttChartSquare size={16} />
            <span className="text-xs">Tailor for executives</span>
          </div>
        </div>
      </div>
    </div>
  );
}
