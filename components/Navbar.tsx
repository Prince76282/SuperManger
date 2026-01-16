"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import logo from "@/public/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-black/10"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto max-w-9xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-10">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Image src={logo} alt="Logo" width={50} height={40} />
              <span
                className={`text-lg font-semibold hover:opacity-70 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                SuperManager AI
              </span>
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {/* PRODUCT DROPDOWN */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProductOpen((prev) => !prev)}
                  className={`flex items-center gap-1 hover:opacity-70 ${
                    scrolled ? "text-black" : "text-black"
                  }`}
                >
                  Product
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      productOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {productOpen && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl bg-white border border-black/10 shadow-xl py-2">
                    {[
                      {
                        name: "Superhuman Go",
                        href: "/products/superhuman-go",
                      },
                      { name: "Grammarly", href: "/products/grammarly" },
                      { name: "Coda", href: "/products/coda" },
                      {
                        name: "Superhuman Mail",
                        href: "/products/superhuman-mail",
                      },
                      { name: "Agent Store", href: "/products/agent-store" },
                    ].map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setProductOpen(false)}
                        className="block px-4 py-3 text-sm hover:bg-gray-100 transition"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/enterprise"
                className={`hover:opacity-70 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                Enterprise
              </Link>

              <Link
                href="/pricing"
                className={`hover:opacity-70 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                Pricing
              </Link>

              <Link
                href="/contact"
                className={`hover:opacity-70 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link
              href="/login"
              className={`hover:opacity-70 ${
                scrolled ? "text-black" : "text-black"
              }`}
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className={`rounded-full px-4 py-2 transition
                ${
                  scrolled
                    ? "bg-black text-white hover:bg-black/90"
                    : "bg-[#5161F2] text-black hover:bg-[#3f4be0]"
                }
              `}
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
