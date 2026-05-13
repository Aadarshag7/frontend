import { useState } from "react";
import axios from "axios";

export default function Register(){
    const[form,setForm]=useState({
        name:"",
        email:"",
        password:"",
    });

const handleChange=(e)=>{
    setForm({
        ...form,
        [e.target.name]:e.target.value,
    });
}

const handleSubmit=async(e)=>{
    e.preventDefault();

try{
    const res= await axios.post("http://localhost:5013/register", form);
    alert(res.data.message);
} catch(error){
    console.log("errors:",error);
    alert("registration failed");
}

};

return(
    <div>
        <h1>Registration</h1>
        <form onSubmit={handleSubmit}>
            <input type="text"
                   name="name"
                   placeholder="Name"
                   onChange={handleChange}/>

            <input type="email"
                   name="email"
                   placeholder="Email"
                   onChange={handleChange}/>
            <input type="password"
                   name="password"
                   placeholder="password"
                   onChange={handleChange}/>

            <button type="submit">Register</button>       
        </form>
    </div>
);

}