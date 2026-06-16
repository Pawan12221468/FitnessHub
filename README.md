# FitnessHub 🏋️‍♂️

FitnessHub is a modern, premium full-stack fitness application designed to help users discover workouts, build personalized plans, log meals, track daily activities, and monitor fitness progress over time.

## 🚀 Key Features

* **Workout Discovery**: Browse and search exercises across different body parts, target muscles, and equipment.
* **Personalized Plans**: Generate custom training strategies and weekly routines.
* **Nutritional Tracking**: Log daily meals and track calorie/macronutrient intakes.
* **Progress Analytics**: Rich charts and analytics demonstrating weight, workouts, and activity progression.
* **AI Assistance**: Built-in chatbot for fitness advice and localized routine generation.
* **Offline Fallbacks**: Includes a fully-seeded offline database mode to run seamlessly without needing an external RapidAPI key.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, Material-UI (MUI), Framer Motion, Recharts
* **Backend**: Node.js, Express.js, Mongoose
* **Database**: MongoDB (Local or Atlas)

---

## 💻 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v16+ recommended)
* [MongoDB](https://www.mongodb.com/) (installed and running locally)

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Pawan12221468/FitnessHub.git
   cd FitnessHub
   ```

2. **Configure the Backend**:
   Create a `.env` file inside the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/fitness_app
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Install Dependencies**:
   * For the Backend:
     ```bash
     cd backend
     npm install
     ```
   * For the Frontend:
     ```bash
     cd ../frontend
     npm install
     ```

### Running the Application

1. **Seed the Local Database**:
   ```bash
   cd backend
   node scripts/seed.js
   ```

2. **Start the Backend Server**:
   ```bash
   cd backend
   npm start
   ```

3. **Start the Frontend Development Server**:
   ```bash
   cd ../frontend
   npm start
   ```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.
