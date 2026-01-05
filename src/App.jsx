import React,{useState} from "react";
// import Home from "./components/Home";
// import About from "./components/About";
// import Blog from "./components/Blog";
// import Contact from "./components/Contact";
// import Navbar from "./components/Navbar";


import Brand from "./components2/Brand";
import Apple from "./components2/Apple";
import Oppo from "./components2/Oppo";
import Samsung from "./components2/Samsung";


import User from "./components3/User";


import Employees from "./components4/Employee";

import { Routes, Route } from "react-router-dom";

const App = () => {
  const [count, setCount] = useState(0)
  return (
    <div>
      
      <Routes>

        <Route path="/emp"  element={<Employees />} />
              
      </Routes>
   
     
    </div>
  );
};

export default App;


//  <Navbar />
//  <Routes>
//         <Route path="/home" element={<Home />} />
//         <Route path="/blog" element={<Blog count={count} setCount={setCount} />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/about" element={<About  count={count}/>} />
//       </Routes>



//  <Route path="/brand" element={<Brand />} > 
//               <Route path="" element={<Apple />} />
//                 <Route path="apple" element={<Apple />} />
//               {/* /brand/apple */}
//               <Route path="samsung" element={<Samsung />} />
//               <Route path="oppo" element={<Oppo />} />

//           </Route>


          {/* <Route path="/brand/apple" element={<Apple />} /> */}
         


          // <Route path="/user/2/" element={<Apple />} />
          
          // {/* Dynamic Route */}
          // <Route path="/user/:id/" element={<User />} />

          //   <Route path="*"  element = {<Blog />} />