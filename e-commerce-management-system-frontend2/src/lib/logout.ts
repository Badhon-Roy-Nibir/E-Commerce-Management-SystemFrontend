export const logout = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");

    // Remove other authentication-related data if stored.
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");

    window.location.replace("/login");
  }
};