import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Games from "./components/Games";
import Skills from "./components/Skills";
import Footer from "./components/layout/Footer";
import CyberCursor from "./components/ui/CyberCursor";
import LanguageToggle from "./components/ui/LanguageToggle";
import SpotifyNowPlaying from "./components/widgets/SpotifyNowPlaying";
import Profile from "./features/about/Profile";
import Contact from "./features/contact/Contact";

const App: React.FC = () => {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleNavClick = (targetId: string): void => {
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <CyberCursor />
      <SpotifyNowPlaying />
      <LanguageToggle />

      <button
        type="button"
        className="mobileMenuToggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        aria-label="Navegação principal"
        className={mobileMenuOpen ? "navOpen" : ""}
      >
        <button
          type="button"
          className="navLink"
          onClick={() => handleNavClick("#top")}
        >
          {t("nav.home")}
        </button>
        <button
          type="button"
          className="navLink"
          onClick={() => handleNavClick("#games")}
        >
          {t("nav.games")}
        </button>
        <button
          type="button"
          className="navLink"
          onClick={() => handleNavClick("#about")}
        >
          {t("nav.about")}
        </button>
        <button
          type="button"
          className="navLink"
          onClick={() => handleNavClick("#experience")}
        >
          {t("nav.experience")}
        </button>
        <button
          type="button"
          className="navLink"
          onClick={() => handleNavClick("#contact")}
        >
          {t("nav.contact")}
        </button>
      </nav>

      <main id="top">
        <Profile />

        <Games />

        <section id="about" className="aboutSkills">
          <div className="aboutSkillsContainer">
            <About />

            <div id="skills">
              <Skills />
            </div>
          </div>
        </section>

        <Experience />

        <Education />

        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;
