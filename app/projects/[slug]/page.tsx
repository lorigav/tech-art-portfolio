import { Projects } from "../../../constants/projects";
import ImagePreview from "../../components/Modal";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = Projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const projectIndex = Projects.findIndex((item) => item.slug === project.slug);
  const previousProject =
    Projects[(projectIndex - 1 + Projects.length) % Projects.length];
  const nextProject = Projects[(projectIndex + 1) % Projects.length];

  return (
    <main className="mx-auto w-5/6 max-w-5xl py-10">
      <Link href="/" className="btn btn-ghost mb-6">
        ← Back to Work
      </Link>

      <h1 className="mb-2 text-3xl font-bold md:text-5xl">{project.title}</h1>
      <p className="mb-8 text-lg text-base-content/70">{project.tagline}</p>

      <div className="mb-10 flex flex-col gap-6 md:flex-row md:gap-10">
        <div className="flex-1">
          <p className="flex-1 whitespace-pre-line text-justify">
            {project.description}
          </p>
          {(project.externalLink || project.paperLink) && (
            <div className="mt-4 flex justify-end gap-3">
              {project.externalLink && (
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.externalLinkLabel ?? `Visit ${project.title} website`}
                  title={project.externalLinkLabel ?? `Visit ${project.title} website`}
                  className="btn btn-primary"
                >
                  Website
                </a>
              )}
              {project.paperLink && (
                <a
                  href={project.paperLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${project.title} paper`}
                  title={`Read ${project.title} paper`}
                  className="btn btn-primary"
                >
                  Paper
                </a>
              )}
            </div>
          )}
        </div>
        {(project.role || project.tools) && (
          <div className="card w-full flex-shrink-0 bg-base-200 p-5 md:w-64">
            {project.role && (
              <div className="mb-4">
                <h3 className="font-semibold uppercase text-sm text-base-content/60">
                  Role
                </h3>
                <p>{project.role}</p>
              </div>
            )}
            {project.tools && (
              <div>
                <h3 className="font-semibold uppercase text-sm text-base-content/60">
                  Tools
                </h3>
                <p>{project.tools}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {project.highlightVideo && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Highlights</h2>
          {project.highlightVideo.type === "youtube" ? (
            <iframe
              src={project.highlightVideo.src}
              title={`${project.title} highlight video`}
              className="aspect-video w-full rounded-lg"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full rounded-lg"
            >
              <source src={project.highlightVideo.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </section>
      )}

      {project.developmentAssets && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Development</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.developmentAssets.map((asset) => (
              <div key={asset.src} className="group relative rounded-lg">
                {asset.type === "youtube" ? (
                  <iframe
                    src={asset.src}
                    title={asset.title}
                    className="h-64 w-full rounded-lg"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : asset.type === "video" ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="h-64 w-full rounded-lg object-cover"
                  >
                    <source src={asset.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <ImagePreview
                    imagePath={asset.src}
                    images={[asset.src]}
                    index={0}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-b from-black/70 via-black/25 to-transparent p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <p className="text-sm font-semibold">{asset.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <h2 className="mb-4 text-xl font-semibold">Gallery</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {project.images.map((image, index) => (
          <ImagePreview
            key={index}
            imagePath={image}
            images={project.images}
            index={index}
          />
        ))}
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-10 flex flex-col gap-2 sm:flex-row sm:justify-between"
      >
        <Link
          href={`/projects/${previousProject.slug}`}
          className="btn btn-ghost w-full sm:w-auto"
        >
          ← Previous project
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="btn btn-ghost w-full sm:w-auto"
        >
          Next project →
        </Link>
      </nav>
    </main>
  );
}
