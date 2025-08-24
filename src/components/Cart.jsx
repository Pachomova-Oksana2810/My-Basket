import {useEffect, useState} from "react";

const Cart = ({index, productName,updateProduct, deleteProduct} ) =>{

    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(productName);

    useEffect(() =>{
        setEditedName(productName);
    }, [productName]);

    const handleSave = () => {
        updateProduct(index, editedName);
        setIsEditing(false);
    }
    const handleCancel = () => {
        setEditedName(productName);
        setIsEditing(false);
    }
    return(
        <li>
            {isEditing ? (
            <>
            <input type={"text"}
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
            }}
            autoFocus
            />
            <button type="button" onClick={handleSave}> ✅ </button>
            <button type="button" onClick={() => setIsEditing(false)}>❎   </button>
            </>
                ) :(
               <>
            <h2>{productName}</h2>
            <button onClick={()=> setIsEditing(true)}>✏️</button>
            <button onClick={() => deleteProduct(index)}> 🗑️ </button>
               </>
                )}
        </li>
    );
};
export default Cart;