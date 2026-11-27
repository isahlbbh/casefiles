# CaseFiles

> Every secret leaves a trace.

**Live Demo:** [Play CaseFiles](https://casefiles-eight.vercel.app)

**Status:** In active development.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## About the Project

CaseFiles is an interactive detective investigation game inspired by psychological horror, mystery narratives, and criminal investigation systems.

Players take on the role of a detective, examining evidence, interrogating suspects, analyzing statements, and uncovering hidden connections to solve mysterious criminal cases.

The project combines immersive storytelling with a dark, modern interface inspired by confidential investigation archives.

## First Investigation — The Silence of Blackwood

A young woman mysteriously disappears in a remote forest town.

Five suspects, conflicting statements, suspicious documents, and disturbing evidence surround her disappearance.

Every detail matters. Every statement could hide a lie.

Your mission is to uncover the truth.

## Implemented Features

- Interactive investigation catalog
- Dynamic case pages with React Router
- Investigation dashboard
- Five unique suspect profiles
- Original character portraits
- Suspect interrogation system
- Five illustrated evidence files
- Evidence examination and discovery system
- Global state management with Zustand
- Investigation state persistence using LocalStorage
- Conditional rendering based on player interactions
- Dark-themed interface with CSS Modules
- Automated deployment through Vercel

## Technologies

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| React            | User interface                |
| TypeScript       | Static typing and type safety |
| Vite             | Development and build tooling |
| React Router DOM | Application routing           |
| Zustand          | Global state management       |
| CSS Modules      | Component-level styling       |
| Lucide React     | Interface icons               |
| LocalStorage     | Local data persistence        |
| Git and GitHub   | Version control               |
| Vercel           | Hosting and deployment        |

## Project Architecture

The application follows a modular, component-based architecture, separating presentation, investigation data, application state, and TypeScript interfaces.

```text
casefiles/
├── public/
│   └── images/
│       ├── suspects/
│       └── evidence/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── store/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── vercel.json
└── package.json
```

## Development Roadmap

- [x] Initial project architecture
- [x] Home page
- [x] Investigation catalog
- [x] Investigation dashboard
- [x] Suspect profiles and portraits
- [x] Suspect interrogation
- [x] Evidence images and cards
- [x] Evidence examination
- [x] Global state management
- [x] GitHub repository
- [x] Vercel deployment
- [x] Investigation progress indicators
- [ ] Detailed evidence inspection
- [ ] Audio evidence playback
- [ ] Complete investigation narrative
- [ ] Interactive investigation board
- [ ] Evidence and suspect connections
- [ ] Detective notebook
- [ ] Investigation timeline
- [ ] Accusation system
- [ ] Multiple investigation outcomes
- [ ] Investigation reset
- [ ] Responsive design refinement
- [ ] Accessibility improvements
- [ ] Automated testing
- [ ] Additional criminal cases

## Getting Started

Clone the repository:

```bash
git clone https://github.com/isahlbbh/casefiles.git
```

Navigate to the project directory:

```bash
cd casefiles
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Project Status

CaseFiles is currently under active development.

This personal portfolio project focuses on front-end engineering, scalable architecture, state management, interactive storytelling, and immersive user experience design.

All characters, locations, and criminal cases are fictional. Character portraits and evidence illustrations were created using AI-assisted image generation.

## Author

Developed by [Isabelly Melo](https://github.com/isahlbbh).

---

_The truth is never as simple as it seems._
