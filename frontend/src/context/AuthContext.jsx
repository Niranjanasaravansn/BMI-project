import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // SIGNUP
  const signup = async (name, email, password) => {
    try {

      const res = await axios.post(
        "http://localhost:5000/api/register",
        {
          username: name,
          email: email,
          password: password
        }
      );

      return {
        success: true,
        message: res.data.message
      };

    } catch (error) {

      return {
        success: false,
        message: error.response?.data?.error || "Signup failed"
      };

    }
  };

  // LOGIN
  const login = async (email, password) => {
    try {

      const res = await axios.post(
        "http://localhost:5000/api/login",
        {
          email: email,
          password: password
        }
      );

      const token = res.data.token;
      const userData = res.data.user;

      // store token
      localStorage.setItem("token", token);

      // store user
      localStorage.setItem("currentUser", JSON.stringify(userData));

      setUser(userData);

      return {
        success: true,
        message: "Login successful"
      };

    } catch (error) {

      return {
        success: false,
        message: error.response?.data?.error || "Login failed"
      };

    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
  };

  const value = {
    user,
    signup,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};