const relativeTime = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const seconds = (Date.parse(iso) - now.getTime()) / 1_000;
  const distance = Math.abs(seconds);

  if (!Number.isFinite(seconds)) {
    return "Date inconnue";
  }

  if (distance < 60) {
    return "à l’instant";
  }

  if (distance < 3_600) {
    return relativeTime.format(Math.trunc(seconds / 60), "minute");
  }

  if (distance < 86_400) {
    return relativeTime.format(Math.trunc(seconds / 3_600), "hour");
  }

  return relativeTime.format(Math.trunc(seconds / 86_400), "day");
}
