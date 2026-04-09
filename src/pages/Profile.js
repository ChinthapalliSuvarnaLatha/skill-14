import {useEffect,useState} from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import {useNavigate} from 'react-router-dom';

function Profile(){

const[user,setUser]=useState({});

const navigate=useNavigate();

useEffect(()=>{

const id=sessionStorage.getItem("userId");

if(!id){

navigate("/");

}

axios.get("http://localhost:8080/api/user/"+id)

.then((res)=>{

setUser(res.data);

});

},[]);

return(

<div>

<Navbar/>

<h2>Profile</h2>

<p>Username: {user.username}</p>

<p>Email: {user.email}</p>

</div>

);

}

export default Profile;