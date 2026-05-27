const loginBtn = document.getElementById('loginBtn');
const authModal = document.getElementById('authModal');
const closeAuth = document.getElementById('closeAuth');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const switchAuthText = document.getElementById('switchAuthText');
const switchAuth = document.getElementById('switchAuth');
const nameField = document.getElementById('nameField');
const emailField = document.getElementById('emailField');
const passwordField = document.getElementById('passwordField');

let isLogin = true;
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');

const apiBase = '/api';

const updateUserState = () => {
  if (currentUser) {
    loginBtn.textContent = `Logged in as ${currentUser.user.name}`;
  } else {
    loginBtn.textContent = 'Login / Register';
  }
};

const toggleAuthMode = () => {
  isLogin = !isLogin;
  authTitle.textContent = isLogin ? 'Login' : 'Register';
  switchAuth.textContent = isLogin ? 'Register' : 'Login';
  nameField.classList.toggle('hidden', isLogin);
};

const showAuth = () => authModal.classList.remove('hidden');
const hideAuth = () => authModal.classList.add('hidden');

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

const loginOrRegister = async (event) => {
  event.preventDefault();
  const endpoint = isLogin ? 'login' : 'register';
  const payload = {
    email: emailField.value,
    password: passwordField.value,
  };
  if (!isLogin) payload.name = nameField.value;

  try {
    const response = await fetch(`${apiBase}/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await handleResponse(response);
    currentUser = data;
    localStorage.setItem('user', JSON.stringify(data));
    updateUserState();
    hideAuth();
  } catch (error) {
    alert(error.message);
  }
};

loginBtn.addEventListener('click', showAuth);
closeAuth.addEventListener('click', hideAuth);
switchAuth.addEventListener('click', toggleAuthMode);
authForm.addEventListener('submit', loginOrRegister);

updateUserState();
