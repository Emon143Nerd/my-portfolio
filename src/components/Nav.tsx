const links = [
  ["#skills", "Skills"],
  ["#salesfixr", "SalesFixr"],
  ["#projects", "Projects"],
  ["#experience", "Experience"],
  ["#contact", "Contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <nav aria-label="Main">
        <a href="#top" className="nav-name">Emon Bepari</a>
        <div className="nav-links">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
      </nav>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  );
}
