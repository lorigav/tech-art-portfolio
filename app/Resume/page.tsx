export default function ResumePage() {
  const resumePath = "/images/Dreamworks%20resume.pdf";

  return (
    <main className="mx-auto w-5/6 max-w-5xl py-10">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Resume</h1>
        <a
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Open PDF
        </a>
      </div>
      <iframe
        src={resumePath}
        title="DreamWorks resume PDF"
        className="h-[80vh] min-h-[600px] w-full rounded-lg border"
      />
    </main>
  );
}
