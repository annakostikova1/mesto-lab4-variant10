export function initCharCounter(input, counter) {
  function updateCounter() {
    counter.textContent = `Осталось символов: ${input.maxLength - input.value.length} из ${input.maxLength}`;
  }
  input.addEventListener('input', updateCounter);
  updateCounter();
  return updateCounter;
}
