import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../admin/pages/Login";
import Dashboard from "../admin/pages/Dashboard";
import Home from "../frontend/pages/Home";

import AdminLayout from "../admin/layouts/AdminLayout";
import PrivateRoute from "./PrivateRoute";
import Categories from "../admin/pages/Categories";
import Customers from "../admin/pages/Customers";
import Orders from "../admin/pages/Orders";
import ProductManagement from "../admin/pages/ProductManagement/ProductManagement";

export default function AppRouter(){

return(

<BrowserRouter>

<Routes>

{/* Frontend */}

<Route path="/" element={<Home/>} />

{/* Admin Login */}

<Route path="/admin" element={<Login/>} />

<Route path="/admin/categories" element={<AdminLayout><Categories/></AdminLayout>} />

<Route path="/admin/products" element={<AdminLayout><ProductManagement/></AdminLayout>} />

<Route path="/admin/customers" element={<AdminLayout><Customers/></AdminLayout>} />

<Route path="/admin/orders" element={<AdminLayout><Orders/></AdminLayout>} />

{/* Protected Admin */}

<Route
path="/admin/dashboard"
element={
<PrivateRoute>
<AdminLayout>
<Dashboard/>
</AdminLayout>
</PrivateRoute>
}
/>

</Routes>

</BrowserRouter>

);

}