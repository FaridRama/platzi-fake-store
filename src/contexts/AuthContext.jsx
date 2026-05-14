import { createContext } from "react";
import { useState, useContext, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  // kalau access_token gaada nilai isLogin NULL
  const [isLogin, setIsLogin] = useState(localStorage.getItem("access_token"));

  function checkLogin() {
    if (localStorage.getItem("access_token")) {
      setIsLogin(true);
    } 
  }
  
  function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setIsLogin(null);
  }

  return (
    // value : export state da}n func yang akan digunakan di file lain
    <AuthContext.Provider value={{ isLogin, checkLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
