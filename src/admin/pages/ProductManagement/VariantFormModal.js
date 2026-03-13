import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from "@mui/material";
import API from "../../../services/api";

export default function VariantFormModal({ open, setOpen, productId, fetchVariants, editData = null }) {
  const [variantName, setVariantName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (editData) {
      setVariantName(editData.variant_name);
      setPrice(editData.price);
      setStock(editData.stock);
    } else {
      setVariantName("");
      setPrice("");
      setStock("");
    }
  }, [editData]);

  const handleSubmit = async () => {
    if (!variantName) return alert("Variant name is required");
    try {
      const payload = { variant_name: variantName, price, stock, product_id: productId };
      if (editData) {
        await API.put(`/variants/${editData.id}`, payload);
      } else {
        await API.post("/variants", payload);
      }
      setOpen(false);
      fetchVariants();
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Error saving variant");
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>{editData ? "Edit Variant" : "Add Variant"}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Variant Name"
          value={variantName}
          onChange={(e) => setVariantName(e.target.value)}
          margin="normal"
        />
        <TextField
          fullWidth
          type="number"
          label="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          margin="normal"
        />
        <TextField
          fullWidth
          type="number"
          label="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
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