# BHUVAN GS — Personal Portfolio

A cyberpunk/eDEX-UI inspired personal portfolio built with Next.js, featuring heavy animations, WebGL effects, and an immersive terminal-style interface.

## Preview

The portfolio opens with a hacker-style intro sequence featuring terminal messages, glitch effects, and a dramatic reveal — then transitions into a full dashboard interface.

## Tech Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling** — [Tailwind CSS 4](https://tailwindcss.com/), custom CSS
- **3D / WebGL** — [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), custom WebGL2 shaders
- **Animations** — [GSAP](https://gsap.com/), [Motion](https://motion.dev/)
- **Data Viz** — [D3.js](https://d3js.org/)
- **Components** — [React Bits](https://www.reactbits.dev/), [shadcn/ui](https://ui.shadcn.com/), Radix UI
- **Language** — TypeScript

## Features

### Intro Sequence

- Animated terminal messages with FuzzyText effect
- FaultyTerminal & LetterGlitch backgrounds
- "ACCESSING TERM!NAL" reveal with DecryptedText memory address

### Cyber Dashboard

- **CyberClock** — Real-time clock display
- **SystemInfo** — Simulated system metrics panel
- **Waves** — Interactive wave canvas with "explore ?" overlay
- **NetworkGlobe** — 3D particle globe (click to enter My World)
- **ActivityMonitor** — Live D3 network traffic visualization
- **ContactPanel** — Quick contact info
- **SkillsRadar** — Skills visualization

### My World (`/world`)

- **InfiniteMenu** — WebGL2 3D sphere menu with draggable navigation
- Custom ScrambleText animation on menu items
- 8 sections: Projects, Skills, Contact, Who Am I, LinkedIn, Interests, Education, Victories
- Action buttons that navigate to external links, email, or internal pages

### Who Am I (`/world/whoami`)

- Interactive ProfileCard with tilt effect
- Personal photo with holographic card styling
- Contact button integration

## Project Structure

```
app/
├── page.tsx              # Home — Intro sequence + Dashboard
├── layout.tsx            # Root layout
├── globals.css           # Global styles
└── world/
    ├── page.tsx           # My World — InfiniteMenu sphere
    └── whoami/
        └── page.tsx       # Who Am I — ProfileCard

components/
├── dashboard/
│   ├── CyberDashboard.tsx  # Main dashboard layout
│   ├── CyberClock.tsx      # Clock widget
│   ├── SystemInfo.tsx      # System info panel
│   ├── NetworkGlobe.tsx    # 3D globe (Three.js)
│   ├── ActivityMonitor.tsx # D3 traffic chart
│   ├── ContactPanel.tsx    # Contact info
│   └── SkillsRadar.tsx     # Skills chart
├── IntroSequence.tsx       # Intro animation sequence
├── InfiniteMenu.tsx        # WebGL2 3D sphere menu
├── InfiniteMenu.css        # Sphere menu styles
├── LetterGlitch.tsx        # Glitch text background
├── FuzzyText.tsx           # Fuzzy/noisy text effect
├── DecryptedText.tsx       # Scramble-reveal text animation
├── FaultyTerminal.tsx      # CRT terminal effect
├── ProfileCard.tsx         # Holographic profile card
├── ProfileCard.css         # Profile card styles
├── Waves.tsx               # Interactive wave canvas
└── Waves.css               # Wave styles
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Color Scheme

Monochrome cyberpunk — black, white, and grey with subtle glitch accents.

- Background: `#000000`
- Text: `#ffffff` / `rgba(255,255,255,0.5)`
- Glitch colors: `#acb5b1`, `#8b8b8b`, `#7e7e7e`
- Borders: `rgba(255,255,255,0.15)`

## Author

**Bhuvan GS**

- Email: gsbhuvan78@gmail.com
- LinkedIn: [linkedin.com/in/bhuvan-gs](https://www.linkedin.com/in/bhuvan-gs)
- Location: Bangalore, India
