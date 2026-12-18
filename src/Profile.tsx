import { Form, Input, Button, Rate, Empty, Alert, Spin, Tag } from "antd";
import { api, useData, useTask } from "./api";
import { labels, date, price, type Booking } from "./models";
export default function Profile({ email }: { email: string }) {
  const { data, error, refresh } = useData<Booking[]>("/bookings");
  const { run, busy } = useTask();
  return (
    <>
      <h1>Мои поездки</h1>
      <p>{email}</p>
      {error ? (
        <Alert
          message={error}
          action={<Button onClick={refresh}>Повторить</Button>}
        />
      ) : !data ? (
        <Spin />
      ) : !data.length ? (
        <Empty description="У вас пока нет поездок">
          <Button
            type="primary"
            href={import.meta.env.BASE_URL === "/" ? "/tours" : "#/tours"}
          >
            Выбрать тур
          </Button>
        </Empty>
      ) : (
        data.map((b) => (
          <article className="panel" style={{ marginBottom: 16 }} key={b.id}>
            <div className="row">
              <h3>{b.tour.title}</h3>
              <Tag color="blue">{labels[b.status]}</Tag>
            </div>
            <p>
              {b.tour.country} · {date(b.date)} · {price(b.price)}
            </p>
            {b.review ? (
              <>
                <Rate value={b.review.rating} disabled />
                <p>{b.review.text}</p>
              </>
            ) : (
              b.status === "COMPLETED" && (
                <Form
                  layout="vertical"
                  onFinish={(values) =>
                    run(async () => {
                      await api.post("/reviews", {
                        ...values,
                        bookingId: b.id,
                      });
                      refresh();
                    })
                  }
                >
                  <Form.Item
                    label="Оценка"
                    name="rating"
                    rules={[{ required: true }]}
                  >
                    <Rate allowClear={false} />
                  </Form.Item>
                  <Form.Item name="text">
                    <Input.TextArea
                      placeholder="Расскажите о поездке"
                      maxLength={2000}
                    />
                  </Form.Item>
                  <Button type="primary" htmlType="submit" loading={busy}>
                    Оставить отзыв
                  </Button>
                </Form>
              )
            )}
          </article>
        ))
      )}
    </>
  );
}
