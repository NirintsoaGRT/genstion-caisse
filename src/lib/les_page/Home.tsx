import Stat from "@/comps/Stat";
import Cards from "../../comps/Cards";
import { Cercle } from "../../comps/Cercle";
import { Charts } from "../../comps/Charts";
import Stat2 from "@/comps/Stat2";
import { LineCharts } from "@/comps/LineCharts";

// Home.js
function Home() {
        return (
        <section className="flex ">
        
            <div className="flex gap-x-3 pt-3 ">
                <div className="w-[50%] pl-3 flex flex-col gap-y-4 ">
                    
                    <div className="flex gap-x-2 ">
                        <Stat/>
                        <Stat2/>
                        <Cards/>
                    </div>
                    <div className="">
                        <LineCharts/>
                    </div>
                </div>
                <div className="w-[50%] flex flex-col">
                        <div className="flex gap-x-3">
                            <Charts/>
                            <Cercle/>
                        </div>
                </div>
            </div>  
         
        
    </section>
);
  }
  
export default Home;
  