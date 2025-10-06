import { AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
// import Cord from "@/comps/Cord";
import Exemp from "@/comps/Exemp";

import History from "@/comps/History";
// import Instal from "@/comps/Instal";
// import Para from "@/comps/Para";
// import Promo from "@/comps/Promo";
// import Teams from "@/comps/Teams";
import { Avatar } from "@radix-ui/react-avatar";



export default function Profile(){
    return(
       <section className="flex bg-accent flex-col gap-y-1 w-full">
            
                <div className="pl-5 pt-3 flex flex-col ">
                  <div className="flex flex-col">
                     <div className="flex gap-x-28 p-2">
                        <div className="flex flex-col gap-y-5">
                           <div  className="flex gap-x-24">
                                 <Avatar className="mb-4 size-28 ">
                                    <AvatarImage src="/image/agent10.png" className="w-[150px]"/>
                                 </Avatar>
                                 
                              <div className="flex flex-col gap-1 pt-3">
                                 <Label className="text-md font-semibold">Name : Nirintistoa</Label>
                                 <Label className="text-md font-semibold">Profile : Admin</Label>
                                 <Label className="text-md font-semibold">Numero id:26572-564-56</Label>
                              </div>   
                           </div>   
                           <Exemp/>
                        </div>
                   
                     <div>
                        <History/>
                     </div>
                  </div>
                  <div className="">
                       
                  </div>   
                  </div>
                  <div className="flex gap-6 pb-5">
                  {/* <Promo/>   */}
                  
                  </div>
                  

{/*                   
                   <Cord/>
                   <Instal/>
                   <Para/> */}
                </div>

                {/* <Teams/>
        */}
       </section>
    )
}