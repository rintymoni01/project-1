import React, { useEffect, useState } from 'react';

const useData = () => {
     const [turest,setTurest]=useState([])
        useEffect(()=>{
            fetch("tour.json")
            .then(res=>res.json()) 
            .then(data=>setTurest (data))
           },[])
             const [categorys,setCategory]=useState([])
        useEffect(()=>{
            fetch(" category.json")
            .then(res=>res.json()) 
            .then(data=>setCategory (data))
           },[])
           
           
    return {turest,categorys}
};

export default useData;