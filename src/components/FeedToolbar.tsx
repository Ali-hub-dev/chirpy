import "./FeedToolbar.css";

export type SortMode = "recent" | "popular";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
  onlyFavorites: boolean;
  onOnlyFavoritesChange: (onlyFavorites: boolean) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sortMode,
  onSortChange,
  onlyFavorites,
  onOnlyFavoritesChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">
        Rechercher dans le fil
      </label>
      <input
        id="feed-search"
        className="feed-toolbar__search"
        type="search"
        placeholder="Rechercher dans le fil"
        value={query}
        onChange={(event) => onQueryChange(event.currentTarget.value)}
      />
      <div className="segmented" role="group" aria-label="Trier les posts">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortChange("recent")}
        >
          Récents
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortChange("popular")}
        >
          Populaires
        </button>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-pressed={onlyFavorites}
        onClick={() => onOnlyFavoritesChange(!onlyFavorites)}
      >
        Favoris
      </button>
    </div>
  );
}
