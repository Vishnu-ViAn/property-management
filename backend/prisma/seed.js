require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const properties = [
  {
    address: "123 Oak Street, Springfield, IL 62704",
    valuation_amount: 350000.0,
    property_type: "Residential",
  },
  {
    address: "456 Commerce Drive, Austin, TX 73301",
    valuation_amount: 1250000.0,
    property_type: "Commercial",
  },
  {
    address: "789 Maple Avenue, Denver, CO 80201",
    valuation_amount: 475000.0,
    property_type: "Residential",
  },
  {
    address: "101 Industrial Blvd, Seattle, WA 98101",
    valuation_amount: 2100000.0,
    property_type: "Commercial",
  },
  {
    address: "222 Pine Lane, Nashville, TN 37201",
    valuation_amount: 290000.0,
    property_type: "Residential",
  },
];

async function main() {
  console.log("Seeding database...");

  for (const property of properties) {
    await prisma.property.create({ data: property });
  }

  console.log(`Seeded ${properties.length} properties.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
