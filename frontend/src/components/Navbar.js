export default function Navbar() {
  return (
    <nav className="glass-nav">
      <div className="nav-logo">
        <div>
          <span>Music</span> Finder
        </div>
      </div>
      <div className="hidden md:block" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', fontWeight: '500' }}>
        Discover your favorite artists
      </div>
    </nav>
  );
}