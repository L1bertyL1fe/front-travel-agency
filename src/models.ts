export type Review = { id: number; rating: number; text: string };
export const meals = {
  none: "Без питания",
  breakfast: "Только завтраки",
  half: "Завтрак и ужин",
  full: "Трёхразовое питание",
  all: "Всё включено",
};
export const mealOptions = Object.entries(meals).map(([value, label]) => ({
  value,
  label,
}));
export type Tour = {
  hotel: string;
  stars: number;
  nights: number;
  adults: number;
  flight: boolean;
  meal: keyof typeof meals;
  id: number;
  title: string;
  country: string;
  image: string;
  description: string;
  price: number;
};
export type Booking = {
  id: number;
  date: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  price: number;
  tour: Tour;
  review: Review | null;
  user?: { email: string };
};
export const labels = {
  PENDING: "На рассмотрении",
  CONFIRMED: "Подтверждено",
  COMPLETED: "Завершено",
  CANCELLED: "Отменено",
};
export const price = (n: number) => n.toLocaleString("ru-RU") + " ₽";
export const date = (s: string) =>
  new Date(s).toLocaleDateString("ru-RU", { timeZone: "UTC" });
export function fallback(e: { currentTarget: HTMLImageElement }) {
  e.currentTarget.src = import.meta.env.BASE_URL + "lake.jpg";
}
