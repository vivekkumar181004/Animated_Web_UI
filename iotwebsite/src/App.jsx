import React from 'react';
import Home from './Home';
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ContactUs from './components/Contact/Contact';

const App = () => {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/ContactUs' element={<ContactUs />} />
 
    </Routes>
  </BrowserRouter>
</div>
  );
}

export default App;

