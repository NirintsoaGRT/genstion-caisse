// import { useEffect, useState } from "react";
export default function LogOut(){
    // const [duration,setduration]=useState(5)
    // const [secondleft,setsecondleft]=useState(duration)
    // const handelChange =  ( e: React.ChangeEvent<HTMLInputElement>)=>{
                
    //     setduration(Number(e.target.value)) 
    //     setsecondleft(Number(e.target.value))            
    //  }
    // useEffect (()=>{
    //     const timer = setInterval(()=>{
    //         setsecondleft(v => v <=1 ? 0 : v-1)
    //     },1000)
    //     return ()=>{
    //         clearInterval(timer)
    //     }
    // },[duration])
    return (
        <div className="flex flex-col gap-3">
             {/* <input
                value={duration}  
                onChange={(e)=>handelChange(e)

                }
                placeholder="timer...."
             />
             <p className="text-white font-semibold">
                 decompt:{secondleft}
             </p> */}
             
        </div>
    ); 
}