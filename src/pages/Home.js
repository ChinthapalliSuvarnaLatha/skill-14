import {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home(){

const navigate=useNavigate();

useEffect(()=>{

const user=sessionStorage.getItem("userId");

if(!user){

navigate("/");

}

},[]);

return(

<div>

<Navbar/>

<h2>Welcome Home</h2>

</div>

);

}

export default Home;