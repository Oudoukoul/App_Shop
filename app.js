// Fonctionnalités communes pour toutes les pages

// Gestion de la navigation active
document.addEventListener('DOMContentLoaded', function() {
    // Mettre à jour la navigation active
    updateActiveNavigation();
    
    // Initialiser les animations
    initializeAnimations();
    
    // Gérer les interactions spécifiques à chaque page
    handlePageSpecificInteractions();
});

function updateActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'accueil.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

function initializeAnimations() {
    // Animation d'apparition des éléments
    const elements = document.querySelectorAll('.feature-card, .stat-card, .activity-item');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function handlePageSpecificInteractions() {
    const pageName = window.location.pathname.split('/').pop();
    
    switch(pageName) {
        case 'accueil.html':
            handleAccueilPage();
            break;
        case 'dashboard.html':
            handleDashboardPage();
            break;
        case 'profil.html':
            handleProfilPage();
            break;
        case 'shop.html':
            handleShopPage();
            break;
    }
}

// Page Accueil
function handleAccueilPage() {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            window.location.href = 'shop.html';
        });
    }
    
    // Animation des feature cards au scroll
    const featureCards = document.querySelectorAll('.feature-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            }
        });
    });
    
    featureCards.forEach(card => observer.observe(card));
}

// Page Dashboard
function handleDashboardPage() {
    // Animation des nombres de statistiques
    animateNumbers();
    
    // Gestion de l'activité récente
    updateRecentActivity();
}

function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 30);
    });
}

function updateRecentActivity() {
    // Simuler une mise à jour de l'activité
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        // Ajouter une animation de pulsation aux nouveaux éléments
        const activities = activityList.querySelectorAll('.activity-item');
        activities.forEach((activity, index) => {
            setTimeout(() => {
                activity.style.animation = 'pulse 2s infinite';
            }, index * 200);
        });
    }
}

// Page Profil
function handleProfilPage() {
    // Gestion du formulaire de profil
    const profileForm = document.querySelector('.profile-form form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveProfile();
        });
    }
    
    // Gestion du changement d'avatar
    const changeAvatarBtn = document.querySelector('.change-avatar');
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', function() {
            // Simuler le changement d'avatar
            const avatarImg = document.querySelector('.avatar-img');
            const randomSeed = Math.random().toString(36).substring(7);
            avatarImg.src = `https://picsum.photos/seed/${randomSeed}/150/150.jpg`;
            
            // Animation de changement
            avatarImg.style.animation = 'rotate 0.5s ease';
            setTimeout(() => {
                avatarImg.style.animation = '';
            }, 500);
        });
    }
    
    // Gestion des préférences
    const checkboxes = document.querySelectorAll('.preference-item input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            savePreferences();
        });
    });
}

function saveProfile() {
    const formData = {
        nom: document.getElementById('nom').value,
        prenom: document.getElementById('prenom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value
    };
    
    // Simuler la sauvegarde
    console.log('Profil sauvegardé:', formData);
    
    // Afficher une notification
    showNotification('Profil mis à jour avec succès!', 'success');
}

function savePreferences() {
    const preferences = {};
    document.querySelectorAll('.preference-item input[type="checkbox"]').forEach(checkbox => {
        preferences[checkbox.nextElementSibling.textContent.trim()] = checkbox.checked;
    });
    
    console.log('Préférences sauvegardées:', preferences);
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// Page Shop (intégration avec le code existant)
function handleShopPage() {
    // Le code existant dans shop.js gère déjà cette page
    console.log('Page boutique initialisée');
}

// Système de notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#05a04d' : '#8052ec'};
        color: white;
        border-radius: 10px;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animations CSS personnalisées
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }
    
    @keyframes rotate {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Gestion du thème (mode sombre/clair)
function toggleTheme() {
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'light') {
        body.style.background = 'linear-gradient(450deg, #1a1a2e, #16213e)';
        localStorage.setItem('theme', 'dark');
    } else {
        body.style.background = 'linear-gradient(450deg, #8052ec, #d161ff)';
        localStorage.setItem('theme', 'light');
    }
}

// Charger les préférences au démarrage
function loadPreferences() {
    const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
    
    // Appliquer les préférences de notification
    Object.keys(preferences).forEach(key => {
        const checkbox = document.querySelector(`.preference-item input[type="checkbox"]`);
        if (checkbox && checkbox.nextElementSibling.textContent.includes(key)) {
            checkbox.checked = preferences[key];
        }
    });
    
    // Appliquer le thème
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.style.background = 'linear-gradient(450deg, #1a1a2e, #16213e)';
    }
}

// Initialiser les préférences
loadPreferences();
