import './style.css'
import axios from 'axios';

//const APIURL = "https://miku-api.vercel.app/vocaloids/"
// const response = await axios.get(APIURL)
// console.log(response.data)

const BaseUrl = "https://api.openweathermap.org/data/2.5/weather"

export async function getWeatherAPI(query, lang) {
  const response = await axios.get(BaseUrl, {
    params:  {units: "metric", lang: lang, appid: import.meta.env.VITE_API_KEY, q: query}
  })

  console.log(response.data)
  CreateInfoCards(response.data)
}

getWeatherAPI("Bergen", "no")



const app = document.querySelector('#app')

const h1 = document.createElement("h1");
h1.textContent = "hallo";

async function CreateInfoCards(data) {
let weatherData = await data

const div = document.createElement("div")
const h2 = document.createElement("h2")
h2.textContent = `By: ${data.name}`
const p = document.createElement("p")
p.textContent = `Temperatur nå: ${data.main.temp}`

const p2 = document.createElement("p")
p2.textContent = `føles som: ${data.main.feels_like}`

const p3 = document.createElement("p")
p3.textContent = `minste Temperatur: ${data.main.temp_min}`

const p4 = document.createElement("p")
p4.textContent = `max Temperatur: ${data.main.temp_max}`

div.append(h2, p, p2, p3, p4)
app.append(div)
}


app.append(h1);