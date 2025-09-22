import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import { useState } from 'react';
export default function SearchBox({updateinfo}){

    let[city,setCity]=useState("");
    let[error,setError]=useState(false)
    const API_KEY="5c4e7db3fc762695e6b52c10d727ad61";
    const API_URL="https://api.openweathermap.org/data/2.5/weather"

    let weatherinfo=async()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonresponse=await response.json();
            
            let result={
                city: jsonresponse.name,
                temp:jsonresponse.main.temp,
                temp_min:jsonresponse.main.temp_min,
                temp_max:jsonresponse.main.temp_max,
                humidity:jsonresponse.main.humidity,
                weather:jsonresponse.weather[0].description,
                feels_like:jsonresponse.main.feels_like,
            }
            console.log(result);
            return result;
    

        }catch(err){
            throw err;
        }
       
    };


    
    let handleChange=(evt)=>{
        setCity(evt.target.value)
    }
    let handleSubmit=async(evt)=>{
        try{
        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo=await weatherinfo();
        updateinfo(newInfo)

        }
        catch(err){
            setError(true);
        }
        

    }

    return(
        <div className="SearchBox">
            
            <form onSubmit={handleSubmit}>
                <TextField id="City" label="City Name" variant='outlined' required value={city} onChange={handleChange}></TextField> 
                <br></br><br></br>
                <Button variant='contained' type='submit'>search</Button>
                {error &&<p style={{color:"red"}}>no such place exist!</p>}
            </form>
        </div>
    )

}