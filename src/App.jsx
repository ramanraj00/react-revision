
import { useEffect, useState } from "react";

const Counter = () => {


  const [change,setChange]= useState(0);


  useEffect(()=>{
  const interval = setInterval(()=>{
    setChange(prev=>prev + 1);
  },1000)
  return ()=>clearInterval(interval);

},[]);
 
  return <div>
    {change}
  </div>

}

export default Counter