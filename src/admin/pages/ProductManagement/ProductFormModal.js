import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from "@mui/material";
import API from "../../../services/api";

export default function ProductFormModal({ open, setOpen, categoryId, fetchProducts, editData = null }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editData) setName(editData.name);
    else setName("");
  }, [editData]);

  const handleSubmit = async () => {
    if (!name) return alert("Product name is required");
    try {
      if (editData) {
        await API.put(`/products/${editData.id}`, { name, category_id: categoryId });
      } else {
        await API.post("/products", { name, category_id: categoryId });
      }
      setOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Error saving product");
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>{editData ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          margin="normal"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {editData ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}