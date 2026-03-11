import './App.css'
import { FiSearch } from "react-icons/fi";
import sunney from './assets/sunney.gif';
import rainney from './assets/rainney.gif';
import windblow from './assets/Windblow.gif';
import { useEffect, useState } from 'react';
function App() {
  let [WeatherData, setWeatherdata]=useState([]);
  let [cityname, setcityname]=useState("Citey Name");
  let [Day, setDay]=useState("Day");
  let [Time, setTime]=useState("Time");
  let [WeatherStates, setWeatherStates]=useState("Weather Condition");
  let [Temperature, setTemperature]=useState(0);
  let [Precipitation, setPrecipitation]=useState(0);
  let [WindsSpeed, setWindsSpeed]=useState(0);

  useEffect(()=>{
    //Fetch Api Data from Open Weather
    let url =fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=f99834777318064e384983f99d01fefd`);
    let api = url.then((data)=>data.json());
    api.then((weatherdata)=> setWeatherdata(weatherdata)).catch((err)=>console.log(err))
  },[cityname])

  let citeyName = (e)=>{
    setcityname(e.value);
  };

  let setData= (e)=>{
   
    e.preventDefault();

    // Set Citey Name
    setcityname(e.target[0].value);

    // clear the Input Value
    e.target[0].value="";
    
    // Set Day and Time
    const localTime = new Date((WeatherData.dt + WeatherData.timezone) * 1000);
    
    // Set Day
    setDay(localTime.toLocaleDateString("en-US", {
      weekday: "short"
    }));

    // Set Time
    setTime(localTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }));

    // Set Weather Condition
    setWeatherStates(WeatherData.weather[0].description);

    // Set Temperature
    setTemperature(Math.round(WeatherData.main.temp - 273.15));

    // Set Precipitation
    setPrecipitation(WeatherData.main.humidity);

    // Set WindsSpeed
    setWindsSpeed(Math.round(WeatherData.wind.speed * 3.6));

  }

  console.log(WeatherData);

  return (
    <div className='container'>
      <div className='card'>
        <form className="searchbar" onSubmit={(data)=>setData(data)}>
          <div className="searchbar-center">
            <input type="text"  className="searchbar-input" placeholder="Search." onChange={(data)=> citeyName(data.target)} />
          </div>
          <div className="searchbar-left">
            <button type="submit"><FiSearch /></button>
          </div>
        </form>
        <h1>{cityname}</h1>
        <p><span>{Day},</span><span>{Time},</span><span>{WeatherStates}</span></p>
        <div className='sunny'>
          <h1>{Temperature}<span>&deg;C</span></h1>
          <img src={sunney} alt="sunny" />
        </div>
        <div className='rainney'>
          <div>
            <img src={rainney} alt="rainney" />
            <p>{Precipitation}% precipitation</p>
          </div>
          <div>
            <img src={windblow} alt="wind" />
            <p>{WindsSpeed}km/h Winds</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
