export const storage = {
  saveEmail(email) {
    localStorage.setItem("rememberedEmail", email);
    localStorage.removeItem("savedEmail");
    localStorage.removeItem("savedPassword");
  },

  getEmail() {
    // Elimina las credenciales cifradas que guardaban versiones anteriores.
    localStorage.removeItem("savedEmail");
    localStorage.removeItem("savedPassword");
    return localStorage.getItem("rememberedEmail");
  },

  clearCredentials() {
    localStorage.removeItem("savedEmail");
    localStorage.removeItem("savedPassword");
    localStorage.removeItem("rememberedEmail");
  },
};
