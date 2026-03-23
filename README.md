# Concert Project

An end-to-end web application featuring a modern, glassmorphism-inspired UI for discovering and exploring music, powered by a robust ASP.NET Core backend.

## Key Features

### Frontend (Next.js)
- **Modern UI/UX**: Stunning aesthetics with a glassmorphism design, vibrant gradients, and dynamic micro-animations.
- **Music Search**: Seamless discovery of artists, songs, and genres with curated lists on initial load.
- **Tech Stack**: Next.js 16.2.0, React 19, TailwindCSS v4.

### Backend (ASP.NET Core)
- **Architecture**: Domain-Driven Design (DDD) layered architecture built on the [ABP Framework](https://abp.io/).
- **Database**: Entity Framework Core with centralized migrations (`ConcertApi.DbMigrator`).
- **Tech Stack**: .NET 10.0+, OpenIddict for authentication.

##  Getting Started

### Prerequisites
- Node.js v20.11+
- .NET 10.0+ SDK

### Running the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend/aspnet-core
   ```
2. Run the database migrator to initialize your database (required on first run):
   ```bash
   cd src/ConcertApi.DbMigrator
   dotnet run
   ```
3. Start the API application:
   ```bash
   cd ../ConcertApi.HttpApi.Host
   dotnet run
   ```

### Running the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser to experience the application.

## Project Structure

- `/frontend`: Next.js application containing the beautiful user interface and client-side logic.
- `/backend/aspnet-core`: ABP framework-based .NET solution providing the REST APIs, domain logic, and database migrations.
