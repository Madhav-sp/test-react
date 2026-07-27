import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <main className="landing-page">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="badge">✅ App successfully deployed</p>
          <h1>Your React app is live and ready.</h1>
          <p className="subtitle">
            This is your front page — a polished landing experience for your deployed application.
          </p>
          <div className="actions">
            <a href="#features" className="btn btn-primary">
              Explore Features
            </a>
            <a href="#about" className="btn btn-secondary">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImg} alt="Deployment illustration" />
        </div>
      </section>

      <section className="info-grid" id="features">
        <article>
          <h2>Fast Deployment</h2>
          <p>Your app is now live and ready to impress visitors.</p>
        </article>
        <article id="about">
          <h2>Modern Front Page</h2>
          <p>This landing page gives your project a strong first impression.</p>
        </article>
      </section>
    </main>
  );
}

export default App;