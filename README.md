# PHYSIX

**A Computational Physics Platform**

PHYSIX is an interactive computational physics platform designed to make physics calculations, simulations, and concepts more accessible through software.

The project aims to combine accurate mathematical modeling with interactive visualizations to help users explore and understand physical phenomena.

## Project Status

**Early Development**

PHYSIX is currently in its initial development stage. The first physics module focuses on projectile motion.

## Current Features

- Projectile motion calculations
  - Horizontal position
  - Vertical position
  - Two-dimensional position
- Degree-to-radian conversion
- Input validation for negative time
- Automated unit testing with Vitest

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Application logic and type safety |
| Vite | Development and build tooling |
| Vitest | Unit testing |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/abhiram-vd/PHYSIX.git
cd PHYSIX
```

Install dependencies:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

### Running Tests

From the `frontend` directory:

```bash
npm test
```

## Project Structure

```text
PHYSIX/
├── frontend/
│   ├── src/
│   │   └── physics/
│   │       └── projectileMotion.ts
│   ├── tests/
│   │   └── projectileMotion.test.ts
│   └── package.json
├── README.md
└── .gitignore
```

## Future Development

Planned areas of development include:

- Additional projectile motion calculations
- Interactive physics simulations
- Graphical representations of physical systems
- Expansion into additional areas of physics

---