import React,{useState,useEffect} from "react";
import API from "../../services/api";

import {
Button,
Typography,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
TextField,
Snackbar,
Alert
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

function Categories(){

const [categories,setCategories] = useState([]);
const [open,setOpen] = useState(false);
const [name,setName] = useState("");
const [editId,setEditId] = useState(null);
const [snack,setSnack] = useState(false);
const [message,setMessage] = useState("");

useEffect(()=>{
fetchCategories();
},[]);

const fetchCategories = async()=>{
const res = await API.get("/categories");
setCategories(res.data);
};

const handleOpen = ()=>{
setName("");
setEditId(null);
setOpen(true);
};

const handleEdit = (row)=>{
setName(row.name);
setEditId(row.id);
setOpen(true);
};

const handleClose = ()=>{
setOpen(false);
};

const handleSubmit = async()=>{

if(!name){
alert("Category name required");
return;
}

if(editId){
await API.put(`/categories/${editId}`,{name});
setMessage("Category updated");
}else{
await API.post("/categories",{name});
setMessage("Category added");
}

setSnack(true);
setOpen(false);

fetchCategories();

};

const handleDelete = async(id)=>{

if(window.confirm("Delete this category?")){

await API.delete(`/categories/${id}`);

setMessage("Category deleted");

setSnack(true);

fetchCategories();

}

};

const columns = [
{ field:"id", headerName:"ID", width:70 },
{ field:"name", headerName:"Category Name", flex:1 },
{
field:"actions",
headerName:"Actions",
width:200,
renderCell:(params)=>(
<>
<Button
size="small"
variant="outlined"
onClick={()=>handleEdit(params.row)}
>
Edit
</Button>

<Button
size="small"
color="error"
style={{marginLeft:"10px"}}
onClick={()=>handleDelete(params.row.id)}
>
Delete
</Button>
</>
)
}
];

return(

<div>

<Typography variant="h4" gutterBottom>
Category Management
</Typography>

<Button
variant="contained"
color="primary"
style={{marginBottom:"20px"}}
onClick={handleOpen}
>
Add Category
</Button>

<div style={{height:400,width:"100%"}}>

<DataGrid
rows={categories}
columns={columns}
pageSize={5}
/>

</div>

{/* Modal */}

<Dialog open={open} onClose={handleClose}>

<DialogTitle>
{editId ? "Edit Category" : "Add Category"}
</DialogTitle>

<DialogContent>

<TextField
label="Category Name"
fullWidth
margin="normal"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

</DialogContent>

<DialogActions>

<Button onClick={handleClose}>
Cancel
</Button>

<Button
variant="contained"
onClick={handleSubmit}
>
{editId ? "Update" : "Save"}
</Button>

</DialogActions>

</Dialog>

{/* Snackbar */}

<Snackbar
open={snack}
autoHideDuration={3000}
onClose={()=>setSnack(false)}
>

<Alert severity="success">
{message}
</Alert>

</Snackbar>

</div>

);

}

export default Categories;