// api.js - Appels API externes pour TaskMaster Pro

class API {
    constructor() {
        this.weatherApiKey = 'YOUR_OPENWEATHERMAP_API_KEY'; // Remplacez par votre clé API
        this.weatherBaseUrl = 'https://api.openweathermap.org/data/2.5/weather';
    }

    async getWeather(city = 'Paris') {
        try {
            const response = await fetch(`${this.weatherBaseUrl}?q=${city}&appid=${this.weatherApiKey}&units=metric&lang=fr`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des données météo');
            }
            const data = await response.json();
            return this.formatWeatherData(data);
        } catch (error) {
            console.error('Erreur API météo:', error);
            return this.getMockWeatherData();
        }
    }

    formatWeatherData(data) {
        return {
            temperature: Math.round(data.main.temp),
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            city: data.name,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        };
    }

    getMockWeatherData() {
        return {
            temperature: 20,
            description: 'Ensoleillé',
            icon: '01d',
            city: 'Paris',
            humidity: 65,
            windSpeed: 5.2,
            sunrise: '07:30',
            sunset: '20:15'
        };
    }

    async getWeatherIcon(iconCode) {
        // Retourne l'URL de l'icône météo depuis OpenWeatherMap
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }

    async getMotivationalQuote() {
        try {
            const response = await fetch('https://api.quotable.io/random?tags=motivational');
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération de la citation');
            }
            const data = await response.json();
            return {
                text: data.content,
                author: data.author
            };
        } catch (error) {
            console.error('Erreur API citation:', error);
            return {
                text: "La persévérance est la clé du succès.",
                author: "Anonyme"
            };
        }
    }

    async getProductivityTips() {
        // Simulation d'API pour des conseils de productivité
        const tips = [
            "Décomposez les grandes tâches en petites étapes.",
            "Utilisez la technique Pomodoro pour rester concentré.",
            "Priorisez vos tâches avec la matrice Eisenhower.",
            "Prenez des pauses régulières pour éviter la fatigue.",
            "Célébrez vos accomplissements, même les petits."
        ];
        return tips[Math.floor(Math.random() * tips.length)];
    }

    async sendNotificationToWebhook(webhookUrl, message) {
        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: message })
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur envoi webhook:', error);
            return false;
        }
    }

    async exportTasksToExternalService(serviceUrl, tasks) {
        try {
            const response = await fetch(serviceUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ tasks })
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur export tâches:', error);
            return false;
        }
    }

    async getTimeZoneInfo(timezone = 'Europe/Paris') {
        try {
            const response = await fetch(`https://worldtimeapi.org/api/timezone/${timezone}`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des informations de fuseau horaire');
            }
            const data = await response.json();
            return {
                datetime: data.datetime,
                timezone: data.timezone,
                dayOfWeek: data.day_of_week,
                dayOfYear: data.day_of_year
            };
        } catch (error) {
            console.error('Erreur API fuseau horaire:', error);
            return null;
        }
    }

    async getHolidayInfo(country = 'FR', year = new Date().getFullYear()) {
        try {
            const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des jours fériés');
            }
            const data = await response.json();
            return data.map(holiday => ({
                date: holiday.date,
                name: holiday.localName,
                type: holiday.types.join(', ')
            }));
        } catch (error) {
            console.error('Erreur API jours fériés:', error);
            return [];
        }
    }

    async getInspirationalImage() {
        try {
            const response = await fetch('https://api.unsplash.com/photos/random?query=motivation&orientation=landscape&client_id=YOUR_UNSPLASH_ACCESS_KEY');
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération de l\'image');
            }
            const data = await response.json();
            return {
                url: data.urls.regular,
                description: data.description || data.alt_description,
                author: data.user.name
            };
        } catch (error) {
            console.error('Erreur API image:', error);
            return {
                url: 'https://via.placeholder.com/800x400?text=Motivation',
                description: 'Image de motivation par défaut',
                author: 'TaskMaster Pro'
            };
        }
    }

    async getTaskSuggestions(userTasks) {
        // Simulation d'IA pour suggestions de tâches
        const suggestions = [
            "Réviser vos objectifs hebdomadaires",
            "Faire du sport pour booster votre énergie",
            "Lire un article inspirant",
            "Contacter un ami ou un collègue",
            "Planifier votre journée du lendemain"
        ];

        // Logique simple basée sur les tâches existantes
        if (userTasks.some(task => task.priority === 'high' && task.status === 'pending')) {
            suggestions.unshift("Prioriser les tâches urgentes");
        }

        if (userTasks.length === 0) {
            suggestions.unshift("Commencer par ajouter votre première tâche");
        }

        return suggestions.slice(0, 3);
    }

    async syncWithCalendar(calendarApiUrl, tasks) {
        try {
            const events = tasks.map(task => ({
                title: task.title,
                start: task.dueDate,
                description: task.description,
                priority: task.priority
            }));

            const response = await fetch(calendarApiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ events })
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur synchronisation calendrier:', error);
            return false;
        }
    }

    async getAnalyticsData(tasks) {
        // Calculer des statistiques avancées
        const completedTasks = tasks.filter(task => task.status === 'completed');
        const pendingTasks = tasks.filter(task => task.status === 'pending');

        const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;

        const priorityStats = {
            high: tasks.filter(task => task.priority === 'high').length,
            medium: tasks.filter(task => task.priority === 'medium').length,
            low: tasks.filter(task => task.priority === 'low').length
        };

        const averageCompletionTime = this.calculateAverageCompletionTime(tasks);

        return {
            totalTasks: tasks.length,
            completedTasks: completedTasks.length,
            pendingTasks: pendingTasks.length,
            completionRate: Math.round(completionRate),
            priorityStats,
            averageCompletionTime
        };
    }

    calculateAverageCompletionTime(tasks) {
        const completedTasks = tasks.filter(task => task.status === 'completed' && task.createdAt && task.dueDate);
        if (completedTasks.length === 0) return 0;

        const totalTime = completedTasks.reduce((sum, task) => {
            const created = new Date(task.createdAt);
            const due = new Date(task.dueDate);
            return sum + (due - created);
        }, 0);

        const averageTime = totalTime / completedTasks.length;
        return Math.round(averageTime / (1000 * 60 * 60 * 24)); // en jours
    }

    async backupData(data, backupUrl) {
        try {
            const response = await fetch(backupUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    timestamp: new Date().toISOString(),
                    data: data
                })
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur sauvegarde:', error);
            return false;
        }
    }

    async restoreData(backupUrl) {
        try {
            const response = await fetch(backupUrl);
            if (!response.ok) {
                throw new Error('Erreur lors de la restauration');
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            console.error('Erreur restauration:', error);
            return null;
        }
    }
}

// Initialisation de l'API
const api = new API();

// Fonction pour mettre à jour la météo sur le dashboard
async function updateWeather() {
    const weatherCard = document.getElementById('weatherCard');
    if (!weatherCard) return;

    try {
        const weather = await api.getWeather();
        weatherCard.innerHTML = `
            <div class="weather-icon">${getWeatherEmoji(weather.icon)}</div>
            <div class="weather-info">
                <p id="weatherTemp">${weather.temperature}°C</p>
                <p id="weatherDesc">${weather.description}</p>
                <p>💧 ${weather.humidity}% | 💨 ${weather.windSpeed} m/s</p>
            </div>
        `;
    } catch (error) {
        console.error('Erreur mise à jour météo:', error);
    }
}

function getWeatherEmoji(iconCode) {
    const iconMap = {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '☁️',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌦️', '10n': '🌧️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '❄️', '13n': '❄️',
        '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '☀️';
}

// Mettre à jour la météo au chargement du dashboard
if (document.getElementById('weatherCard')) {
    updateWeather();
}

// Exposer l'API globalement
window.API = API;
window.api = api;