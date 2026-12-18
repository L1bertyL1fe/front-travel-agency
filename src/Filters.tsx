import { Button, InputNumber, Select } from "antd";
import { useSearchParams } from "react-router-dom";
import { mealOptions, type Tour } from "./models";
import "./filters.css";
export function matches(t: Tour, p: URLSearchParams) {
  const q = p.get("q")?.trim().toLowerCase() || "";
  return (
    [t.title, t.country, t.hotel].some((s) => s.toLowerCase().includes(q)) &&
    (!p.get("min") || t.price >= Number(p.get("min"))) &&
    (!p.get("max") || t.price <= Number(p.get("max"))) &&
    (!p.get("stars") || t.stars === Number(p.get("stars"))) &&
    (!p.get("meal") || t.meal === p.get("meal"))
  );
}
export function useFilters() {
  const [params, set] = useSearchParams();
  function update(key: string, value?: number | string | null) {
    const next = new URLSearchParams(params);
    if (value == null || value === "") next.delete(key);
    else next.set(key, String(value));
    set(next, { replace: true });
  }
  return { params, update, reset: () => set({}, { replace: true }) };
}
export default function Filters() {
  const { params: p, update, reset } = useFilters();
  return (
    <div className="filters">
      <label>
        Цена от, ₽
        <InputNumber
          aria-label="Цена от"
          min={0}
          precision={0}
          placeholder="От"
          value={p.has("min") ? Number(p.get("min")) : null}
          onChange={(v) => update("min", v)}
        />
      </label>
      <label>
        Цена до, ₽
        <InputNumber
          aria-label="Цена до"
          min={0}
          precision={0}
          placeholder="До"
          value={p.has("max") ? Number(p.get("max")) : null}
          onChange={(v) => update("max", v)}
        />
      </label>
      <label>
        Звёзды отеля
        <Select
          aria-label="Звёзды отеля"
          allowClear
          placeholder="Любые"
          options={[5, 4, 3, 2, 1].map((n) => ({
            label: n + " ★",
            value: String(n),
          }))}
          value={p.get("stars") || undefined}
          onChange={(v) => update("stars", v)}
        />
      </label>
      <label>
        Питание
        <Select
          aria-label="Питание"
          allowClear
          placeholder="Любое"
          options={mealOptions}
          value={p.get("meal") || undefined}
          onChange={(v) => update("meal", v)}
        />
      </label>
      <Button type="link" onClick={reset}>
        Сбросить всё
      </Button>
    </div>
  );
}
