import { useDispatch } from "react-redux"
import ProductForm from "../components/form.tsx"
import { useNavigate } from "react-router-dom";
import { addProducts } from "../store/productSlice.tsx";

export const AddProduct = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const handleSubmit = (value: { title: string, price: number, category: string, description: string}) => {
        const newProduct = {
            id: Date.now(),
            title: value.title,
            price: value.price,
            category: value.category,
            description: value.description,
            isLocal: true
        }
        dispatch(addProducts(newProduct))
        navigate("/ProductList")
    } 

  return (
    <div>
        <h1>Create Product</h1>
        <ProductForm onSubmit={handleSubmit} />
    </div>
  )
}