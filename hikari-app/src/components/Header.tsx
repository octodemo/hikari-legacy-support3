"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const navLinksConfig = [
  { href: "/", icon: "🏠", key: "home" as const },
  { href: "/faq", icon: "❓", key: "faq" as const },
  { href: "/contact", icon: "✉️", key: "contact" as const },
  { href: "/parts", icon: "🔧", key: "parts" as const },
  { href: "/warranty", icon: "📋", key: "warranty" as const },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    // 初回レンダー時にDOMからダークモード状態を同期
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  const { language, setLanguage, t } = useLanguage();

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  const toggleLanguage = () => {
    setLanguage(language === "ja" ? "en" : "ja");
  };

  const navLinks = navLinksConfig.map((link) => ({
    href: link.href,
    label: t.header[link.key],
    icon: link.icon,
  }));

  return (
    <header className="bg-white dark:bg-hikari-dark-bg border-b-[3px] border-hikari-red sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-hikari-red font-bold text-xl tracking-tight">
              {t.header.logo}
            </span>
            <span className="hidden sm:inline text-hikari-dark-gray dark:text-hikari-dark-text text-sm">
              {t.header.afterService}
            </span>
          </Link>

          {/* デスクトップナビ */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded text-sm transition-colors ${
                  pathname === link.href
                    ? "text-hikari-red font-semibold"
                    : "text-hikari-black dark:text-hikari-dark-text hover:text-hikari-red"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* 言語切替 + ダークモード + モバイルメニューボタン */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded hover:bg-hikari-light-gray dark:hover:bg-hikari-dark-surface transition-colors flex items-center gap-1"
              aria-label="言語切替 / Language toggle"
            >
              <Globe size={18} className="text-hikari-dark-gray dark:text-hikari-dark-text" />
              <span className="text-xs font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                {language === "ja" ? "EN" : "JA"}
              </span>
            </button>
            <button
              onClick={toggleDark}
              className="p-2 rounded hover:bg-hikari-light-gray dark:hover:bg-hikari-dark-surface transition-colors"
              aria-label={t.header.themeToggle}
            >
              {dark ? (
                <Sun size={18} className="text-hikari-dark-text" />
              ) : (
                <Moon size={18} className="text-hikari-dark-gray" />
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded hover:bg-hikari-light-gray dark:hover:bg-hikari-dark-surface"
              aria-label={t.header.menu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? (
                <X size={20} className="text-hikari-black dark:text-hikari-dark-text" />
              ) : (
                <Menu size={20} className="text-hikari-black dark:text-hikari-dark-text" />
              )}
            </button>
          </div>
        </div>

        {/* モバイルナビ */}
        {mobileOpen && (
          <nav id="mobile-nav" className="md:hidden pb-4 border-t border-hikari-light-gray dark:border-hikari-dark-border">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-3 text-sm transition-colors ${
                  pathname === link.href
                    ? "text-hikari-red font-semibold bg-hikari-off-white dark:bg-hikari-dark-surface"
                    : "text-hikari-black dark:text-hikari-dark-text hover:bg-hikari-off-white dark:hover:bg-hikari-dark-surface"
                }`}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
