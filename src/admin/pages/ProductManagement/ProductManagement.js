import React, { useState, useEffect } from "react";
import { Typography, Button, Snackbar, Alert, TextField, MenuItem } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import API from "../../../services/api";
import ProductFormModal from "./ProductFormModal";
import VariantFormModal from "./VariantFormModal";

export default function ProductManagement() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [openProductModal, setOpenProductModal] = useState(false);
  const [openVariantModal, setOpenVariantModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [editVariant, setEditVariant] = useState(null);
  const [snack, setSnack] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) fetchProducts();
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedProduct) fetchVariants();
  }, [selectedProduct]);

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
      if (res.data.length) setSelectedCategory(res.data[0].id);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products", { params: { category_id: selectedCategory } });
      setProducts(res.data);
      setSelectedProduct(null);
      setVariants([]);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchVariants = async () => {
    try {
      const res = await API.get("/variants", { params: { product_id: selectedProduct.id } });
      setVariants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      setMessage("Product deleted");
      setSnack(true);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteVariant = async (id) => {
    if (!window.confirm("Delete this variant?")) return;
    try {
      await API.delete(`/variants/${id}`);
      setMessage("Variant deleted");
      setSnack(true);
      fetchVariants();
    } catch (err) {
      console.error(err);
    }
  };

  const productColumns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Product Name", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      width: 250,
      renderCell: (params) => (
        <>
          <Button size="small" onClick={() => { setEditProduct(params.row); setOpenProductModal(true); }}>Edit</Button>
          <Button size="small" color="error" onClick={() => handleDeleteProduct(params.row.id)}>Delete</Button>
          <Button size="small" onClick={() => setSelectedProduct(params.row)}>Variants</Button>
        </>
      )
    }
  ];

  const variantColumns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "variant_name", headerName: "Variant", flex: 1 },
    { field: "price", headerName: "Price", width: 100 },
    { field: "stock", headerName: "Stock", width: 100 },
    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      renderCell: (params) => (
        <>
          <Button size="small" onClick={() => { setEditVariant(params.row); setOpenVariantModal(true); }}>Edit</Button>
          <Button size="small" color="error" onClick={() => handleDeleteVariant(params.row.id)}>Delete</Button>
        </>
      )
    }
  ];

  return (
    <div>
      <Typography variant="h4" gutterBottom>Product Management</Typography>

      <TextField
        select
        label="Select Category"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ marginBottom: 20, minWidth: 200 }}
      >
        {categories.map(cat => <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>)}
      </TextField>

      <Button variant="contained" color="primary" style={{ marginLeft: 10 }} onClick={() => { setEditProduct(null); setOpenProductModal(true); }}>
        Add Product
      </Button>

      <div style={{ height: 300, marginTop: 10 }}>
        <DataGrid rows={products} columns={productColumns} pageSize={5} />
      </div>

      {selectedProduct && (
        <>
          <Typography variant="h5" style={{ marginTop: 20 }}>Variants of {selectedProduct.name}</Typography>
          <Button variant="contained" color="primary" style={{ marginBottom: 10 }} onClick={() => { setEditVariant(null); setOpenVariantModal(true); }}>
            Add Variant
          </Button>
          <div style={{ height: 300 }}>
            <DataGrid rows={variants} columns={variantColumns} pageSize={5} />
          </div>
        </>
      )}

      <ProductFormModal open={openProductModal} setOpen={setOpenProductModal} categoryId={selectedCategory} fetchProducts={fetchProducts} editData={editProduct} />
      <VariantFormModal open={openVariantModal} setOpen={setOpenVariantModal} productId={selectedProduct?.id} fetchVariants={fetchVariants} editData={editVariant} />

      <Snackbar open={snack} autoHideDuration={3000} onClose={() => setSnack(false)}>
        <Alert severity="success">{message}</Alert>
      </Snackbar>
    </div>
  );
}