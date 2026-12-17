function handleEscape(event) {
  if (event.key === 'Escape') {
    const openedPopup = document.querySelector('.popup_is-opened');
    if (openedPopup) {
      closeModalWindow(openedPopup);
    }
  }
}

export function openModalWindow(popup) {
  popup.classList.add('popup_is-opened');
  document.addEventListener('keydown', handleEscape);
}

export function closeModalWindow(popup) {
  popup.classList.remove('popup_is-opened');
  document.removeEventListener('keydown', handleEscape);
}

export function setCloseModalWindowEventListeners(popup) {
  const closeButton = popup.querySelector('.popup__close');

  closeButton.addEventListener('click', () => closeModalWindow(popup));
  popup.addEventListener('mousedown', (event) => {
    if (event.target === popup) {
      closeModalWindow(popup);
    }
  });
}
