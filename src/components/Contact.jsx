import React, { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'

  // 🔧 GANTI DENGAN DATA DARI EMAILJS DASHBOARD ANDA
  const EMAILJS_SERVICE_ID = "service_qvw157m";
  const EMAILJS_TEMPLATE_ID = "template_rjtju1o";
  const EMAILJS_USER_ID = "gSawG4kLm5iDe-A3R";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData, EMAILJS_USER_ID)
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          setSubmitStatus("success");
          setFormData({
            name: "",
            email: "",
            message: "",
          });
          setTimeout(() => setSubmitStatus(null), 5000);
        },
        (error) => {
          console.error("Email sending failed:", error.text);
          setSubmitStatus("error");
          setTimeout(() => setSubmitStatus(null), 5000);
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-5">
      <div className="container">
        <h1 className="text-center fw-bold text-light">Contact Me</h1>
        <hr />

        {/* Status Messages */}
        {submitStatus === "success" && (
          <div
            className="alert alert-success alert-dismissible fade show mx-auto"
            style={{ maxWidth: "500px" }}
            role="alert"
          >
            <i className="fas fa-check-circle me-2"></i>
            <strong>Success!</strong> Your message has been sent successfully.
            I'll get back to you soon!
            <button
              type="button"
              className="btn-close"
              onClick={() => setSubmitStatus(null)}
              aria-label="Close"
            ></button>
          </div>
        )}

        {submitStatus === "error" && (
          <div
            className="alert alert-danger alert-dismissible fade show mx-auto"
            style={{ maxWidth: "500px" }}
            role="alert"
          >
            <i className="fas fa-exclamation-circle me-2"></i>
            <strong>Error!</strong> Failed to send message. Please try again or
            contact me directly via email.
            <button
              type="button"
              className="btn-close"
              onClick={() => setSubmitStatus(null)}
              aria-label="Close"
            ></button>
          </div>
        )}

        <div className="row justify-content-center mt-4">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="form-label text-light fw-semibold"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control form-control-lg"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="form-label text-light fw-semibold"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control form-control-lg"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  placeholder="Enter your email address"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="form-label text-light fw-semibold"
                >
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control form-control-lg"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  placeholder="Tell me about your project or just say hello..."
                ></textarea>
              </div>

              <button
                className="btn btn-custom1 w-100 py-3 fs-5"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span 
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane me-2"></i>
                    Send Message
                  </>
                )}
              </button>

              <div className="text-center mt-3">
                <small className="text-light opacity-75">
                  Or email me directly at:{" "}
                  <span className="color-acsent">aardi7024@gmail.com</span>
                </small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
