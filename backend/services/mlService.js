class MLService {
  constructor() {
    this.interestKeywords = {
      nature: ["hiking", "park", "mountain", "forest", "garden", "nature", "outdoor"],
      adventure: ["adventure", "trekking", "climbing", "rafting", "biking", "extreme"],
      temples: ["temple", "church", "mosque", "religious", "spiritual", "shrine"],
      beaches: ["beach", "coast", "ocean", "sea", "sand", "swimming", "sunbathing"],
      shopping: ["shopping", "mall", "market", "boutique", "store", "retail"],
      museums: ["museum", "gallery", "art", "exhibition", "history", "cultural"],
      food: ["food", "cuisine", "restaurant", "cooking", "local dishes", "gastronomy"],
      nightlife: ["nightlife", "club", "bar", "pub", "music", "dancing", "entertainment"],
      historical: ["historical", "ancient", "ruins", "monument", "heritage", "archaeology"],
      wildlife: ["wildlife", "animals", "safari", "zoo", "birds", "nature reserve"]
    };
  }

  classifyInterests(userInput) {
    const interests = [];
    const input = userInput.toLowerCase();
    
    Object.entries(this.interestKeywords).forEach(([category, keywords]) => {
      if (keywords.some(keyword => input.includes(keyword))) {
        interests.push(category);
      }
    });

    return interests.length > 0 ? interests.slice(0, 3) : ["nature", "museums", "food"];
  }

  recommendBudget(destination, days, travelers, travelType) {
    const baseCosts = {
      "paris": { budget: 100, midrange: 200, luxury: 400 },
      "bali": { budget: 50, midrange: 100, luxury: 250 },
      "tokyo": { budget: 120, midrange: 250, luxury: 450 },
      "new york": { budget: 150, midrange: 300, luxury: 600 },
      "default": { budget: 80, midrange: 150, luxury: 350 }
    };

    const destinationKey = destination.toLowerCase();
    const base = baseCosts[destinationKey] || baseCosts["default"];
    
    const typeMultipliers = {
      "solo": 1.2,
      "couple": 1.8,
      "family": 2.5,
      "friends": 1.5
    };

    const multiplier = typeMultipliers[travelType] || 1.5;
    
    return {
      budget: Math.round(base.budget * days * travelers * multiplier),
      midrange: Math.round(base.midrange * days * travelers * multiplier),
      luxury: Math.round(base.luxury * days * travelers * multiplier)
    };
  }
}

export default new MLService();
