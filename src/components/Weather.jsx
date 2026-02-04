import React, { useEffect, useState, useRef } from 'react'
import './Weather.css'
import searchIcon from '../assets/search.png'
import clear from '../assets/clear.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import humidity from '../assets/humidity.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import wind from '../assets/wind.png'

const Weather = () => {
    
    const inputRef = useRef();
    const[weatherData, setWeatherData] = useState(false);

    const allIcons = {
        "01d": clear,
        "01n": clear,
        "02d": cloud,
        "02n": cloud,
        "03d": cloud,
        "03n": cloud,
        "04d": drizzle,
        "04n": drizzle,
        "09d": rain,
        "09n": rain,
        "10d": rain,
        "10n": rain,
        "13d": snow,
        "13n": snow,
    }



    const search = async(city) =>{
        if(city===""){
            alert("Please enter a city name");
            return;
        }
        try{
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response = await fetch(url); //fetch kandiroh fl api so its normal we called it
            const data = await response.json(); //data is in json format so we need to convert it to json 
            if(!response.ok){
                alert(data.message);
                return;
            }


            console.log(data); //data is an object that contains all the information about the weather in the city
            const icon = allIcons[data.weather[0].icon] || clear; //we get the icon from the data object and we use it to get the icon from the allIcons object
            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon
            })

        }catch (error){
            setWeatherData(false);
            console.error("Error fetching weather data:");

        }
    }

        useEffect(()=>{
            search("Ottawa");
        },[])



  return (
    <div className='weather'>
        <div className="search-bar"> 
            <input ref={inputRef} type="text" placeholder="Search" />
            <img src={searchIcon} alt="Search Icon" onClick={() => search(inputRef.current.value)}/>
        </div>
        <img src={weatherData.icon} alt="" className='weather-icon'/>
        <p className='temperature'>{weatherData.temperature}</p>
        <p className='location'>{weatherData.location}</p>
        <div className="weather-data">
            <div className="col">
                <img src={humidity} alt="" />
            
            <div>
                <p>{weatherData.humidity}</p>
                <span>Humidity</span>
            </div>
        </div>

        <div className="col">
                <img src={wind} alt="" />
            
            <div>
                <p>{weatherData.windSpeed}</p>
                <span>Wind speed</span>
            </div>
        </div>

        </div>
    </div>
  )
}

export default Weather