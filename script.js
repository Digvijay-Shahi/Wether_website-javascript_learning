document.addEventListener("DOMContentLoaded", ()=>{
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "2b52b2fcb00a50c210b79f9f6c59a01e";


  getWeatherBtn.addEventListener('click', async() =>{
    const city = cityInput.value.trim()
    if (!city) return;

    try{
        const weatherData = await fetcheData(city)
        displayWeatherData(weatherData)


    }catch(error){
      showError();
    }



  })

 async function fetcheData(city){

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  const response = await fetch(url)
  console.log(typeof response)
  console.log("Response" , response)


  if (!response.ok) {
    throw new Error("City Not found")
  }

  const data = await response.json();
  return data;
  
  }

  function displayWeatherData(data){
         console.log(data);
    const { name, main, weather } = data;
    cityNameDisplay.textContent = name;
    temperatureDisplay.textContent = `Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

    //unlock the display
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");

  }


  function showError(){

    weatherInfo.classList.remove("hidden")
    errorMessage.classList.add("hidden")
  }

})