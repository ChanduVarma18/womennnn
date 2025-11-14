import React from "react";
import "./WomenEmpowerment.css"; // create this new css file beside Home.jsx

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">Learning that gets you</h1>
            <p className="hero-sub">
              Skills for your present (and your future). Learn from industry experts,
              get hands-on experience, and build your career with confidence.
            </p>

            <div className="hero-ctas">
              <button className="cta-primary">Explore Courses</button>
              <button className="cta-outline">For Organizations</button>
            </div>

            <div className="hero-trust">
              <span>Trusted by teams at</span>
              <div className="logos">
                {/* replace with real company logos (svg/png) */}
                <div className="logo-sample">Google</div>
                <div className="logo-sample">Microsoft</div>
                <div className="logo-sample">IBM</div>
                <div className="logo-sample">Amazon</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            {/* Replace this placeholder with your hero image */}
            <img src="/assets/hero-woman.png" alt="hero" className="hero-image" />
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="features">
        <div className="cards">
          <article className="card">
            <img src="/assets/card1.png" alt="card1" />
            <h3>Top Courses</h3>
            <p>Carefully curated courses from industry leaders.</p>
          </article>

          <article className="card">
            <img src="/assets/card2.png" alt="card2" />
            <h3>Certificate Programs</h3>
            <p>Gain certificates recognized by top companies.</p>
          </article>

          <article className="card">
            <img src="/assets/card3.png" alt="card3" />
            <h3>Expert Instructors</h3>
            <p>Learn from practitioners with real-world experience.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
