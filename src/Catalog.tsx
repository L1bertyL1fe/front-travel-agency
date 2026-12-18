import Filters, { useFilters, matches } from "./Filters";
import Package, { guests } from "./Package";
import { Link, useNavigate } from "react-router-dom";
import { Button, Empty, Input, Spin, Alert } from "antd";
import { EnvironmentOutlined, SearchOutlined } from "@ant-design/icons";
import { useData } from "./api";
import { type Tour, price, fallback } from "./models";
import "./catalog.css";
export default function Catalog({ home = false }: { home?: boolean }) {
  const { data, error, refresh } = useData<Tour[]>("/tours");
  const { params, update } = useFilters();
  const q = params.get("q") || "";
  const nav = useNavigate();
  const list = home
    ? data?.slice(0, 3)
    : data?.filter((t) => matches(t, params));
  const search = (
    <form
      className="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (home) nav("/tours?" + params.toString());
      }}
    >
      <Input
        variant="borderless"
        prefix={<EnvironmentOutlined />}
        placeholder="Страна, отель или тур"
        allowClear
        value={q}
        onChange={(e) => update("q", e.target.value)}
      />
      <Button
        type="primary"
        icon={<SearchOutlined />}
        htmlType="submit"
        onClick={() => {
          if (!home)
            document
              .querySelector(".grid,.ant-empty")
              ?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        {home ? "Найти тур" : "Найдено: " + (list?.length ?? 0)}
      </Button>
    </form>
  );
  return (
    <>
      {home ? (
        <>
          <section className="hero">
            <h1>
              Куда отправимся
              <br />
              на этот раз?
            </h1>
            {search}
          </section>
          <div className="row">
            <h2>Новые туры</h2>
            <Link to="/tours">Все туры</Link>
          </div>
        </>
      ) : (
        <>
          <h1>Каталог туров</h1>
          {search}
        </>
      )}
      {!home && <Filters />}
      {error ? (
        <Alert
          type="error"
          message={error}
          action={<Button onClick={refresh}>Повторить</Button>}
        />
      ) : !list ? (
        <Spin />
      ) : !list.length ? (
        <Empty
          description={
            data?.length
              ? "Туры не найдены. Измените условия поиска"
              : "Пока нет доступных туров"
          }
        />
      ) : (
        <div className="grid">
          {list.map((t) => (
            <Link className="tour" key={t.id} to={"/tours/" + t.id}>
              <img src={t.image} onError={fallback} alt="" />
              <div>
                <small>
                  <EnvironmentOutlined /> {t.country}
                </small>
                <h3>{t.title}</h3>
                <Package tour={t} />
                <footer className="package-price">
                  <span>
                    <b>{price(t.price)}</b> <small>{guests(t.adults)}</small>
                  </span>
                  <em>Подробнее</em>
                </footer>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
