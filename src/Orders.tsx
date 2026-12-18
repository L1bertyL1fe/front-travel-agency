import { Button, Space, Alert, Table, Popconfirm } from "antd";
import { api, useData, useTask } from "./api";
import { labels, date, price, type Booking } from "./models";
export default function Orders() {
  const { data, error, refresh } = useData<Booking[]>("/admin/bookings");
  const { busy, run } = useTask();
  function change(id: number, status: Booking["status"]) {
    return run(async () => {
      await api.patch("/admin/bookings/" + id, { status });
      refresh();
    });
  }
  return (
    <>
      <Button onClick={refresh}>Обновить</Button>
      {error ? (
        <Alert message={error} />
      ) : (
        <Table<Booking>
          rowKey="id"
          style={{ marginTop: 16 }}
          scroll={{ x: 800 }}
          dataSource={data}
          loading={busy || !data}
          columns={[
            { title: "Клиент", render: (_, b) => b.user?.email },
            {
              title: "Поездка",
              render: (_, b) => (
                <>
                  {b.tour.title}
                  <br />
                  {date(b.date)} · {price(b.price)}
                </>
              ),
            },
            { title: "Статус", render: (_, b) => labels[b.status] },
            {
              title: "Действия и отзывы",
              render: (_, b) => (
                <Space wrap>
                  {b.status === "PENDING" && (
                    <Button onClick={() => change(b.id, "CONFIRMED")}>
                      Подтвердить
                    </Button>
                  )}
                  {b.status === "CONFIRMED" && (
                    <Button onClick={() => change(b.id, "COMPLETED")}>
                      Завершить
                    </Button>
                  )}
                  {["PENDING", "CONFIRMED"].includes(b.status) && (
                    <Popconfirm
                      title="Отменить поездку?"
                      onConfirm={() => change(b.id, "CANCELLED")}
                    >
                      <Button danger>Отменить</Button>
                    </Popconfirm>
                  )}
                  {b.review && (
                    <>
                      <span>
                        {b.review.rating}/5 · {b.review.text}
                      </span>
                      <Popconfirm
                        title="Удалить отзыв?"
                        onConfirm={() =>
                          run(async () => {
                            await api.delete("/reviews/" + b.review!.id);
                            refresh();
                          })
                        }
                      >
                        <Button danger>Удалить отзыв</Button>
                      </Popconfirm>
                    </>
                  )}
                </Space>
              ),
            },
          ]}
        />
      )}
    </>
  );
}
