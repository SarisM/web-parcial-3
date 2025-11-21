import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleUserType } from "../store/authSlice.ts";
import type { RootState } from "../store/store.ts";
import { useSelector } from "react-redux";


const Login = () => {
      const navigate = useNavigate();
      const dispatch = useDispatch();
      const userType = useSelector((state: RootState) => state.auth.userType);


       const handleToggleUserType = () => {
    dispatch(toggleUserType());
    navigate("/ProductList");
  }

  return (
    <>
          <h1>Bienvenido al Login</h1>
          <input type="text" />
    <div>
      <button onClick={handleToggleUserType}>
        Switch to {userType === "costumer" ? "manager" : "costumer"} mode
      </button>
      <p>Current user type: {userType}</p>
    </div>
    </>
  );
};

export default Login;