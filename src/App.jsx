import { StoreProvider } from './store'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import ProductGallery from './components/ProductGallery'
import Studio from './components/Studio'
import BrandShowcase from './components/BrandShowcase'
import BusinessDivisions from './components/BusinessDivisions'
import QualityValues from './components/QualityValues'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <StoreProvider>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <ProductGallery />
        <Studio />
        <BrandShowcase />
        <BusinessDivisions />
        <QualityValues />
        <Contact />
      </main>
      <Footer />
    </StoreProvider>
  )
}
