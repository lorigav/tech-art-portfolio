import Image from "next/image";
import Link from "next/link";
import { Projects } from "../constants/projects";

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-[52rem] grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:gap-x-8">
      {Projects.map((project) => (
        <section
          key={project.slug}
          className="group relative aspect-square w-full overflow-hidden rounded-sm"
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="(min-width: 640px) 37.5vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/10 transition-opacity duration-300 group-hover:opacity-0" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-white">
            <h2 className="text-[1.40625rem] leading-[1.6875rem] font-bold drop-shadow-md md:text-4xl md:leading-9">
              {project.title}
            </h2>
            <p className="max-w-xl leading-relaxed text-white/80 drop-shadow-sm">
              {project.tagline}
            </p>
            <Link
              href={`/projects/${project.slug}`}
              className="btn btn-primary btn-wide leading-6"
            >
              View Project
            </Link>
          </div>
        </section>
      ))}
    </main>
  );
}