import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Account from './pages/Account'
import Order from './pages/Order'
import Faq from './pages/Faq'
import Shop from './pages/Shop'
import About from './pages/About'
import Test from './Components/Test'
import BlogCards from './Components/BlogCards'
import Cart from './Components/Cart'
import Wishlist from './Components/Wishlist'
import SalerLogin from './pages/SalerLogin'
import Contact from './pages/Contact'
import LoginPage from './pages/LoginPage'
import CreateAccount from './pages/CreateAccount'
import BlogDetails from './pages/BlogDetails'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import Refund from './pages/Refund'
import Compare from './pages/Compare'
import Payment from './Components/Payment'



const App = () => {
  return (
    <>
  <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/account' element={<Account />}></Route>
    <Route path='/order' element={<Order />}></Route>
    <Route path='/faq' element={<Faq />}></Route>
    <Route path='/shop' element={<Shop />}></Route>
    <Route path='/about' element={<About />}></Route>
    <Route path='/test' element={<Test />}></Route>
    <Route path='/blog' element={<BlogCards />}></Route>
    <Route path='/cart' element={<Cart />}></Route>
    <Route path='/wishlist' element={<Wishlist />}></Route>
    <Route path='/SalerLogin' element={<SalerLogin />}></Route>
    <Route path='/contact' element={<Contact />}></Route>
    <Route path='/login' element={<LoginPage />}></Route>
    <Route path='/create-account' element={<CreateAccount />}></Route>
    <Route path='/blog-details' element={<BlogDetails />}></Route>
    <Route path='/privacy-policy' element={<PrivacyPolicy />}></Route>
    <Route path='/terms-conditins' element={<Terms />}></Route>
    <Route path='/refund' element={<Refund />}></Route>
    <Route path='/compare' element={<Compare />}></Route>
    <Route path='/payment' element={<Payment />}></Route>
    
    </Routes>
  </BrowserRouter>

    </>
  )
}

export default App