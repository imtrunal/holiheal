// // import { useState } from 'react'
// import './App.css'
// import {BrowserRouter,Routes ,Route } from "react-router-dom";
// import Navbar from './components/navbar/Navbar'
// import Home from './components/home/Home';
// import EnergyPage from './components/Energy-page/EnergyPage';
// import Level1 from './components/level-1/Level1';
// import Level2 from './components/level-2/Level2';
// import Level3 from './components/level-3/Level3';
// import Plan from './components/Plan/Plan';
// import Contact from './components/Contact/Contact';
// import Footer from './components/Footer/Footer';
// import Services from './components/Services/Services'

// function App() {

//   return (
//     <>
//     <BrowserRouter>
//      <Navbar/>
//      <Routes>
//       <Route path='/' element={<Home/>}/>
//       <Route path='/about' element={<EnergyPage/>}/>
//       <Route path='/service' element={<Services/>}/>
//       <Route path='/contact' element={<Contact/>}/>
//      </Routes>
//      {/* <Home/> */}
//      <EnergyPage/>
//      <Services/>
//      <Level1/>
//      <Level2/>
//      <Level3/>
//      <Plan/>
//      <Contact/>
//      <Footer/>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/navbar/Navbar'
import Home from './components/home/Home';
import EnergyPage from './components/Energy-page/EnergyPage';
import Services from './components/Services/Services'
import Level1 from './components/level-1/Level1';
import Level2 from './components/level-2/Level2';
import Level3 from './components/level-3/Level3';
import Plan from './components/Plan/Plan';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ImageGallary from "./components/Image_gallary/ImageGallary";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section id="home"><Home /></section>
              <section id="about"><EnergyPage /></section>
              <section id="service">
                <Services />
              </section>
              {/* <Level1 />
              <Level2 />
              <Level3 /> */}
              <Plan />
              <ImageGallary />
              <section id="contact"><Contact /></section>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
