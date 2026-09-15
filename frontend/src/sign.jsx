import {useState} from 'react'
import axios from 'axios'
import './sign.css'

function Sign({setInterface}) {

    const [name,setName]=useState('')
    const [passwordd,setPassword]=useState('')
    const [email,setmail]=useState('')

    const data={
        name:name,
        password:passwordd,
        email:email,
    }

    async function register(){
        const response=await axios.post("http://localhost:3000/user",data)
        alert(response.data.message)
        setName('')
        setPassword('')
        setmail('')
    }

    return (
        <div className='out'>
            <div className='signn'>
                <h1>Register</h1>

                <input
                    type='text'
                    placeholder='Enter Username'
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    className='inputs'
                />

                <input
                    type='email'
                    value={email}
                    placeholder='Enter Email'
                    onChange={(e)=>setmail(e.target.value)}
                    className='inputs'
                />

                <input
                    type='password'
                    value={passwordd}
                    placeholder='Enter Password'
                    onChange={(e)=>setPassword(e.target.value)}
                    className='inputs'
                />

                <div className='remember'>
                    <div className='remember1'>
                        <input type='checkbox' />
                        <label>
                            I agree to terms
                        </label>
                    </div>
                </div>

                <button className='signbtn' onClick={()=>{register()}}>
                    Register
                </button>
                <p 
                onClick={()=>setInterface(true)} 
                style={{cursor:'pointer'}}
                >
                    Already have an account?Login
                </p>
            </div>
        </div>
    )
}

export default Sign;