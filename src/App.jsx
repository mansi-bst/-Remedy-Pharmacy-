import './App.css'
import { QRCodeSVG } from 'qrcode.react'
import form20 from './assets/WhatsApp Image 2026-12-02 at 12.24.01 PM.jpeg'
import form21 from './assets/WhatsApp Image 2026-12-02 at 12.24.07 PM.jpeg'
import form20F from './assets/WhatsApp Image 2026-12-02 at 12.24.08 PM.jpeg'
import registrationCertificate from './assets/WhatsApp Image 2026-12-02 at 12.24.09 PM.jpeg'
import labourLicense from './assets/WhatsApp Image 2026-12-02 at 12.24.09 PM (1).jpeg'

function App() {
  return (
    <main>
      <header className="owner-header">
        <div>
          <h1>Remedy Pharmacy Private Limited</h1>
          <p className="owner-summary"><strong>Business Owner:</strong> <span>Archit Kapoor</span></p>
          <div className="header-business-details">
            <p><strong>Pharmacist Name:</strong> <span>Durgesh Pandey</span></p>
            <p><strong>Address:</strong> <span>Health City Hospital, Upjariyayon Lucknow-226010</span></p>
          </div>
        </div>
      </header>
      <section className="licences" aria-labelledby="licences-heading">
        <h2 id="licences-heading">Licences</h2>
        <div className="licence-grid">
          <img src={form20} alt="Form 20 licence" />
          <img src={form21} alt="Form 21 licence" />
          <img src={form20F} alt="Form 20F licence" />
        </div>
      </section>
      <section className="registration-certificate" aria-labelledby="registration-heading">
        <h2 id="registration-heading">Registration Certificate</h2>
        <img
          src={registrationCertificate}
          alt="Registration certificate"
        />
      </section>
      <section className="labour-license" aria-labelledby="labour-license-heading">
        <h2 id="labour-license-heading">Labour License</h2>
        <img
          src={labourLicense}
          alt="Labour license"
        />
      </section>
      <section className="product-list" aria-labelledby="product-list-heading">
        <h2 id="product-list-heading">Product List</h2>
        <div className="product-list-content">
          <div className="product-list-qr-column">
            <p className="product-list-label">Scan to open</p>
            <div className="product-list-qr">
              <QRCodeSVG
                value="https://docs.google.com/spreadsheets/d/1BYaWM-WANUxu-TUWNpy8FluSuXkVjmcOAddG4nRG-vY/edit?usp=drivesdk"
                size={180}
                level="M"
                bgColor="#ffffff"
                fgColor="#171717"
              />
            </div>
          </div>
          <div className="product-list-open">
            <p className="product-list-label">Click to open </p>
            <a
              className="product-list-url-card"
              href="https://docs.google.com/spreadsheets/d/1BYaWM-WANUxu-TUWNpy8FluSuXkVjmcOAddG4nRG-vY/edit?usp=drivesdk"
              target="_blank"
              rel="noreferrer"
            >
              https://docs.google.com/spreadsheets/d/1BYaWM-WANUxu-TUWNpy8FluSuXkVjmcOAddG4nRG-vY/edit?usp=drivesdk
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App

