import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function WeatherApp(){
    const[weatherinfo,setWeatherinfo]=useState({
            city:"pune",
            temp:25,
            temp_min:22,
            temp_max:28,
            humidity:34,
            feels_like:"cloudy",
            weather:"rainy",
          
    })
    let updateinfo=(newInfo)=>{
        setWeatherinfo(newInfo)

    }
    return(
        <div>
            <h1>Wetaher App by Sahil</h1>
            <SearchBox updateinfo={updateinfo}/>
            <InfoBox info={weatherinfo}/>
        </div>
    )
}