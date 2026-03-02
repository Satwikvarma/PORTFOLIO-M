export default function Writing() {
  return (
    <section className="sm:px-4">
      <h1 className="mx-auto text-left font-medium text-4xl mb-6 text-slate-950 md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4">
        Engineering My Developer Portfolio with Next.js: Architecture, Challenges, and Deployment
      </h1>

      <div className="text-base space-y-6 mx-auto md:w-1/2 lg:w-1/2 xl:w-2/5 2xl:w-1/4 leading-relaxed">
        
        <p>
          As a Web & Data Science student, I wanted a portfolio that was more than a static showcase of projects. My goal was to build a production-ready application that reflects modern frontend architecture, performance considerations, and deployment workflows.
        </p>

        <p>
          Instead of treating it as a simple personal website, I approached it as an engineering project. This article breaks down the technical decisions, architecture, and challenges behind building and deploying my portfolio using Next.js.
        </p>

        <h2 className="text-xl font-semibold mt-6">Technology Stack and Rationale</h2>

        <p>
          The portfolio was built using Next.js, React, modern utility-first CSS styling, and deployed via Vercel. I chose Next.js for its file-based routing, built-in optimizations, and seamless production deployment experience.
        </p>

        <p>
          Even though the project is relatively simple, I wanted a framework that scales cleanly and reflects current industry practices.
        </p>

        <h2 className="text-xl font-semibold mt-6">Application Architecture</h2>

        <p>
          I structured the application using modular, reusable components such as Navbar, Hero, Projects, Writing, and Contact sections. This ensured separation of concerns, improved maintainability, and cleaner code organization.
        </p>

        <p>
          Maintaining a predictable folder structure helped keep the project scalable and easy to debug. Even small projects benefit from disciplined architecture.
        </p>

        <h2 className="text-xl font-semibold mt-6">Performance Considerations</h2>

        <p>
          I minimized unnecessary dependencies, kept the component hierarchy clean, and relied on Next.js automatic code splitting for optimized performance. Semantic HTML and clean layout spacing were prioritized to improve readability and user experience.
        </p>

        <h2 className="text-xl font-semibold mt-6">Development Challenges</h2>

        <p>
          During development, I encountered a lock file error that prevented the dev server from starting. After investigating, I learned how Next.js manages development processes and how stale lock files can block execution. Resolving it required identifying running processes and removing the conflicting lock file.
        </p>

        <p>
          This reinforced an important lesson: debugging is not separate from development — it is development.
        </p>

        <h2 className="text-xl font-semibold mt-6">Deployment Workflow</h2>

        <p>
          The project was deployed using Vercel with Git integration. Each push triggered an automated build process, production optimization, and global CDN deployment. Running a production build locally before deployment helped catch issues early.
        </p>

        <p>
          Shipping the project publicly changed my mindset. It shifted my focus from building practice projects to building production-ready systems.
        </p>

        <h2 className="text-xl font-semibold mt-6">Key Takeaways</h2>

        <p>
          This project strengthened my understanding of React architecture, framework-level optimization, debugging workflows, and deployment pipelines. It demonstrated that even a portfolio can serve as a serious engineering exercise when approached with intention.
        </p>

        <p>
          As I continue growing as a developer, this portfolio will evolve — incorporating technical writing, deeper frontend optimizations, and data-driven features that reflect my expanding skill set.
        </p>

      </div>
    </section>
  )
}