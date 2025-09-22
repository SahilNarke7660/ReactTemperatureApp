import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
export default function InfoBox({info}){
    let rain_url="https://images.unsplash.com/photo-1583054994298-cc68ddaca862?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww"
    let hot_url="https://media.istockphoto.com/id/1323823418/photo/low-angle-view-thermometer-on-blue-sky-with-sun-shining.webp?a=1&b=1&s=612x612&w=0&k=20&c=JfCdjP7brx9oUlLT6TIx9OTtEgvEGNpxDcDFqEz0Fo0="
    let cold_url="https://images.unsplash.com/photo-1611871168281-dcd3691b5918?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29sZCUyMHdlYXRoZXIlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    return(
        <div >
         
        <div style={{ display: "flex", justifyContent: "center" }}>
      <Card sx={{ width: 400 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity>80
          ?rain_url
          :info.temp>20
          ?hot_url
          :cold_url
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
           <p>Temparature={info.temp}</p>
           <p>Humidity={info.humidity}</p>
           <p>Temparature_Max_={info.temp_max}</p>
           <p>Temparature_Min={info.temp_min}</p>
           
           <p>feels_like={info.feels_like}</p>
           <p>weather feels like {info.weather}</p>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
        </div>
    )
}