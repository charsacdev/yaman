/*
  Demo auth for the admin panel — client-side only, for design/review purposes.
  Not real security: a production build would verify credentials on a server.
*/

const ADMIN_CREDENTIALS_KEY = "canyaman_admin_credentials_v1";
const DEFAULT_ADMIN_CREDENTIALS = {
  username: "admin",
  password: "CanYaman2026!",
};

function getAdminCredentials() {
  try {
    const raw = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
    if (!raw) {
      localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(DEFAULT_ADMIN_CREDENTIALS));
      return { ...DEFAULT_ADMIN_CREDENTIALS };
    }
    return JSON.parse(raw);
  } catch (e) {
    return { ...DEFAULT_ADMIN_CREDENTIALS };
  }
}

function saveAdminCredentials(creds) {
  localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(creds));
}

function isAdminLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === "true";
}

function loginAdmin(username, password) {
  const creds = getAdminCredentials();
  if (username === creds.username && password === creds.password) {
    sessionStorage.setItem(AUTH_KEY, "true");
    return true;
  }
  return false;
}

function logoutAdmin() {
  sessionStorage.removeItem(AUTH_KEY);
  window.location.href = "login.html";
}

function requireAdminAuth() {
  if (!isAdminLoggedIn()) {
    window.location.href = "login.html";
  }
}
