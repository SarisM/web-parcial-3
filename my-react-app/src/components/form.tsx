import { useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../types/types";

interface ProductFormProps {
    initialValues?: Partial<Product>;
    onSubmit: (values: { title: string, price: number, category: string, description: string }) => void
}

const ProductForm: React.FC<ProductFormProps> = ({ initialValues, onSubmit }) => {
    const [title, setTitle] = useState(initialValues?.title || '');
    const [price, setPrice] = useState(initialValues?.price || 0);
    const [category, setCategory] = useState(initialValues?.category || '');
    const [description, setDescription] = useState(initialValues?.description || '');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit({ title, price, category, description });
    }
    

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title:</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div>
                <label>Price:</label>
                <input type="text" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
            </div>
            <div>
                <label>Category:</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
            </div>
            <div>
                <label>Description:</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>
            <button type="submit">Submit</button>
        </form>
    )
    
}

export default ProductForm;

