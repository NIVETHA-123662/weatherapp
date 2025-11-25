import { useState, useEffect } from "react";
import {FaSun,FaCloud,FaCloudRain,FaSmog,FaSnowflake} from "react-icons/fa"
import "./App.css"
function App() {
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState(null);
  const API_KEY = "d21e9c43c60d7b50a3ccef40ae1c9bdf";

 useEffect(()=>{
    if (input.trim()) {
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric`)
        .then((res) => res.json())
        .then((data) => setWeather(data))
        .catch((error)=>console.log(error))
         
       
    }
  },[input]);

  return (
   <>
      <h2 className="one">🌦 Weather App</h2>
      <input
        type="text"
        placeholder="Enter city name"
        value={input}
        onChange={(e) => setInput(e.target.value)} />
        
       
   

      {weather && weather.main ?(
        <div>
          {weather.weather[0].main==="Rain" && <FaCloudRain size={90} color="skyblue"/>}
           {weather.weather[0].main==="Clear" && <FaSun size={90} color="orange"  />}
            {weather.weather[0].main==="Clouds" && <FaCloud size={90} color="white"/>}
             {weather.weather[0].main==="Mist" && <FaSmog size={100} color="gray"/>}
              {weather.weather[0].main==="Haze" && <FaSmog size={100} color="gray"/>}
              {weather.weather[0].main==="Snow" && <FaSnowflake size={100} color="gray"/>}
               
              
          <h3>{weather.name}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Weather: {weather.weather[0].description}</p>
          
       </div>
      ) : (
        input && <p >City not found ❌</p> )}
      </>
  
  
  );
}

export default App;