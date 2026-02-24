'use client';

import Link from 'next/link';
import Image from 'next/image';
import { clsx } from 'clsx';
import { useI18n } from './i18n/I18nProvider';

const projects: {
  href?: string;
  title: string;
  description: string;
  image: string;
}[] = [
  {
    title: 'Nominatim Containerization',
    href: 'https://github.com/Satwikvarma/nominatim-containerization',
    description:
      'Containerization of Nominatim, an open-source geocoding and reverse-geocoding engine based on OpenStreetMap (OSM)',
    image: '/container.png',
  },
  {
    title: 'Quotient',
    href: 'https://github.com/Satwikvarma/Quotient',
    description: 'Modern admin dashboard with GraphQL and Refine.',
    image: '/quotient.png',
  },
  {
    title: 'SalesLytic',
    href: 'https://github.com/Satwikvarma/SalesLytic',
    description: 'Sales insights dashboard using Tableau and SQL.',
    image: '/saleslytic.png',
  },
  {
    title: 'AdminPit',
    href: 'https://github.com/Satwikvarma/AdminPit',
    description: 'Admin dashboard with charts and management tools.',
    image: '/adminpit.png',
  },
];

export default function Page() {
  const { t } = useI18n();

  return (
    <main>
      {/* HERO SECTION */}
      <section className="px-4">
        <h1 className="mx-auto text-left font-medium text-4xl mb-4 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
          {t('home.headline')}
          <span className="block text-slate-500 font-light text-2xl">
            {t('home.subheadline')}
          </span>
        </h1>

        <p className="text-slate-700 text-lg md:text-xl leading-normal mx-auto text-left font-normal mb-4 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
          {t('home.intro')}
        </p>

        <div className="mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 flex">
          <Link
            href="/info"
            className="group bg-slate-950 hover:bg-slate-800 transition-colors mt-4 font-mono text-xs font-light rounded-full px-8 py-3 text-white text-left"
          >
            {t('home.moreInfo')}{' '}
            <span className="inline-block group-hover:translate-x-2 transition-transform">
              →
            </span>
          </Link>
        </div>

        <div className="mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
          <div className="h-px bg-slate-300 my-12" />
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section>
        <h4 className="mx-auto text-left font-medium text-2xl mb-4 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 px-4">
          {t('home.personalProjects')}
        </h4>

        <p className="text-slate-700 text-lg mx-auto text-left font-light mb-4 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 px-4">
          {t('home.projectsIntro')}
        </p>

        <div className="grid sm:w-4/5 2xl:w-[40%] xl:w-[70%] w-2/3 mx-auto md:grid-cols-2 grid-cols-1 gap-8 pt-12">
          {projects.map((project) => {
            const isLink = !!project.href;
            const WrappingComponent: any = isLink ? Link : 'div';

            return (
              <WrappingComponent
                href={project.href ?? '/'}
                key={project.title}
                className={clsx(
                  'flex flex-col justify-center bg-slate-100 hover:bg-slate-200/70 transition-colors rounded-xl p-8'
                )}
              >
                <div className="relative rounded-xl mb-4 shadow-project">
                  <Image
                    width={450}
                    height={240}
                    quality={90}
                    src={project.image}
                    alt=""
                    className="rounded-xl bg-cover"
                  />
                </div>

                <h3 className="text-slate-700 font-semibold tracking-tight text-xl">
                  {project.title}
                </h3>
                <h3 className="text-slate-500 text-base">
                  {project.description}
                </h3>
              </WrappingComponent>
            );
          })}
        </div>

        <div className="mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 flex mt-5 px-4">
          <Link
            href="https://github.com/Satwikvarma?tab=repositories"
            className="group bg-slate-950 hover:bg-slate-800 transition-colors mt-4 font-mono text-xs font-light rounded-full px-8 py-3 text-white text-left"
          >
            {t('home.moreProjects')}{' '}
            <span className="inline-block group-hover:translate-x-2 transition-transform">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}