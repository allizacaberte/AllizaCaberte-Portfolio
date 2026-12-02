
import Particles from "@/components/hero/Particles";
import { contactLinks } from "@/data/contact";
import "./Contact.css";

function ContactIcon({ id }: { id: string }) {
  if (id === "github") {
    return <i className="devicon-github-original" />;
  }

  if (id === "linkedin") {
    return <i className="devicon-linkedin-plain" />;
  }

  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      {/* Background Decorations */}
      <div className="contact-glow" aria-hidden="true" />

      <Particles variant="projects" />

      {/* Main Contact Content */}
      <div className="contact-container">
        <div className="contact-intro">
          <span className="contact-eyebrow">
            Get in Touch
          </span>

          <h2 id="contact-heading">
            Let's <em>Connect.</em>
          </h2>

          <p>
            I'm always open to new opportunities,
            meaningful collaborations, and conversations.
          </p>
        </div>

        {/* Social Links */}
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="contact-card"
              target={
                link.id === "email" ? undefined : "_blank"
              }
              rel={
                link.id === "email"
                  ? undefined
                  : "noopener noreferrer"
              }
            >
              <span
                className="contact-icon"
                aria-hidden="true"
              >
                <ContactIcon id={link.id} />
              </span>

              <div className="contact-card-content">
                <h3>{link.name}</h3>
                <p>{link.description}</p>
              </div>

              <svg
                className="contact-arrow"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <p>
          © {new Date().getFullYear()} Alliza Anne Caberte
        </p>
      </footer>
    </section>
  );
}
