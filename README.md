# Power Apps Code Apps Starter Template

A production-ready starter template for building Power Apps Code Apps with React, Vite, shadcn/ui, and Tailwind CSS v4.

## What's Included

- **React 19** + **TypeScript** + **Vite 7** - Modern, fast development experience
- **shadcn/ui components** - Beautiful, accessible UI components (Button, Dialog, Table, Card, Input, Sidebar, and more)
- **Tailwind CSS v4** - Latest utility-first CSS framework
- **Dark/Light mode** - System-aware theme with manual toggle
- **Dataverse integration** - Pre-configured hooks and services for Accounts table
- **Mobile-first design** - Responsive layout (table on desktop, cards on mobile)
- **Power Platform SDK** - Already wired up and ready to use

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Power Platform CLI (PAC CLI)](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction) v1.46+
- Access to a Power Platform environment with Dataverse

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/power-apps-code-starter.git
   cd power-apps-code-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Authenticate to Power Platform**
   ```bash
   pac auth create
   ```
   Sign in with your Power Platform account when prompted.

4. **Select your environment**
   ```bash
   pac env select -env https://your-org.crm.dynamics.com
   ```

5. **Initialize as a Code App**
   ```bash
   pac code init --displayName "Your App Name"
   ```

6. **Add Dataverse data source**
   ```bash
   pac code add-data-source -a dataverse -t account
   ```
   This generates TypeScript types and services in `src/generated/`.

7. **Run the development server**
   ```bash
   npm run dev
   ```
   Open the URL provided by the Power SDK server in the same browser profile as your Power Platform tenant.

## Deploy to Power Platform

```bash
npm run build
pac code push
```

This publishes your app to Power Platform. You can then view, play, and share it from [make.powerapps.com](https://make.powerapps.com).

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── app-sidebar.tsx  # Navigation sidebar
│   └── theme-provider.tsx
├── generated/           # PAC CLI generated types/services
├── hooks/
│   └── use-accounts.ts  # Dataverse Accounts hook
├── lib/
│   └── utils.ts         # Utility functions
├── pages/
│   ├── accounts.tsx     # Accounts CRUD page
│   ├── home.tsx
│   └── how-to-use.tsx   # Documentation
├── App.tsx
├── main.tsx
├── PowerProvider.tsx    # Power Platform SDK initialization
└── index.css            # Tailwind styles
```

## Adding More Dataverse Tables

```bash
# Add a new table (e.g., contacts)
pac code add-data-source -a dataverse -t contact
```

Then create a hook following the `use-accounts.ts` pattern.

## Available Scripts

- `npm run dev` - Start development server (Vite + Power SDK server)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Documentation

See the **How to Use** page in the app for detailed component documentation and code examples.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 5.9 | Type safety |
| Vite | 7 | Build tool |
| Tailwind CSS | 4 | Styling |
| shadcn/ui | Latest | UI components |
| Radix UI | Latest | Accessible primitives |
| Power Apps SDK | 0.3+ | Power Platform integration |

## License

MIT

## Resources

- [Power Apps Code Apps Documentation](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
