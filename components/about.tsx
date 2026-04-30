export function About() {
  return (
    <section id="about" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-foreground mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              I&apos;m a passionate developer with a deep love for building
              accessible, pixel-perfect user interfaces combined with robust
              backend engineering. My favorite work lies at the intersection of
              design and development.
            </p>
            <p>
              With experience across the full stack, I&apos;ve worked with
              diverse clients ranging from startups to established companies. I
              specialize in creating solutions that not only look great but are
              meticulously engineered for performance and usability.
            </p>
            <p>
              When I&apos;m not coding, you&apos;ll find me learning new
              technologies, contributing to open source, or exploring the latest
              design trends.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Quick Facts
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="text-primary">→</span>
                <span className="text-muted-foreground">
                  Based in the digital world
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-primary">→</span>
                <span className="text-muted-foreground">
                  5+ years of web development
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-primary">→</span>
                <span className="text-muted-foreground">
                  Specialized in React & Next.js
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-primary">→</span>
                <span className="text-muted-foreground">
                  Always learning and growing
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
