// Global variables
let currentOrientation = 'portrait';
let alarms = [];
let timerInterval = null;
let stopwatchInterval = null;
let stopwatchStartTime = 0;
let stopwatchElapsedTime = 0;
let lapTimes = [];
let isTimerRunning = false;
let isStopwatchRunning = false;

// Weather API configuration
const WEATHER_API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Replace with your API key
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM elements
const orientationIndicator = document.getElementById('orientation-indicator');
const orientationIcon = document.getElementById('orientation-icon');
const orientationText = document.getElementById('orientation-text');

// App containers
const alarmClock = document.getElementById('alarm-clock');
const timer = document.getElementById('timer');
const stopwatch = document.getElementById('stopwatch');
const weather = document.getElementById('weather');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeOrientationDetection();
    initializeAlarmClock();
    initializeTimer();
    initializeStopwatch();
    initializeWeather();
    updateCurrentTime();
    
    // Update time every second
    setInterval(updateCurrentTime, 1000);
    
    // Check alarms every second
    setInterval(checkAlarms, 1000);
});

// Orientation Detection
function initializeOrientationDetection() {
    // Check initial orientation
    detectOrientation();
    
    // Listen for orientation changes
    window.addEventListener('orientationchange', detectOrientation);
    window.addEventListener('resize', detectOrientation);
    
    // Use device orientation API if available
    if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', handleDeviceOrientation);
    }
}

function detectOrientation() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const orientation = window.orientation || 0;
    
    let newOrientation = 'portrait';
    let orientationName = 'Portrait Upright';
    let iconClass = 'fas fa-mobile-alt';
    
    if (width > height) {
        // Landscape
        if (orientation === 90 || (width > height && window.screen && window.screen.orientation && window.screen.orientation.angle === 90)) {
            newOrientation = 'landscape-right';
            orientationName = 'Landscape Right';
            iconClass = 'fas fa-tablet-alt';
        } else {
            newOrientation = 'landscape-left';
            orientationName = 'Landscape Left';
            iconClass = 'fas fa-tablet-alt';
        }
    } else {
        // Portrait
        if (orientation === 180 || (height > width && window.screen && window.screen.orientation && window.screen.orientation.angle === 180)) {
            newOrientation = 'portrait-upside-down';
            orientationName = 'Portrait Upside Down';
            iconClass = 'fas fa-mobile-alt';
        } else {
            newOrientation = 'portrait';
            orientationName = 'Portrait Upright';
            iconClass = 'fas fa-mobile-alt';
        }
    }
    
    if (newOrientation !== currentOrientation) {
        currentOrientation = newOrientation;
        updateOrientationIndicator(orientationName, iconClass);
        switchApp();
    }
}

function handleDeviceOrientation(event) {
    // Additional device orientation handling for more precise detection
    const beta = event.beta; // -180 to 180 (front/back tilt)
    const gamma = event.gamma; // -90 to 90 (left/right tilt)
    
    // This can be used for more precise orientation detection
    // For now, we'll rely on the screen orientation API
}

function updateOrientationIndicator(name, iconClass) {
    orientationText.textContent = name;
    orientationIcon.className = iconClass;
    
    // Add animation
    orientationIndicator.style.transform = 'scale(1.1)';
    setTimeout(() => {
        orientationIndicator.style.transform = 'scale(1)';
    }, 200);
}

function switchApp() {
    // Hide all apps
    [alarmClock, timer, stopwatch, weather].forEach(app => {
        app.classList.remove('active');
    });
    
    // Show appropriate app based on orientation
    switch (currentOrientation) {
        case 'portrait':
            alarmClock.classList.add('active');
            break;
        case 'portrait-upside-down':
            timer.classList.add('active');
            break;
        case 'landscape-right':
            stopwatch.classList.add('active');
            break;
        case 'landscape-left':
            weather.classList.add('active');
            loadWeather();
            break;
    }
}

// Alarm Clock Functions
function initializeAlarmClock() {
    const setAlarmBtn = document.getElementById('set-alarm');
    const alarmTimeInput = document.getElementById('alarm-time');
    
    setAlarmBtn.addEventListener('click', setAlarm);
    alarmTimeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            setAlarm();
        }
    });
}

function setAlarm() {
    const alarmTime = document.getElementById('alarm-time').value;
    if (!alarmTime) return;
    
    const alarm = {
        id: Date.now(),
        time: alarmTime,
        active: true
    };
    
    alarms.push(alarm);
    updateAlarmsList();
    document.getElementById('alarm-time').value = '07:00';
    
    // Show confirmation
    showNotification('Alarm set for ' + alarmTime);
}

function updateAlarmsList() {
    const container = document.getElementById('alarms-container');
    container.innerHTML = '';
    
    alarms.forEach(alarm => {
        const alarmItem = document.createElement('div');
        alarmItem.className = 'alarm-item';
        alarmItem.innerHTML = `
            <span>${alarm.time}</span>
            <button class="delete-alarm" onclick="deleteAlarm(${alarm.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        container.appendChild(alarmItem);
    });
}

function deleteAlarm(id) {
    alarms = alarms.filter(alarm => alarm.id !== id);
    updateAlarmsList();
}

function checkAlarms() {
    const now = new Date();
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                       now.getMinutes().toString().padStart(2, '0');
    
    alarms.forEach(alarm => {
        if (alarm.active && alarm.time === currentTime) {
            triggerAlarm(alarm);
        }
    });
}

function triggerAlarm(alarm) {
    // Play sound
    const audio = document.getElementById('alarm-sound');
    audio.play();
    
    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Alarm', {
            body: `Time to wake up! It's ${alarm.time}`,
            icon: '/favicon.ico'
        });
    } else {
        showNotification(`Alarm: ${alarm.time}`);
    }
    
    // Deactivate alarm
    alarm.active = false;
    updateAlarmsList();
}

// Timer Functions
function initializeTimer() {
    const startBtn = document.getElementById('start-timer');
    const pauseBtn = document.getElementById('pause-timer');
    const resetBtn = document.getElementById('reset-timer');
    
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
}

function startTimer() {
    if (isTimerRunning) return;
    
    const minutes = parseInt(document.getElementById('minutes').value) || 0;
    const seconds = parseInt(document.getElementById('seconds').value) || 0;
    let totalSeconds = minutes * 60 + seconds;
    
    if (totalSeconds <= 0) return;
    
    isTimerRunning = true;
    document.getElementById('start-timer').disabled = true;
    document.getElementById('pause-timer').disabled = false;
    
    timerInterval = setInterval(() => {
        totalSeconds--;
        
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            isTimerRunning = false;
            document.getElementById('start-timer').disabled = false;
            document.getElementById('pause-timer').disabled = true;
            
            // Play sound
            const audio = document.getElementById('timer-sound');
            audio.play();
            
            showNotification('Timer finished!');
            return;
        }
        
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        document.getElementById('timer-time').textContent = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function pauseTimer() {
    if (!isTimerRunning) return;
    
    clearInterval(timerInterval);
    isTimerRunning = false;
    document.getElementById('start-timer').disabled = false;
    document.getElementById('pause-timer').disabled = true;
}

function resetTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    document.getElementById('start-timer').disabled = false;
    document.getElementById('pause-timer').disabled = true;
    document.getElementById('timer-time').textContent = '00:00';
    document.getElementById('minutes').value = '5';
    document.getElementById('seconds').value = '0';
}

// Stopwatch Functions
function initializeStopwatch() {
    const startBtn = document.getElementById('start-stopwatch');
    const stopBtn = document.getElementById('stop-stopwatch');
    const resetBtn = document.getElementById('reset-stopwatch');
    const lapBtn = document.getElementById('lap-stopwatch');
    
    startBtn.addEventListener('click', startStopwatch);
    stopBtn.addEventListener('click', stopStopwatch);
    resetBtn.addEventListener('click', resetStopwatch);
    lapBtn.addEventListener('click', lapStopwatch);
}

function startStopwatch() {
    if (isStopwatchRunning) return;
    
    isStopwatchRunning = true;
    stopwatchStartTime = Date.now() - stopwatchElapsedTime;
    
    document.getElementById('start-stopwatch').disabled = true;
    document.getElementById('stop-stopwatch').disabled = false;
    document.getElementById('lap-stopwatch').disabled = false;
    
    stopwatchInterval = setInterval(updateStopwatch, 10);
}

function stopStopwatch() {
    if (!isStopwatchRunning) return;
    
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
    stopwatchElapsedTime = Date.now() - stopwatchStartTime;
    
    document.getElementById('start-stopwatch').disabled = false;
    document.getElementById('stop-stopwatch').disabled = true;
    document.getElementById('lap-stopwatch').disabled = true;
}

function resetStopwatch() {
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
    stopwatchElapsedTime = 0;
    
    document.getElementById('start-stopwatch').disabled = false;
    document.getElementById('stop-stopwatch').disabled = true;
    document.getElementById('lap-stopwatch').disabled = true;
    document.getElementById('stopwatch-time').textContent = '00:00:00.00';
    
    lapTimes = [];
    updateLapTimes();
}

function lapStopwatch() {
    if (!isStopwatchRunning) return;
    
    const currentTime = Date.now() - stopwatchStartTime;
    const lapTime = formatStopwatchTime(currentTime);
    
    lapTimes.push({
        lap: lapTimes.length + 1,
        time: lapTime,
        total: formatStopwatchTime(currentTime)
    });
    
    updateLapTimes();
}

function updateStopwatch() {
    const currentTime = Date.now() - stopwatchStartTime;
    document.getElementById('stopwatch-time').textContent = formatStopwatchTime(currentTime);
}

function formatStopwatchTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((milliseconds % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
}

function updateLapTimes() {
    const container = document.getElementById('lap-container');
    container.innerHTML = '';
    
    lapTimes.forEach(lap => {
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span>Lap ${lap.lap}</span>
            <span>${lap.time}</span>
        `;
        container.appendChild(lapItem);
    });
}

// Weather Functions
function initializeWeather() {
    const searchBtn = document.getElementById('search-weather');
    const cityInput = document.getElementById('city-input');
    
    searchBtn.addEventListener('click', loadWeather);
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loadWeather();
        }
    });
    
    // Load weather on initialization
    loadWeather();
}

async function loadWeather() {
    const cityInput = document.getElementById('city-input');
    const city = cityInput.value.trim();
    
    if (!city) return;
    
    // Show loading state
    document.getElementById('weather-description').textContent = 'Loading...';
    document.getElementById('weather-description').classList.add('loading');
    
    try {
        // Note: You need to replace YOUR_OPENWEATHERMAP_API_KEY with an actual API key
        // For demo purposes, we'll use a mock response
        const weatherData = await getWeatherData(city);
        displayWeather(weatherData);
    } catch (error) {
        console.error('Error loading weather:', error);
        document.getElementById('weather-description').textContent = 'Error loading weather';
        document.getElementById('weather-description').classList.remove('loading');
    }
}

async function getWeatherData(city) {
    // For demo purposes, return mock data
    // In production, replace this with actual API call:
    /*
    const response = await fetch(`${WEATHER_BASE_URL}?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);
    if (!response.ok) {
        throw new Error('Weather data not available');
    }
    return await response.json();
    */
    
    // Mock data for demonstration
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                main: {
                    temp: Math.floor(Math.random() * 30) + 5,
                    humidity: Math.floor(Math.random() * 40) + 40
                },
                weather: [{
                    description: ['sunny', 'cloudy', 'rainy', 'partly cloudy'][Math.floor(Math.random() * 4)]
                }],
                wind: {
                    speed: Math.floor(Math.random() * 10) + 1
                },
                name: city
            });
        }, 1000);
    });
}

function displayWeather(data) {
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('wind-speed').textContent = data.wind.speed;
    document.getElementById('weather-description').textContent = data.weather[0].description;
    document.getElementById('city-name').textContent = data.name;
    
    // Set weather icon
    const weatherIcon = document.getElementById('weather-icon');
    const description = data.weather[0].description.toLowerCase();
    
    if (description.includes('sun') || description.includes('clear')) {
        weatherIcon.className = 'fas fa-sun';
    } else if (description.includes('cloud')) {
        weatherIcon.className = 'fas fa-cloud';
    } else if (description.includes('rain')) {
        weatherIcon.className = 'fas fa-cloud-rain';
    } else if (description.includes('snow')) {
        weatherIcon.className = 'fas fa-snowflake';
    } else {
        weatherIcon.className = 'fas fa-cloud-sun';
    }
    
    document.getElementById('weather-description').classList.remove('loading');
}

// Utility Functions
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString();
    
    const timeDisplay = document.getElementById('current-time-display');
    const dateDisplay = document.getElementById('current-date');
    
    if (timeDisplay) timeDisplay.textContent = timeString;
    if (dateDisplay) dateDisplay.textContent = dateString;
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        z-index: 10000;
        font-weight: 600;
        backdrop-filter: blur(10px);
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Request notification permission
if ('Notification' in window) {
    Notification.requestPermission();
}

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause timers if needed
        if (isTimerRunning) {
            pauseTimer();
        }
        if (isStopwatchRunning) {
            stopStopwatch();
        }
    }
});

// Handle beforeunload to clean up
window.addEventListener('beforeunload', function() {
    if (timerInterval) clearInterval(timerInterval);
    if (stopwatchInterval) clearInterval(stopwatchInterval);
}); 