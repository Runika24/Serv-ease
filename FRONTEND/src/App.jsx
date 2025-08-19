import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from "./Components/navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Services from "./Components/Services";
import AddService from './pages/admin/AddService';
import NotFound from './Components/NotFound';
import PrivateRoute from './Components/PrivateRoute';
import BookService from './Components/BookService';
import AdminDashboard from './Components/AdminDashboard';
import AdminRoute from './Components/AdminRoute';
import ServicesAdmin from './Components/ServicesAdmin';
import ServiceReview from './Components/ServiceReview';
import ServiceDetails from './Components/ServiceDetails';
import UserDashboard from './Components/UserDashboard';
import ManageServices from './Components/ManageServices';
import ServiceAnalytics from './Components/ServiceAnalytics';
// import AdminDashboardRoutes from './Components/Admin/AdminDashboardRoutes';
import UserProfile from './Components/UserProfile';
// import AllBookings from './Components/AllBookings';
import MyOrders from './pages/MyOrders';
// import ManageServices from './Components/ManageServices';
import { AuthProvider } from './context/AuthContext';
import RequireAuth from './Components/RequireAuth';
import ResetPassword from './pages/ResetPassword';
import ForgotPassword from './pages/ForgotPassword';
import AdminOverview from './Components/AdminOverview';
import { ToastContainer ,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AllBookings from './Components/AllBookings';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* 🌍 Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword/>}/>
          
          {/* 🛡️ Protected User Routes */}
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/myorders" element={<MyOrders />} />
            <Route path="/book/:id" element={<BookService />} />
            <Route path="/review/:serviceId" element={<ServiceReview />} />
            <Route path="/service/:id" element={<ServiceDetails />} />
          </Route>
          
          {/* 🧑‍💼 Admin Routes */}
          <Route element={<AdminRoute />}>
          <Route index element={<AdminOverview />} /> 
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/services-manage" element={<ManageServices />} />
            <Route path="/admin/bookings" element={<AllBookings />} />
            <Route path="/admin/analytics" element={<ServiceAnalytics />} />
            <Route path="/admin/add-service" element={<AddService />} />
          </Route>
          
          {/* 🚫 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={2500} />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;