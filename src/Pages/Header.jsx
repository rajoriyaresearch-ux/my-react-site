// src/components/Header.jsx
import React from 'react';

const Header = () => {

  // 🔹 Close navbar on mobile link click
  const closeNavbar = () => {
    const nav = document.getElementById('main_nav');
    if (nav && nav.classList.contains('show')) {
      nav.classList.remove('show');
    }
  };

  return (
    <header className="header">
      <div className="main-navigation">
        <nav className="navbar navbar-expand-lg">
          <div className="container position-relative">

            {/* LOGO */}
            <a className="navbar-brand" href="/" onClick={closeNavbar}>
              <img src="assets/img/logo/logo.png" alt="logo" />
            </a>

            {/* MOBILE TOGGLE */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#main_nav"
              aria-controls="main_nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-mobile-icon">
                <i className="far fa-bars"></i>
              </span>
            </button>

            {/* NAV LINKS */}
            <div className="collapse navbar-collapse" id="main_nav">
              <ul className="navbar-nav ms-auto">

                <li className="nav-item">
                  <a className="nav-link" href="/" onClick={closeNavbar}>
                    Home
                  </a>
                </li>

                {/* ABOUT */}
                <li className="nav-item dropdown">
                  <button
                    className="nav-link dropdown-toggle bg-transparent border-0"
                    data-bs-toggle="dropdown"
                    type="button"
                  >
                    About
                  </button>
                  <ul className="dropdown-menu fade-down">
                    <li><a className="dropdown-item" href="About" onClick={closeNavbar}>About MVS</a></li>
                    <li><a className="dropdown-item" href="Chairmendesk" onClick={closeNavbar}>Chairman's Desk</a></li>
                    <li><a className="dropdown-item" href="Directormessage" onClick={closeNavbar}>Director's Message</a></li>
                    <li><a className="dropdown-item" href="Principalmessage" onClick={closeNavbar}>Principal's Message</a></li>
                    <li><a className="dropdown-item" href="Academicmentordesk" onClick={closeNavbar}>Academic Mentor's Desk</a></li>
                  </ul>
                </li>

                {/* FACILITIES */}
                <li className="nav-item dropdown">
                  <button className="nav-link dropdown-toggle bg-transparent border-0" data-bs-toggle="dropdown">
                    Facilities
                  </button>
                  <ul className="dropdown-menu fade-down">
                   <li><a className="dropdown-item" href="campus" onClick={closeNavbar}>Campus</a></li>
                    <li><a className="dropdown-item" href="sportscomplex" onClick={closeNavbar}>Sports Complex</a></li>
                    <li><a className="dropdown-item" href="apple" onClick={closeNavbar}>Apple</a></li>
                    <li><a className="dropdown-item" href="transport" onClick={closeNavbar}>Transport</a></li>
                    <li><a className="dropdown-item" href="library" onClick={closeNavbar}>Library</a></li>
                    <li><a className="dropdown-item" href="dining" onClick={closeNavbar}>Dining</a></li>
                    <li><a className="dropdown-item" href="auditorium" onClick={closeNavbar}>Auditorium</a></li>
                    <li><a className="dropdown-item" href="laboratories" onClick={closeNavbar}>Laboratories</a></li>
                    <li><a className="dropdown-item" href="smartclasses" onClick={closeNavbar}>Smart Classes</a></li>
                    <li><a className="dropdown-item" href="artisticarea" onClick={closeNavbar}>Artistic Area</a></li>
                    <li><a className="dropdown-item" href="event" onClick={closeNavbar}>Event</a></li>
                    
                  </ul>
                </li>

                {/* ACADEMICS */}
                <li className="nav-item dropdown">
                  <button className="nav-link dropdown-toggle bg-transparent border-0" data-bs-toggle="dropdown">
                    Academics
                  </button>
                  <ul className="dropdown-menu fade-down">
                    <li><a className="dropdown-item" href="Earlyyears" onClick={closeNavbar}>Nursery to Senior KG</a></li>
                    <li><a className="dropdown-item" href="Middle" onClick={closeNavbar}>Primary & Middle School</a></li>
                    <li><a className="dropdown-item" href="Secondary" onClick={closeNavbar}>Secondary & Senior Secondary</a></li>
                    <li><a className="dropdown-item" href="Schoolrules" onClick={closeNavbar}>School Rules</a></li>
                    <li><a className="dropdown-item" href="Booklist" onClick={closeNavbar}>Book List</a></li>
                    <li><a className="dropdown-item" href="Holidaylist" onClick={closeNavbar}>Holiday List</a></li>
                    <li><a className="dropdown-item" href="Annualcalendar" onClick={closeNavbar}>Annual Calendar</a></li>
                  </ul>
                </li>

                {/* ADMISSIONS */}
                <li className="nav-item dropdown">
                  <button className="nav-link dropdown-toggle bg-transparent border-0" data-bs-toggle="dropdown">
                    Admissions
                  </button>
                  <ul className="dropdown-menu fade-down">
                    <li><a className="dropdown-item" href="Processandguidelines" onClick={closeNavbar}>Process & Guidelines</a></li>
                    <li><a className="dropdown-item" href="https://forms.gle/2ufgKjdJKGz25Xi89" onClick={closeNavbar}>Enquiry Form</a></li>
                    <li><a className="dropdown-item" href="Admissions" onClick={closeNavbar}>Brochure</a></li>
                    <li><a className="dropdown-item" href="TC" onClick={closeNavbar}>Transfer Certificate</a></li>
                  </ul>
                </li>

                {/* CAREER */}
                <li className="nav-item dropdown">
                  <button className="nav-link dropdown-toggle bg-transparent border-0" data-bs-toggle="dropdown">
                    Career
                  </button>
                  <ul className="dropdown-menu fade-down">
                    <li>
                      <a className="dropdown-item" href="https://docs.google.com/forms/d/1nJpMf5j_NaesY_PxfgfZNOjYen531orw2XOENCBAyZQ/edit" onClick={closeNavbar}>
                        Apply at MVS
                      </a>
                    </li>
                  </ul>
                </li>

                {/* CONTACT */}
                <li className="nav-item dropdown">
                  <button className="nav-link dropdown-toggle bg-transparent border-0" data-bs-toggle="dropdown">
                    Contact
                  </button>
                  <ul className="dropdown-menu fade-down">
                    <li><a className="dropdown-item" href="Contact" onClick={closeNavbar}>Feedback</a></li>
                  </ul>
                </li>

              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
