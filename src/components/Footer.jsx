import React from "react";

const Footer = () => {
  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/muhammad-ardiansyah-79b87421a/",
    github: "https://github.com/meardash",
    youtube: "https://www.youtube.com/@muhammadardiansyah2397",
    instagram: "https://www.instagram.com/me.ardash/?next=%2F",
  };

  return (
    <footer className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <img src="/img/ardi.png" alt="Muhammad Ardiansyah" width="150px" />
          </div>
        </div>

        <div className="row">
          <div className="col-12 text-center pt-3">
            <p className="fw-bold text-light">
              Thanks For Scrolling, That's All Folks
            </p>
          </div>
          <div className="social-icon text-light text-center">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
            >
              <i className="fa-brands fa-linkedin fa-lg"></i>
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
            >
              <i className="fa-brands fa-github fa-lg"></i>
            </a>
            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
            >
              <i className="fa-brands fa-youtube fa-lg"></i>
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
            >
              <i className="fa-brands fa-instagram fa-lg"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
