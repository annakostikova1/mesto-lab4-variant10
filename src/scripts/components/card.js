const cardTemplate = document.querySelector('#card-template').content.querySelector('.card');

function renderLikes(likeButton, likeCounter, likes, userId) {
  const isLiked = likes.some((user) => user._id === userId);

  likeButton.classList.toggle('card__like-button_is-active', isLiked);
  likeButton.setAttribute('aria-pressed', String(isLiked));
  likeCounter.textContent = likes.length;
}

function handleLikeClick(likeButton, likeCounter, likes, cardId, userId, changeLike) {
  const isLiked = likes.some((user) => user._id === userId);

  likeButton.disabled = true;
  changeLike(cardId, isLiked)
    .then((updatedCard) => {
      likes.splice(0, likes.length, ...updatedCard.likes);
      renderLikes(likeButton, likeCounter, likes, userId);
    })
    .catch(console.error)
    .finally(() => {
      likeButton.disabled = false;
    });
}

function handleDeleteClick(cardElement, deleteButton, cardId, removeCard) {
  deleteButton.disabled = true;
  removeCard(cardId)
    .then(() => cardElement.remove())
    .catch(console.error)
    .finally(() => {
      deleteButton.disabled = false;
    });
}

export function createCardElement(data, userId, handlers) {
  const cardElement = cardTemplate.cloneNode(true);
  const cardImage = cardElement.querySelector('.card__image');
  const cardTitle = cardElement.querySelector('.card__title');
  const likeButton = cardElement.querySelector('.card__like-button');
  const likeCounter = cardElement.querySelector('.card__like-count');
  const deleteButton = cardElement.querySelector('.card__control-button_type_delete');
  const infoButton = cardElement.querySelector('.card__control-button_type_info');
  const { _id: cardId, name, link, createdAt, owner, likes } = data;

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  renderLikes(likeButton, likeCounter, likes, userId);
  likeButton.addEventListener('click', () =>
    handleLikeClick(likeButton, likeCounter, likes, cardId, userId, handlers.changeLike)
  );

  if (owner._id === userId) {
    deleteButton.addEventListener('click', () =>
      handleDeleteClick(cardElement, deleteButton, cardId, handlers.removeCard)
    );
  } else {
    deleteButton.remove();
  }

  cardImage.addEventListener('click', () => handlers.preview({ name, link }));
  const ownerName = owner.name;
  infoButton.addEventListener('click', () =>
    handlers.showInfo({ name, createdAt, ownerName, likes })
  );

  return cardElement;
}
