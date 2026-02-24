# 🌦️ Weather App(https://sayalikale318.github.io/odin-weather-app/)
A weather forecast web application built using **HTML, CSS, and JavaScript**, powered by the **Visual Crossing Weather API**.
This project allows users to search for a specific location and view real-time weather data. Users can also toggle temperature units between **Celsius and Fahrenheit**.

---

## 🚀 Features
* 🔍 Search weather by city/location
* 🌡️ Toggle between Celsius and Fahrenheit
* 🌤️ Display:
  * Temperature
  * Weather condition
  * Humidity
  * Wind speed
  * Location name
* 🎨 Dynamic background updates based on weather
* ⏳ Loading indicator while fetching data
* ⚠️ Error handling for invalid locations

---

## 🛠️ Technologies Used
* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Fetch API
* Visual Crossing Weather API

---

## 📁 Project Structure
weather-app/
│
├── index.html
├── style.css
└── script.js

---

## 🔑 API & Security
* The app uses an API key from **Visual Crossing**.
* The API key is stored directly in the frontend for development purposes.
* ⚠️ In real-world applications, API keys should be stored securely on the server using environment variables.
* This project is for learning purposes and focuses on frontend API handling.

---

## ⚙️ How It Works
1. User enters a location.
2. The app sends a request using `fetch()` to the Visual Crossing API.
3. The response is returned in JSON format.
4. The app processes the JSON data.
5. Required weather details are extracted and displayed.
6. The user can toggle temperature units dynamically.
7. A loading component appears while data is being fetched.

---

## 🧠 Concepts Practiced
* Working with APIs
* Fetch & Promises
* Async/Await
* JSON Data Processing
* Error Handling
* Dynamic DOM Manipulation
* Unit Conversion Logic
* Loading States
* API Security Awareness

---

## 📌 Future Improvements
* 📅 5-day forecast view
* 🌍 Geolocation (auto-detect current location)
* 🌙 Dark/Light mode toggle
* 📱 Fully responsive design
* 🎨 Animated weather icons
* ☁️ Backend proxy to secure API key

---

## 🎯 Learning Outcome
This project strengthened understanding of:
* Consuming external APIs
* Handling asynchronous JavaScript
* Processing and filtering JSON data
* Managing application state
* Improving UI based on dynamic data

---

⭐ This project demonstrates strong frontend development skills and API integration knowledge.
