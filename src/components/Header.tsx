import { FormEvent, useState } from 'react';
import { Menu, Search, ShieldCheck, X } from 'lucide-react';
import { Language } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';
import { CarMagicLogo } from './CarMagicLogo';

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'hy', label: 'HY' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function Header() {
  const { lang, setLang, t } = useI18n();
  const { pathname, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = headerQuery.trim();
    setMobileMenuOpen(false);
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : '/catalog');
  };

  const navItems = [
    { path: '/catalog', label: t.nav.catalog },
    { path: '/brands', label: t.nav.brands },
    { path: '/categories', label: t.nav.categories },
    { path: '/vin-search', label: t.nav.vinSearch },
    { path: '/about', label: t.nav.about },
  ];

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 bg-[#0B0D10]/94 backdrop-blur-md border-b border-[#292E36]">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          aria-label={t.nav.homeAriaLabel}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-lg"
        >
          <CarMagicLogo size="md" />
        </a>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#A5AAB2]">
          {navItems.map((item) => {
            const active = pathname === item.path || (item.path === '/catalog' && pathname.startsWith('/parts/'));
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className={`transition-colors whitespace-nowrap shrink-0 underline-offset-4 ${
                  active ? 'text-[#FFFFFF] underline' : 'hover:text-[#FFFFFF] hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Header Product Search (desktop) */}
          <form onSubmit={handleSearch} className="hidden xl:flex items-center relative">
            <Search className="w-3.5 h-3.5 text-[#A5AAB2] absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              aria-label={t.nav.searchSubmitAria}
              className="w-40 pl-8 pr-3 py-1.5 text-xs bg-[#14171C] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636] transition-colors"
            />
          </form>

          {/* Language Selector (HY default | RU | EN) */}
          <div
            className="inline-flex items-center gap-0.5 p-1 bg-[#14171C] border border-[#292E36] rounded-lg shrink-0"
            role="group"
            aria-label={t.nav.languageSelectorAriaLabel}
          >
            {LANGUAGE_OPTIONS.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-1.5 sm:px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-[#E32636] text-[#FFFFFF]'
                    : 'text-[#A5AAB2] hover:text-[#FFFFFF]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className="hidden sm:inline-flex px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
          >
            {t.nav.contactBtn}
          </button>

          {/* Top-right Admin Panel button (visible on desktop & mobile) */}
          <a
            href="/admin/login"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/admin/login');
            }}
            aria-label={t.nav.admin}
            title={t.nav.admin}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10] ${
              isAdminRoute
                ? 'bg-[#1A1E24] border-[#E32636] text-[#FFFFFF]'
                : 'bg-[#14171C] hover:bg-[#1A1E24] border-[#292E36] hover:border-[#E32636]/70 text-[#D1D5DB] hover:text-[#FFFFFF]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#E32636] shrink-0" />
            <span className="hidden min-[400px]:inline">{t.nav.admin}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={t.nav.menuToggleAriaLabel}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-[#FFFFFF] hover:bg-[#1A1E24] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#292E36] bg-[#14171C] px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-[#A5AAB2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#0B0D10] border border-[#292E36] rounded-lg text-[#FFFFFF] placeholder:text-[#6B7280] focus:outline-none focus:border-[#E32636]"
            />
          </form>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className={`block py-2.5 px-3 text-sm font-medium rounded-lg ${
                  pathname === item.path
                    ? 'bg-[#1A1E24] text-[#FFFFFF]'
                    : 'text-[#A5AAB2] hover:bg-[#1A1E24] hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-1 sm:hidden">
            <button
              type="button"
              onClick={() => handleNavClick('/contact')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors"
            >
              {t.nav.contactBtn}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
