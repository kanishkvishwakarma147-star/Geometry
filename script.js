// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    initializeAnimations();
    initializeNavigation();
    initializeTheme();
    initializeChatbot();
    initializeCalculator();
    initializeChallenges();
}

// AOS (Animate On Scroll) Simulation
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Theme toggle functionality
function initializeTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const currentTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Chatbot functionality
function initializeChatbot() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.querySelector('.chatbot-container');
    const closeChatbot = document.getElementById('close-chatbot');
    const sendMessage = document.getElementById('send-message');
    const chatInput = document.getElementById('chatbot-input');
    const chatMessages = document.getElementById('chatbot-messages');

    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('active');
    });

    closeChatbot.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });

    sendMessage.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });

    function sendChatMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Simulate thinking delay
            setTimeout(() => {
                const response = generateChatbotResponse(message);
                addMessage(response, 'bot');
            }, 1000);
        }
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function generateChatbotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        const responses = {
            greeting: "Hello! I'm your Geometry Assistant. I can help explain surface area, volume, formulas, or real-world applications. What would you like to know?",
            volume: "Volume is the amount of 3D space an object occupies. For example, a cube's volume is calculated as V = a³ where 'a' is the side length.",
            surface: "Surface area is the total area that the surface of a 3D object occupies. A cube's surface area is A = 6a².",
            ratio: "The surface area to volume ratio is crucial in nature and engineering. Small objects have high ratios (good for heat/nutrient exchange), while large objects have low ratios (good for conservation).",
            application: "Surface area and volume are used in packaging design, architecture, biology (cell size), and even cooking! For example, crushed ice melts faster than large cubes due to higher surface area.",
            formula: "Common formulas:\n• Cube: V = a³, A = 6a²\n• Sphere: V = 4/3πr³, A = 4πr²\n• Cylinder: V = πr²h, A = 2πr(h + r)\n• Cone: V = 1/3πr²h, A = πr(r + √(h² + r²))",
            help: "I can help with:\n• Explaining volume and surface area\n• Providing formulas for different shapes\n• Real-world applications\n• The surface area to volume ratio concept\n• Calculations and examples\nWhat specific topic interests you?"
        };

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return responses.greeting;
        } else if (lowerMessage.includes('volume')) {
            return responses.volume;
        } else if (lowerMessage.includes('surface')) {
            return responses.surface;
        } else if (lowerMessage.includes('ratio')) {
            return responses.ratio;
        } else if (lowerMessage.includes('application') || lowerMessage.includes('real world') || lowerMessage.includes('use')) {
            return responses.application;
        } else if (lowerMessage.includes('formula')) {
            return responses.formula;
        } else if (lowerMessage.includes('help')) {
            return responses.help;
        } else {
            return "That's an interesting question about geometry! Could you be more specific? I can help with volume, surface area, formulas, or real-world applications.";
        }
    }
}

// Calculator functionality
function initializeCalculator() {
    const shapeOptions = document.querySelectorAll('.shape-option');
    
    shapeOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            shapeOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            option.classList.add('active');
            
            const shape = option.getAttribute('data-shape');
            showShapeInputs(shape);
        });
    });

    function showShapeInputs(shape) {
        // Hide all input sections
        document.querySelectorAll('.shape-inputs').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected input section
        document.getElementById(`${shape}-inputs`).classList.add('active');
    }
}

// Calculate geometry based on selected shape
function calculateGeometry() {
    const activeShape = document.querySelector('.shape-option.active').getAttribute('data-shape');
    let volume, surfaceArea;

    switch(activeShape) {
        case 'cube':
            const side = parseFloat(document.getElementById('cube-side').value);
            if (side && side > 0) {
                volume = Math.pow(side, 3);
                surfaceArea = 6 * Math.pow(side, 2);
            }
            break;
            
        case 'sphere':
            const radius = parseFloat(document.getElementById('sphere-radius').value);
            if (radius && radius > 0) {
                volume = (4/3) * Math.PI * Math.pow(radius, 3);
                surfaceArea = 4 * Math.PI * Math.pow(radius, 2);
            }
            break;
            
        case 'cylinder':
            const cylRadius = parseFloat(document.getElementById('cylinder-radius').value);
            const cylHeight = parseFloat(document.getElementById('cylinder-height').value);
            if (cylRadius && cylHeight && cylRadius > 0 && cylHeight > 0) {
                volume = Math.PI * Math.pow(cylRadius, 2) * cylHeight;
                surfaceArea = 2 * Math.PI * cylRadius * (cylRadius + cylHeight);
            }
            break;
            
        case 'cone':
            const coneRadius = parseFloat(document.getElementById('cone-radius').value);
            const coneHeight = parseFloat(document.getElementById('cone-height').value);
            if (coneRadius && coneHeight && coneRadius > 0 && coneHeight > 0) {
                volume = (1/3) * Math.PI * Math.pow(coneRadius, 2) * coneHeight;
                const slantHeight = Math.sqrt(Math.pow(coneRadius, 2) + Math.pow(coneHeight, 2));
                surfaceArea = Math.PI * coneRadius * (coneRadius + slantHeight);
            }
            break;
    }

    if (volume && surfaceArea) {
        document.getElementById('volume-output').textContent = volume.toFixed(2);
        document.getElementById('surface-output').textContent = surfaceArea.toFixed(2);
    } else {
        document.getElementById('volume-output').textContent = 'Invalid input';
        document.getElementById('surface-output').textContent = 'Invalid input';
    }
}

// Challenges functionality
function initializeChallenges() {
    const shapeButtons = document.querySelectorAll('.shape-btn');
    
    shapeButtons.forEach(button => {
        button.addEventListener('click', () => {
            shapeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const shape = button.getAttribute('data-shape');
            updateMeltingDemo(shape);
        });
    });
}

// Packaging challenge calculation
function calculatePackaging() {
    const length = parseInt(document.getElementById('length').value) || 1;
    const width = parseInt(document.getElementById('width').value) || 1;
    const height = parseInt(document.getElementById('height').value) || 1;
    
    const volume = length * width * height;
    const surfaceArea = 2 * (length * width + length * height + width * height);
    
    document.getElementById('volume-result').textContent = `Volume: ${volume} units³`;
    document.getElementById('surface-result').textContent = `Surface Area: ${surfaceArea} units²`;
    
    let efficiency = 'Poor';
    if (surfaceArea <= 96) efficiency = 'Excellent';
    else if (surfaceArea <= 110) efficiency = 'Good';
    else if (surfaceArea <= 130) efficiency = 'Average';
    
    document.getElementById('efficiency-result').textContent = `Efficiency: ${efficiency}`;
}

// Update melting demo based on shape
function updateMeltingDemo(shape) {
    const saValue = document.getElementById('sa-value');
    const meltSpeed = document.getElementById('melt-speed');
    const iceShape = document.getElementById('ice-cube');
    
    // Reset classes
    iceShape.className = 'ice-shape';
    
    switch(shape) {
        case 'cube':
            iceShape.classList.add('cube-shape');
            saValue.textContent = '6.00';
            meltSpeed.textContent = 'Medium';
            break;
        case 'sphere':
            iceShape.classList.add('sphere-shape');
            saValue.textContent = '4.84';
            meltSpeed.textContent = 'Slow';
            break;
        case 'sheet':
            iceShape.classList.add('sheet-shape');
            saValue.textContent = '8.00';
            meltSpeed.textContent = 'Fast';
            break;
    }
}

// Utility function for smooth scrolling
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Add some sample animations for shapes
document.addEventListener('DOMContentLoaded', function() {
    // Add floating animation to concept cards on hover
    const conceptCards = document.querySelectorAll('.concept-card');
    conceptCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Animate the hero shape periodically
    const shapes = ['cube', 'sphere', 'cylinder', 'cone'];
    let currentShapeIndex = 0;
    
    setInterval(() => {
        const mainShape = document.getElementById('main-shape');
        const shapeInfo = document.querySelector('.shape-info h3');
        
        currentShapeIndex = (currentShapeIndex + 1) % shapes.length;
        const nextShape = shapes[currentShapeIndex];
        
        // Add fade out
        mainShape.style.opacity = '0';
        
        setTimeout(() => {
            // Update shape and info
            mainShape.innerHTML = createShapeHTML(nextShape);
            shapeInfo.textContent = nextShape.charAt(0).toUpperCase() + nextShape.slice(1);
            
            // Add fade in
            mainShape.style.opacity = '1';
        }, 500);
        
    }, 5000);

    function createShapeHTML(shape) {
        switch(shape) {
            case 'cube':
                return `
                    <div class="shape-3d cube-3d">
                        <div class="face front"></div>
                        <div class="face back"></div>
                        <div class="face right"></div>
                        <div class="face left"></div>
                        <div class="face top"></div>
                        <div class="face bottom"></div>
                    </div>
                `;
            case 'sphere':
                return `<div class="shape-3d sphere-3d" style="width: 200px; height: 200px; background: radial-gradient(circle at 30% 30%, var(--primary-color), var(--accent-color)); border-radius: 50%;"></div>`;
            case 'cylinder':
                return `<div class="shape-3d cylinder-3d" style="width: 150px; height: 200px; background: linear-gradient(var(--primary-color), var(--accent-color)); border-radius: 75px/25px;"></div>`;
            case 'cone':
                return `<div class="shape-3d cone-3d" style="width: 0; height: 0; border-left: 100px solid transparent; border-right: 100px solid transparent; border-bottom: 200px solid var(--primary-color);"></div>`;
            default:
                return '';
        }
    }
});