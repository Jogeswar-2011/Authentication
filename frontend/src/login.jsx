import { useState } from 'react'
import Dash from './dash.jsx'
import axios from 'axios'

function Login({setInterface}){
    const [email,setmail]=useState('')
    const [passwordd,setPassword]=useState('')
    const [loggedin,setloggedin]=useState(false)
    const user={
        email:email,
        password:passwordd,
    }

    async function loginn(){
        try{
            const response=await axios.post("http://localhost:3000/login",user)
            localStorage.setItem(
                "accessToken",
                response.data.accesstoken
            )
            localStorage.setItem(
                "refreshToken",
                response.data.refreshtoken
            )
            if(response.data.accesstoken){
                setloggedin(true)
            }
            setmail('')
            setPassword('')
        }catch(err){
            alert(err.response.data.message)
        }
    }
    if(loggedin){
        return <Dash setloggedin={setloggedin}/>
    }

    return (
        <div className='out'>
            <div className='loginn'>
                <h1>Login</h1>
                <input type='text'value={email} placeholder='Enter Mail' onChange={(e)=>setmail(e.target.value)} className='inputs'></input>
                <input type='password' value={passwordd} placeholder='Password' onChange={(e)=>setPassword(e.target.value)} className='inputs'></input>
                <div className='remember'>
                    <div className='remember1'>
                        <input type='checkbox'></input>
                        <label>Remember me</label>
                    </div>
                    <div className='remember2'>
                        <label>Forget password?</label>
                    </div>
                </div>
                <button className='loginbtn' onClick={()=>loginn()}>Login</button>
                <p 
                  onClick={()=>setInterface(false)} 
                  style={{cursor:'pointer'}}
                >
                    Don't have an account?Register
                </p>
            </div>
        </div>
    )
}

export default Login;