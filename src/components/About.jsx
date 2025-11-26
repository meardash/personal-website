import React from "react";

const About = () => {
  return (
    <section id="about">
      <div className="container-fluid">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-12">
              <h1 className="text-center">About</h1>
              <hr />

              <div className="col-10 mx-auto">
                <p className="text-center color-acsent mt-4 fw-bold">
                  "Bukan teknologi yang berbahaya, tapi tangan siapa yang
                  mengendalikannya"
                </p>
                <p className="text-center">
                  I'm Muhammad Ardiansyah, an Informatics student and fresh
                  graduate passionate about web development and technology. I
                  enjoy learning new things, working in teams, and contributing
                  to innovative projects. Experienced in HTML, CSS, JavaScript,
                  PHP, and UI/UX design, I'm eager to grow and apply my skills
                  in a professional environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
