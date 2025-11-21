import type { Product } from "../types/types";

interface  ProductCardProps{
    product: Product;
    isManager: boolean;
    onEdit: () => void;
    onDelete: () => void;
    onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isManager, onEdit, onDelete, onAddToCart }) => {
    return(
        <div>
            <h2>{product.title}</h2>
            <p>Price: {product.price}</p>
            <p>Description: {product.description}</p>
            <p>Category: {product.category}</p>
            <img src={product.image}/>
            <button onClick={onAddToCart}>AddToCart</button>
            {isManager && (
                <div>
                    <button onClick={onEdit}>Edit</button>
                    <button onClick={onDelete}>Delete</button>
                </div>
            )}
        </div>
    )
}

export default ProductCard;
