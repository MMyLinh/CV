import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from "react-router-dom";
import './App.css'
import "./index.css";
import TC from '../pages/tc.tsx';
import LoginForm from '../pages/Login.tsx';
import RegisterForm from '../pages/Register.tsx';
import Header from '../pages/TC/header.tsx';
import Footer from '../pages/TC/footer.tsx';
import Home from '../pages/TC/home.tsx';;



function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Home />
        <Footer />

        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
