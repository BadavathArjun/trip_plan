import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

class APIService {
  constructor() {
    this.weatherAPI = `https://api.openweathermap.org/data/2.5`;
  }

  async getWeatherForecast(city, days = 5) {
    try {
      if (!process.env.OPENWEATHER_API_KEY || process.env.OPENWEATHER_API_KEY === "your_openweather_api_key_here") {
        return this.getMockWeatherData(days);
      }

      const response = await axios.get(
        `${this.weatherAPI}/forecast?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
      );
      
      const forecast = response.data.list.slice(0, days).map(item => ({
        date: new Date(item.dt * 1000),
        temperature: Math.round(item.main.temp),
        condition: item.weather[0].main,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity
      }));
      
      return forecast;
    } catch (error) {
      return this.getMockWeatherData(days);
    }
  }

  getMockWeatherData(days) {
    const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"];
    return Array.from({ length: days }, (_, i) => ({
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
      temperature: 20 + Math.floor(Math.random() * 10),
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      description: "Perfect for sightseeing",
      icon: "01d",
      humidity: 60 + Math.floor(Math.random() * 20)
    }));
  }

  getMockAttractions() {
    return [
      {
        name: "City Center Plaza",
        location: { lat: 48.8566, lng: 2.3522 },
        rating: 4.5,
        types: ["point_of_interest", "tourist_attraction"],
        address: "City Center"
      },
      {
        name: "Historic Museum",
        location: { lat: 48.8576, lng: 2.3532 },
        rating: 4.3,
        types: ["museum", "point_of_interest"],
        address: "Museum District"
      },
      {
        name: "Central Park",
        location: { lat: 48.8556, lng: 2.3512 },
        rating: 4.7,
        types: ["park", "tourist_attraction"],
        address: "Green Area"
      },
      {
        name: "Local Market",
        location: { lat: 48.8586, lng: 2.3542 },
        rating: 4.2,
        types: ["shopping_mall", "point_of_interest"],
        address: "Market Street"
      }
    ];
  }
}

export default new APIService();
