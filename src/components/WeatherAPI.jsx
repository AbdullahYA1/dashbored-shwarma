// import { useEffect, useState } from "react";

// function WeatherApi() {
//   const [weatherData, setWeatherData] = useState([]);
//   const [city, setCity] = useState("");
//   const [selectedCity, setSelectedCity] = useState(null);
//   const [searchType, setSearchType] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [searchLoading, setSearchLoading] = useState(false);
//   const [showDropDown, setShowDropDown] = useState(false);

//   useEffect(() => {
//     if (searchType.length < 1) {
//       setCity([]);
//       setShowDropDown(false);
//       return;
//     }
//     setSearchLoading(true);
//     const timer = setTimeout(() => {
//       fetch(
//         `https://geocoding-api.open-meteo.com/v1/search?name=${searchType}riyadh&count=5&language=en&format=json`,
//       )
//         .then((response) => response.json())
//         .then((data) => {
//           if (data.results) {
//             setCity(data.results);
//             setShowDropDown(true);
//           } else {
//             setCity([]);
//             setShowDropDown(false);
//           }
//           setLoading(false)
//         })
//         .catch((e) => {
//             console.error("error fetching " , e);
//              setCity([]);
//             setSearchLoading(false);  
//         })
//     },500);
//     return () => clearTimeout(timer) ;
//   },[searchType]);

//   const fetchWeather = (city) => {
//     setLoading(loading)
//     setShowDropDown(false)

//     fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`) 
//  .then((response) => response.json())  
// .then((data) => 
// setWeatherData({
//     temperature:data.current_weather.temperature,
//     windspeed:data.current_weather.windspeed,
//     weathercode:data.current_weather.weathercode,
//     time:data.current_weather.time ,
// });

// setLoading(false)
// )}
//   const handleCitySelect = (city) => {
//     setSelectedCity(city);
//     setSearchQuery(city.name);
//     fetchWeather(city);
//   };
//   return <div></div>;
// }

// export default WeatherApi;
