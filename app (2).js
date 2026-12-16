const formbtn = document.getElementById("formbtn");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const wilayaInput = document.getElementById("wilaya");
const communeInput = document.getElementById("commune");
const quantityInput = document.getElementById("quantity");

const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const wilayaError = document.getElementById("wilaya-error");
const communeError = document.getElementById("commune-error");
const quantityError = document.getElementById("quantity-error");

const ALL_STATE_CLASSES = [
  "border-red-500",
  "border-emerald-300",
  "border-emerald-600",
];

function applyValidStyle(input) {
  input.style.borderColor = "#16a34a";
  input.style.boxShadow = "0 0 0 2px rgba(22, 163, 74, 0.25)";
}

function applyErrorStyle(input) {
  input.style.borderColor = "#ef4444";
  input.style.boxShadow = "0 0 0 2px rgba(239, 68, 68, 0.2)";
}

function resetStyle(input) {
  input.style.borderColor = "";
  input.style.boxShadow = "";
}

function setFieldState(input, errorEl, state) {
  input.classList.remove(...ALL_STATE_CLASSES);

  if (state === "error") {
    errorEl.classList.remove("hidden");
    applyErrorStyle(input);
    return;
  }

  errorEl.classList.add("hidden");

  if (state === "valid" || state === "complete") {
    applyValidStyle(input);
  } else {
    resetStyle(input);
  }
}

function validateName(showError = false) {
  const val = nameInput.value.trim();
  if (val === "") {
    if (showError) setFieldState(nameInput, nameError, "error");
    else setFieldState(nameInput, nameError, "neutral");
    return false;
  }
  setFieldState(nameInput, nameError, "valid");
  return true;
}

function validatePhone(showError = false) {
  let digitsOnly = phoneInput.value.replace(/\D/g, "");

  if (digitsOnly.length > 10) {
    digitsOnly = digitsOnly.slice(0, 10);
  }

  if (phoneInput.value !== digitsOnly) {
    phoneInput.value = digitsOnly;
  }

  if (digitsOnly.length === 10) {
    setFieldState(phoneInput, phoneError, "complete");
    return true;
  }

  if (showError) {
    setFieldState(phoneInput, phoneError, "error");
  } else {
    setFieldState(phoneInput, phoneError, "neutral");
  }
  return false;
}

function validateWilaya(showError = false) {
  if (wilayaInput.value === "") {
    if (showError) setFieldState(wilayaInput, wilayaError, "error");
    else setFieldState(wilayaInput, wilayaError, "neutral");
    return false;
  }
  setFieldState(wilayaInput, wilayaError, "valid");
  return true;
}

function validateCommune(showError = false) {
  const val = communeInput.value.trim();
  if (val === "") {
    if (showError) setFieldState(communeInput, communeError, "error");
    else setFieldState(communeInput, communeError, "neutral");
    return false;
  }
  setFieldState(communeInput, communeError, "valid");
  return true;
}

function validateQuantity(showError = false) {
  const num = Number(quantityInput.value);
  if (quantityInput.value === "" || Number.isNaN(num) || num <= 0) {
    if (showError) setFieldState(quantityInput, quantityError, "error");
    else setFieldState(quantityInput, quantityError, "neutral");
    return false;
  }
  setFieldState(quantityInput, quantityError, "valid");
  return true;
}

nameInput.addEventListener("input", () => validateName(false));
phoneInput.addEventListener("input", () => validatePhone(false));
wilayaInput.addEventListener("change", () => validateWilaya(true));
communeInput.addEventListener("input", () => validateCommune(false));
quantityInput.addEventListener("input", () => validateQuantity(false));
quantityInput.addEventListener("change", () => validateQuantity(true));

formbtn.addEventListener("click", (e) => {
  e.preventDefault();

  const isNameValid = validateName(true);
  const isPhoneValid = validatePhone(true);
  const isWilayaValid = validateWilaya(true);
  const isCommuneValid = validateCommune(true);
  const isQuantityValid = validateQuantity(true);

  const isValid =
    isNameValid &&
    isPhoneValid &&
    isWilayaValid &&
    isCommuneValid &&
    isQuantityValid;

  if (!isValid) {
    return;
  }

  const cleanPhone = phoneInput.value.trim();
  const quantityValue = Number(quantityInput.value);
  const whatsappNumber = "213779514431";

  const message = [
    "🛍️ *طلب جديد — أبو منة*",
    "────────────────────",
    `👤 *الاسم واللقب:* ${nameInput.value.trim()}`,
    `📞 *رقم الهاتف:* ${cleanPhone}`,
    `📍 *الولاية:* ${wilayaInput.value}`,
    `🏘️ *البلدية:* ${communeInput.value.trim()}`,
    `🔢 *الكمية:* ${quantityValue}`,
    "────────────────────",
    "💰 الدفع عند الاستلام",
  ].join("\n");

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

  window.open(whatsappURL, "_blank");
});

// order
const orderSection = document.getElementById("order");
const orderCard = orderSection
  ? orderSection.querySelector("div > div:last-child")
  : null;
const orderButtons = document.querySelectorAll('a[href="#order"]');

let orderMotionTimer;

function animateOrderTarget() {
  if (!orderCard) return;

  orderCard.classList.remove("order-focus-motion");
  void orderCard.offsetWidth;
  orderCard.classList.add("order-focus-motion");

  clearTimeout(orderMotionTimer);
  orderMotionTimer = setTimeout(() => {
    orderCard.classList.remove("order-focus-motion");
  }, 1900);
}

orderButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!orderSection) return;

    orderSection.scrollIntoView({ behavior: "smooth", block: "start" });
    animateOrderTarget();
  });
});
