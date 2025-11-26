import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition >= 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`container-fluid position-fixed ${
        isScrolled ? "nav-dark" : ""
      }`}
      id="nav"
    >
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-dark bg-transparent py-3">
          <div className="row justify-content-center">
            <div className="col-8">
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNavAltMarkup"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div className="navbar-nav">
                  <a
                    className="nav-link active me-3"
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("hero");
                    }}
                  >
                    HOME
                  </a>
                  <a
                    className="nav-link me-3"
                    href="#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("portfolio");
                    }}
                  >
                    PORTFOLIO
                  </a>
                  <a
                    className="nav-link me-3"
                    href="#blog"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("blog");
                    }}
                  >
                    BLOG
                  </a>
                  <a
                    className="nav-link me-3"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("contact");
                    }}
                  >
                    CONTACT
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
