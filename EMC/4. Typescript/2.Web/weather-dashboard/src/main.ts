import { getWeather } from "./services/weather";
import type { Weather } from "./types/weather";

const cityInput = document.getElementById("cityInput") as HTMLInputElement;

const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;

const cityName = document.getElementById("cityName") as HTMLHeadingElement;

const humidity = document.getElementById("humidity") as HTMLHeadingElement;

const temperature = document.getElementById("temperature") as HTMLHeadingElement;

const windSpeed = document.getElementById("windSpeed") as HTMLHeadingElement;

const message = document.getElementById("message") as HTMLParagraphElement;

const condition = document.getElementById("condition") as HTMLParagraphElement;

function displayWeather(data: Weather): void {
  cityName.textContent = data.city;
  temperature.textContent = `${data.temperature}deg celsius`;
  humidity.textContent = `${data.humidity}%`;
  windSpeed.textContent = `${data.windSpeed} km/h`;
}
