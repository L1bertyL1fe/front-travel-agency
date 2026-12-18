import { demo } from "./demo";
import Orders from "./Orders";
import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Table,
  Alert,
  Tabs,
  Space,
} from "antd";
import { useState } from "react";
import { api, useData, useTask } from "./api";
import { price, type Tour } from "./models";
export default function Admin() {
  return (
    <>
      <h1>Управление</h1>
      <Tabs
        items={[
          { key: "tours", label: "Туры", children: <Tours /> },
          { key: "orders", label: "Бронирования", children: <Orders /> },
        ]}
      />
    </>
  );
}
function Tours() {
  const { data, error, refresh } = useData<Tour[]>("/tours");
  const { busy, run } = useTask();
  const [item, set] = useState<Partial<Tour> | null>(null);
  return (
    <>
      <Button type="primary" onClick={() => set({})}>
        Добавить тур
      </Button>
      {data?.length === 0 && (
        <Button
          disabled={busy}
          style={{ margin: 8 }}
          onClick={() =>
            run(async () => {
              try {
                for (const tour of demo) await api.post("/tours", tour);
              } finally {
                refresh();
              }
            })
          }
        >
          Добавить 6 примеров
        </Button>
      )}
      {error ? (
        <Alert
          message={error}
          action={<Button onClick={refresh}>Повторить</Button>}
        />
      ) : (
        <Table<Tour>
          rowKey="id"
          style={{ marginTop: 16 }}
          scroll={{ x: 680 }}
          loading={!data}
          dataSource={data}
          columns={[
            { title: "Название", dataIndex: "title" },
            { title: "Страна", dataIndex: "country" },
            { title: "Цена", dataIndex: "price", render: price },
            {
              title: "Действия",
              render: (_, t) => (
                <Space>
                  <Button onClick={() => set(t)}>Изменить</Button>
                  <Popconfirm
                    title="Убрать тур из каталога?"
                    okText="Убрать"
                    onConfirm={() =>
                      run(async () => {
                        await api.delete("/tours/" + t.id);
                        refresh();
                      })
                    }
                  >
                    <Button danger>Удалить</Button>
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      )}
      <Modal
        title={item?.id ? "Редактирование тура" : "Новый тур"}
        open={!!item}
        destroyOnHidden
        onCancel={() => set(null)}
        footer={null}
      >
        {item && (
          <Form
            layout="vertical"
            initialValues={item}
            onFinish={(values) =>
              run(async () => {
                if (item.id) await api.patch("/tours/" + item.id, values);
                else await api.post("/tours", values);
                set(null);
                refresh();
              })
            }
          >
            <Form.Item
              name="title"
              label="Название"
              rules={[{ required: true, whitespace: true }]}
            >
              <Input maxLength={150} />
            </Form.Item>
            <Form.Item
              name="country"
              label="Страна"
              rules={[{ required: true, whitespace: true }]}
            >
              <Input maxLength={100} />
            </Form.Item>
            <Form.Item
              name="price"
              label="Цена, ₽"
              rules={[{ required: true }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                min={1}
                max={100000000}
                precision={0}
              />
            </Form.Item>
            <Form.Item
              name="image"
              label="Ссылка на фото"
              rules={[
                {
                  required: true,
                  pattern: /^https:\/\/.+/,
                  message: "Укажите HTTPS-ссылку",
                },
              ]}
            >
              <Input maxLength={2048} />
            </Form.Item>
            <Form.Item
              name="description"
              label="Описание"
              rules={[{ required: true, whitespace: true }]}
            >
              <Input.TextArea maxLength={5000} />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={busy}>
              Сохранить
            </Button>
          </Form>
        )}
      </Modal>
    </>
  );
}
