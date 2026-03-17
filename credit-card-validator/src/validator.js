/**
 * Валидация номера карты с использованием алгоритма Луна
 * @param {string} cardNumber - Номер карты
 * @returns {boolean} - true если карта валидна
 */
export function validateCardNumber(cardNumber) {
  const cleaned = cardNumber.replace(/\D/g, "");

  if (!cleaned) {
    return false;
  }

  if (cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Форматирование номера карты (группировка по 4 цифры)
 * @param {string} cardNumber - Номер карты
 * @returns {string} - Отформатированный номер
 */
export function formatCardNumber(cardNumber) {
  const cleaned = cardNumber.replace(/\D/g, "");
  const groups = cleaned.match(/.{1,4}/g);
  return groups ? groups.join(" ") : "";
}
