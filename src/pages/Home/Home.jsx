import React from 'react';
import './Home.css';
import TwoColumn from '../../components/TwoColumn/TwoColumn';
import ParallaxSection from '../../components/ParallaxSection/ParallaxSection';
import ParallaxScroll from '../../components/ParallaxScroll/ParallaxScroll';

const Home = () => {
  return (
    <div>
       <ParallaxScroll/>
      <section className="banner">
        <div className="overlay">
          <div className="hero-banner text-center d-flex justify-content-center align-items-center flex-column">
            <p className="upper text-white">
              next generation of oTT platform
            </p>
           <div className="text-texture">
             <h1>streamit your custom</h1>
             <h1 className='lower-h1'>OTT platform creator</h1>
           </div>
           <p className="lower text-white fs-5 fw-bold">
            Streamit offers the tools to create your customized OTT platform. Bring your
           </p>
          </div>
        </div>
      </section>
      <section className='ultimate-solution bg-black d-flex justify-content-center align-items-center flex-column'>
        <div className="inner-section">
          <div className="text-texture">
          <h1>5+</h1>
        </div>
        <p className="demos text-danger fw-bold fs-italic">Home Demos</p>
        <h1 className='display-5 text-white fw-semibold text-capitalize mb-3'>The Ultimate Solution of 6 home
page layouts</h1>
<p className="text-secondary fw-semibold">Elevate your stream with standout features. Explore endless possibilities today.</p>
        </div>

      </section>
      <TwoColumn />
      <TwoColumn reverse/>
      <ParallaxSection/>
     
    </div>
  )
}

export default Home