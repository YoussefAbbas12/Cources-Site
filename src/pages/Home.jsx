import '../pages/Home.css'
import Hero from '../components/layout/Hero'
import Features from '../components/layout/Features'
import TopCourses from '../components/layout/TopCourses'
import Categories from '../components/layout/Categories'
import Instractor from '../components/layout/Instractor'
import Footer from '../components/layout/Footer'
const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <TopCourses />
      <Categories />
      <Instractor />
      <Footer />
    </div>
  )
}

export default Home
