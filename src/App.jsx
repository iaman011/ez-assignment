import React from 'react'
import ContactForm from './components/ContactForm'

export default function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <div className="logo">EZ Labs</div>
          <nav className="nav">
            <a href="#">Home</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <h1>Make better products with EZ Labs</h1>
              <p>
                We help startups and teams validate ideas, build prototypes and
                ship faster. Send us a message and we'll get back to you.
              </p>
            </div>
            <div className="hero-form" id="contact">
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="features container">
          <div className="feature">Fast</div>
          <div className="feature">Reliable</div>
          <div className="feature">Design-first</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} EZ Labs</div>
      </footer>
    </div>
  )
}
