import "./Header.css";

interface HeaderProps {
  followedCount: number;
}

export function Header({ followedCount }: HeaderProps) {
  return (
    <div className="header">
      <span className="header__logo" aria-hidden="true">C</span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Le réseau social qui tient en 5 jours.</p>
        <p className="header__tagline" aria-live="polite">
          Vous suivez {followedCount} {followedCount === 1 ? "compte" : "comptes"}
        </p>
      </div>
    </div>
  );
}
