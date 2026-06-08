import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Quote from './components/Quote'
import Services from './components/Services'
import About from './components/About'
import Stats from './components/Stats'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ backgroundColor: '#000000', width: '100%' }}>
      <Navbar />
      <Hero />
      <Brands />
      <Quote />
      <Services />
      <About />
      <Stats />
      <Footer />
    </div>
  )
}

export default App
