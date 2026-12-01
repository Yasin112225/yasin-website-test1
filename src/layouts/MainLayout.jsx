import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import CartDrawer from '../components/products/CartDrawer'
import Cursor from '../animations/Cursor'
import ScrollProgress from '../animations/ScrollProgress'
import PageTransition from '../animations/PageTransition'
import { useLang } from '../i18n/LanguageContext'

export default function MainLayout() {
  const { isFa } = useLang()

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        {isFa ? 'رفتن به محتوا' : 'Skip to content'}
      </a>

      <ScrollProgress />
      <Header />

      <main id="main" className="flex-1">
        <Suspense
          fallback={
            <div className="grid min-h-[75vh] place-items-center" role="status" aria-live="polite">
              <span className="h-7 w-7 animate-spin rounded-full border border-line border-t-accent" />
              <span className="sr-only">Loading</span>
            </div>
          }
        >
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>

      <Footer />
      <CartDrawer />
      <Cursor />
      <div className="grain-overlay" aria-hidden="true" />
    </div>
  )
}
