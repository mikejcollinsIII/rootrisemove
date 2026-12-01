import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './style.scss';
import { ContentProvider } from './content/ContentProvider.jsx';
import { 
  Header, 
  Footer, 
  Body, 
  StagesIndicator, 
  HeaderMedia, 
  AboutHighlight, 
  HomeHighlight, 
  Contact,
  Gallery,
  SportsTherapist,
  ReviewCarousel,
  FAQ
} from './components.jsx';

const CONFIG = {
  

}

function Main() {
  return (
            <Body>
    <>
      <SportsTherapist />
      <ReviewCarousel />
      {/* <div className="wrapper"> */}

           {/* <section id="product-tagline">
            <h2>Product Tagline</h2>
            <p>Showcase your unique boxing ring designs here.</p>
          </section> */}
          {/* <section className="fullwidth-title-widget">
            <h1>About Custom Boxing Rings</h1>
          </section> 
          <HomeHighlight />


       </div> */}
      {/* <div className="wrapper_stages"> 
        <StagesIndicator current={1} />
      </div> */}
    </>
            </Body>
  );
}

const App = () => (
  <ContentProvider>
  <BrowserRouter >
    <HeaderMedia />
    <Header />
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
  </BrowserRouter>
  </ContentProvider>
);

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
