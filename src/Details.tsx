import { catalogOnly } from "./api";
import Package, { guests } from "./Package";
import "./detail.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Button, Form, Input, Rate, Spin, Alert, App } from "antd";
import { account, api, useTask, useData } from "./api";
import { price, type Tour, type Review, fallback } from "./models";
export default function Details() {
  const { id } = useParams();
  const { data: t, error } = useData<Tour & { reviews: Review[] }>(
    "/tours/" + id,
  );
  const { message } = App.useApp();
  const nav = useNavigate();
  const { busy, run } = useTask();
  if (!t)
    return error ? (
      <Alert
        message="Не удалось загрузить тур"
        description={<Link to="/tours">В каталог</Link>}
      />
    ) : (
      <Spin />
    );
  return (
    <>
      <Link to="/tours">Все туры</Link>
      <div className="grid detail">
        <section>
          <img
            style={{
              width: "100%",
              height: "clamp(210px,32vw,420px)",
              objectFit: "cover",
              borderRadius: 20,
            }}
            src={t.image}
            onError={fallback}
            alt=""
          />
          <p>{t.country}</p>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </section>
        <aside className="panel">
          <h2>
            {price(t.price)} <small>{guests(t.adults)}</small>
          </h2>
          <Package tour={t} />
          {catalogOnly ? (
            <small>Демонстрационный каталог. Бронирование недоступно.</small>
          ) : account.session ? (
            <Form
              layout="vertical"
              onFinish={({ date }) =>
                run(async () => {
                  await api.post("/bookings", { date, tourId: t.id });
                  message.success("Заявка отправлена");
                  nav("/profile");
                })
              }
            >
              <Form.Item
                name="date"
                label="Дата поездки"
                rules={[{ required: true }]}
              >
                <Input
                  type="date"
                  min={new Date(Date.now() + 86400000)
                    .toISOString()
                    .slice(0, 10)}
                />
              </Form.Item>
              <Button block type="primary" loading={busy} htmlType="submit">
                Забронировать
              </Button>
            </Form>
          ) : (
            <Link to="/login" state={{ from: "/tours/" + id }}>
              Войти для бронирования
            </Link>
          )}
        </aside>
      </div>
      <h2>Отзывы ({t.reviews.length})</h2>
      {t.reviews.map((r) => (
        <article key={r.id} className="panel">
          <Rate disabled value={r.rating} />
          <p>{r.text}</p>
        </article>
      ))}
    </>
  );
}
