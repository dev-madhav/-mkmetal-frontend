import React, { useState, useEffect } from "react";
import { TextField, Button, Container, Paper, Typography } from "@mui/material";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");

/* Redirect if already logged in */
useEffect(()=>{

const token = localStorage.getItem("token");

if(token){
navigate("/admin/dashboard");
}

},[navigate]);

const handleSubmit = async (e) => {

e.preventDefault();

setError("");

try{

const res = await API.post("/login",{
email,
password
});

localStorage.setItem("token",res.data.token);

navigate("/admin/dashboard");

}catch(err){

setError("Invalid login credentials");

}

};

return(

<Container maxWidth="sm">

<Paper elevation={3} style={{padding:"30px",marginTop:"120px"}}>

<Typography variant="h5" align="center" gutterBottom>
Admin Login
</Typography>

<form onSubmit={handleSubmit}>

<TextField
label="Email"
fullWidth
margin="normal"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<TextField
label="Password"
type="password"
fullWidth
margin="normal"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

{error && (
<Typography color="error" style={{marginTop:"10px"}}>
{error}
</Typography>
)}

<Button
type="submit"
variant="contained"
color="primary"
fullWidth
style={{marginTop:"20px"}}
>

Login

</Button>

</form>

</Paper>

</Container>

);

}