"use client";

import { Phone, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t-[3px] border-hikari-red bg-hikari-black text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 会社情報 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              <span className="text-hikari-red">{t.header.logo}</span>{" "}
              {t.footer.company}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t.footer.companyName}
            </p>
          </div>

          {/* お問い合わせ */}
          <div>
            <h3 className="text-lg font-semibold mb-3">{t.header.contact}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-hikari-red shrink-0" />
                0120-XX-XXXX（{t.home.contactInfo.phone}）
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-hikari-red shrink-0" />
                helpdesk@hikari-sav.co.jp
              </li>
            </ul>
          </div>

          {/* 営業時間 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              {t.home.contactInfo.hours}
            </h3>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>{t.home.contactInfo.hoursWeekday}</li>
              <li>{t.home.contactInfo.hoursSaturday}</li>
              <li>{t.home.contactInfo.hoursClosed}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-xs text-gray-500">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
