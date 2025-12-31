import { useState } from 'react'
import './App.css'
import axios from "axios";
import { Link } from 'react-router-dom';


const Login = () => {

    //   const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState(" ")
    // const

    const handleSubmit = async (event) => {
        event.preventDefault();



        const loginData = {
            email,
            password,
        }

        console.log(loginData);

        try {
            const res = await axios.post("http://192.168.1.5:3003/api/auth/login", loginData);
            console.log('Login sucessful', res.data);
            alert('login sucessful')


        } catch (error) {
            console.error(`Login error`, error.res ? error.res.data : error.message)
            alert('login Failed. Please check your credentials')
        }

    };


    return (
        <><form onSubmit={handleSubmit}>

            <div className='Container'>
                <div className='new-login-form'>
                    <h3> Login-in</h3>

                    <div className='mail'>
                        <label htmlFor="Mail">Mail:</label>
                        <input
                            type='email'
                            id='Mail'
                            placeholder='Enter your mail id'
                            onChange={(e) => setEmail(e.target.value)} />
                            
                    </div>
                    <div className='password'>
                        <label>Password:</label>
                        <input
                            type='password'
                            placeholder='Enter your password'
                            onChange={(e) => setPassword(e.target.value)} />
                    </div>
                            
                    <div className="submit">
                        <button>Submit</button>
                        <Link className="link" to={"/Signin"}> Click Here to Sign in </Link>

                    </div>


                </div>
            </div>

        </form>

        </>
    )
}

export default Login