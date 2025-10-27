
import express from "express";
import ItineraryService from "../services/itineraryService.js";
import MLService from "../services/mlService.js";

const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    const { destination, budget, days, travelers, travelType, interests, startDate } = req.body;

    if (!destination || !budget || !days || !travelers || !travelType) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields"
      });
    }

    const itinerary = await ItineraryService.generateSmartItinerary({
      destination,
      budget: parseInt(budget),
      days: parseInt(days),
      travelers: parseInt(travelers),
      travelType,
      interests: interests || [],
      startDate: startDate || new Date()
    });

    res.json({
      success: true,
      itinerary,
      message: "Smart itinerary generated successfully"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: "Failed to generate itinerary"
    });
  }
});

router.post("/recommendations", async (req, res) => {
  try {
    const { userInput, destination, travelType, travelers, days } = req.body;

    const recommendations = {
      interests: MLService.classifyInterests(userInput),
      budget: MLService.recommendBudget(destination || "bali", days || 3, travelers || 1, travelType || "solo")
    };

    res.json({ 
      success: true, 
      recommendations
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: "Failed to get recommendations" 
    });
  }
});

export default router;
