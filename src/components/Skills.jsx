import React from "react";

const Skills = () => {
  const technologies = [
    { name: "HTML", icon: "/img/html.png" },
    { name: "CSS", icon: "/img/css.png" },
    { name: "JavaScript", icon: "/img/js.png" },
    { name: "Python", icon: "/img/python.png" },
    { name: "PHP", icon: "/img/php.png" },
    { name: "Figma", icon: "/img/figma.png" },
    { name: "MySQL", icon: "/img/mysql.png" },
    { name: "Bootstrap", icon: "/img/bootstrap.png" },
    { name: "GitHub", icon: "/img/github.png" },
    { name: "Laravel", icon: "/img/laravel.png" },
    { name: "CodeIgniter", icon: "/img/codeigniter.png" },
    { name: "React", icon: "/img/react.png" },
    { name: "Golang", icon: "/img/go.svg  " },
  ];

  const skillCards = [
    {
      icon: "/img/design.png",
      title: "UI/UX",
      description:
        "I have basic experience in UI/UX design, including creating simple and user-friendly website interfaces using Figma. I focus on making clean layouts that provide a good user experience.",
    },
    {
      icon: "/img/design.png",
      title: "Web Developer",
      description:
        "I have experience in web development, building and improving websites using HTML, CSS, JavaScript, PHP, and MySQL. I enjoy creating responsive and functional web pages that focus on both design and performance.",
    },
  ];

  return (
    <section id="skill">
      <div className="container-fluid">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-10">
              <h1 className="fw-bold text-center">Skills</h1>
              <hr />
            </div>
            <div className="col-10 text-center mt-3">
              {technologies.map((tech, index) => (
                <img
                  key={index}
                  src={tech.icon}
                  alt={tech.name}
                  title={tech.name}
                  className="skill-icon"
                />
              ))}
            </div>
          </div>

          <div className="row justify-content-center skill-content">
            {skillCards.map((card, index) => (
              <div key={index} className="col-lg-3 col-md-4 col-sm-10 mb-4">
                <div className="card p-4 h-100">
                  <div className="col pb-3">
                    <img
                      src={card.icon}
                      alt={card.title}
                      className="mb-3 img-fluid skill-card-icon"
                    />
                    <h3 className="text-start fw-bold">{card.title}</h3>
                    <p className="text-start">{card.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
