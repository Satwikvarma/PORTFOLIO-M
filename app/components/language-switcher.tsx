'use client';

import { useI18n } from '../i18n/I18nProvider';
import { locales, type Locale } from '../i18n/config';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <label className={compact ? 'flex items-center gap-2' : 'flex flex-col gap-1'}>
      <span className={compact ? 'sr-only' : 'text-xs font-mono text-slate-500'}>
        {t('language.label')}
      </span>

      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className={
          compact
            ? 'text-sm font-mono bg-transparent border border-slate-300 rounded-full px-3 py-1 text-slate-950'
            : 'text-sm font-mono bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-950'
        }
        aria-label={t('language.label')}
      >
        {locales.map((l) => (
          <option key={l} value={l}>
            {l === 'en' ? t('language.en') : t('language.de')}
          </option>
        ))}
      </select>
    </label>
  );
}
