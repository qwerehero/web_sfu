// Простой уникальный id для записей
export function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Дата публикации в русском формате
export function formatDate(iso) {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
