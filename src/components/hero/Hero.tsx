import "./Hero.css";
import Vine from "@/components/botanical/Vine";
import Particles from "./Particles";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
        <Particles />
      <div className="hero-container">

        {/* Introduction */}
        <div className="hero-content">
          <span className="hero-greeting">
            Hello, I'm
          </span>

          <h1 className="hero-name">
          <span className="hero-first-name">
            Alliza Anne
          </span>

          <span className="hero-last-name">
            Caberte.
          </span>
          </h1>

          <h2 className="hero-role">
            Aspiring Software Developer
          </h2>

          <p className="hero-description">
            A Computer Science student passionate about
            creating thoughtful digital experiences through
            technology, creativity, and continuous growth.
          </p>

            <div className="hero-buttons">
            <a
                href="/resume/Alliza_Caberte_Resume.pdf"
                download
                className="hero-primary-btn"
            >
                Download Résumé

                <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 16v4h14v-4" />
                </svg>
            </a>
            </div>
        </div>

        {/* Portrait */}
        <div className="hero-visual">
          <div className="portrait-garden">
            <Vine />
            <div className="portrait-frame">
              <Image
                src="/ProfilePicture.jpg"
                alt="Portrait of Alliza Anne Caberte"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 400px"
                className="portrait-image"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}