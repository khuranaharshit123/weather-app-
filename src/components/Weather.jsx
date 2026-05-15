import React, {useRef, useState, useEffect } from 'react'
import './Weather.css'
import search_icon from '../assets/search_icon.png'
import clear_icon from '../assets/clear_icon.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind.png'
import { motion } from "framer-motion";
const Weather = () => {
  const inputrRef=useRef();
  const [weather_data,setWeather_data]=useState(false);
  const search=async(city)=>{
    if(city==="") {
      alert("Please enter a city name");
      return;
    }
    try{
      const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response=await fetch(url);
      const data=await response.json();
      console.log(data);
      setWeather_data({
        humidity:data.main.humidity,
        wind_speed:data.wind.speed,
        temperature:Math.floor(data.main.temp),
        location:data.name,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
      })
      

    } catch(error){
      setWeather_data(false);
      alert("City not found");
      console.log(error);

    }
  }
  useEffect(()=>{
    search("New Delhi");
  },[])
  return (
    <div className='weather'>
        <div className="search">
            <motion.input ref={inputrRef} type="text" placeholder='Enter city name' whileHover={{ scale: 1.05 }} />
            <img src={search_icon} alt="" onClick={() => search(inputrRef.current.value)} />
        </div>
        {weather_data ? <>
         <img src={weather_data.icon} alt="" className='weather-icon' />
        <p className='temperature'>{weather_data.temperature}°C</p>
        <p className='location'>{weather_data.location}</p>
        <div className="weather_data">
          <div className="col">
            <motion.img src={humidity_icon} alt="" whileHover={{ scale: 1.2 ,rotate:360}} />
            <div>
              <p>{weather_data.humidity}%</p>
              <span>humidity</span>
            </div>
          </div>
          <div className="col">
            <motion.img src={wind_icon} alt="" whileHover={{ scale: 1.2, rotate: 360 }} />
            <div>
              <p>{weather_data.wind_speed}km/h</p>
              <span>wind speed</span>
            </div>
          </div>
        </div></>:<></>}
       
    </div>
  )
}

export default Weather
