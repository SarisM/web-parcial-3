
import { Route, Routes } from "react-router-dom";
import { useSelector, useDispatch} from 'react-redux';
import "./App.css";
import { toggleUserType } from "./store/authSlice.tsx";
import type { RootState } from "./store/store.tsx";
import { Link } from "react-router-dom";
import ProductList from "./views/productList.tsx";
import {AddProduct} from "./views/AddProduct.tsx";
import {EditProduct} from "./views/EditProduct.tsx";
import Login from "./views/login.tsx";

function App () {
  const dispatch = useDispatch();
  const userType = useSelector((state: RootState) => state.auth.userType);

  const handleToggleUserType = () => {
    dispatch(toggleUserType());
  }
  
  return (
  <>
    <div>
      <button onClick={handleToggleUserType}>
        Switch to {userType === "costumer" ? "manager" : "costumer"} mode
      </button>
      <p>Current user type: {userType}</p>
    </div>
    <Link to="/ProductList"> go to Home</Link>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/ProductList" element={<ProductList />} />
      <Route path="/Add" element={<AddProduct />} />
      <Route path="/edit/:id" element={<EditProduct />} />

    </Routes>
  </>
  )
}

export default App;
