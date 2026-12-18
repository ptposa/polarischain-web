# 🌌 PolarisChain

**Navigating trust across federated PKI ecosystems**

PolarisChain is a formal model of the federation that PKI domains have already built, not another federation model. It establishes no trust relationship: it reads the ones that others established by issuing certificates, turns them into a graph and computes over it. Like the polar star for a navigator, it is a fixed reference that stays outside the route.

👉 **https://polarischain.org**


## 📰 Overview

Trust already crosses domains through cross-certificates, bridge CAs and trust lists, but along paths nobody chose. Validating a path is specified; choosing it under your own policy, and knowing what breaks when that policy rises, is not.

PolarisChain models the federation as one common graph of CA keys, which every domain compiles in the same way and each receiver queries with its own policy and its own cryptographic floor. On that graph it offers three capabilities:

- **Govern**: before a cross-certificate is signed or a policy changes, it tells which certificates become admissible and which stop being so.
- **Discover**: inside the handshake, it decides whether an admissible path exists for the presented certificate and, if there are several, which one the receiver prefers.
- **Audit**: after the decision, it gives its reason, one of seven defined outcomes, with a record that reproduces it.

The post-quantum transition runs across the three as a change of the floor and of the keys. Removing PolarisChain breaks no relationship of trust: certificates stay signed and any RFC 5280 validator still works.


## 🏗️ Project Structure

This repository holds the website: a static, single-page site built with Astro.

```text
polarischain-web/
├── .github/workflows/deploy.yml    # Build and publish to GitHub Pages
├── astro.config.mjs
├── package.json
├── public/logo.svg
├── src/
│   ├── assets/fonts/               # STIX Two Math, served whole
│   ├── components/
│   │   ├── hero/                   # Night-sky hero and its sky chart
│   │   ├── sections/               # One component per section of the page
│   │   ├── figures/                # Inline SVG figures adapted from the thesis
│   │   ├── PathDiscovery.astro     # Live path-discovery figure
│   │   ├── ModelMap.astro          # Map of the pieces of the model
│   │   ├── Where.astro             # Symbol lists under the formulas
│   │   ├── Horizon.astro           # Closing night sea: Polaris and a sailboat
│   │   └── *.astro                 # Chapter, Figure, FrontMatter, Header
│   ├── data/                       # Path-discovery scene and references
│   ├── layouts/                    # Base page layout
│   ├── lib/                        # Hero camera, sky chart, path discovery
│   ├── pages/index.astro           # The single page
│   ├── scripts/main.ts             # Client entry
│   └── styles/global.css           # Design tokens and shared SVG styles
└── tsconfig.json
```

The sections, in page order: Motivation, Landscape, Gap, Proposal, Ecosystem, Model, Transition, HowItWorks, Admission, CommonLog, Threats, UseCases, Laboratory, Limits and Credits.


## 🚀 Development

All commands run from the root of the project:

| Command        | Action                                     |
|----------------|--------------------------------------------|
| `pnpm install` | Install dependencies                       |
| `pnpm dev`     | Start the local server at `localhost:4321` |
| `pnpm build`   | Build the site into `dist/`                |
| `pnpm preview` | Preview the build locally                  |
| `pnpm lint`    | Run ESLint                                 |


## 🎨 Design System

- **Colour**: the IEEE brand palette, from a black night sky to a deep IEEE Dark Blue. Tokens live in `src/styles/global.css`.
- **Typography**: Newsreader for the text, JetBrains Mono for identifiers, Archivo for figures and tables, and STIX Two for the mathematics.
- **Figures**: inline SVG, each with a wide drawing and a narrow one for phones.
- **Motion**: vanilla TypeScript and CSS, switched off under `prefers-reduced-motion: reduce`.


## 🌐 Deployment

The site is fully static. Every push to `main` builds it and publishes it to GitHub Pages, at https://polarischain.org.


## 🎓 Academic Context

- 🎓 Master's Degree in Cybersecurity and Cyberintelligence
- 🏫 Polytechnic University of Valencia (UPV)
- 📄 Master's thesis, continuing as doctoral research
- 👨‍🏫 Thesis supervisor: Dr. Mario Aragonés Lozano, Higher Technical School of Telecommunication Engineering (ETSIT), UPV


## 📜 License

Copyright © 2026 Jorge Pablo Trías Posa.

- **Code**: [Apache License 2.0](LICENSE).
- **Content**: the thesis report and its annexes, and the text and figures of the site, under [CC BY 4.0](LICENSE-CC-BY-4.0).
- **Typefaces**: SIL Open Font License.

To cite the thesis:

> Trías Posa, J. P., "A Graph-Based Formal Model of PKI Federation for Controlled Interoperability in Multi-Domain Environments and the Post-Quantum Transition", Master's thesis, Polytechnic University of Valencia (UPV), 2026.


## 📬 Contact

**Jorge Pablo Trías Posa**<br>
Master's Degree in Cybersecurity and Cyberintelligence<br>
Polytechnic University of Valencia (UPV)

- ✉️ **Email**: [jptripos@upv.edu.es](mailto:jptripos@upv.edu.es)
- 🆔 **ORCID**: [0009-0005-8226-8071](https://orcid.org/0009-0005-8226-8071)
- 🌐 **Website**: [polarischain.org](https://polarischain.org)
