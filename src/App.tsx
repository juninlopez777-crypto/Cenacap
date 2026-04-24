import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import StatsBar from './sections/StatsBar';
import PartnersLogos from './sections/PartnersLogos';
import FeaturedCourses from './sections/FeaturedCourses';
import About from './sections/About';
import CourseCategories from './sections/CourseCategories';
import WhyChooseUs from './sections/WhyChooseUs';
import Testimonials from './sections/Testimonials';
import PartnersDetail from './sections/PartnersDetail';
import Registration from './sections/Registration';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <StatsBar />
      <PartnersLogos />
      <FeaturedCourses />
      <About />
      <CourseCategories />
      <WhyChooseUs />
      <Testimonials />
      <PartnersDetail />
      <Registration />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
