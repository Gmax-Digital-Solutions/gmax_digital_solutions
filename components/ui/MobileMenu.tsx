"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Link from "next/link";
import { DISCOVERY_CALL_URL } from "@/lib/site-config";
import { usePathname } from "next/navigation";

type MobileMenuProps = {
  onClose?: () => void;
};

const primaryLinks = [
  { name: "Home", link: "/" },
  { name: "Our Process", link: "/services#seven-stages" },
  { name: "Insights", link: "/insights" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
  { name: "FAQ", link: "/faq" },
];

const secondaryLinks = [
  { name: "Services", link: "/services" },
  { name: "Newsletter", link: "/#newsletter" },
];

const MobileMenu: React.FC<MobileMenuProps> = ({ onClose }) => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted) return null;

  const menu = (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ zIndex: 9999 }}
      className="fixed top-16 left-0 right-0 bottom-0 bg-white flex flex-col lg:hidden"
    >
      {/* Scrollable Navigation Content */}
      <nav className="flex-1 overflow-y-auto px-6 pt-4 pb-28">
        {/* Primary Section */}
        <div className="space-y-1 mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-outline mb-6">
            Explore
          </p>

          {primaryLinks.map((item, index) => {
            const isActive = pathname === item.link;
            return (
              <Link
                key={index}
                href={item.link}
                onClick={() => onClose?.()}
                className="flex items-center justify-between group py-3"
              >
                <span
                  className={`text-4xl font-black -tracking-widest uppercase transition-all duration-300 ${
                    isActive
                      ? "text-primary-container translate-x-2"
                      : "text-on-background group-hover:translate-x-2 group-hover:text-primary-container"
                  }`}
                >
                  {item.name}
                </span>
                <span
                  className={`material-symbols-outlined transition-all ${
                    isActive
                      ? "text-primary-container"
                      : "opacity-0 group-hover:opacity-100 text-primary-container"
                  }`}
                >
                  arrow_outward
                </span>
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="h-px bg-surface-container-highest w-full mb-10" />

        {/* Secondary Section */}
        <div className="grid grid-cols-1 gap-6 mb-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-outline mb-4">
              Deep Dive
            </p>
            <ul className="space-y-4">
              {secondaryLinks.map((link, index) => {
                const isActive = pathname === link.link;
                return (
                  <li key={index}>
                    <Link
                      href={link.link}
                      onClick={() => onClose?.()}
                      className={`text-lg font-bold transition-colors ${
                        isActive
                          ? "text-primary-container"
                          : "text-on-surface hover:text-primary-container"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Contextual Card */}
        <div className="p-6 bg-surface-container-low rounded-xl relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-xl font-black text-on-background tracking-tight mb-2 uppercase">
              Ready for Growth?
            </h4>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              Our architectural approach to digital strategy ensures your
              business doesn&apos;t just survive, but thrive.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <span className="material-symbols-outlined text-[120px]">
              architecture
            </span>
          </div>
        </div>
      </nav>

      {/* Footer CTA */}
      <div className="flex-shrink-0 p-6 bg-white shadow-[0_-8px_40px_-12px_rgba(32,26,28,0.06)]">
        <Link
          href={DISCOVERY_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClose?.()}
          className="w-full bg-secondary-container text-on-secondary-container py-5 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <span>Book a Discovery Call</span>
        </Link>
        <Link
          href="/contact#proposal"
          onClick={() => onClose?.()}
          className="w-full mt-4 bg-primary-container text-on-secondary-container py-5 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <span>Discuss the sprint</span>
        </Link>
      </div>
    </motion.div>
  );

  return createPortal(menu, document.body);
};

export default MobileMenu;
