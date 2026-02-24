'use client';

import Link from 'next/link';
import { useI18n } from '../i18n/I18nProvider';

export default function Information() {
  const { t } = useI18n();

  return (
    <main>
      <section className="px-2">
        <h1 className="mx-auto text-left font-medium text-4xl mb-4 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
          {t('info.title')}
          <div className="h-px bg-slate-300 my-6" />
        </h1>

        <div className="mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 prose prose-lg text-slate-700 leading-loose space-y-7 font-normal text-lg">
          <p>{t('info.p1')}</p>
          <p>{t('info.p2')}</p>
          <p>{t('info.p3')}</p>
          <p>{t('info.p4')}</p>
          <p>
            {t('info.p5')} <br />
            <Link
              href="mailto:mudunurisatwik2025@gmail.com"
              className="font-normal underline text-slate-950"
            >
              mudunurisatwik2025@gmail.com
            </Link>
            .
          </p>
        </div>

        <Link
          href="/resume.pdf"
          target="_blank"
          className="block my-8 text-slate-500 text-sm font-medium mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 "
        >
          {t('info.downloadResume')}
        </Link>
      </section>
    </main>
  );
}
