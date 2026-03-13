import React from "react";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Sidebar() {

const location = useLocation();

const menu = [
{ name: "Dashboard", path: "/admin/dashboard", icon: <DashboardIcon/> },
{ name: "Categories", path: "/admin/categories", icon: <CategoryIcon/> },
{ name: "Products", path: "/admin/products", icon: <InventoryIcon/> },
{ name: "Customers", path: "/admin/customers", icon: <PeopleIcon/> },
{ name: "Orders", path: "/admin/orders", icon: <ShoppingCartIcon/> },
];

return (

<div style={{
width:"240px",
background:"#1e293b",
color:"#fff",
height:"100vh",
padding:"20px"
}}>

<h4 style={{marginBottom:"30px"}}>MK Metal</h4>

<ul style={{listStyle:"none",padding:0}}>

{menu.map((item,index)=>{

const active = location.pathname === item.path;

return(

<li key={index} style={{marginBottom:"15px"}}>

<Link
to={item.path}
style={{
display:"flex",
alignItems:"center",
gap:"10px",
padding:"10px",
borderRadius:"6px",
textDecoration:"none",
color:"#fff",
background: active ? "#334155" : "transparent"
}}
>

{item.icon}

{item.name}

</Link>

</li>

)

})}

</ul>

</div>

);

}

export default Sidebar;