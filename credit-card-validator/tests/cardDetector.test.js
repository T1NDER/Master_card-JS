import { detectCardSystem, getCardSystemInfo } from "../src/cardDetector";

describe("detectCardSystem", () => {
  test("определение Visa", () => {
    expect(detectCardSystem("4532015112830366")).toBe("VISA");
  });

  test("определение Mastercard", () => {
    expect(detectCardSystem("5425233430109903")).toBe("MASTERCARD");
  });

  test("определение МИР", () => {
    expect(detectCardSystem("2200123456789012")).toBe("MIR");
  });

  test("определение American Express", () => {
    expect(detectCardSystem("374245455400126")).toBe("AMEX");
  });

  test("определение Discover", () => {
    expect(detectCardSystem("6011123456789012")).toBe("DISCOVER");
  });

  test("определение JCB", () => {
    expect(detectCardSystem("3530111333300000")).toBe("JCB");
  });

  test("неизвестная платежная система", () => {
    expect(detectCardSystem("1234567890123456")).toBe("UNKNOWN");
  });

  test("пустая строка", () => {
    expect(detectCardSystem("")).toBe("UNKNOWN");
  });

  test("номер с пробелами", () => {
    expect(detectCardSystem("4532 0151 1283 0366")).toBe("VISA");
  });
});

describe("getCardSystemInfo", () => {
  test("информация о Visa", () => {
    const info = getCardSystemInfo("VISA");
    expect(info.name).toBe("Visa");
    expect(info.color).toBe("#1A1F71");
  });

  test("информация о Mastercard", () => {
    const info = getCardSystemInfo("MASTERCARD");
    expect(info.name).toBe("Mastercard");
    expect(info.color).toBe("#EB001B");
  });

  test("информация о МИР", () => {
    const info = getCardSystemInfo("MIR");
    expect(info.name).toBe("МИР");
    expect(info.color).toBe("#00A859");
  });

  test("информация о неизвестной системе", () => {
    const info = getCardSystemInfo("UNKNOWN");
    expect(info.name).toBe("Неизвестно");
    expect(info.color).toBe("#666666");
  });

  test("информация о несуществующей системе", () => {
    const info = getCardSystemInfo("NONEXISTENT");
    expect(info.name).toBe("Неизвестно");
  });
});
