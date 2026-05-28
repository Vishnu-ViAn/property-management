const express = require("express");
const { z } = require("zod");
const prisma = require("../db");

const router = express.Router();

const createPropertySchema = z.object({
  address: z.string().min(1, "Address is required"),
  valuation_amount: z.number().positive("Valuation amount must be positive"),
  property_type: z.enum(["Residential", "Commercial"], {
    errorMap: () => ({
      message: "Property type must be 'Residential' or 'Commercial'",
    }),
  }),
});

router.get("/", async (req, res) => {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { created_at: "desc" },
    });
    res.json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = createPropertySchema.safeParse(req.body);

    if (!parsed.success) {
      const message = parsed.error.issues.map((e) => e.message).join(", ");
      return res.status(400).json({ error: message });
    }

    const property = await prisma.property.create({
      data: parsed.data,
    });

    res.status(201).json(property);
  } catch (error) {
    console.error("Error creating property:", error);
    res.status(500).json({ error: "Failed to create property" });
  }
});

module.exports = router;
