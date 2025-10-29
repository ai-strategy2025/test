'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaChartLine, FaUtensils, FaUpload } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'ホーム', icon: FaHome },
    { href: '/ranking', label: 'ランキング', icon: FaChartLine },
    { href: '/restaurants', label: '店舗一覧', icon: FaUtensils },
    { href: '/admin', label: 'アップロード', icon: FaUpload },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg gradient-gold-pink flex items-center justify-center">
              <FaUtensils className="text-white text-xl" />
            </div>
            <span className="text-gradient font-bold text-xl hidden sm:block">
              Gourmet Music
            </span>
          </Link>

          {/* ナビゲーションリンク */}
          <div className="flex items-center gap-6">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'text-gold glow'
                      : 'text-gray-400 hover:text-white hover:bg-gray-dark'
                  }`}
                >
                  <Icon className="text-lg" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
