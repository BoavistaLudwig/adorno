import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border pt-6 text-sm text-muted">
      <p>
        Ludwig German Villalba Adorno
        <a
          href="https://x.com/boavista_ludwig"
          className="ml-3 text-fg underline decoration-border underline-offset-4 hover:text-accent"
        >
          @boavista_ludwig
        </a>
      </p>
      <nav className="mt-3 flex items-baseline gap-3">
        <span className="text-xs tracking-wider text-muted uppercase">Papers:</span>
        <Link
          to="/migration"
          className="underline decoration-border underline-offset-4 hover:text-accent"
          activeProps={{ className: "text-fg" }}
        >
          Migration
        </Link>
        <Link
          to="/housing"
          className="underline decoration-border underline-offset-4 hover:text-accent"
          activeProps={{ className: "text-fg" }}
        >
          Housing
        </Link>
        <Link
          to="/direct-democracy"
          className="underline decoration-border underline-offset-4 hover:text-accent"
          activeProps={{ className: "text-fg" }}
        >
          Direct Democracy
        </Link>
        <Link
          to="/vote-with-your-feet"
          className="underline decoration-border underline-offset-4 hover:text-accent"
          activeProps={{ className: "text-fg" }}
        >
          Vote With Your Feet
        </Link>
      </nav>
    </footer>
  );
}
