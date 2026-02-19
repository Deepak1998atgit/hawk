import './Home.css'


export default function Header() {
  return (
    <>
    <header className="hawk-header">
      <div className="hawk-container">
        
        {/* LEFT: Logo */}
        <div className="hawk-logo">
          <img
            src="/logo-header.webp"
            alt="Hawk Express Cabs"
          />
        </div>

        {/* CENTER: Navigation */}
        <nav className="hawk-nav">
          <a href="#fare">Fare Guide</a>
          <a href="#airport">Airport Transfers</a>
          <a href="#contact">Contact Us</a>
        </nav>

        {/* RIGHT: Social Icons */}
        <div className="hawk-social">
          <a href="#" className="social-box" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                fill="currentColor"
                d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 
                0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 
                5.2A4.8 4.8 0 1 1 7.2 12 4.8 4.8 0 0 1 12 
                7.2zm6.2-.9a1.1 1.1 0 1 1-1.1 1.1 1.1 
                1.1 0 0 1 1.1-1.1zM12 9a3 3 0 1 0 3 
                3 3 3 0 0 0-3-3z"
              />
            </svg>
          </a>

          <a href="#" className="social-box" aria-label="X">
            <span className="x-icon">X</span>
          </a>

          <a href="#" className="social-box" aria-label="Facebook">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path
                fill="currentColor"
                d="M13 22v-8h3l1-4h-4V7.5c0-1.2.3-2 2-2h2V2.1A26 
                26 0 0 0 14.5 2C11.7 2 10 3.7 10 7v3H7v4h3v8z"
              />
            </svg>
          </a>
        </div>

      </div>
    </header>
    <div className="hero">
      <img src="/hero.png" alt="Hero" style={{ width: '100%', display: 'block' }} />
    </div>
    <div style={{ width: '100%' }}>
      <img src="/card.png" alt="Cards" style={{ width: '100%', display: 'block' }} />
    </div>
  </>);
}
