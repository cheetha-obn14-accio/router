import React from "react";

const Blog = ({count, setCount})=>{

   
    return(   
        <div>
             <h1> Blog is here </h1>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro ratione quibusdam quos corrupti nesciunt sit amet minus, cum et placeat numquam blanditiis. Quaerat nam amet recusandae repellat soluta non aliquid magni? Officia doloremque quae odit nemo nam iste, ullam voluptatem numquam facere, praesentium possimus amet obcaecati? Quisquam unde non culpa!</p>

             <h1> {count} </h1>

             <button onClick={()=>setCount(count+1)}> Inc</button>
        </div>
     )

    
}

export default Blog