import {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

function Login(){

const navigate=useNavigate();

const[username,setUsername]=useState('');
const[password,setPassword]=useState('');

const handleLogin=(e)=>{

e.preventDefault();

axios.post("http://localhost:8080/api/login",{

username,
password

}).then((res)=>{

sessionStorage.setItem("userId",res.data.id);

navigate("/home");

}).catch(()=>{

alert("Invalid credentials");

});

}

return(

<div>

<h2>Login</h2>

<form onSubmit={handleLogin}>

<input
type="text"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
required
/>

<br/><br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
required
/>

<br/><br/>

<button type="submit">Login</button>

</form>

<br/>

<button onClick={()=>navigate("/register")}>
Create Account
</button>

</div>

);

}

export default Login;