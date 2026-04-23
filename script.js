 const apikey="888035e0cda7d7b7a0a8b4ed344ee50f"
 const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

 let searchbox=document.querySelector(".search input");
  let searchbutton=document.querySelector(".search button");
  let wheathericon=document.querySelector(".weather-img")

// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
async function checkweather(city) {
    let response=await fetch(apiurl+ city+ ` &appid=${apikey}`)
    if(response.status==404){
      document.querySelector(".error").style.display="block";
       document.querySelector(".error").style.display="block";
    }
    let data=await response.json();
    document.querySelector(".city").innerHTML=data.name
    document.querySelector(".temp").innerHTML= Math.round( data.main.temp)  +"°c"
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%"
      document.querySelector(".wind").innerHTML=data.wind.speed+" km/h"
   

    // console.log(data)

    if(data.weather[0].main == "Clouds"){
      wheathericon.src="clouds.png"
    }
    else if(data.weather[0].main == "Clear")
      {
      wheathericon.src="clear.png"
}    else if(data.weather[0].main == "Drizzle")
      {
      wheathericon.src="drizzle.png"
}    else if(data.weather[0].main == "Mist")
      {
      wheathericon.src="mist.png"
}    else if(data.weather[0].main == "Rain")
      {
      wheathericon.src="rain.png"
}    else if(data.weather[0].main == "Snow")
      {
      wheathericon.src="snow.png"
}
document.querySelector(".weather").style.display="block";
}

searchbutton.addEventListener("click" ,()=>{
    checkweather( searchbox.value);
})