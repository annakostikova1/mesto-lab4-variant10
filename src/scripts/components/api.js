const config = {
  baseUrl: 'https://mesto.nomoreparties.co/v1/apf-cohort-203',
  headers: {
    authorization: import.meta.env.VITE_API_TOKEN,
    'Content-Type': 'application/json',
  },
};

function getResponseData(res) {
  return res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`));
}

function request(path, method = 'GET', data) {
  const options = { method, headers: config.headers };
  if (data !== undefined) {
    options.body = JSON.stringify(data);
  }
  return fetch(config.baseUrl + path, options).then(getResponseData);
}

export function getUserInfo() {
  return request('/users/me');
}

export function getCardList() {
  return request('/cards');
}

export function updateProfile(data) {
  return request('/users/me', 'PATCH', data);
}

export function updateAvatar(avatar) {
  return request('/users/me/avatar', 'PATCH', { avatar });
}

export function postCard(data) {
  return request('/cards', 'POST', data);
}

export function removeCard(id) {
  return request('/cards/' + id, 'DELETE');
}

export function putLike(id) {
  return request('/cards/likes/' + id, 'PUT');
}

export function removeLike(id) {
  return request('/cards/likes/' + id, 'DELETE');
}

