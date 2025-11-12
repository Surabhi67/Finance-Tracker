import React from 'react'

import {
  BrowserRouter as Router,
  Routes,
  Route, 
  Navigate,
} from "react-router-dom";

import Login from './pages/auth/login';
import Signup from "./pages/auth/signup";
import Expense from "./pages/dashboard/Expense";
import Home from "./pages/dashboard/Home";
import Income from "./pages/dashboard/Income";

const App = () => {
  return (
    <div >
      <Router>
        <Routes>
          <Route path="/" element={<Root />}/>
          <Route path="/login" exact element={<Login />}/>
          <Route path="/signup" exact element={<Signup />}/>
          <Route path="/home" exact element={<Home />}/>
          <Route path="/expense" exact element={<Expense />}/>
          <Route path="/income" exact element={<Income />}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return isAuthenticated ? (
    <Navigate to="/home" />
  ):(
    <Navigate to="/login" />
  );
}