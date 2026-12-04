import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x relative flex min-h-[75vh] items-center justify-center overflow-hidden py-20">
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto w-full max-w-lg rounded-3xl border border-base-content/10 bg-base-100/70 p-8 text-center shadow-xl backdrop-blur-md sm:p-12">
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Error 404
        </div>

        {/* Gradient 404 Display */}
        <h1 className="mt-6 bg-gradient-to-br from-primary via-primary/80 to-secondary bg-clip-text text-8xl font-black tracking-tighter text-transparent sm:text-9xl">
          404
        </h1>

        {/* Heading & Description */}
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
          Page not found
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-base-content/70 sm:text-base">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. The
          link may be broken or the page may have been moved.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-main group inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-lg border border-base-content/15 px-5 py-2.5 text-sm font-medium text-base-content/80 transition hover:bg-base-content/5 hover:text-base-content sm:w-auto"
          >
            Report an Issue
          </Link>
        </div>
      </div>
    </section>
  );
}
