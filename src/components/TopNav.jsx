import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./TopNav.css";

export default function TopNav() {
  const [query, setQuery] = useState("");

  return (
    <header className="topbar">
      <div className="topbar-inner">

        {/* LEFT: LOGO + Explore */}
        <div className="left-group">
          <Link to="/" className="brand">
            <span className="brand-text">Volkskaatt Infotech</span>
          </Link>

          {/* Explore DROPDOWN STARTS HERE */}
          <div className="explore-wrap" tabIndex={0} aria-haspopup="true">

            <button className="explore-btn" aria-expanded="false" aria-controls="explore-dropdown">
              Explore
              <svg className="chev-down" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div id="explore-dropdown" className="explore-dropdown" role="menu" aria-hidden="true">
              <div className="explore-panel">

                {/* LEFT COLUMN */}
                <div className="left-col">
                  <h4 className="panel-heading">Explore by Goal</h4>

                  <ul className="panel-list">
                    <li>
                      <button className="panel-item">
                        Learn AI
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Launch a new career
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Prepare for a certification
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Practice with Role Play
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>
                  </ul>

                  <hr className="panel-divider" />

                  <h4 className="panel-heading small">Categories</h4>

                  <ul className="panel-list">
                    <li>
                      <button className="panel-item">
                        Development
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Business
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item active">
                        IT &amp; Software
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Design
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Marketing
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Photography &amp; Video
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>
                    <li>
                      <button className="panel-item">
                        Health &amp; Fitness
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>
                    <li>
                      <button className="panel-item">
                        Music
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>

                    <li>
                      <button className="panel-item">
                        Teaching &amp; Academics
                        <svg
                          className="chev-right"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="explore-divider" />

                {/* RIGHT COLUMN */}
                <div className="right-col">
                  <h4 className="panel-heading">IT & Software</h4>

                  <ul className="panel-list right-list">
                    <li><button className="panel-item">IT Certifications</button></li>
                    <li><button className="panel-item">Network & Security</button></li>
                    <li><button className="panel-item">Hardware</button></li>
                    <li><button className="panel-item">Operating Systems & Servers</button></li>
                    <li><button className="panel-item">Other IT & Software</button></li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </div>
        {/* Explore DROPDOWN ENDS HERE */}

        {/* CENTER — Search */}
        <form className="search-wrap" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            className="search-input"
            placeholder="Search for anything"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button type="submit" className="search-icon" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        {/* RIGHT NAV */}
        <nav className="right-group">
          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/career">Career</NavLink></li>
            <li><NavLink to="/education">Education</NavLink></li>
            <li><NavLink to="/women-empowerment">Women Empowerment</NavLink></li>
            <li><NavLink to="/join-us">Join Us</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>

          <Link to="/login" className="btn btn-outline">Log in</Link>
          <Link to="/signup" className="btn btn-primary">Sign up</Link>
        </nav>

      </div>
    </header>
  );
}
