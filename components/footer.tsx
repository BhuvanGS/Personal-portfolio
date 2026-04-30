export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Portfolio
            </h3>
            <p className="text-muted-foreground text-sm">
              Full-stack developer crafting beautiful web experiences.
            </p>
          </div>

          <nav className="flex gap-8">
            <a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
