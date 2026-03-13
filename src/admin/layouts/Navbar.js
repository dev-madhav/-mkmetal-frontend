import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

const navigate = useNavigate();

const handleLogout = () => {

localStorage.removeItem("token");

navigate("/admin");

};

return (

<nav className="navbar navbar-light bg-light shadow-sm px-3">

<span className="navbar-brand fw-bold">
Kansara Metal Admin
</span>

<div>

<button
className="btn btn-outline-danger btn-sm"
onClick={handleLogout}
>

Logout

</button>

</div>

</nav>

);

}

export default Navbar;