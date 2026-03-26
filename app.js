// app.js - Logique principale de TaskMaster Pro avec animations avancées

class TaskMasterApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.settings = JSON.parse(localStorage.getItem('settings')) || {
            theme: 'light',
            notifications: true,
            autoSave: true,
            soundAlerts: false
        };
        this.currentMonth = new Date().getMonth();
        this.currentYear = new Date().getFullYear();
        this.particles = [];
        this.animationFrame = null;
        this.init();
    }

    init() {
        this.applyTheme();
        this.setupEventListeners();
        this.loadTasks();
        this.updateDashboard();
        this.renderCalendar();
        this.createParticles();
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.animateOnLoad();
        if (document.getElementById('menuToggle')) {
            this.setupMobileMenu();
        }
    }

    // Animations JavaScript avancées
    createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        document.body.appendChild(particlesContainer);

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 6 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observer les éléments à animer
        document.querySelectorAll('.stat-card, .feature-card, .task-list li').forEach((el, index) => {
            el.style.setProperty('--card-index', index);
            observer.observe(el);
        });
    }

    setupHoverEffects() {
        // Effets de survol avancés
        document.querySelectorAll('.stat-card, .feature-card, .task-list li').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e, card);
            });
        });

        // Effets de parallaxe sur la souris
        document.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.stat-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) / 20;
                const deltaY = (e.clientY - centerY) / 20;

                card.style.transform = `translateY(-10px) scale(1.02) rotateX(${deltaY}deg) rotateY(${deltaX}deg)`;
            });
        });

        document.addEventListener('mouseleave', () => {
            document.querySelectorAll('.stat-card').forEach(card => {
                card.style.transform = '';
            });
        });
    }

    createRippleEffect(event, element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
        `;

        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    animateOnLoad() {
        // Animation d'entrée pour les éléments principaux
        const elements = document.querySelectorAll('.hero-content h1, .hero-content p, .hero-image, .nav-link');
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            setTimeout(() => {
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });

        // Animation des statistiques avec délai
        setTimeout(() => {
            this.animateStats();
        }, 1000);
    }

    animateStats() {
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('bounce-in');
            }, index * 200);
        });
    }

    // Animation de transition de page
    pageTransition(callback) {
        const main = document.querySelector('main');
        if (main) {
            main.classList.add('page-transition');
            main.classList.remove('active');

            setTimeout(() => {
                if (callback) callback();
                main.classList.add('active');
            }, 300);
        } else {
            if (callback) callback();
        }
    }

    // Animation de chargement
    showLoadingSpinner(element) {
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.innerHTML = `
            <div class="spinner"></div>
            <style>
                .loading-spinner {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 1000;
                }
                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid rgba(98, 0, 234, 0.1);
                    border-left: 4px solid var(--primary-color);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        `;
        element.appendChild(spinner);
        return spinner;
    }

    hideLoadingSpinner(spinner) {
        if (spinner && spinner.parentNode) {
            spinner.parentNode.removeChild(spinner);
        }
    }

    // Animation de notification améliorée
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} fade-in slide-in-right`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-text">${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 1rem;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            animation: slideInRight 0.5s cubic-bezier(0.4, 0, 0.2, 1), fadeIn 0.5s ease;
        `;

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);

        // Fermeture automatique
        setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);

        // Fermeture manuelle
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.hideNotification(notification);
        });
    }

    hideNotification(notification) {
        notification.style.animation = 'slideOutRight 0.5s cubic-bezier(0.4, 0, 0.2, 1), fadeOut 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    }

    getNotificationColor(type) {
        const colors = {
            success: 'linear-gradient(135deg, #4caf50, #45a049)',
            error: 'linear-gradient(135deg, #f44336, #d32f2f)',
            warning: 'linear-gradient(135deg, #ff9800, #f57c00)',
            info: 'linear-gradient(135deg, #2196f3, #1976d2)'
        };
        return colors[type] || colors.info;
    }

    // Animation de confettis pour les succès
    showConfetti() {
        const confettiCount = 100;
        const colors = ['#6200ea', '#03dac6', '#ff4081', '#ff9800', '#4caf50'];

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                z-index: 1000;
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
                transform: rotate(${Math.random() * 360}deg);
            `;

            document.body.appendChild(confetti);

            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.settings.theme);

        // Animation de transition de thème
        document.body.style.transition = 'background 0.5s ease, color 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    }

    setupEventListeners() {
        // Gestion des tâches
        const addTaskForm = document.getElementById('addTaskForm');
        if (addTaskForm) {
            addTaskForm.addEventListener('submit', (e) => this.addTask(e));
        }

        // Filtres
        const filterPriority = document.getElementById('filterPriority');
        const filterStatus = document.getElementById('filterStatus');
        const clearFilters = document.getElementById('clearFilters');
        if (filterPriority && filterStatus && clearFilters) {
            filterPriority.addEventListener('change', () => this.filterTasks());
            filterStatus.addEventListener('change', () => this.filterTasks());
            clearFilters.addEventListener('click', () => this.clearFilters());
        }

        // Calendrier
        const prevMonth = document.getElementById('prevMonth');
        const nextMonth = document.getElementById('nextMonth');
        if (prevMonth && nextMonth) {
            prevMonth.addEventListener('click', () => this.changeMonth(-1));
            nextMonth.addEventListener('click', () => this.changeMonth(1));
        }

        // Paramètres
        const settingsForm = document.getElementById('settingsForm');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => this.saveSettings(e));
            this.loadSettings();
        }

        // Gestion des données
        const exportData = document.getElementById('exportData');
        const importData = document.getElementById('importData');
        const clearData = document.getElementById('clearData');
        if (exportData && importData && clearData) {
            exportData.addEventListener('click', () => this.exportData());
            importData.addEventListener('click', () => this.importData());
            clearData.addEventListener('click', () => this.clearData());
        }
    }

    setupMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.querySelector('.nav');
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    addTask(e) {
        e.preventDefault();

        // Animation de chargement
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const spinner = this.showLoadingSpinner(submitBtn);
        submitBtn.disabled = true;
        submitBtn.textContent = 'Ajout en cours...';

        // Simuler un délai pour l'animation
        setTimeout(() => {
            const title = document.getElementById('taskTitle').value;
            const desc = document.getElementById('taskDesc').value;
            const priority = document.getElementById('taskPriority').value;
            const dueDate = document.getElementById('taskDueDate').value;

            const task = {
                id: Date.now(),
                title,
                description: desc,
                priority,
                dueDate,
                status: 'pending',
                createdAt: new Date().toISOString()
            };

            this.tasks.push(task);
            this.saveTasks();
            this.renderTasks();
            this.updateDashboard();
            this.renderCalendar();

            // Reset form avec animation
            this.animateFormReset(form);

            // Masquer le spinner
            this.hideLoadingSpinner(spinner);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;

            // Notification améliorée
            if (this.settings.notifications) {
                this.showNotification('Tâche ajoutée avec succès !', 'success');
                this.showConfetti();
            }

            // Animation de succès sur le bouton
            submitBtn.classList.add('bounce-in');
            setTimeout(() => {
                submitBtn.classList.remove('bounce-in');
            }, 1000);
        }, 800);
    }

    animateFormReset(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach((input, index) => {
            setTimeout(() => {
                input.style.transform = 'scale(0.95)';
                input.style.opacity = '0.7';
                setTimeout(() => {
                    input.value = '';
                    input.style.transform = 'scale(1)';
                    input.style.opacity = '1';
                }, 200);
            }, index * 100);
        });
    }

    renderTasks(filteredTasks = null) {
        const tasksList = document.getElementById('tasksList');
        if (!tasksList) return;

        const tasksToRender = filteredTasks || this.tasks;
        tasksList.innerHTML = '';

        tasksToRender.forEach(task => {
            const li = document.createElement('li');
            li.className = 'fade-in';
            li.innerHTML = `
                <div>
                    <div class="task-title">${task.title}</div>
                    <div class="task-priority ${task.priority}">${task.priority}</div>
                    <div>${task.description}</div>
                    <div>Échéance: ${task.dueDate || 'Aucune'}</div>
                </div>
                <div>
                    <button onclick="app.toggleTaskStatus(${task.id})" class="btn-secondary">
                        ${task.status === 'completed' ? 'Marquer en attente' : 'Marquer terminée'}
                    </button>
                    <button onclick="app.deleteTask(${task.id})" class="btn-danger">Supprimer</button>
                </div>
            `;
            tasksList.appendChild(li);
        });
    }

    toggleTaskStatus(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const oldStatus = task.status;
            task.status = task.status === 'completed' ? 'pending' : 'completed';

            // Animation de transition
            const taskElement = document.querySelector(`[onclick*="toggleTaskStatus(${id})"]`);
            if (taskElement) {
                const li = taskElement.closest('li');
                li.style.transform = 'scale(0.95)';
                li.style.opacity = '0.7';

                setTimeout(() => {
                    this.saveTasks();
                    this.renderTasks();
                    this.updateDashboard();
                    this.renderCalendar();

                    // Animation de succès
                    setTimeout(() => {
                        const newLi = document.querySelector(`[onclick*="toggleTaskStatus(${id})"]`)?.closest('li');
                        if (newLi) {
                            newLi.classList.add('bounce-in');
                            setTimeout(() => {
                                newLi.classList.remove('bounce-in');
                            }, 1000);
                        }
                    }, 100);
                }, 200);
            } else {
                this.saveTasks();
                this.renderTasks();
                this.updateDashboard();
                this.renderCalendar();
            }

            // Notification
            if (this.settings.notifications) {
                const message = task.status === 'completed' ? 'Tâche marquée comme terminée !' : 'Tâche remise en attente';
                this.showNotification(message, 'success');
                if (task.status === 'completed') {
                    this.showConfetti();
                }
            }
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.updateDashboard();
        this.renderCalendar();
    }

    filterTasks() {
        const priorityFilter = document.getElementById('filterPriority').value;
        const statusFilter = document.getElementById('filterStatus').value;

        let filteredTasks = this.tasks;

        if (priorityFilter !== 'all') {
            filteredTasks = filteredTasks.filter(t => t.priority === priorityFilter);
        }

        if (statusFilter !== 'all') {
            filteredTasks = filteredTasks.filter(t => t.status === statusFilter);
        }

        this.renderTasks(filteredTasks);
    }

    clearFilters() {
        document.getElementById('filterPriority').value = 'all';
        document.getElementById('filterStatus').value = 'all';
        this.renderTasks();
    }

    renderCalendar() {
        const calendarGrid = document.getElementById('calendarGrid');
        const currentMonthEl = document.getElementById('currentMonth');
        if (!calendarGrid || !currentMonthEl) return;

        const firstDay = new Date(this.currentYear, this.currentMonth, 1);
        const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        const endDate = new Date(lastDay);
        endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));

        calendarGrid.innerHTML = '';
        currentMonthEl.textContent = `${this.getMonthName(this.currentMonth)} ${this.currentYear}`;

        for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            dayEl.textContent = date.getDate();

            if (date.getMonth() !== this.currentMonth) {
                dayEl.classList.add('other-month');
            }

            const today = new Date();
            if (date.toDateString() === today.toDateString()) {
                dayEl.classList.add('today');
            }

            const tasksOnDay = this.tasks.filter(task => {
                if (!task.dueDate) return false;
                const taskDate = new Date(task.dueDate);
                return taskDate.toDateString() === date.toDateString();
            });

            if (tasksOnDay.length > 0) {
                dayEl.classList.add('has-tasks');
                dayEl.innerHTML += `<br><small>${tasksOnDay.length} tâche(s)</small>`;
            }

            dayEl.addEventListener('click', () => this.showDayDetails(date, tasksOnDay));
            calendarGrid.appendChild(dayEl);
        }
    }

    changeMonth(delta) {
        this.currentMonth += delta;
        if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        } else if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        }
        this.renderCalendar();
    }

    showDayDetails(date, tasks) {
        const dayDetails = document.getElementById('dayDetails');
        if (!dayDetails) return;

        dayDetails.innerHTML = `
            <h3>${date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
            ${tasks.length > 0 ? 
                `<ul>${tasks.map(task => `<li>${task.title} (${task.priority})</li>`).join('')}</ul>` : 
                '<p>Aucune tâche pour ce jour.</p>'}
        `;
    }

    updateDashboard() {
        const completedTasks = this.tasks.filter(t => t.status === 'completed').length;
        const ongoingTasks = this.tasks.filter(t => t.status === 'pending').length;
        const efficiency = this.tasks.length > 0 ? Math.round((completedTasks / this.tasks.length) * 100) : 0;

        const completedEl = document.getElementById('completedTasks');
        const ongoingEl = document.getElementById('ongoingTasks');
        const efficiencyEl = document.getElementById('efficiency');

        if (completedEl) completedEl.textContent = completedTasks;
        if (ongoingEl) ongoingEl.textContent = ongoingTasks;
        if (efficiencyEl) efficiencyEl.textContent = `${efficiency}%`;

        // Graphiques
        this.drawChart('tasksChart', [completedTasks, ongoingTasks], ['Terminées', 'En cours']);
        this.drawChart('ongoingChart', [ongoingTasks, this.tasks.length - ongoingTasks], ['En cours', 'Autres']);
        this.drawChart('efficiencyChart', [efficiency, 100 - efficiency], ['Efficace', 'À améliorer']);

        // Tâches récentes
        const recentTasksEl = document.getElementById('recentTasksList');
        if (recentTasksEl) {
            const recentTasks = this.tasks.slice(-5).reverse();
            recentTasksEl.innerHTML = recentTasks.map(task => 
                `<li>${task.title} - ${task.status === 'completed' ? '✅' : '⏳'}</li>`
            ).join('');
        }
    }

    drawChart(canvasId, data, labels) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const colors = ['#6200ea', '#03dac6', '#ff4081', '#ff9800'];

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw pie chart
        const total = data.reduce((a, b) => a + b, 0);
        let startAngle = 0;

        data.forEach((value, index) => {
            const sliceAngle = (value / total) * 2 * Math.PI;
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2, 60, startAngle, startAngle + sliceAngle);
            ctx.lineTo(canvas.width / 2, canvas.height / 2);
            ctx.fillStyle = colors[index % colors.length];
            ctx.fill();
            startAngle += sliceAngle;
        });

        // Draw labels
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        labels.forEach((label, index) => {
            const angle = startAngle - (data[index] / total) * Math.PI;
            const x = canvas.width / 2 + Math.cos(angle) * 80;
            const y = canvas.height / 2 + Math.sin(angle) * 80;
            ctx.fillText(label, x, y);
        });
    }

    saveSettings(e) {
        e.preventDefault();
        this.settings.theme = document.getElementById('theme').value;
        this.settings.notifications = document.getElementById('notifications').checked;
        this.settings.autoSave = document.getElementById('autoSave').checked;
        this.settings.soundAlerts = document.getElementById('soundAlerts').checked;

        localStorage.setItem('settings', JSON.stringify(this.settings));
        this.applyTheme();
        this.showNotification('Paramètres sauvegardés !');
    }

    loadSettings() {
        document.getElementById('theme').value = this.settings.theme;
        document.getElementById('notifications').checked = this.settings.notifications;
        document.getElementById('autoSave').checked = this.settings.autoSave;
        document.getElementById('soundAlerts').checked = this.settings.soundAlerts;
    }

    exportData() {
        const data = {
            tasks: this.tasks,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'taskmaster-data.json';
        a.click();
        URL.revokeObjectURL(url);
        this.showNotification('Données exportées !');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    if (data.tasks && data.settings) {
                        this.tasks = data.tasks;
                        this.settings = data.settings;
                        this.saveTasks();
                        localStorage.setItem('settings', JSON.stringify(this.settings));
                        this.init();
                        this.showNotification('Données importées avec succès !');
                    } else {
                        throw new Error('Format de fichier invalide');
                    }
                } catch (error) {
                    this.showNotification('Erreur lors de l\'importation : ' + error.message);
                }
            };
            reader.readAsText(file);
        };
        input.click();
    }

    clearData() {
        if (confirm('Êtes-vous sûr de vouloir effacer toutes les données ? Cette action est irréversible.')) {
            this.tasks = [];
            this.settings = {
                theme: 'light',
                notifications: true,
                autoSave: true,
                soundAlerts: false
            };
            localStorage.clear();
            this.init();
            this.showNotification('Toutes les données ont été effacées.');
        }
    }

    saveTasks() {
        if (this.settings.autoSave) {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        }
    }

    loadTasks() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }

    showNotification(message) {
        // Créer une notification simple
        const notification = document.createElement('div');
        notification.className = 'notification fade-in';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1000;
        `;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    getMonthName(month) {
        const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        return months[month];
    }
}

// Initialisation de l'app
const app = new TaskMasterApp();