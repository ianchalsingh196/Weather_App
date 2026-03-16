import React, { useState } from 'react'
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 32.31,
        humidity: 10,
        temp: 34.97,
        tempMax: 34.97,
        tempMin: 34.97,
        weather: "broken clouds",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
  return (
    <div style= {{textAlign: "center"}}>
        <h2>Weather App</h2>
        <SearchBox updateInfo = {updateInfo}/>
        <InfoBox info = {weatherInfo}/>
    </div>
  )
}
