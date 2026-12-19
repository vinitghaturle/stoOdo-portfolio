import './FooterSection.css';

export default function FooterSection() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer-top">
        <div className="site-footer-row">
          <a href="#top" className="site-footer-top-link">
            and then it&apos;s sunrise again, back to the top{' '}
            <svg
              viewBox="0 0 120 70"
              className="site-footer-top-arrow"
              fill="none"
              stroke="#2B3DB0"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6,56 C30,10 80,8 108,30" />
              <path d="M96,16 L110,31 L92,38" />
            </svg>
          </a>
          <div className="site-footer-mini-socials">
            <h1  className="site-footer-mini-link">
              Hope You Liked It.
            </h1>
          </div>
        </div>
        <div className="site-footer-copyright">© 2026 VINIT G. GHATURLE · NAGPUR, INDIA</div>
      </div>

      <img
        src="https://assets-stoodo.campuszoneghrce.workers.dev/footer.webp"
        alt="Illustrated landscape footer"
        className="site-footer-art"
      />
    </footer>
  );
}
