import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const employeesArr = [
  { id: 1, name: "Rahul Verma", gender: "male", company: "TCS" },
  { id: 2, name: "Sneha Gupta", gender: "female", company: "Infosys" },
  { id: 3, name: "Amit Sharma", gender: "male", company: "Wipro" },
  { id: 4, name: "Pooja Singh", gender: "female", company: "TCS" },
  { id: 5, name: "Karan Mehta", gender: "male", company: "Infosys" },
  { id: 6, name: "Neha Kapoor", gender: "female", company: "Wipro" },
  { id: 7, name: "Rohit Yadav", gender: "male", company: "TCS" },
  { id: 8, name: "Anjali Jain", gender: "female", company: "Infosys" },
  { id: 9, name: "Saurabh Mishra", gender: "male", company: "Wipro" },
  { id: 10, name: "Isha Malhotra", gender: "female", company: "TCS" }
];


const Employees = ()=>{
    const [searchParams ,setSearchParams]= useSearchParams()
    const [empdb, setEmpDb] = useState(employeesArr)

    // console.log(searchParams)

    useEffect(()=>{
    //     if(searchParams.get("gender")){
    //    setEmpDb(employeesArr.filter((emp)=> emp.gender.toLowerCase() == searchParams.get("gender").toLowerCase()))
    //     }
     if(searchParams.get("gender")){
       setEmpDb(employeesArr.filter((emp)=> emp.gender.toLowerCase() == searchParams.get("gender").toLowerCase()&&emp.company.toLowerCase() == searchParams.get("company").toLowerCase()) )
        }
    },[searchParams])

    return(
        <div>

            <button onClick={()=>setSearchParams({gender: "male", company:"tcs"})}> Male </button>
            <button  onClick={()=>setSearchParams({gender: "female",company:"infosys"})}> Female </button>

            {
                empdb.map(emp =>(
                    <div key={emp.id}>
                       <h1> {emp.name} </h1>
                       <p> {emp.company}</p>
                       <p> {emp.gender}</p>
                    </div>
                ))
            }

        </div>
    )
}

export default Employees