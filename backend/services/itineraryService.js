
import APIService from "./apiService.js";
import MLService from "./mlService.js";

class ItineraryService {
  destinationCoordinates = {
    "paris": { lat: 48.8566, lng: 2.3522 },
    "bali": { lat: -8.4095, lng: 115.1889 },
    "tokyo": { lat: 35.6762, lng: 139.6503 },
    "new york": { lat: 40.7128, lng: -74.0060 },
    "default": { lat: 48.8566, lng: 2.3522 }
  };

  async generateSmartItinerary(params) {
    const { destination, budget, days, travelers, travelType, interests, startDate } = params;

    try {
      const mlRecommendations = {
        suggestedInterests: MLService.classifyInterests(interests.join(" ")),
        budgetRecommendation: MLService.recommendBudget(destination, days, travelers, travelType)
      };

      const coords = this.destinationCoordinates[destination.toLowerCase()] || this.destinationCoordinates["default"];
      
      const [weatherForecast, nearbyAttractions] = await Promise.all([
        APIService.getWeatherForecast(destination, days),
        APIService.getMockAttractions()
      ]);

      const itinerary = await this.buildOptimizedItinerary({
        destination,
        days,
        budget,
        travelers,
        travelType,
        interests: mlRecommendations.suggestedInterests,
        weatherForecast,
        attractions: nearbyAttractions,
        startDate,
        coordinates: coords
      });

      itinerary.mlRecommendations = mlRecommendations;
      return itinerary;

    } catch (error) {
      throw new Error(`Failed to generate itinerary: ${error.message}`);
    }
  }

  async buildOptimizedItinerary(params) {
    const { destination, days, budget, travelers, travelType, interests, weatherForecast, attractions, startDate } = params;
    
    const dailyBudget = budget / days;
    const itineraryDays = [];
    let totalCost = 0;

    const enhancedAttractions = attractions.map(attr => ({
      ...attr,
      duration: 2,
      cost: 15,
      category: "sightseeing"
    }));

    for (let day = 0; day < days; day++) {
      const dailyAttractions = enhancedAttractions.slice(day * 2, (day + 1) * 2);
      const dailyActivities = this.convertToActivities(dailyAttractions, day);
      const accommodation = this.selectAccommodation(destination, travelType, dailyBudget);
      
      const dailyCost = this.calculateDailyCost(dailyActivities, accommodation.price, travelers);
      
      itineraryDays.push({
        dayNumber: day + 1,
        date: new Date(new Date(startDate).setDate(new Date(startDate).getDate() + day)),
        weather: weatherForecast[day] || { condition: "Sunny", temperature: 25, icon: "01d" },
        activities: dailyActivities,
        accommodation: accommodation,
        transportation: {
          mode: "public",
          cost: 20 * travelers,
          duration: "Various"
        },
        dailyBudget: dailyCost
      });

      totalCost += dailyCost;
    }

    return {
      destination,
      days,
      budget,
      travelers,
      travelType,
      interests,
      days: itineraryDays,
      totalCost: Math.round(totalCost),
      currency: "INR"
    };
  }

  convertToActivities(attractions, dayIndex) {
    const startTimes = ["09:00", "14:00"];
    
    return attractions.map((attraction, index) => ({
      time: startTimes[index] || "10:00",
      name: attraction.name,
      description: `Visit ${attraction.name} - ${attraction.address}`,
      cost: attraction.cost,
      duration: attraction.duration,
      location: attraction.location,
      type: "attraction",
      rating: attraction.rating
    }));
  }

  selectAccommodation(destination, travelType, dailyBudget) {
    const accommodations = [
      { name: `${destination} Budget Hotel`, type: "budget", price: 50, rating: 3.5, amenities: ["WiFi", "Breakfast"] },
      { name: `${destination} Comfort Hotel`, type: "mid-range", price: 120, rating: 4.2, amenities: ["WiFi", "Breakfast", "Pool"] },
      { name: `${destination} Luxury Resort`, type: "luxury", price: 300, rating: 4.8, amenities: ["WiFi", "Breakfast", "Pool", "Spa"] }
    ];

    const typePreferences = {
      "solo": "budget",
      "couple": "mid-range",
      "family": "mid-range",
      "friends": "budget"
    };

    const preferredType = typePreferences[travelType] || "mid-range";
    const suitable = accommodations.filter(acc => acc.type === preferredType);
    
    return suitable.length > 0 ? suitable[0] : accommodations[1];
  }

  calculateDailyCost(activities, accommodationPrice, travelers) {
    const activitiesCost = activities.reduce((sum, activity) => sum + activity.cost, 0);
    const foodCost = 60 * travelers;
    const transportCost = 20 * travelers;
    
    return Math.round((activitiesCost + accommodationPrice + foodCost + transportCost));
  }
}

export default new ItineraryService();
