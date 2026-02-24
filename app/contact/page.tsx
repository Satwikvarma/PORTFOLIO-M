'use client';

import Link from 'next/link';
import { Title } from '../components/title';
import { useI18n } from '../i18n/I18nProvider';

const contact: {
  method: string;
  link: string;
  label: string;
}[] = [
  {
    method: 'Email',
    link: 'mailto:mudunurisatwik2025@gmail.com',
    label: 'mudunurisatwik2025@gmail.com',
  },
  {
    method: 'Github',
    link: 'https://github.com/Satwikvarma',
    label: 'git/Satwikvarma',
  },
  {
    method: 'LinkedIn',
    link: 'https://www.linkedin.com/in/satwik-varma/',
    label: 'in/Satwik Varma Mudunuri',
  },
];

export default function Contact() {
  const { t } = useI18n();

  return (
    <main className="px-4">
      <h1 className="mx-auto text-left font-medium text-4xl mb-4 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
        {t('contact.title')}
        <div className="h-px bg-slate-300 my-6" />
        <span className="block text-slate-900 font-light text-xl">{t('contact.subtitle')}</span>
      </h1>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 gap-4 md:gap-6">
          {contact.map((contactMethod) => (
            <div className="flex flex-col min-w-0" key={contactMethod.method}>
              <Title as="h2" variant="tertiary">
                {contactMethod.method}
              </Title>
              <Link
                href={contactMethod.link}
                className="text-slate-700 font-light underline break-all sm:break-words overflow-wrap-anywhere"
              >
                {contactMethod.label}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
