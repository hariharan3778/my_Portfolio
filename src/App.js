// App.jsx
import React from "react";

const socialLinks = {
  linkedin: "https://www.linkedin.com/in/hari-haran-192b22328/",
  instagram: "https://www.instagram.com/haran_hari_3778/",
  phone: "tel:9677405828",
};

export default function App() {
  return (
    <>
      <style>{`
        /* Aurora Gradient Background Animation */
        @keyframes auroraGlow {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        body, html, #root {
          margin: 0; padding: 0; height: 100%;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #eee;
          background: linear-gradient(270deg, #2f0743, #3a1761, #1a2a6c, #1a2980, #26d0ce, #0f574e);
          background-size: 1200% 1200%;
          animation: auroraGlow 20s ease infinite;
          scroll-behavior: smooth;
        }
        a {
          color: #a0e9ff;
          text-decoration: none;
        }
        a:hover {
          color: #57c7ff;
        }
        header {
          padding: 3rem 2rem 5rem;
          text-align: center;
          background: rgba(0,0,0,0.4);
          box-shadow: 0 0 20px #57c7ff88;
          border-radius: 0 0 50% 50% / 0 0 30% 30%;
        }
        header h1 {
          font-size: 3rem;
          margin-bottom: 0.5rem;
          text-shadow: 0 0 10px #57c7ff;
        }
        header h3 {
          font-weight: normal;
          margin-top: 0;
          margin-bottom: 1.5rem;
          color: #c0ddffcc;
          text-shadow: 0 0 8px #0fbde6cc;
        }
        .tagline {
          font-style: italic;
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #9cdcffaa;
        }
        nav {
          margin-bottom: 2rem;
        }
        nav a {
          margin: 0 1rem;
          font-weight: bold;
          border-bottom: 2px solid transparent;
          transition: border-bottom 0.3s ease;
        }
        nav a:hover {
          border-bottom: 2px solid #57c7ff;
        }
        main {
          max-width: 900px;
          margin: 0 auto 4rem;
          background: rgba(0,0,0,0.35);
          padding: 2rem 3rem;
          border-radius: 12px;
          box-shadow: 0 0 15px #3a8dff99;
        }
        section {
          margin-bottom: 2.5rem;
        }
        h2 {
          border-left: 6px solid #57c7ff;
          padding-left: 0.5rem;
          margin-bottom: 1rem;
          color: #bbe1ff;
          text-shadow: 0 0 6px #57c7ff;
          font-weight: 700;
          font-size: 1.9rem;
        }
        ul {
          list-style: none;
          padding-left: 1rem;
          margin: 0;
        }
        ul li {
          margin-bottom: 0.6rem;
          font-size: 1.1rem;
          line-height: 1.4;
        }
        footer {
          text-align: center;
          padding: 1.5rem 2rem;
          color: #aacceeaa;
          font-size: 0.9rem;
        }
        .social-links a {
          margin: 0 1rem;
          font-size: 1.5rem;
          display: inline-block;
          color: #a0e9ff;
          transition: color 0.3s ease;
        }
        .social-links a:hover {
          color: #57c7ff;
        }
        .contact-info {
          margin-top: 0.5rem;
          font-weight: 600;
          text-shadow: 0 0 5px #57c7ff88;
        }
        @media (max-width: 600px) {
          main {
            padding: 1.5rem 1.5rem;
          }
          header h1 {
            font-size: 2.2rem;
          }
          header h3 {
            font-size: 1rem;
          }
        }
      `}</style>

      <header>
        <h1>Hari Haran K</h1>
        <h3>Student at Bannari Amman Institute of Technology | Aspiring Software Developer</h3>
        <p className="tagline">Passionate about coding, learning, and building great software.</p>
        <nav>
          <a href="#about">About Me</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="social-links" aria-label="Social Media Links">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            🔗
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            📸
          </a>
          <a href={socialLinks.phone} aria-label="Phone">
            📞
          </a>
        </div>
      </header>

      <main>
        <section id="about">
          <h2>About Me</h2>
          <p>
            I am a dedicated student at Bannari Amman Institute of Technology,
            aspiring to become a proficient software developer. I enjoy working in teams,
            communicating effectively, and have a quick learning attitude.
            Comfortable working in Linux environments, and proficient with tools like GitHub and VS Code.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <ul>
            <li><strong>Programming Languages:</strong> C, Python, Java, SQL</li>
            <li><strong>Web Development:</strong> HTML, CSS, JavaScript, ReactJS (Basics)</li>
            <li><strong>Networking:</strong> Basic knowledge of Computer Networks and Protocols</li>
            <li><strong>Other Skills:</strong> Digital Marketing (Basic), Git</li>
            <li><strong>Soft Skills:</strong> Teamwork, Communication, Quick Learner</li>
            <li><strong>Tools:</strong> Linux, GitHub, VS Code</li>
          </ul>
        </section>

        <section id="certifications">
          <h2>Certifications</h2>
          <ul>
            <li>Participating in Master Class on Master in SQL Fundamentals</li>
            <li>Fundamental AI Concepts</li>
            <li>Digital Marketing</li>
            <li>Python</li>
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p className="contact-info"><strong>Phone:</strong> <a href={socialLinks.phone}>9677405828</a></p>
          <p className="contact-info">
            <strong>LinkedIn:</strong> <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">{socialLinks.linkedin}</a>
          </p>
          <p className="contact-info">
            <strong>Instagram:</strong> <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">@haran_hari_3778</a>
          </p>
        </section>
      </main>

      <footer>
        &copy; {new Date().getFullYear()} Hari Haran K. All rights reserved.
      </footer>
    </>
  );
}
