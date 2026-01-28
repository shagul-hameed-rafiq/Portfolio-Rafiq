import './Hero.css'

function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm Rafiq.
          </h1>
          <p className="hero-subtitle">
            Engineering student building AI & full-stack projects. Learning Flask, React, 
            and improving professional English — seeking internships.
          </p>
          <button className="hero-button" onClick={scrollToProjects}>
            View Projects
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="hero-card">
          <h3 className="card-title">Current Focus</h3>
          <ul className="card-list">
            <li>AI-powered lab reports</li>
            <li>Flask & REST APIs</li>
            <li>React frontends</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
