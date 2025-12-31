import React, { useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom';


const SIgnin = () => {
    const [name , setName] = useState();
    const [email , setEmail] = useState();
    const [ password, setPassword] = useState();
    // const [ error , setError] = useState();

    
    const handleSubmit = async (event) => {
        event.preventDefault()

        const Signup = {
           name, 
           email ,
           password,
        }
        console.log(Signup);
        
        try{
            const res = await axios.post("http://192.168.1.5:3003/api/auth/newregistration",Signup)
            console.log("Signup Sucessfull",res.data);
            alert("sign up sucessful")
            
        }
        catch(error){
            console.error("signup error" , error.res ? error.res.data : error.message)
            alert("sign-up failed")
        }

    }

  return (
    <form onSubmit={handleSubmit}>
         <div className='Container' >
  <div className='new-login-form'>
          <h3> Sign in</h3>

          <div className='name'>
            <label htmlFor="name">Name:</label>
            <input
              type='text'
              id='name'
              placeholder='Enter your Name'
              onChange={(e) => setName( e.target.value)} />
          </div>
          <div className='mail'>
            <label htmlFor="Mail">Mail:</label>
            <input
              type='email'
              id='Mail'
              placeholder='Enter your Email'
              onChange={(e) => setEmail( e.target.value)} />
          </div>
          <div className='password'>
            <label>Password:</label>
            <input
              type='password'
              placeholder='enter your password'
              onChange={(e) => setPassword( e.target.value)} />
          </div>
          <div className="submit">
            <button>Submit</button>
           <Link className='link'  to={"/"}> Back to Login </Link>
          </div>
        </div>
    </div>
        
    </form>
   
  )
}

export default SIgnin