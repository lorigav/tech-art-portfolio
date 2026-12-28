import Image from "next/image";
import Link from "next/link";
import { Projects } from "../constants/projects";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      {Projects.map((project) => (
        <section
          key={project.slug}
          className="group grid w-full grid-cols-1 items-center gap-8 rounded-3xl bg-[#f6f4f1] p-8 shadow-lg md:grid-cols-2 md:gap-12 md:p-12"
        >
          <div className="flex h-full flex-col items-start">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-base-content md:text-4xl">
              {project.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-base-content/60">
              {project.tagline}
            </p>
            <Link
              href={`/projects/${project.slug}`}
              className="mt-8 inline-flex items-center gap-3 font-semibold text-base-content transition-opacity hover:opacity-70 md:mt-auto"
            >
              View Project
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="relative aspect-[1.4/1] w-full overflow-hidden rounded-2xl">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="(min-width: 1152px) 528px, (min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </section>
      ))}
    </main>
  );
}