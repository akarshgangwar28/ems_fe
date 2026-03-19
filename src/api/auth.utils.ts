// Simple auth utility for demo purposes
export function isAuthenticated() {
  // Example: check for a token in localStorage
  return Boolean(localStorage.getItem("token"));
}
