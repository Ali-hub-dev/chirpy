import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function FeedToolbar({ query, onQueryChange }: FeedToolbarProps) {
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
    </div>
  );
}