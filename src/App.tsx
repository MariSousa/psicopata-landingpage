/* Main App Component - Handles routing (using react-router-dom), query client and other providers - use this file to add all routes */
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'

// Painel carregado só quando acessado: a landing fica mais leve.
const Admin = lazy(() => import('./pages/Admin'))
// Landing alternativa (/sirin) também sob demanda: a / continua intocada.
const Sirin = lazy(() => import('./pages/Sirin'))

// ONLY IMPORT AND RENDER WORKING PAGES, NEVER ADD PLACEHOLDER COMPONENTS OR PAGES IN THIS FILE
// AVOID REMOVING ANY CONTEXT PROVIDERS FROM THIS FILE (e.g. TooltipProvider, Toaster, Sonner)

const App = () => (
  <BrowserRouter>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES MUST BE ADDED HERE */}
        </Route>
        {/* Landing alternativa do experimento A/B: fora do Layout para não
            herdar nada que um dia mude na página principal. */}
        <Route
          path="/sirin"
          element={
            <Suspense fallback={null}>
              <Sirin />
            </Suspense>
          }
        />
        {/* Rota privada: fora do Layout público; a autorização é verificada no servidor */}
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </BrowserRouter>
)

export default App
