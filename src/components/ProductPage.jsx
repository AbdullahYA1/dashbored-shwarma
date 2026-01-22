import { productsData } from "../data/data";
import { useState } from "react";
import ProductModal from "./ProductModal";

function ProductPage() {
  const [products, setProducts] = useState(productsData);
  const [formData, setFormData] = useState({
    name: "",
    catagory: "",
    price: "",
    stock: "",
    active: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
const handleSubmit = (e) => {
e.preventDefault();

if(editingProduct){
  setProducts(
    products.map((item) => item.id === editingProduct.id ? {
      ...item,
      name:formData.name,
      catagory:formData.catagory,
      price:formData.price,
      stock:formData.stock,
      active:formData.stock>0 ,
    } : item

  ) 
  )
}else {
    const newProduct = {
      id: products.length+1,
      name:formData.name,
      catagory:formData.catagory,
      price:formData.price,
      stock:formData.stock,
      active:formData.stock>0 ,
    };
    setProducts([...products,newProduct])
  }
  CloseForm();
};
  const deleteProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({ name: "", catagory: "", price: "", stock: "", active: "" });
    setShowForm(true);
  };
  const openEditForm = (product) => {
    setEditingProduct(product.id);
    setFormData({
      name: product.name,
      catagory: product.catagory,
      price: product.price,
      stock: product.stock,
      active: product.active,
    });
    setShowForm(true);
  };
  const CloseForm = () => {
    setEditingProduct(false);
    setFormData({ name: "", catagory: "", price: "", stock: "", active: "" });
    setShowForm(false);
  };

  return (
    <>
      <ProductModal 
    showForm ={showForm}
    editingProduct ={editingProduct}
    formData ={formData}
    handleInputChange ={handleInputChange}
    handleSubmit={handleSubmit}
    CloseForm ={CloseForm}
      />

      <div className="page-header">
        <h3>Product Table</h3>
        <button onClick={openAddForm} className="btn-add">
          Add Product +
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Products</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Status</th>
            <th>Images</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.catagory}</td>
              <td>{item.price}</td>
              <td>{item.stock}</td>
              <td>
                <span
                  className={item.active ? "badge active" : "badge inactive"}
                >
                  {item.active ? "active" : "Out Of Stock"}
                </span>
              </td>
              <td>
                <img
                  src={item.Image}
                  alt={item.name}
                  style={{ width: "50px", height: "50px", objectFit: "cover" }}
                />
              </td>
              <td>
                <button className="btn-edit" onClick={() => openEditForm(item)}>
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(item.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ProductPage;
