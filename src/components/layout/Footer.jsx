import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__note">
          The Enchanted Garden &middot; Anshika Roy
        </p>
        <p className="site-footer__meta">&copy; {year} &middot; Built with React &amp; Vite</p>
      </div>
    </footer>
  );
}
