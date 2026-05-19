import Register from "./Register";
import Login from "./Login";
import {BrowserRouter,Routes,Route,NavLink} from "react-router-dom";
 export default function App(){
  return(
    <div>
      <BrowserRouter>
      <NavLink to="/register" style={}>Register</NavLink>|{" "}
      <NavLink to="/login">Login</NavLink>
      <Routes>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>

      </BrowserRouter>
    </div>
  );
}