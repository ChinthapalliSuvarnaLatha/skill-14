import {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

function Register(){

const navigate=useNavigate();

const[username,setUsername]=useState('');
const[email,setEmail]=useState('');
const[password,setPassword]=useState('');

const handleSubmit=(e)=>{

e.preventDefault();

axios.post("http://localhost:8080/api/register",{

username,
email,
password

}).then(()=>{

alert("Registered Successfully");

navigate("/");

})

}

return(

<div>

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
required
/>

<br/><br/>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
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

<button type="submit">Register</button>

</form>

<br/>

<button onClick={()=>navigate("/")}>
Go to Login
</button>

</div>

);

}

export default Register;