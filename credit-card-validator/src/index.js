// src/index.js
import "./styles.css";
import { validateCardNumber, formatCardNumber } from "./validator";
import { detectCardSystem, getCardSystemInfo } from "./cardDetector";

class CardValidator {
  constructor() {
    this.input = document.getElementById("card-input");
    this.cardDisplay = document.getElementById("card-display");
    this.systemDisplay = document.getElementById("system-display");
    this.statusDisplay = document.getElementById("status-display");

    this.init();
  }

  init() {
    if (!this.input) return;

    this.input.addEventListener("input", (e) => this.handleInput(e));
    this.input.addEventListener("blur", () => this.validate());
  }

  handleInput(e) {
    const value = e.target.value;
    const formatted = formatCardNumber(value);
    e.target.value = formatted;

    this.updateDisplay(formatted);
    this.detectSystem(formatted);
  }

  updateDisplay(formatted) {
    if (this.cardDisplay) {
      this.cardDisplay.textContent = formatted || "#### #### #### ####";
    }
  }

  detectSystem(formatted) {
    const system = detectCardSystem(formatted);
    const info = getCardSystemInfo(system);

    if (this.systemDisplay) {
      this.systemDisplay.textContent = info.name;
      this.systemDisplay.style.color = info.color;
    }
  }

  validate() {
    const value = this.input.value;
    const isValid = validateCardNumber(value);

    if (this.statusDisplay) {
      if (value.replace(/\D/g, "").length === 0) {
        this.statusDisplay.textContent = "";
        this.statusDisplay.className = "status";
      } else if (isValid) {
        this.statusDisplay.textContent = "✓ Валидный номер";
        this.statusDisplay.className = "status valid";
      } else {
        this.statusDisplay.textContent = "✗ Невалидный номер";
        this.statusDisplay.className = "status invalid";
      }
    }

    return isValid;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CardValidator();
});
