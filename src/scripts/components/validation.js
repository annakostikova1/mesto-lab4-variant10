function showInputError(form, input, message, settings) {
  const error = form.querySelector(`${settings.errorSelector}[id="${input.id}-error"]`);
  input.classList.add(settings.inputErrorClass);
  error.textContent = message;
  error.classList.add(settings.errorClass);
}

function hideInputError(form, input, settings) {
  const error = form.querySelector(`${settings.errorSelector}[id="${input.id}-error"]`);
  input.classList.remove(settings.inputErrorClass);
  error.textContent = '';
  error.classList.remove(settings.errorClass);
}

function checkInputValidity(form, input, settings) {
  input.setCustomValidity('');
  if (input.validity.patternMismatch && input.dataset.errorMessage) {
    input.setCustomValidity(input.dataset.errorMessage);
  }

  if (input.validity.valid) {
    hideInputError(form, input, settings);
  } else {
    showInputError(form, input, input.validationMessage, settings);
  }
}

function hasInvalidInput(inputs) {
  return inputs.some((input) => !input.validity.valid);
}

function disableButton(button, settings) {
  button.disabled = true;
  button.classList.add(settings.inactiveButtonClass);
}

function enableButton(button, settings) {
  button.disabled = false;
  button.classList.remove(settings.inactiveButtonClass);
}

function toggleButtonState(inputs, button, settings) {
  if (hasInvalidInput(inputs)) {
    disableButton(button, settings);
  } else {
    enableButton(button, settings);
  }
}

function setEventListeners(form, settings) {
  const inputs = Array.from(form.querySelectorAll(settings.inputSelector));
  const button = form.querySelector(settings.submitButtonSelector);

  toggleButtonState(inputs, button, settings);

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      checkInputValidity(form, input, settings);
      toggleButtonState(inputs, button, settings);
    });
  });
}

export function clearValidation(form, settings) {
  const inputs = form.querySelectorAll(settings.inputSelector);
  const button = form.querySelector(settings.submitButtonSelector);

  inputs.forEach((input) => {
    input.setCustomValidity('');
    hideInputError(form, input, settings);
  });

  disableButton(button, settings);
}

export function enableValidation(settings) {
  const forms = document.querySelectorAll(settings.formSelector);
  forms.forEach((form) => setEventListeners(form, settings));
}
