/**
 * Определение платежной системы по номеру карты
 * @param {string} cardNumber - Номер карты
 * @returns {string} - Название платежной системы
 */
export function detectCardSystem(cardNumber) {
  const cleaned = cardNumber.replace(/\D/g, "");

  if (!cleaned) {
    return "UNKNOWN";
  }

  // Visa: начинается с 4, длина 13, 16 или 19
  if (/^4/.test(cleaned) && [13, 16, 19].includes(cleaned.length)) {
    return "VISA";
  }

  // Mastercard: начинается с 51-55 или 2221-2720, длина 16
  if (/^(5[1-5]|2[2-7]\d{2})/.test(cleaned) && cleaned.length === 16) {
    return "MASTERCARD";
  }

  // American Express: начинается с 34 или 37, длина 15
  if (/^3[47]/.test(cleaned) && cleaned.length === 15) {
    return "AMEX";
  }

  // Discover: начинается с 6011, 622126-622925, 644-649, 65, длина 16
  if (
    /^(6011|622[1-9][0-9]{2}|64[4-9]|65)/.test(cleaned) &&
    cleaned.length === 16
  ) {
    return "DISCOVER";
  }

  // МИР: начинается с 2200-2204, длина 16
  if (/^220[0-4]/.test(cleaned) && cleaned.length === 16) {
    return "MIR";
  }

  // JCB: начинается с 3528-3589, длина 16
  if (/^35[2-8]\d/.test(cleaned) && cleaned.length === 16) {
    return "JCB";
  }

  return "UNKNOWN";
}

/**
 * Получение информации о платежной системе
 * @param {string} cardSystem - Название платежной системы
 * @returns {object} - Информация о системе
 */
export function getCardSystemInfo(cardSystem) {
  const info = {
    VISA: {
      name: "Visa",
      color: "#1A1F71",
      logo: "VISA",
    },
    MASTERCARD: {
      name: "Mastercard",
      color: "#EB001B",
      logo: "MASTERCARD",
    },
    AMEX: {
      name: "American Express",
      color: "#006FCF",
      logo: "AMEX",
    },
    DISCOVER: {
      name: "Discover",
      color: "#FF6000",
      logo: "DISCOVER",
    },
    MIR: {
      name: "МИР",
      color: "#00A859",
      logo: "MIR",
    },
    JCB: {
      name: "JCB",
      color: "#0079C1",
      logo: "JCB",
    },
    UNKNOWN: {
      name: "Неизвестно",
      color: "#666666",
      logo: "?",
    },
  };

  return info[cardSystem] || info.UNKNOWN;
}
