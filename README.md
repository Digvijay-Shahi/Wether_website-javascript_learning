# 🌦️ Simple Weather App (Learning Project)

This is a beginner-friendly **Weather App** I built while learning **JavaScript**, **DOM manipulation**, and **API handling**.  
It fetches real-time weather data from the [OpenWeatherMap API](https://openweathermap.org/) and displays it to the user.

---

## 🚀 Features
- Search weather by city name 🌍
- Shows:
  - City name
  - Current temperature (°C)
  - Weather description (e.g., cloudy, sunny)
- Error handling: shows a message if the city is not found
- Built using only **vanilla JavaScript**

---

## 🛠️ Technologies Used
- **HTML** → page structure  
- **CSS** → basic styling (with `hidden` class to toggle visibility)  
- **JavaScript (ES6)** → DOM manipulation & API handling  
- **OpenWeatherMap API** → to fetch live weather data  

---

## 📂 Project Structure
weather-app/
│-- index.html # Main HTML file
│-- style.css # CSS styling (optional)
│-- script.js # JavaScript logic


---

## 📖 How It Works
1. User enters a city name in the input field.  
2. Clicking the **Get Weather** button triggers an API request to OpenWeatherMap.  
3. If the city is found:
   - City name, temperature, and weather description are displayed.  
4. If the city is not found:
   - An error message is shown instead.  

---

## ▶️ How to Run
1. Clone or download this repository.  
2. Open `index.html` in your browser.  
3. Enter a city name and click **Get Weather**.  

> ⚠️ You’ll need an **API key** from [OpenWeatherMap](https://openweathermap.org/api).  
> Replace the value of `API_KEY` in `script.js` with your own key.

---

## 🧑‍💻 What I Learned
- How to use `fetch()` with `async/await` to call APIs.  
- How to handle errors with `try...catch`.  
- How to update DOM elements dynamically.  
- How to show/hide sections with CSS classes (`hidden`).  

---

## 🔮 Future Improvements
- Allow pressing **Enter key** to fetch weather.  
- Show extra details (humidity, wind speed, feels like, etc.).  
- Add icons/images for weather conditions.  
- Improve design with better CSS or frameworks like **Tailwind**.  

---

✨ *This was a learning project to strengthen my JavaScript and API handling skills.*