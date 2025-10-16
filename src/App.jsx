import React from 'react';
import { useForm } from "react-hook-form";
import './App.css';

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm() 
    
  const delay =(d)=>{
    return new Promise((resolve,reject)=>{
      setTimeout(() => {
        resolve()
      }, d* 1000 );
    })
  }

   const onSubmit = async (data) => {  
    // await delay(2)  // wait data for to seconnd
let r = await fetch("http://localhost:3000/",
  { method: "POST", 
    body: JSON.stringify(data)
   });
   
    let res = await r.text();
        console.log(data,res);
   };
  return (
    <>
    {isSubmitting && <div> loading...</div> }
  
  <div className="container"> 
    <form action="" onSubmit={handleSubmit(onSubmit)}>
    <input placeholder='username' {...register("username" ,{ required:{value:true, message:"This field is required"}, minLength:{value:3,message:"min length is 3"} , maxLength:{value:8, message:"max length is 8"}}) } type="text"  />
    {errors.username && <p style={{color:"red"}}> {errors.username.message}</p>}
    <br/>
    <input placeholder='password' {...register("password", { required:{value:true, message:"This field is required"}, minLength:{value:6, message:"your password muist be 6  Charceter" } } )} type="text"  />
    {errors.password && <p style={{color:"red"}}>{errors.password.message}</p>}
    <br />
    <input disabled={isSubmitting} type="submit" value="submit" />
    </form>

  </div>
      
    </>
  )
};

export default App;
