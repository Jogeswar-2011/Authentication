import {useEffect} from 'react'
import axios from 'axios'
import App from './App.jsx'

function Dashboard({setloggedin}){

    async function logout(){
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        setloggedin(false)
    }

    async function getProfile(){
        try{
            const response=await axios.get("http://localhost:3000/profile",
                {
                    headers:{
                        authorization:
                        localStorage.getItem("accessToken")
                    }
                }
            )
        }catch(err){
            console.log(err)
        }
    }
    if(!setloggedin){
        return <App/>
    }
    useEffect(()=>{
        getProfile()
    },[])
    return (
        <div>
            <h1>Dashboard</h1>
            <button onClick={()=>{logout()}}>logout</button>
        </div>
    )
}

export default Dashboard;