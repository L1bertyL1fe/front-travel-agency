import "@ant-design/v5-patch-for-react-19";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { ConfigProvider, App } from "antd";
import ru from "antd/locale/ru_RU";
import Site from "./Site";
const Router = import.meta.env.MODE === "pages" ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(
  <ConfigProvider
    locale={ru}
    theme={{
      token: {
        colorPrimary: "#1261eb",
        borderRadius: 10,
        controlHeight: 42,
        fontFamily: "Arial, sans-serif",
        colorText: "#14233a",
      },
    }}
  >
    <App>
      <Router>
        <Site />
      </Router>
    </App>
  </ConfigProvider>,
);
