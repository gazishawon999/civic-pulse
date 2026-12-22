import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x relative flex min-h-[80vh] items-center justify-center overflow-hidden py-16 sm:py-24">
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.03] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]"
      />

      {/* Dual Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-2/3 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/4 -translate-y-1/3 rounded-full bg-secondary/15 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Main Glass Card */}
      <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-base-content/10 bg-base-100/75 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
        {/* Top Accent Highlight Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Signal Lost · 404
        </div>

        {/* 404 Display with Pulse Line Accent */}
        <div className="relative mt-6 flex flex-col items-center justify-center">
          <h1 className="select-none bg-gradient-to-b from-base-content via-base-content/90 to-base-content/40 bg-clip-text text-8xl font-black leading-none tracking-tighter text-transparent sm:text-9xl">
            404
          </h1>
          {/* Subtle Civic Pulse Wave SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 28"
            fill="none"
            className="mt-2 h-6 w-44 text-primary/80"
          >
            <path
              d="M2 14 H66 L76 4 L88 24 L98 10 L104 14 H198"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Heading & Description */}
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-base-content sm:text-3xl">
          We couldn&apos;t find that page
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-base-content/70 sm:text-base">
          The page you&apos;re looking for may have been moved, deleted, or the
          link might be broken. Let&apos;s get you back on track.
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
            href="/events"
            className="btn btn-outline w-full border-base-content/15 font-semibold text-base-content/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary sm:w-auto"
          >
            Explore Events
          </Link>
        </div>

        {/* Quick Links Footer */}
        <div className="mt-8 border-t border-base-content/10 pt-5 text-xs text-base-content/50">
          Looking for something specific? Try{" "}
          <Link
            href="/events"
            className="font-medium text-primary hover:underline"
          >
            Upcoming Events
          </Link>{" "}
          or{" "}
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
