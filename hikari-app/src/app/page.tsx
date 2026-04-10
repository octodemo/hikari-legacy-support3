"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  Printer,
  Clock,
  Tv,
  Wind,
  Wrench,
  Package,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

function formatDate(dateStr: string, language: "ja" | "en") {
  const [y, m, d] = dateStr.split("-");
  if (language === "ja") {
    return `${y}年${Number(m)}月${Number(d)}日`;
  } else {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${months[Number(m) - 1]} ${Number(d)}, ${y}`;
  }
}

export default function HomePage() {
  const { t, language } = useLanguage();

  const services = [
    {
      title: t.home.services.tv.title,
      description: t.home.services.tv.description,
      icon: Tv,
    },
    {
      title: t.home.services.airPurifier.title,
      description: t.home.services.airPurifier.description,
      icon: Wind,
      isNew: true,
    },
    {
      title: t.home.services.microwave.title,
      description: t.home.services.microwave.description,
      icon: Wrench,
    },
    {
      title: t.home.services.printer.title,
      description: t.home.services.printer.description,
      icon: Printer,
    },
    {
      title: t.home.services.parts.title,
      description: t.home.services.parts.description,
      icon: Package,
    },
  ];
  return (
    <div className="leading-relaxed tracking-wide">
      {/* ヒーローセクション */}
      <section className="bg-white dark:bg-hikari-dark-bg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-hikari-black dark:text-hikari-dark-text mb-4">
              <span className="text-hikari-red">{t.header.logo}</span>{" "}
              {t.home.hero.title}
            </h1>
            <p className="text-hikari-dark-gray dark:text-gray-400 text-lg mb-8">
              {t.home.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-hikari-red hover:bg-hikari-red-dark text-white font-semibold px-6 py-3 rounded transition-colors"
              >
                <Mail size={18} />
                {t.home.hero.contactButton}
              </Link>
              <Link
                href="/parts"
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-hikari-dark-surface border border-gray-300 dark:border-hikari-dark-border text-hikari-black dark:text-hikari-dark-text font-semibold px-6 py-3 rounded hover:border-hikari-red hover:text-hikari-red transition-colors"
              >
                <Package size={18} />
                {t.home.hero.partsButton}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせ情報カード */}
      <section className="bg-hikari-off-white dark:bg-hikari-dark-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
          <div className="bg-white dark:bg-hikari-dark-bg border-t-[3px] border-hikari-red rounded-lg shadow-md p-6 sm:p-8">
            <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-6 pb-3 border-b-[3px] border-hikari-red inline-block">
              {t.home.contactInfo.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-hikari-off-white dark:bg-hikari-dark-surface rounded">
                  <Phone size={20} className="text-hikari-red" />
                </div>
                <div>
                  <p className="text-sm text-hikari-medium-gray dark:text-gray-400">
                    {t.home.contactInfo.phone}
                  </p>
                  <p className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                    0120-XX-XXXX
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-hikari-off-white dark:bg-hikari-dark-surface rounded">
                  <Mail size={20} className="text-hikari-red" />
                </div>
                <div>
                  <p className="text-sm text-hikari-medium-gray dark:text-gray-400">
                    {t.home.contactInfo.email}
                  </p>
                  <p className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                    helpdesk@hikari-sav.co.jp
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-hikari-off-white dark:bg-hikari-dark-surface rounded">
                  <Printer size={20} className="text-hikari-red" />
                </div>
                <div>
                  <p className="text-sm text-hikari-medium-gray dark:text-gray-400">
                    {t.home.contactInfo.fax}
                  </p>
                  <p className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                    03-XXXX-XXXX
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-hikari-off-white dark:bg-hikari-dark-surface rounded">
                  <Clock size={20} className="text-hikari-red" />
                </div>
                <div>
                  <p className="text-sm text-hikari-medium-gray dark:text-gray-400">
                    {t.home.contactInfo.hours}
                  </p>
                  <p className="text-sm font-semibold text-hikari-black dark:text-hikari-dark-text">
                    {t.home.contactInfo.hoursWeekday}
                  </p>
                  <p className="text-sm font-semibold text-hikari-black dark:text-hikari-dark-text">
                    {t.home.contactInfo.hoursSaturday}
                  </p>
                  <p className="text-xs text-hikari-medium-gray dark:text-gray-400">
                    {t.home.contactInfo.hoursClosed}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* サービス一覧 */}
      <section className="bg-white dark:bg-hikari-dark-bg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-2xl font-bold text-hikari-black dark:text-hikari-dark-text mb-8 pb-3 border-b-[3px] border-hikari-red inline-block">
            {t.home.services.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white dark:bg-hikari-dark-surface border-t-[3px] border-hikari-red rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-hikari-off-white dark:bg-hikari-dark-bg rounded">
                      <Icon size={22} className="text-hikari-red" />
                    </div>
                    <h3 className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                      {service.title}
                    </h3>
                    {service.isNew && (
                      <span className="ml-auto text-xs font-bold text-white bg-hikari-red px-2 py-0.5 rounded">
                        {t.home.news.newBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-hikari-dark-gray dark:text-gray-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ニュースセクション */}
      <section className="bg-hikari-off-white dark:bg-hikari-dark-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-2xl font-bold text-hikari-black dark:text-hikari-dark-text mb-8 pb-3 border-b-[3px] border-hikari-red inline-block">
            <Sparkles size={22} className="inline mr-2 text-hikari-red" />
            {t.home.news.title}
          </h2>
          <div className="space-y-4 mt-4">
            {t.home.news.items.map((item) => (
              <article
                key={item.date + item.title}
                className="bg-white dark:bg-hikari-dark-bg border-t-[3px] border-hikari-red rounded-lg shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-3"
              >
                <time className="text-sm text-hikari-medium-gray dark:text-gray-400 shrink-0 tabular-nums">
                  {formatDate(item.date, language)}
                </time>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                      {item.title}
                    </h3>
                    {item.isNew && (
                      <span className="text-xs font-bold text-white bg-hikari-red px-2 py-0.5 rounded">
                        {t.home.news.newBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-hikari-dark-gray dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="hidden sm:block text-hikari-medium-gray dark:text-gray-500 shrink-0 mt-1"
                />
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
