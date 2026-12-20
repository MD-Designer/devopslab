# DevOpsLab

A hands-on DevOps learning project focused on building, testing, and automating a modern React application using industry-standard DevOps tools and practices.

The main goal of this project is to understand how software moves from development to production through automated workflows.

## 🚀 Project Goals

- Build a React application with Vite.
- Implement automated code quality checks.
- Write and execute frontend tests.
- Understand Continuous Integration (CI).
- Automate application builds with GitHub Actions.
- Learn Docker and containerization.
- Build a Continuous Delivery (CD) pipeline.
- Prepare the application for deployment.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS | Styling |
| ESLint | Code quality and linting |
| Vitest | Testing |
| Testing Library | Component testing |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD automation |
| Docker | Containerization |

## ⚙️ Continuous Integration (CI)

The project uses GitHub Actions to automate the quality-checking and build process.

### Current CI Workflow

The workflow consists of two jobs:

**1. Quality Check**
- Checkout repository
- Setup Node.js
- Install dependencies
- Run ESLint
- Execute tests

**2. Build Application**
- Checkout repository
- Setup Node.js
- Install dependencies
- Build the React application

The build job runs only after the quality-check job completes successfully.

### Workflow Structure

```text
Push / Pull Request
        |
        v
   Quality Check
        |
        v
  Build Application
```

## 📁 Project Structure

```text
devopslab/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
├── src/
│   ├── test/
│   │   └── setup.js
│   ├── App.jsx
│   └── App.test.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── vitest.config.js
```

## 💻 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MD-Designer/devopslab.git
```

### 2. Navigate to the project

```bash
cd devopslab
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start development server

```bash
npm run dev
```

## 🧪 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint |
| `npm test -- --run` | Execute tests |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |

## 🗺️ Learning Roadmap

- [x] React + Vite project setup
- [x] Vitest configuration
- [x] Basic component testing
- [x] GitHub Actions CI pipeline
- [x] Separate Quality and Build jobs
- [ ] GitHub Actions artifacts
- [ ] Dockerfile configuration
- [ ] Docker image optimization
- [ ] GitHub Container Registry (GHCR)
- [ ] Continuous Delivery (CD)
- [ ] Production deployment

## 🎯 Project Philosophy

This is a practical learning project. Each stage is implemented and tested to understand not only how DevOps tools work, but also why they are used in real-world software development.

---

**Author:** [MD-Designer](https://github.com/MD-Designer)

**Repository:** [DevOpsLab](https://github.com/MD-Designer/devopslab)
