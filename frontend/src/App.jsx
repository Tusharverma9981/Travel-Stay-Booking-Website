import { useState } from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function App() {
  const [count, setCount] = useState(0)

  return (<>
    <Navbar />
    <BrowserRouter>
    <Routes>
      <Route path="/"  element={<Home/>} />
      <Route path="/listings/:id" element={<ListingDetails />} />

    </Routes>
    </BrowserRouter>
    <Footer/>
 </> )
}

export default App
