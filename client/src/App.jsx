import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import About from './components/About/about';
import Home from './components/Home/home';
import NavBar from './components/navbar/navbar'
import Auth from './components/authentication/authentication';
function App() {

  return (

    <>
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/authentication" element={<Auth />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
