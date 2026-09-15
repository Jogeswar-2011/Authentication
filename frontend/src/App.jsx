import {useState} from 'react'
import axios from 'axios'
import Login from './login.jsx'
import Sign from './sign.jsx'
import './login.css';

function App(){
  const [interfacess,setInterface]=useState(true);
  return (
    <div>
      {interfacess?
      (<Login setInterface={setInterface}/>):
      (<Sign setInterface={setInterface}/>)}
    </div>
  )
}

export default App;