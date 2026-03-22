import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '../pages/general/Home';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '../pages/auth/UserLogin';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';
import CreateFoodPartner from '../pages/foodpartner/CreateFoodPartner';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path='/'                  element={<Home />} />
        <Route path='/user/login'        element={<UserLogin />} />
        <Route path='/user/signup'       element={<UserRegister />} />
        <Route path='/foodpartner/login'  element={<FoodPartnerLogin />} />
        <Route path='/foodpartner/signup' element={<FoodPartnerRegister />} />
        <Route path='/food/add'          element={<CreateFoodPartner />} />  {/* ✅ fixed */}
        <Route path='/food/getall'       element={<h1>Get all food</h1>} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;