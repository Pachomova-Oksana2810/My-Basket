import {useState} from "react";
import Cart from "./Cart.jsx";

const AddProduct = () => {
   const [newProduct, setNewProduct] = useState("");
   const [products, setProducts] = useState([]);

   const addProduct = () => {
       const name = newProduct.trim();
       if (!name) return;
       setProducts(prev =>[...prev, name]);
       setNewProduct("");
   }
   const deleteProduct = (index) => {
       setProducts(prev => prev.filter((_, i) => i !==index));
   }
   const updateProduct = (index, newName) => {
       const name = newName.trim();
       if (!name) return;
       setProducts(prev => prev.map((p, i) => (i === index ? name : p)));
   };
   return (
        <div>
            <label> 📝 New Product:
                <input
                type={"text"}
                placeholder={"Enter product"}
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value)}
                onKeyDown={(e) => {if (e.key ==="Enter") addProduct();}}/>
            </label>
            <button type="button" onClick={addProduct}>🛒ADD Product</button>
            <ul>
                {products.map((p, index) => (
                    <Cart
                    key = {index}
                    productName = {p}
                    deleteProduct = {deleteProduct}
                    updateProduct = {updateProduct}
                    index = {index}/>

                ))}
            </ul>
        </div>

    )
}
export default AddProduct;
