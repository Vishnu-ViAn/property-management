# WAVHZ Property Management

A simple internal tool for WAVHZ Systems to manage property valuation records.

## Tech Stack

- **Backend:** Node.js, Express, PostgreSQL (Prisma ORM), Zod (validation)
- **Frontend:** React (Vite), Tailwind CSS, Axios

## Project Structure

```
├── backend/          # Express API server
│   ├── prisma/       # Prisma schema & migrations
│   └── src/          # API source code
├── frontend/         # React Vite application
│   └── src/          # Frontend source code
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+

### Backend Setup

```bash
cd backend
cp .env.example .env    # Update DATABASE_URL with your credentials
npm install
npx prisma migrate dev  # Run database migrations
npm run seed             # Seed with sample data
npm run dev              # Start on http://localhost:3001
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev              # Start on http://localhost:5173
```

## API Endpoints

| Method | Endpoint            | Description        |
|--------|--------------------|--------------------|
| GET    | /api/properties    | Fetch all properties |
| POST   | /api/properties    | Create a new property |

### POST /api/properties

```json
{
  "address": "123 Main St, City, State",
  "valuation_amount": 350000,
  "property_type": "Residential"
}
```

`property_type` must be either `"Residential"` or `"Commercial"`.
