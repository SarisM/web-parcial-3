import { useDispatch, useSelector } from "react-redux";
import ProductForm from "../components/form"
import { useNavigate, useParams } from "react-router-dom";
import type { RootState } from "../store/store.ts";
import { editProducts } from "../store/productSlice.tsx";
import type { Product } from "../types/types";

export const EditProduct = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { id } = useParams<{ id: string}>();

    const product = useSelector((state: RootState) => state.product.products.find((product: Product) => product.id === Number(id)))

    if(!product){
        return <div>product not found</div>
    }

    const handleSubmit = (values:{title: string, price: number, category: string, description: string}) => {
        const updated: Product = {
            ...product,
            ...values,
        }

        dispatch(editProducts(updated))
        navigate("/ProductList")
    }

  return (
    <div>
        <h1>Edit Product</h1>
        <ProductForm initialValues={product} onSubmit={handleSubmit} />
    </div>
  )
}