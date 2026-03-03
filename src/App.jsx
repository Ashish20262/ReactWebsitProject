import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./Layout/Header"
import Footer from "./Layout/Footer"
import Home from "./Pages/Home"
import Recipes from "./Pages/Recipes"
import Services  from "./Pages/Services"
import About from "./Pages/About"
import News from "./Pages/News"
import Contact from "./Pages/Contact";
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/style.css'
import Hero from "./Pages/Hero"
import FormContain from "./Layout/FormContain"
import Resturent  from "./Pages/Resturent"
import Bestgood  from "./Pages/Bestgood"
import Specilmenu from "./Pages/Specilmenu"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";




  function App() {
    return (
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/recipes" element={<Recipes />}></Route>
          <Route path="/services" element={<Services />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/news" element={<News />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          {/* <Route path="/hero" element={<Hero/>}></Route> */}
        </Routes>
        <Footer />
          
        
      </BrowserRouter>
    )
  }
export default App 