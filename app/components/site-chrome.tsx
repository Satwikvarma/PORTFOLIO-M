'use client';

import Link from 'next/link';
import { useI18n } from '../i18n/I18nProvider';
import { LanguageSwitcher } from './language-switcher';

export function SiteHeader() {
  const { t } = useI18n();

  return (
    <header className="pt-8 md:pt-16 md:w-2/3 pb-16 px-4 md:px-0 flex justify-between max-w-7xl mx-auto w-full sm:w-full lg:w-1/2 xl:w-2/5 2xl:w-1/4">
      <Link href="/">
        <h1 className="text-base font-semibold text-black">msv.</h1>
      </Link>

      <nav className="flex gap-4 items-center">
        <Link href="/info" className="text-slate-950 text-sm tracking-tighter font-mono font-semibold">
          {t('nav.information')}
        </Link>
        <Link href="/posts" className="text-slate-950 text-sm tracking-tighter font-mono font-semibold">
          {t('nav.writing')}
        </Link>
        <Link href="/contact" className="text-slate-950 text-sm tracking-tighter font-mono font-semibold">
          {t('nav.contact')}
        </Link>

        <div className="ml-2">
          <LanguageSwitcher compact />
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="py-7 md:w-2/3 w-full sm:w-full lg:w-1/2 xl:w-2/5 2xl:w-1/4 mx-auto sm:px-2">
      <div className=" mx-auto">
        <hr className="border-gray-300 mb-4" />

        <div className="flex justify-between items-center text-sm text-gray-600">
          <span className="font-mono">{t('footer.copyright')}</span>
          <Link
            href="https://github.com/Satwikvarma"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 transition-colors font-mono"
          >
            {t('footer.github')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
