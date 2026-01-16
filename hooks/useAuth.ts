export const useAuth = () => {
  const user = null; // replace later with real auth

  const logout = () => {
    console.log("Logged out");
  };

  return { user, logout };
};
