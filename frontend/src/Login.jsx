import axios from "axios";
import { useState } from "react";
 export default function Login(){
    const[form,setForm]=useState({
        email:"",
        password:"",
    });

   const handleChange=(e)=>{
    setForm({
        ...form,
    [e.target.name]:e.target.value
});
   }
const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
        const res=await axios.post("http:localhost:5122/login",form);
        alert(res.data.message);
    }
    catch(error){
        console.log("Errors:error");
        alert("registrtion failed");
    }


   };

   return(
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" 
            name="email"
            placeholder="Email"
            onChange={handleChange}/>

            <input type="password"
                   name="password"
                   placeholder="Password"
                   onChange={handleChange}/>
        </form>
    </div>
   )
   
 }