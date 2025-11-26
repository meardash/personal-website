import React from "react";

const Certificate = () => {
  const certificates = [
    { image: "/img/c-bootstrap.jpg", alt: "Bootstrap Certificate" },
    { image: "/img/c-css.jpg", alt: "CSS Certificate" },
    { image: "/img/c-html.jpg", alt: "HTML Certificate" },
    { image: "/img/c-js.jpg", alt: "JavaScript Certificate" },
  ];

  return (
    <section id="certificate">
      <div className="container-fluid">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h1 className="text-center fw-bold">Certificates</h1>
              <hr />
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-12 text-center pt-3">
              {certificates.map((cert, index  ) => (
                  <img
                    key={index}
                    src={cert.image}
                    alt={cert.alt}
                    className="certificate-img"
                  />
              ))}
            </div>
          </div>
          <div className="row">
            <div className="col-12 text-center pt-3">
              <a
                href="https://www.linkedin.com/in/muhammad-ardiansyah-79b87421a/"
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-link d-inline-flex align-items-center"
              >
                <img
                  src="/img/linkedin.png"
                  alt="LinkedIn"
                  className="linkedin-icon me-2 fw-bold"
                />
                See More on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificate;
