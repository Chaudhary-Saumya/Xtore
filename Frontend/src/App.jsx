import React from 'react';
import Home from './Home';
import Contact from './Pages/Contact'
import { Routes, Route } from 'react-router-dom';
import About from './Pages/About';
import BlogPage from './Pages/BlogPage';
import BlogDetail from './Pages/BlogDetails';
import Service from './Pages/Services';
import FAQ from './Pages/FAQ';
import Support from './Pages/Support';
import Gallery from './Pages/Gallery';
import Products from './Pages/Products';
import ProductDetail from './Pages/ProductDetails';
import Wishlist from './Pages/Wishlist';
import Checkout from './Pages/Checkout';
import Orders from './Pages/Orders';

// Cart Provider
import { CartProvider } from './Context/CartContext';

// Admin Components
import AdminLogin from './Pages/Admin/AdminLogin';
import AdminRegister from './Pages/Admin/AdminRegister';
import AdminDashboard from './Components/Admin/AdminDashboard';
import ProtectedRouteWrapper from './Components/Admin/ProtectedRoute';
import AdminDashboardOverview from './Pages/Admin/AdminDashboardOverview';
import ProductManagement from './Pages/Admin/ProductManagement';
import AddProduct from './Pages/Admin/AddProduct';
import EditProduct from './Pages/Admin/EditProduct';
import BlogManagement from './Pages/Admin/BlogManagement';
import AddBlog from './Pages/Admin/AddBlog';
import EditBlog from './Pages/Admin/EditBlog';
import UserManagement from './Pages/Admin/UserManagement';
import OrdersManagement from './Pages/Admin/OrdersManagement';
import SettingsManagement from './Pages/Admin/SettingsManagement';
import Shop from './Pages/Shop';

const App = () => {
  return (
    <CartProvider>
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/blog' element={<BlogPage/>}/>
        <Route path='/blog/:slug' element={<BlogDetail/>}/>
        <Route path='/services' element={<Service/>}/>
        <Route path='/faq' element={<FAQ/>}/>
        <Route path='/support' element={<Support/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/best-sellers' element={<Shop/>}/>
        <Route path='/new-arrivals' element={<Shop/>}/>
        <Route path='/most-rated' element={<Shop/>}/>
        <Route path='/trending' element={<Shop/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/orders' element={<Orders/>}/>
        
        {/* Admin Routes */}
        <Route path='/admin/login' element={<AdminLogin />} />
        <Route path='/admin/register' element={<AdminRegister />} />
        
        {/* Protected Admin Routes */}
        <Route path='/admin/*' element={
          <ProtectedRouteWrapper>
            <AdminDashboard />
          </ProtectedRouteWrapper>
        }>
          <Route path='dashboard' element={<AdminDashboardOverview />} />
          <Route path='products' element={<ProductManagement />} />
          <Route path='products/add' element={<AddProduct />} />
          <Route path='products/edit/:id' element={<EditProduct />} />
          <Route path='blogs' element={<BlogManagement />} />
          <Route path='blogs/add' element={<AddBlog />} />
          <Route path='blogs/edit/:id' element={<EditBlog />} />
          <Route path='users' element={<UserManagement />} />
          <Route path='orders' element={<OrdersManagement />} />
          <Route path='settings' element={<SettingsManagement />} />
        </Route>
     </Routes>
    </CartProvider>
  );
};

export default App;
