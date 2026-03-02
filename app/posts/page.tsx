'use client';

import { useI18n } from '../i18n/I18nProvider';

export default function Writing() {
  const { t } = useI18n();

  return (
    <section className="sm:px-4">
      <h1 className="mx-auto text-left font-medium text-4xl leading-tight mb-6 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
        {t('writing.title')}
      </h1>

      <div className="text-base space-y-6 mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 leading-relaxed">
        <p>{t('writing.p1')}</p>
        <p>{t('writing.p2')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_stack')}</h2>
        <p>{t('writing.p3')}</p>
        <p>{t('writing.p4')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_arch')}</h2>
        <p>{t('writing.p5')}</p>
        <p>{t('writing.p6')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_perf')}</h2>
        <p>{t('writing.p7')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_challenges')}</h2>
        <p>{t('writing.p8')}</p>
        <p>{t('writing.p9')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_deploy')}</h2>
        <p>{t('writing.p10')}</p>
        <p>{t('writing.p11')}</p>

        <h2 className="text-xl font-semibold mt-6">{t('writing.h_takeaways')}</h2>
        <p>{t('writing.p12')}</p>
        <p>{t('writing.p13')}</p>
      </div>
    </section>
  );
}