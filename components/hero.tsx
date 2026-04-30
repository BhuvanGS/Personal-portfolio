export function Hero() {
  return (
    <section id="home" className="min-h-screen pt-20 px-6 flex items-center">
      <div className="mx-auto max-w-4xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                Full-Stack Developer
              </h1>
              <p className="text-xl text-muted-foreground">
                Crafting beautiful, performant web experiences with modern technologies.
              </p>
            </div>
            
            <div className="flex gap-4 pt-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
              >
                Get in Touch
              </a>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="relative w-full aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💻</div>
                <p className="text-muted-foreground">Building the web</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
