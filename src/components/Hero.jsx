import React from "react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = {
    linkedin: "https://linkedin.com/in/yourusername",
    github: "https://github.com/yourusername",
    youtube: "https://youtube.com/yourchannel",
    instagram: "https://instagram.com/yourusername",
  };

  return (
    <section id="hero">
      <div className="container">
        <div className="row position-relative">
          <div className="col-lg-5 col-md-6 offset-lg-1 my-auto order-1 text-center text-md-start">
            <h2 className="pt-3">Hello,</h2>
            <h1 className="fw-bold">I'm Muhammad Ardiansyah</h1>
            <p>
              Web Development || UI/UX Designer || Undergraduate Information
              Technology Student at{" "}
              <span className="fw-bold color-acsent">President University</span>
            </p>
            <button className="btn btn-custom1" onClick={scrollToContact}>
              Let's Talk <i className="fa-solid fa-arrow-right"></i>
            </button>
            <div className="social-icon bottom-0">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-linkedin fa-lg me-3"></i>
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-github fa-lg me-3"></i>
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-youtube fa-lg me-3"></i>
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-instagram fa-lg me-3"></i>
              </a>
              <br />
              <a
                href="/CV_ardi.pdf"
                className="fw-bold text-decoration-none cv"
                download
              >
                Download <span className="color-acsent">Curriculum Vitae</span>
              </a>
            </div>
          </div>

          <div className="col-lg-5 col-md-6 order-md-2">
            <img
              src="/img/ardi.svg"
              width="100%"
              alt="Muhammad Ardiansyah"
              className="img-fluid float-lg-end mx-auto d-block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
