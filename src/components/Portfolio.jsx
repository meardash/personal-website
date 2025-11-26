import React from "react";

const Portfolio = () => {
  const portfolioItems = [
    { image: "/img/porto1.png", alt: "Portfolio 1" },
    { image: "/img/porto2.png", alt: "Portfolio 2" },
    { image: "/img/porto3.png", alt: "Portfolio 3" },
  ];

  return (
    <section id="portfolio">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-12">
            <h1 className="text-center fw-bold">Portfolio Gallery</h1>
            <hr />
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12 d-flex justify-content-center flex-wrap pt-5">
            {portfolioItems.map((item, index) => (
              <div key={index} className="card border-3 m-2 portfolio-card">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="portfolio-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
