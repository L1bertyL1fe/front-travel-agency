import Package, { guests } from "./Package";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button, Empty, Input, Spin, Alert } from "antd";
import { EnvironmentOutlined, SearchOutlined } from "@ant-design/icons";
import { useData } from "./api";
import { type Tour, price, fallback } from "./models";
import "./catalog.css";
export default function Catalog({ home = false }: { home?: boolean }) {
  const { data, error, refresh } = useData<Tour[]>("/tours");
  const [params, set] = useSearchParams();
  const q = params.get("q") || "";
  const nav = useNavigate();
  const list = home
    ? data?.slice(0, 3)
    : data?.filter((t) =>
        (t.country + " " + t.title)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
      );
  const search = (
    <form
      className="search"
      onSubmit={(e) => {
        e.preventDefault();
        nav("/tours?q=" + encodeURIComponent(q));
      }}
    >
      <Input
        variant="borderless"
        prefix={<EnvironmentOutlined />}
        placeholder="Страна или название тура"
        allowClear
        value={q}
        onChange={(e) =>
          set(e.target.value ? { q: e.target.value } : {}, { replace: true })
        }
      />
      <Button type="primary" icon={<SearchOutlined />} htmlType="submit">
        Найти тур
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
            q ? "Попробуйте другой запрос" : "Пока нет доступных туров"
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
