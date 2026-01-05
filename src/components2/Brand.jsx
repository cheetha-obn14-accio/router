import React from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Brand = ()=>{

    const navigate = useNavigate()



    return(
        <div>
            <h1> This is the main Brand Page</h1>
         
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia nam architecto facere asperiores, iure beatae porro unde quia quas, quis consequatur! Animi esse, eius praesentium quas error aliquam consequatur atque?</p>

            {/* <button onClick={()=> navigate("/brand/apple")}> Apple1 </button>

            <button onClick={()=> navigate("/apple")}> Apple2 </button> */}

            <button onClick={()=> navigate("apple")}> Apple </button>
              <button onClick={()=> navigate("samsung")}> Samsung </button>
                <button onClick={()=> navigate("oppo")}> Oppo </button>



               <Outlet />
        </div>
    )
}

export default Brand