import React from "react";
import "../styles/main.css";

const Navbar = () => {
  return (

    <div className="navigation">
      <nav className="navbar">
        <div className="nav-logo">NAVIGATE JOB</div>
        <ul className="nav-links">
          <li className="active">Home</li>
          <li>JobSeeker</li>
          <li>Employer</li>
          <li>Blog</li>
          <li>Contact US</li>
        </ul>
      </nav>
      <section className="hero">
        <div className="hero-left">
          <h1>
            Welcome To <span>NAVIGATE</span><br />
            Your Dream <span>JOB.</span>
          </h1>
          <p><b>Your one-stop destination for Job SEARCH and Job POST.</b></p>

          <div className="hero-buttons">
            <button>SEARCH JOBS</button>
            <button>POST JOBS</button>
          </div>
        </div>

        <div className="hero-right">
          <img src="/src/assets/images.jfif" alt="Hiring" />
          <img src="/src/assets/we-are-hiring-with-minimalist-design-business-recruiting-concept-illustration-vector.jpg" alt="We are hiring" />
        </div>
      </section>
    </div>
  );
};

export default Navbar;
