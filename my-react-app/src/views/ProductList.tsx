
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProducts, setProducts} from "../store/productSlice.tsx";
import type { Product } from "../types/types";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard.tsx";
import type { AppDispatch, RootState } from "../store/store";
import getAllProducts from "../utils/fetch.tsx";

const ProductsList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userType = useSelector((state: RootState) => state.auth.userType);
  const products = useSelector((state: RootState) => state.product.products);
  const isManager = userType === "costumer";

  useEffect(() => {
    if (products.length === 0) {
    //   setLoading(true);

      getAllProducts()
        .then((products) => {
          const mapped: Product[] = products.map((product: Product) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image,
            isLocal: false,
          }));

          dispatch(setProducts(mapped));
        })
        .catch(() => setError("Error al cargar personajes"))
        .finally(() => setLoading(false));
    }
  }, [dispatch, products.length]);



  return (
    <>
    {isManager ? (
<div >
      <h1>Productos</h1>
      {products && (
        <div>
          <button onClick={() => navigate("/create")}>Crear personaje</button>
        </div>
      )}

      {loading && <p>Cargando...</p>}
      {error && <p >{error}</p>}

      <div
       
      >
        {products.map((product: Product) => (
          <ProductCard
            key={product.id}
            product={product}
            isManager={isManager}
            onEdit={() => navigate(`/edit/${product.id}`)}
            onDelete={() => dispatch(deleteProducts(product.id))}
          />
        ))}
      </div>
    </div>
    ) : (
        <div >
      <h1>Productos</h1>
      {products && (
        <div>
          <button onClick={() => navigate("/create")}>Crear personaje</button>
        </div>
      )}

      {loading && <p>Cargando...</p>}
      {error && <p >{error}</p>}

      <div
       
      >
        {products.map((product: Product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => dispatch(addToCart(product))}
            isManager={isManager}
            onEdit={() => navigate(`/edit/${product.id}`)}
            onDelete={() => dispatch(deleteProducts(product.id))}
          />
        ))}
      </div>
    </div>
        
    )}

    
    

    </>
    
  );
};

export default ProductsList;
