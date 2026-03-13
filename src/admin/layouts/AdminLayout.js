import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function AdminLayout({children}){

return(

<div style={{display:"flex"}}>

<Sidebar/>

<div style={{flex:1}}>

<Navbar/>

<div style={{padding:"30px"}}>
{children}
</div>

</div>

</div>

);

}

export default AdminLayout;