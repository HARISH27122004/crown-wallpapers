
import './ImageCredits.css'

export default function ImageCredits() {
  return (
    <main className="image-credits">
      <div className="container image-credits-content">
        <p className="image-credits-label">LEGAL INFORMATION</p>

        <h1>Image Credits & Disclaimer</h1>

        <div className="image-credits-line" />

        <p>
          Some images displayed on this website have been sourced from
          publicly available online platforms for illustrative and
          presentation purposes.
        </p>

        <p>
          All images, photographs, and visual materials remain the
          property of their respective copyright owners and creators.
          Crown Wallpapers does not claim ownership of any third-party
          images used on this website.
        </p>

        <p>
          If you are the rightful owner of any image displayed here
          and have concerns regarding its use, please contact us.
          We will review your request and take appropriate action,
          including providing proper attribution, replacing, or
          removing the image where necessary.
        </p>

        <p className="image-credits-note">
          All rights and credits belong to their respective owners.
        </p>

        <a href="/" className="image-credits-back">
          ← Back to Home
        </a>
      </div>
    </main>
  )
}
