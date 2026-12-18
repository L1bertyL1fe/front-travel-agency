import { catalogOnly } from "./api";
import {
  Link,
  NavLink,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { observer } from "mobx-react-lite";
import { CompassFilled, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Result } from "antd";
import { useEffect } from "react";
import { account } from "./api";
import Login from "./Login";
import "./style.css";
import Catalog from "./Catalog";
import Details from "./Details";
import Profile from "./Profile";
import Admin from "./Admin";

export default observer(function Site() {
  const user = account.session?.user;
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header>
        <nav>
          <Link className="brand" to="/">
            <CompassFilled />
            TravelGo
          </Link>
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/tours">Туры</NavLink>
          {user?.admin && <NavLink to="/admin">Управление</NavLink>}
          {catalogOnly ? (
            <span className="account">Демо-каталог</span>
          ) : (
            <Link className="account" to={user ? "/profile" : "/login"}>
              <UserOutlined /> {user ? "Мои поездки" : "Войти"}
            </Link>
          )}
          {user && (
            <Button
              aria-label="Выйти"
              type="text"
              icon={<LogoutOutlined />}
              onClick={() => account.save(null)}
            />
          )}
        </nav>
      </header>
      <main>
        <Routes>
          {catalogOnly ? (
            <Route path="/login" element={<Navigate to="/" replace />} />
          ) : (
            <Route
              path="/login"
              element={user ? <Navigate to="/profile" replace /> : <Login />}
            />
          )}
          <Route
            path="/profile"
            element={
              user ? <Profile email={user.email} /> : <Navigate to="/login" />
            }
          />
          <Route path="/" element={<Catalog home />} />
          <Route path="/tours" element={<Catalog />} />
          <Route path="/tours/:id" element={<Details />} />

          <Route
            path="/admin"
            element={user?.admin ? <Admin /> : <Navigate to="/" replace />}
          />
          <Route
            path="*"
            element={
              <Result
                title="Страница не найдена"
                extra={<Link to="/">На главную</Link>}
              />
            }
          />
        </Routes>
      </main>
    </>
  );
});
