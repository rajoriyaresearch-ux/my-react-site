import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Events from './Events';
import '../assets/css/style.css';

const Event = () => {
  
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">EVENTS AROUND THE YEAR</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">EVENTS AROUND THE YEAR</li>
          </ul>
        </div>
      </div>
      <Events/>
      <Footer />
     </>
 );
}
export default Event;