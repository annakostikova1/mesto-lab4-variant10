import { initCharCounter } from './components/charCounter.js';
import {
  getUserInfo, getCardList, updateProfile, updateAvatar,
  postCard, removeCard, putLike, removeLike,
} from './components/api.js';
import { createCardElement } from './components/card.js';
import {
  openModalWindow, closeModalWindow, setCloseModalWindowEventListeners,
} from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const places = document.querySelector('.places__list');
const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const editButton = document.querySelector('.profile__edit-button');
const addButton = document.querySelector('.profile__add-button');

const editPopup = document.querySelector('.popup_type_edit');
const avatarPopup = document.querySelector('.popup_type_edit-avatar');
const newPopup = document.querySelector('.popup_type_new-card');
const imagePopup = document.querySelector('.popup_type_image');
const infoPopup = document.querySelector('.popup_type_info');
const editForm = editPopup.querySelector('.popup__form');
const avatarForm = avatarPopup.querySelector('.popup__form');
const newForm = newPopup.querySelector('.popup__form');
const profileName = editForm.elements['user-name'];
const profileAbout = editForm.elements['user-description'];
const avatarLink = avatarForm.elements['user-avatar'];
const placeName = newForm.elements['place-name'];
const placeLink = newForm.elements['place-link'];
const descriptionInput = newForm.elements['place-description'];
const updateCounter = initCharCounter(descriptionInput, document.querySelector('#description-counter'));
const editSubmitButton = editForm.querySelector('.popup__button');
const avatarSubmitButton = avatarForm.querySelector('.popup__button');
const newSubmitButton = newForm.querySelector('.popup__button');
const previewImage = imagePopup.querySelector('.popup__image');
const previewCaption = imagePopup.querySelector('.popup__caption');
const definitions = infoPopup.querySelector('.popup__info');
const likesList = infoPopup.querySelector('.popup__list');
const definitionTemplate = document.querySelector('#popup-info-definition-template').content;
const personTemplate = document.querySelector('#popup-info-user-preview-template').content;
const popups = document.querySelectorAll('.popup');

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
  errorSelector: '.popup__error',
};

let userId;

function reportError(error) {
  console.error(error);
}

function renderProfile(user) {
  profileTitle.textContent = user.name;
  profileDescription.textContent = user.about;
  profileAvatar.style.backgroundImage = `url("${user.avatar}")`;
}

function handlePreviewPicture({ name, link }) {
  previewImage.src = link;
  previewImage.alt = name;
  previewCaption.textContent = name;
  openModalWindow(imagePopup);
}

function changeLike(cardId, isLiked) {
  return isLiked ? removeLike(cardId) : putLike(cardId);
}

function renderCardInfo(card) {
  const rows = [
    ['Описание:', card.name],
    ['Дата создания:', new Date(card.createdAt).toLocaleDateString('ru-RU', { dateStyle: 'long' })],
    ['Владелец:', card.ownerName],
    ['Количество лайков:', card.likes.length],
  ];

  definitions.replaceChildren();
  rows.forEach(([term, value]) => {
    const item = definitionTemplate.cloneNode(true);
    item.querySelector('.popup__info-term').textContent = term;
    item.querySelector('.popup__info-description').textContent = value;
    definitions.append(item);
  });

  likesList.replaceChildren();
  card.likes.forEach((user) => {
    const item = personTemplate.cloneNode(true);
    const badge = item.querySelector('.popup__list-item');
    badge.textContent = user.name;
    badge.title = user.name;
    likesList.append(item);
  });
}

function handleCardInfo(cardInfo) {
  renderCardInfo(cardInfo);
  openModalWindow(infoPopup);
}

function buildCard(data) {
  return createCardElement(data, userId, {
    changeLike,
    removeCard,
    preview: handlePreviewPicture,
    showInfo: handleCardInfo,
  });
}

function handleEditProfile() {
  profileName.value = profileTitle.textContent;
  profileAbout.value = profileDescription.textContent;
  clearValidation(editForm, validationSettings);
  openModalWindow(editPopup);
}

function handleEditAvatar() {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  openModalWindow(avatarPopup);
}

function handleAddCard() {
  newForm.reset();
  updateCounter();
  clearValidation(newForm, validationSettings);
  openModalWindow(newPopup);
}

function renderLoading(button, isLoading, actionText, loadingText) {
  button.textContent = isLoading ? loadingText : actionText;
}

function handleProfileSubmit(event) {
  event.preventDefault();
  renderLoading(editSubmitButton, true, 'Сохранить', 'Сохранение...');

  updateProfile({ name: profileName.value, about: profileAbout.value })
    .then((user) => {
      renderProfile(user);
      closeModalWindow(editPopup);
    })
    .catch(reportError)
    .finally(() => {
      renderLoading(editSubmitButton, false, 'Сохранить', 'Сохранение...');
    });
}

function handleAvatarSubmit(event) {
  event.preventDefault();
  renderLoading(avatarSubmitButton, true, 'Сохранить', 'Сохранение...');

  updateAvatar(avatarLink.value)
    .then((user) => {
      renderProfile(user);
      avatarForm.reset();
      clearValidation(avatarForm, validationSettings);
      closeModalWindow(avatarPopup);
    })
    .catch(reportError)
    .finally(() => {
      renderLoading(avatarSubmitButton, false, 'Сохранить', 'Сохранение...');
    });
}

function handleCardSubmit(event) {
  event.preventDefault();
  if (!newForm.checkValidity() || newSubmitButton.disabled) return;
  renderLoading(newSubmitButton, true, 'Создать', 'Создание...');

  postCard({ name: placeName.value, link: placeLink.value })
    .then((card) => {
      places.prepend(buildCard(card));
      newForm.reset();
      updateCounter();
      clearValidation(newForm, validationSettings);
      closeModalWindow(newPopup);
    })
    .catch(reportError)
    .finally(() => {
      renderLoading(newSubmitButton, false, 'Создать', 'Создание...');
    });
}

editButton.addEventListener('click', handleEditProfile);
profileAvatar.addEventListener('click', handleEditAvatar);
profileAvatar.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    handleEditAvatar();
  }
});
addButton.addEventListener('click', handleAddCard);
editForm.addEventListener('submit', handleProfileSubmit);
avatarForm.addEventListener('submit', handleAvatarSubmit);
newForm.addEventListener('submit', handleCardSubmit);

popups.forEach(setCloseModalWindowEventListeners);
enableValidation(validationSettings);

Promise.all([getUserInfo(), getCardList()])
  .then(([user, cards]) => {
    userId = user._id;
    renderProfile(user);
    cards.forEach((card) => places.append(buildCard(card)));
  })
  .catch(reportError);
