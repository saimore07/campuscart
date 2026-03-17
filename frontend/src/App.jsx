import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Navigation from './components/Navbar';
import EditProduct from './pages/EditProduct';
import Splash from './pages/Splash';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AddProduct from './pages/AddProduct';
import ProductDetails from './pages/ProductDetails';
import BuyProduct from './pages/BuyProduct';
import MyProducts from './pages/MyProducts';
import Wishlist from './pages/Wishlist';
import MyProfile from './pages/MyProfile';

import PrivateRoute from './components/PrivateRoute';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          <Route path="/" element={<Splash />} />

          <Route
            path="/home"
            element={
              <>
                <Navigation />
                <Home />
              </>
            }
          />

          <Route
            path="/login"
            element={
              <>
                <Navigation />
                <Login />
              </>
            }
          />

          <Route
            path="/register"
            element={
              <>
                <Navigation />
                <Register />
              </>
            }
          />

          <Route
            path="/product/:id"
            element={
              <>
                <Navigation />
                <ProductDetails />
              </>
            }
          />

          <Route element={<PrivateRoute />}>

            <Route
              path="/edit-product/:id"
              element={
                <>
                  <Navigation />
                  <EditProduct />
                </>
              }
            />

            <Route
              path="/buy/:id"
              element={
                <>
                  <Navigation />
                  <BuyProduct />
                </>
              }
            />

            <Route
              path="/wishlist"
              element={
                <>
                  <Navigation />
                  <Wishlist />
                </>
              }
            />

            <Route
              path="/add-product"
              element={
                <>
                  <Navigation />
                  <AddProduct />
                </>
              }
            />

            <Route
              path="/my-products"
              element={
                <>
                  <Navigation />
                  <MyProducts />
                </>
              }
            />

            <Route
              path="/myprofile"
              element={
                <>
                  <Navigation />
                  <MyProfile />
                </>
              }
            />

          </Route>



        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;