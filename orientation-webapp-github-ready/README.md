# 📱 Orientation Utility Web App

A **mobile-first web application** that dynamically changes its functionality based on the orientation of your mobile device. Built with vanilla HTML, CSS, and JavaScript, it provides four different utilities accessible through device orientation.

## 🚀 Features

### 📱 Portrait Upright - **Alarm Clock**
- Real-time digital clock display
- Set multiple alarms with custom times
- Visual and audio notifications
- Delete alarms individually
- Persistent alarm management

### 📱 Portrait Upside Down - **Timer**
- Countdown timer with minutes and seconds
- Start, pause, and reset functionality
- Audio notification when timer completes
- Input validation and user-friendly controls

### 📺 Landscape Right - **Stopwatch**
- High-precision stopwatch with centiseconds
- Start, stop, and reset controls
- Lap time recording and display
- Scrollable lap history

### 📺 Landscape Left - **Weather**
- Real-time weather information
- Temperature, humidity, and wind speed
- Dynamic weather icons
- City search functionality
- OpenWeatherMap API integration

## 🛠 Technical Features

- **Orientation Detection**: Uses multiple APIs for reliable orientation detection
- **Responsive Design**: Mobile-first approach with touch-friendly controls
- **Smooth Transitions**: CSS animations for seamless app switching
- **Audio Notifications**: Built-in sound alerts for alarms and timers
- **Browser Notifications**: Native browser notifications support
- **Progressive Web App**: Works offline and can be installed on devices

## 📋 Prerequisites

- Modern mobile browser (Chrome, Safari, Firefox)
- Internet connection for weather data
- Device with orientation sensors (for best experience)

## 🚀 Quick Start

1. **Clone or download** the project files
2. **Open `index.html`** in your mobile browser
3. **Rotate your device** to access different utilities:
   - 📱 **Portrait Upright** → Alarm Clock
   - 📱 **Portrait Upside Down** → Timer
   - 📺 **Landscape Right** → Stopwatch
   - 📺 **Landscape Left** → Weather

## ⚙️ Weather API Setup (Optional)

For real weather data instead of mock data:

1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `YOUR_OPENWEATHERMAP_API_KEY` in `script.js` line 8
3. Uncomment the actual API call in the `getWeatherData()` function
4. Comment out the mock data section

```javascript
// In script.js, replace this:
const WEATHER_API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';

// And uncomment the actual API call in getWeatherData():
const response = await fetch(`${WEATHER_BASE_URL}?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);
```

## 📱 Usage Guide

### Alarm Clock (Portrait Upright)
1. Set your desired alarm time using the time picker
2. Click "Set Alarm" to add it to your active alarms
3. Alarms will trigger at the specified time with sound and notifications
4. Delete alarms by clicking the trash icon

### Timer (Portrait Upside Down)
1. Enter minutes and seconds in the input fields
2. Click "Start" to begin countdown
3. Use "Pause" to temporarily stop the timer
4. Click "Reset" to return to the original time
5. Timer will alert you when it reaches zero

### Stopwatch (Landscape Right)
1. Click "Start" to begin timing
2. Use "Lap" to record lap times while running
3. Click "Stop" to pause the stopwatch
4. Use "Reset" to clear all times and start over
5. Lap times are displayed in a scrollable list

### Weather (Landscape Left)
1. Enter a city name in the search field
2. Click "Search" or press Enter
3. View current weather conditions
4. Weather updates automatically when switching to this orientation

## 🎨 Design Features

- **Gradient Backgrounds**: Each app has a unique color scheme
- **Glass Morphism**: Modern translucent UI elements
- **Smooth Animations**: CSS transitions for all interactions
- **Touch Optimized**: Large buttons and touch-friendly controls
- **Orientation Indicator**: Visual feedback showing current orientation

## 🔧 Browser Compatibility

- ✅ Chrome (Android)
- ✅ Safari (iOS)
- ✅ Firefox (Mobile)
- ✅ Samsung Internet
- ⚠️ Desktop browsers (limited orientation detection)

## 📱 Mobile Optimization

- **Viewport Meta Tag**: Proper mobile scaling
- **Touch Events**: Optimized for touch interactions
- **Orientation Lock**: Prevents unwanted orientation changes
- **Performance**: Optimized for mobile performance
- **Battery**: Efficient timers and intervals

## 🚨 Permissions

The app may request:
- **Notification Permission**: For alarm and timer alerts
- **Location Permission**: For weather (if using GPS)

## 🔒 Privacy

- No user data is stored or transmitted
- Weather API calls are made directly to OpenWeatherMap
- All functionality runs locally in the browser
- No tracking or analytics

## 🐛 Troubleshooting

### Orientation Not Detecting
- Ensure device has orientation sensors
- Try refreshing the page
- Check if orientation is locked on your device

### Weather Not Loading
- Check internet connection
- Verify API key is correct (if using real weather)
- Try a different city name

### Audio Not Playing
- Check device volume
- Ensure browser allows autoplay
- Try interacting with the page first

### Notifications Not Working
- Grant notification permissions when prompted
- Check browser notification settings
- Some browsers require HTTPS for notifications

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the application.

## 📞 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Ensure you're using a supported mobile browser

---

**Built with ❤️ for mobile users who love utility apps!** 