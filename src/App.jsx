import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import ConfirmationPage from "./Components/Pages/ConfirmationPage"
import ForgotPasswordPage from "./Components/Pages/ForgotPage"
import LoginPage from "./Components/Pages/LoginPage"
import NewPasswordPage from "./Components/Pages/NewPasswordPage"
import SignupPage from "./Components/Pages/SignUpPage"
import HomePage from "./Components/Pages/Homepage"
import './Styles/global.scss'
import ShopPage from "./Components/Pages/ShopPage"
import ProductPage from "./Components/Pages/ProductPage"
import CartPage from "./Components/Pages/CartPage"
import WishlistPage from "./Components/Pages/WishlistPage"


function App() {
 
  return (
    <div>
       <BrowserRouter>
     
      <Routes>
         <Route path='/' element={<Navigate to="/login" />} />
        <Route path='/login' element={<LoginPage/>}></Route>
        <Route path="/forgot" element={<ForgotPasswordPage/>}></Route>
        <Route path='/confirm' element={ <ConfirmationPage/>}></Route>
        <Route path='/newpswd' element={ <NewPasswordPage/>}></Route>
        <Route path='/signup' element={ <SignupPage/>}></Route>
        <Route path='/home' element={ <HomePage/>}></Route>
        <Route path='/shop' element={ <ShopPage/>}></Route>
        <Route path='/product' element={ <ProductPage/>}></Route>
        <Route path='/cart' element={ <CartPage/>}></Route>
        <Route path='/wishlist' element={ <WishlistPage/>}></Route>




        


      </Routes> 
   
      </BrowserRouter>
      
    </div>
  )
}

export default App
