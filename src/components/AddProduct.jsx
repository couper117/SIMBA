import { useState } from "react";

const AddProduct = ({ token }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: 0,
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("stock", formData.stock);
    if (image) data.append("image", image);

    try {
      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add product");
      }

      setMessage({ type: "success", text: "Product added successfully!" });
      setFormData({ name: "", price: "", category: "", description: "", stock: 0 });
      setImage(null);
      // Reset file input manually if needed
      e.target.reset();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <h2>Add New Product (Admin)</h2>
      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
      <form onSubmit={handleSubmit}>
        <div className="fg">
          <label className="fl">Product Name</label>
          <input name="name" className="fi" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="fg">
          <label className="fl">Price</label>
          <input name="price" type="number" className="fi" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="fg">
          <label className="fl">Category</label>
          <input name="category" className="fi" value={formData.category} onChange={handleChange} required />
        </div>
        <div className="fg">
          <label className="fl">Description</label>
          <textarea name="description" className="fi" value={formData.description} onChange={handleChange}></textarea>
        </div>
        <div className="fg">
          <label className="fl">Stock</label>
          <input name="stock" type="number" className="fi" value={formData.stock} onChange={handleChange} />
        </div>
        <div className="fg">
          <label className="fl">Product Image</label>
          <input type="file" className="fi" onChange={handleImageChange} accept="image/*" required />
        </div>
        <button type="submit" className="btn btn-red btn-block" disabled={loading}>
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
