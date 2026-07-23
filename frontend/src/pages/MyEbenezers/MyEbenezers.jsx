import { useEffect, useState } from "react";
import axios from "axios";

import "./MyEbenezers.css";
import HeroSection from "./components/HeroSection";
import StatisticsCards from "./components/StatisticsCards";
import TodayRemember from "./components/TodayRemember";
import EbenezerCard from "./components/EbenezerCard";


function MyEbenezers() {

    const [ebenezers, setEbenezers] = useState([]);

    useEffect(() => {
        loadEbenezers();
    }, []);

    const loadEbenezers = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/ebenezers",
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );

            setEbenezers(res.data);

        } catch(err){

            console.log(err);

        }

    };

    return(
        


    <div className="my-ebenezers-page">

        <HeroSection />

        <StatisticsCards
            ebenezers={ebenezers}
        />
        <TodayRemember />

        {
            <div className="ebenezers-grid">

  {ebenezers.map((stone) => (

    <EbenezerCard
      key={stone._id}
      stone={stone}
    />

  ))}

</div>
        
        }

    </div>

);

}

export default MyEbenezers;