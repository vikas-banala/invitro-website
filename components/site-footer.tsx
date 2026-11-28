export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <strong>INVITRO</strong>
        <p>Plant science, mycology, and natural compounds.</p>
      </div>
      <div className="footer-contact">
        <p>Studio</p>
        <p>
          <a href="mailto:studio@invitro.lab">studio@invitro.lab</a>
        </p>
        <p>Controlled cultivation laboratory</p>
      </div>
      <div className="footer-contact">
        <p>Visit</p>
        <p>
          <a href="#contact">Start a materials conversation</a>
        </p>
        <p className="footer-note">© {new Date().getFullYear()} INVITRO. All rights reserved.</p>
      </div>
    </footer>
  );
}
