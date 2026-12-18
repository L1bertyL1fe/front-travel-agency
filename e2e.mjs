import { chromium, expect } from "@playwright/test";
import { preview } from "vite";
import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
const cwd = resolve(process.env.BACKEND_DIR || "../backend-node");
const id = randomUUID();
const file = cwd + "/prisma/" + id + ".db";
const db = new DatabaseSync(file);
db.exec(
  readFileSync(cwd + "/prisma/migrations/001_init/migration.sql", "utf8"),
);
db.exec(
  readFileSync(cwd + "/prisma/migrations/002_package/migration.sql", "utf8"),
);
db.close();
const env = {
  ...process.env,
  JWT_SECRET: id,
  DATABASE_URL: "file:./" + id + ".db",
  PORT: "41973",
};
const server = spawn(process.execPath, ["dist/server.js"], {
  cwd,
  env,
  stdio: ["ignore", "pipe", "inherit"],
});
let web, browser;
try {
  await Promise.race([
    once(server.stdout, "data"),
    once(server, "exit").then(() => {
      throw Error("API");
    }),
  ]);
  process.env.API_TARGET = "http://127.0.0.1:41973";
  web = await preview({
    preview: { port: 41974, strictPort: true, host: "127.0.0.1" },
  });
  browser = await chromium.launch({ channel: process.env.CHANNEL || "msedge" });
  const base = "http://127.0.0.1:41974";
  const page = await browser.newPage();
  page.setDefaultTimeout(4500);
  page.on("pageerror", console.error);
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 150));
  });
  await page.route("https://**", (r) =>
    r.fulfill({ path: "public/lake.jpg", contentType: "image/jpeg" }),
  );
  const click = (text) => page.getByText(text, { exact: true }).first().click();
  const fill = (label, value) =>
    page.getByLabel(label, { exact: true }).fill(value);
  const admin = "admin@example.org";
  const pass = randomUUID();
  await page.request.post(base + "/api/auth/register", {
    data: { email: admin, password: pass },
  });
  execFileSync(process.execPath, ["dist/admin.js", admin], { cwd, env });
  async function login(email, create = false) {
    await page.goto(base + "/login");
    if (create) await click("Регистрация");
    await fill("Электронная почта", email);
    await fill("Пароль", pass);
    await page.locator("button[type=submit]").click();
    await page.waitForURL("**/profile");
  }
  await login(admin);
  await click("Управление");
  await click("Добавить 6 примеров");
  await expect(page.getByText("Огни Токио", { exact: true })).toBeVisible();
  await click("Добавить тур");
  await fill("Название", "Рим");
  await fill("Название отеля", "Roma Park");
  await fill("Страна", "Италия");
  await fill("Цена, ₽", "35000");
  await fill("Ссылка на фото", "https://example.org/a.jpg");
  await fill("Описание", "Путешествие");
  await click("Сохранить");
  await expect(page.getByText("Рим", { exact: true })).toBeVisible();
  console.log("Тур создан");
  const logout = () => page.getByRole("button", { name: "Выйти" }).click();
  await logout();
  await login("user@example.org", true);
  await click("Главная");
  await click("Туры");
  await page.goto(base + "/tours?meal=all&stars=5&max=160000");
  await expect(page.locator(".tour")).toHaveCount(1);
  await expect(page.locator(".tour")).toContainText("Coral Lagoon Resort");
  await page.getByLabel("Цена до", { exact: true }).fill("120000");
  await expect(page.locator(".tour")).toHaveCount(0);
  await click("Сбросить всё");
  await expect(page.locator(".tour")).toHaveCount(7);
  await page.getByPlaceholder("Страна, отель или тур").fill("Рим");
  await click("Рим");
  await page.locator("input[type=date]").fill("2099-01-01");
  await click("Забронировать");
  await expect(page.getByText("На рассмотрении")).toBeVisible();
  console.log("Бронь создана");
  await logout();
  await login(admin);
  await click("Управление");
  await click("Бронирования");
  await click("Подтвердить");
  await click("Завершить");
  await expect(page.getByText("Завершено", { exact: true })).toBeVisible();
  await logout();
  await login("user@example.org");
  await page.locator(".ant-rate-star").last().click();
  await page.locator("textarea").fill("Отлично");
  await click("Оставить отзыв");
  await expect(page.getByText("Отлично", { exact: true })).toBeVisible();
  await page.setViewportSize({ width: 375, height: 812 });
  for (const path of ["/", "/tours", "/tours/1", "/profile"]) {
    await page.goto(base + path);
    await page.waitForSelector("h1");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(375);
  }
  console.log("Проверены отзыв и мобильные страницы");
} finally {
  await browser?.close();
  await web?.close();
  server.kill();
  if (server.exitCode === null && server.signalCode === null)
    await once(server, "exit");
  unlinkSync(file);
}
