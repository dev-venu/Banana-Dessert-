import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Banner from './components/Banner'
import AppStore from './components/AppStore'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const App = () => {
  return (
     <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
         <Navbar/>
         <Hero/>
         <Services/>
         <Banner/>
         <AppStore/>
         <Testimonials/>
         <Footer/>
     </div>
  )
}

export default App;