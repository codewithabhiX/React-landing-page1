

import './App.css'
import Navbar from "./components/Navbar.jsx";
import BackgroundImage from "./components/BackgroundImage.jsx";
import Features from "./components/Features.jsx"
import AboutUs from "./components/AboutUs.jsx"
import OurServices from './components/OurServices.jsx'
import Gallery from './components/Gallery.jsx'

function App() {
   return (
    <>
    <Navbar/>
    <BackgroundImage/>
    <Features/>
    <AboutUs/>
    <OurServices/>
    <Gallery/>
    </>
  )
}

export default App
