const puppeteer = require("puppeteer");

describe("Credit Card Validator E2E", () => {
  let browser;
  let page;

  const BASE_URL = "http://localhost:8080";

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  beforeEach(async () => {
    await page.goto(BASE_URL);
  });

  test("страница загружается корректно", async () => {
    await expect(page.title()).resolves.toMatch(/Credit Card Validator/i);
  });

  test("поле ввода отображается", async () => {
    const input = await page.$("#card-input");
    expect(input).toBeTruthy();
  });

  test("валидация Visa карты", async () => {
    await page.type("#card-input", "4532015112830366");
    await page.blur("#card-input");

    const status = await page.$eval("#status-display", (el) => el.textContent);
    expect(status).toContain("Валидный");
  });

  test("валидация невалидной карты", async () => {
    await page.type("#card-input", "1234567890123456");
    await page.blur("#card-input");

    const status = await page.$eval("#status-display", (el) => el.textContent);
    expect(status).toContain("Невалидный");
  });

  test("определение платежной системы Visa", async () => {
    await page.type("#card-input", "4532015112830366");

    const system = await page.$eval("#system-display", (el) => el.textContent);
    expect(system).toBe("Visa");
  });

  test("определение платежной системы Mastercard", async () => {
    await page.type("#card-input", "5425233430109903");

    const system = await page.$eval("#system-display", (el) => el.textContent);
    expect(system).toBe("Mastercard");
  });

  test("форматирование номера карты", async () => {
    await page.type("#card-input", "4532015112830366");

    const inputValue = await page.$eval("#card-input", (el) => el.value);
    expect(inputValue).toBe("4532 0151 1283 0366");
  });

  test("отображение номера на карте", async () => {
    await page.type("#card-input", "4532015112830366");

    const cardDisplay = await page.$eval(
      "#card-display",
      (el) => el.textContent,
    );
    expect(cardDisplay).toBe("4532 0151 1283 0366");
  });
});
