import React from "react";
import { useNavigate } from "react-router-dom";

const Home = ()=>{

     const navigate = useNavigate()
   
    return(   
        <div>
             <h1> Home is here </h1>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro ratione quibusdam quos corrupti nesciunt sit amet minus, cum et placeat numquam blanditiis. Quaerat nam amet recusandae repellat soluta non aliquid magni? Officia doloremque quae odit nemo nam iste, ullam voluptatem numquam facere, praesentium possimus amet obcaecati? Quisquam unde non culpa!</p>

             {/* <button onClick={()=>navigate("/blog")}> Go to Blog</button> */}
              {/* <button onClick={()=>navigate(1)}> Next</button> 
               <button onClick={()=>navigate(-1)}> Back</button>  */}
        </div>
     )

    
}

export default Home