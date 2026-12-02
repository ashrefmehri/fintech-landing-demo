const LINKS = ["Privacy", "Terms", "Contact"];

export function Footer() {
  return (
    <footer className="on-dark bg-spruce-900 text-sm text-mist-muted">
      <div className="page-container flex flex-wrap justify-between gap-4 border-t border-white/14 pt-6 pb-8">
        <p>
          Concept design for portfolio purposes. Kova is a fictional product.
        </p>
        <ul className="flex gap-6">
          {LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="rounded-sm underline">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
