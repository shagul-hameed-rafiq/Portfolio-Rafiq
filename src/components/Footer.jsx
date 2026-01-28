import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-text">
          © {currentYear} Shagul Hameed
        </div>
        <div className="footer-links">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link">
            LinkedIn
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
            GitHub
          </a>
          <a href="mailto:contact@example.com" className="footer-link">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
