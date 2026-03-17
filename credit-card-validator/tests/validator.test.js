import { validateCardNumber, formatCardNumber } from "../src/validator";

describe("validateCardNumber", () => {
  test("валидный Visa номер", () => {
    expect(validateCardNumber("4532015112830366")).toBe(true);
  });

  test("валидный Mastercard номер", () => {
    expect(validateCardNumber("5425233430109903")).toBe(true);
  });

  test("валидный номер МИР", () => {
    expect(validateCardNumber("2200123456789012")).toBe(true);
  });

  test("валидный American Express номер", () => {
    expect(validateCardNumber("374245455400126")).toBe(true);
  });

  test("невалидный номер - неправильная контрольная сумма", () => {
    expect(validateCardNumber("4532015112830367")).toBe(false);
  });

  test("невалидный номер - слишком короткий", () => {
    expect(validateCardNumber("123456789012")).toBe(false);
  });

  test("невалидный номер - слишком длинный", () => {
    expect(validateCardNumber("12345678901234567890")).toBe(false);
  });

  test("пустая строка не валидна", () => {
    expect(validateCardNumber("")).toBe(false);
  });

  test("номер с пробелами и дефисами", () => {
    expect(validateCardNumber("4532-0151-1283-0366")).toBe(true);
    expect(validateCardNumber("4532 0151 1283 0366")).toBe(true);
  });
});

describe("formatCardNumber", () => {
  test("форматирование Visa номера", () => {
    expect(formatCardNumber("4532015112830366")).toBe("4532 0151 1283 0366");
  });

  test("форматирование номера с дефисами", () => {
    expect(formatCardNumber("4532-0151-1283-0366")).toBe("4532 0151 1283 0366");
  });

  test("форматирование номера с пробелами", () => {
    expect(formatCardNumber("4532 0151 1283 0366")).toBe("4532 0151 1283 0366");
  });

  test("пустая строка", () => {
    expect(formatCardNumber("")).toBe("");
  });

  test("короткий номер", () => {
    expect(formatCardNumber("1234567890")).toBe("1234 5678 90");
  });
});
