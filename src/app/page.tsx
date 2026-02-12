import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2C2824] py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-linear-to-br from-[#2C2824] via-[#3d3832] to-[#2C2824]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-[#d4a843]">
            Art Students League of New York
          </p>
          <h1 className="mt-4 font-serif text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Drawing from the Cast
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#c4bdb4]">
            Refine your sense of shape, line, and tone by drawing from plaster
            casts in the tradition of the Old Masters.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://studioclasses.artstudentsleague.org/course/Padwe-Drawing-from-the-Cast_cd_4195_7101"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#d4a843] px-8 py-3 text-sm font-semibold text-[#2C2824] shadow hover:bg-[#e8c06a] focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:ring-offset-2 focus:ring-offset-[#2C2824]"
            >
              Enroll Now
            </a>
            <Link
              href="/gallery"
              className="rounded-md border border-[#6B6560] px-8 py-3 text-sm font-semibold text-[#c4bdb4] hover:border-[#c4bdb4] hover:text-white"
            >
              View Student Work
            </Link>
          </div>
        </div>
      </section>

      {/* About the Class */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-serif text-3xl font-bold text-[#2C2824]">
          About the Class
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#6B6560]">
          <p>
            Training your hand by drawing from casts provides a direct link to
            the Old Masters of the Renaissance and Baroque periods. Academic
            masters of the 19th Century like Sargent, Zorn and Bouguereau all
            learned to draw by copying from casts; as did Modern masters like
            Van Gogh and Picasso.
          </p>
          <p>
            Students will draw from the League&apos;s collection of masks, busts and
            statues to refine their sense of shape, line and tone as well as
            learn measurement systems and explore new materials and drawing
            techniques.
          </p>
        </div>
      </section>

      {/* Masters */}
      <section className="border-y border-[#e8e0d4] bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-[#8B6914]">
            In the tradition of
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {[
              "Sargent",
              "Zorn",
              "Bouguereau",
              "Van Gogh",
              "Picasso",
            ].map((name) => (
              <span
                key={name}
                className="font-serif text-2xl font-semibold text-[#2C2824]/70"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/schedule"
            className="group rounded-lg border border-[#e8e0d4] bg-white p-8 shadow-sm transition hover:shadow-md"
          >
            <h3 className="font-serif text-xl font-bold text-[#2C2824] group-hover:text-[#8B6914]">
              Class Schedule
            </h3>
            <p className="mt-2 text-[#6B6560]">
              See which students are working on which casts, and where everyone
              is set up in the studio.
            </p>
          </Link>
          <Link
            href="/gallery"
            className="group rounded-lg border border-[#e8e0d4] bg-white p-8 shadow-sm transition hover:shadow-md"
          >
            <h3 className="font-serif text-xl font-bold text-[#2C2824] group-hover:text-[#8B6914]">
              Cast Gallery
            </h3>
            <p className="mt-2 text-[#6B6560]">
              Browse our collection of casts and see student drawings created in
              class.
            </p>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2C2824] py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-3xl font-bold">
            Ready to Begin?
          </h2>
          <p className="mt-4 text-[#c4bdb4]">
            Join the class at the Art Students League and start your journey
            with cast drawing.
          </p>
          <a
            href="https://studioclasses.artstudentsleague.org/course/Padwe-Drawing-from-the-Cast_cd_4195_7101"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-md bg-[#d4a843] px-8 py-3 text-sm font-semibold text-[#2C2824] shadow hover:bg-[#e8c06a]"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </>
  );
}
