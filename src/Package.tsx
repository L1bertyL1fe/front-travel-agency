import { type Tour, meals } from "./models";
import { CalendarOutlined, CoffeeOutlined } from "@ant-design/icons";
import "./package.css";

function count(n: number, forms: string[]) {
  const last = n % 10;
  const i =
    n % 100 >= 11 && n % 100 <= 14
      ? 2
      : last === 1
        ? 0
        : last >= 2 && last <= 4
          ? 1
          : 2;
  return n + " " + forms[i];
}
export const guests = (n: number) =>
  n === 2 ? "за двоих" : "за " + n + (n === 1 ? " взрослого" : " взрослых");
export default function Package({ tour: t }: { tour: Tour }) {
  if (!t.hotel) return null;
  return (
    <section className="package">
      <strong>
        {t.hotel}{" "}
        <span aria-label={t.stars + " звёзд"}>{"★".repeat(t.stars)}</span>
      </strong>
      <span>
        <CalendarOutlined /> {count(t.nights + 1, ["день", "дня", "дней"])} /{" "}
        {count(t.nights, ["ночь", "ночи", "ночей"])}
      </span>
      <span>
        <CoffeeOutlined /> {meals[t.meal]}
      </span>
      <span>
        <span className="plane">✈</span>{" "}
        {t.flight ? "Перелёт включён" : "Без перелёта"}
      </span>
    </section>
  );
}
