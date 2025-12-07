import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './components/theme-provider'
import PowerProvider from './PowerProvider'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PowerProvider>
      <ThemeProvider defaultTheme="system" storageKey="code-apps-theme">
        <App />
      </ThemeProvider>
    </PowerProvider>
  </StrictMode>,
)
