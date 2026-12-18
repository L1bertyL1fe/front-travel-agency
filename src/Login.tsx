import { Form, Input, Button, Segmented } from "antd";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { account, api, useTask } from "./api";
export default function Login() {
  const [tab, set] = useState("Вход");
  const { busy, run } = useTask();
  const nav = useNavigate();
  const loc = useLocation();
  return (
    <div className="panel login">
      <h2>{tab}</h2>
      <Segmented
        block
        options={["Вход", "Регистрация"]}
        value={tab}
        onChange={set}
      />
      <Form
        layout="vertical"
        style={{ marginTop: 24 }}
        onFinish={(data) =>
          run(async () => {
            if (tab === "Регистрация") await api.post("/auth/register", data);
            const res = await api.post("/auth/login", data);
            account.save(res.data);
            nav(loc.state?.from || "/profile", { replace: true });
          })
        }
      >
        <Form.Item
          name="email"
          label="Электронная почта"
          rules={[{ required: true, type: "email" }]}
        >
          <Input autoComplete="email" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Пароль"
          rules={[{ required: true, min: 8, max: 128 }]}
        >
          <Input.Password
            placeholder="От 8 символов"
            autoComplete={tab === "Вход" ? "current-password" : "new-password"}
          />
        </Form.Item>
        <Button block loading={busy} type="primary" htmlType="submit">
          {tab === "Вход" ? "Войти" : "Зарегистрироваться"}
        </Button>
      </Form>
    </div>
  );
}
