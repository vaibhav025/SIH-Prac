// Global variables
let currentUser = null;
let currentDrill = null;
let drillTimer = null;
let drillStartTime = null;
const API_URL = 'http://localhost:5000/api';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadUserFromStorage();
    loadDisasters();
    loadDrills();
    loadEmergencyContacts();
    updateDashboard();
});

// Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
}

// Load user from local storage
function loadUserFromStorage() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        document.getElementById('userName').value = currentUser.name || '';
        document.getElementById('userEmail').value = currentUser.email || '';
        document.getElementById('userRole').value = currentUser.role || 'student';
        document.getElementById('userSchool').value = currentUser.school || '';
    }
}

// Save user profile
function saveProfile(event) {
    event.preventDefault();
    
    const userData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value,
        school: document.getElementById('userSchool').value
    };
    
    // Save to backend
    fetch(`${API_URL}/users/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.id) {
            userData.id = data.id;
            currentUser = userData;
            localStorage.setItem('currentUser', JSON.stringify(userData));
            alert('Profile saved successfully!');
            updateDashboard();
        }
    })
    .catch(error => {
        console.error('Error saving profile:', error);
        // Save locally even if backend fails
        currentUser = userData;
        localStorage.setItem('currentUser', JSON.stringify(userData));
        alert('Profile saved locally!');
    });
}

// Load disasters
function loadDisasters() {
    fetch(`${API_URL}/disasters`)
        .then(response => response.json())
        .then(disasters => {
            displayDisasters(disasters);
        })
        .catch(error => {
            console.error('Error loading disasters:', error);
            // Load default disasters if API fails
            displayDefaultDisasters();
        });
}

// Display disasters
function displayDisasters(disasters) {
    const container = document.getElementById('disastersList');
    container.innerHTML = '';
    
    disasters.forEach(disaster => {
        const card = document.createElement('div');
        card.className = 'disaster-card';
        card.innerHTML = `
            <div class="disaster-icon">${getDisasterIcon(disaster.name)}</div>
            <h3>${disaster.name}</h3>
            <p class="disaster-type">${disaster.type}</p>
            <p class="disaster-region">${disaster.region}</p>
            <button onclick="viewDisaster(${disaster.id})" class="btn-primary">Learn More</button>
        `;
        container.appendChild(card);
    });
}

// Display default disasters (fallback)
function displayDefaultDisasters() {
    const defaultDisasters = [
        { id: 1, name: 'Earthquake', type: 'Natural', region: 'North India' },
        { id: 2, name: 'Flood', type: 'Natural', region: 'Coastal Areas' },
        { id: 3, name: 'Fire', type: 'Man-made/Natural', region: 'All Regions' },
        { id: 4, name: 'Cyclone', type: 'Natural', region: 'Eastern Coast' }
    ];
    displayDisasters(defaultDisasters);
}

// Get disaster icon
function getDisasterIcon(disasterName) {
    const icons = {
        'Earthquake': '🏚️',
        'Flood': '🌊',
        'Fire': '🔥',
        'Cyclone': '🌀',
        'Landslide': '⛰️',
        'Drought': '☀️'
    };
    return icons[disasterName] || '⚠️';
}

// View disaster details
function viewDisaster(disasterId) {
    fetch(`${API_URL}/disasters/${disasterId}`)
        .then(response => response.json())
        .then(disaster => {
            displayDisasterDetail(disaster);
            showSection('disasterDetail');
        })
        .catch(error => {
            console.error('Error loading disaster details:', error);
        });
}

// Display disaster detail
function displayDisasterDetail(disaster) {
    const container = document.getElementById('disasterContent');
    container.innerHTML = `
        <h1>${getDisasterIcon(disaster.name)} ${disaster.name}</h1>
        <div class="disaster-info">
            <div class="info-section">
                <h3>Overview</h3>
                <p><strong>Type:</strong> ${disaster.type}</p>
                <p><strong>Common in:</strong> ${disaster.region}</p>
                <p>${disaster.description || 'A natural or man-made disaster that requires preparedness.'}</p>
            </div>
            
            <div class="info-section">
                <h3>Safety Measures</h3>
                <p>${disaster.safety_measures || 'Follow standard safety protocols.'}</p>
            </div>
            
            <div class="info-section do-dont">
                <div class="do-section">
                    <h3>✅ Do's</h3>
                    <ul>
                        ${(disaster.do_list || 'Stay calm, Follow instructions').split(',').map(item => 
                            `<li>${item.trim()}</li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="dont-section">
                    <h3>❌ Don'ts</h3>
                    <ul>
                        ${(disaster.dont_list || 'Do not panic').split(',').map(item => 
                            `<li>${item.trim()}</li>`
                        ).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="quiz-section">
                <h3>Test Your Knowledge</h3>
                <button onclick="startQuiz('${disaster.name}')" class="btn-primary">Take Quiz</button>
            </div>
        </div>
    `;
}

// Load drills
function loadDrills() {
    fetch(`${API_URL}/drills`)
        .then(response => response.json())
        .then(drills => {
            displayDrills(drills);
        })
        .catch(error => {
            console.error('Error loading drills:', error);
            displayDefaultDrills();
        });
}

// Display drills
function displayDrills(drills) {
    const container = document.getElementById('drillsList');
    container.innerHTML = '';
    
    drills.forEach(drill => {
        const card = document.createElement('div');
        card.className = 'drill-card';
        card.innerHTML = `
            <h3>${drill.title}</h3>
            <p class="drill-type">Type: ${drill.disaster_type}</p>
            <p class="drill-duration">Duration: ${drill.duration_seconds} seconds</p>
            <button onclick="loadDrill(${drill.id})" class="btn-primary">Start Drill</button>
        `;
        container.appendChild(card);
    });
}

// Display default drills
function displayDefaultDrills() {
    const defaultDrills = [
        { id: 1, title: 'Earthquake Safety Drill', disaster_type: 'Earthquake', duration_seconds: 60 },
        { id: 2, title: 'Fire Evacuation Drill', disaster_type: 'Fire', duration_seconds: 180 },
        { id: 3, title: 'Flood Response Drill', disaster_type: 'Flood', duration_seconds: 120 }
    ];
    displayDrills(defaultDrills);
}

// Load specific drill
function loadDrill(drillId) {
    // For MVP, use hardcoded drill data
    const drills = {
        1: {
            id: 1,
            title: 'Earthquake Safety Drill',
            instructions: 'Practice Drop, Cover, and Hold On. When alarm sounds: 1) DROP to hands and knees, 2) Take COVER under desk, 3) HOLD ON until shaking stops',
            duration_seconds: 60
        },
        2: {
            id: 2,
            title: 'Fire Evacuation Drill',
            instructions: 'When fire alarm sounds: 1) Leave immediately via nearest exit, 2) Close doors behind you, 3) Use stairs never elevator, 4) Assemble at designated point',
            duration_seconds: 180
        },
        3: {
            id: 3,
            title: 'Flood Response Drill',
            instructions: 'Practice flood response: 1) Move to higher ground/floor, 2) Turn off main electrical switch, 3) Gather emergency supplies, 4) Listen to emergency broadcast',
            duration_seconds: 120
        }
    };
    
    currentDrill = drills[drillId] || drills[1];
    showDrillSimulator();
}

// Show drill simulator
function showDrillSimulator() {
    document.getElementById('drillTitle').textContent = currentDrill.title;
    document.getElementById('drillInstructions').innerHTML = `
        <h3>Instructions:</h3>
        <p>${currentDrill.instructions}</p>
        <div class="drill-steps">
            <h4>Remember:</h4>
            <ul>
                <li>Stay calm and focused</li>
                <li>Follow each step carefully</li>
                <li>Time yourself to improve</li>
            </ul>
        </div>
    `;
    document.getElementById('timerDisplay').textContent = '00:00';
    document.getElementById('drillFeedback').style.display = 'none';
    document.getElementById('startDrillBtn').style.display = 'inline-block';
    document.getElementById('stopDrillBtn').style.display = 'none';
    
    showSection('drillSimulator');
}

// Start drill
function startDrill() {
    drillStartTime = Date.now();
    document.getElementById('startDrillBtn').style.display = 'none';
    document.getElementById('stopDrillBtn').style.display = 'inline-block';
    
    // Add visual/audio alert
    document.getElementById('drillSimulator').classList.add('drill-active');
    playDrillAlert();
    
    // Start timer
    let seconds = 0;
    drillTimer = setInterval(() => {
        seconds++;
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        document.getElementById('timerDisplay').textContent = 
            `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        // Auto-stop at max duration
        if (seconds >= currentDrill.duration_seconds) {
            stopDrill();
        }
    }, 1000);
}

// Stop drill
function stopDrill() {
    if (drillTimer) {
        clearInterval(drillTimer);
        drillTimer = null;
    }
    
    const duration = Math.floor((Date.now() - drillStartTime) / 1000);
    const score = calculateDrillScore(duration, currentDrill.duration_seconds);
    
    document.getElementById('drillSimulator').classList.remove('drill-active');
    document.getElementById('startDrillBtn').style.display = 'inline-block';
    document.getElementById('stopDrillBtn').style.display = 'none';
    
    // Show feedback
    showDrillFeedback(duration, score);
    
    // Save progress
    saveDrillProgress(currentDrill.id, score);
}

// Calculate drill score
function calculateDrillScore(actualDuration, targetDuration) {
    if (actualDuration <= targetDuration) {
        return 100;
    } else if (actualDuration <= targetDuration * 1.5) {
        return 80;
    } else if (actualDuration <= targetDuration * 2) {
        return 60;
    } else {
        return 40;
    }
}

// Show drill feedback
function showDrillFeedback(duration, score) {
    const feedback = document.getElementById('drillFeedback');
    let message = '';
    
    if (score === 100) {
        message = 'Excellent! You completed the drill within the target time.';
    } else if (score >= 80) {
        message = 'Good job! You completed the drill successfully.';
    } else if (score >= 60) {
        message = 'Not bad, but there\'s room for improvement. Practice more!';
    } else {
        message = 'Keep practicing! Speed and accuracy are important in emergencies.';
    }
    
    feedback.innerHTML = `
        <h3>Drill Complete!</h3>
        <p>Time taken: ${Math.floor(duration / 60)}:${(duration % 60).toString().padStart(2, '0')}</p>
        <p>Score: ${score}/100</p>
        <p>${message}</p>
    `;
    feedback.style.display = 'block';
}

// Save drill progress
function saveDrillProgress(drillId, score) {
    if (currentUser && currentUser.id) {
        fetch(`${API_URL}/drills/complete`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user_id: currentUser.id,
                drill_id: drillId,
                score: score
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Drill progress saved');
            updateDashboard();
        })
        .catch(error => {
            console.error('Error saving drill progress:', error);
        });
    }
    
    // Save locally
    const progress = JSON.parse(localStorage.getItem('drillProgress') || '[]');
    progress.push({
        drillId: drillId,
        score: score,
        date: new Date().toISOString()
    });
    localStorage.setItem('drillProgress', JSON.stringify(progress));
}

// Play drill alert sound (simulated)
function playDrillAlert() {
    // In a real app, this would play an actual alert sound
    console.log('🔔 DRILL ALERT SOUND PLAYING...');
}

// Start quick drill
function startQuickDrill() {
    // Load a random drill
    loadDrill(Math.floor(Math.random() * 3) + 1);
}

// Load emergency contacts
function loadEmergencyContacts() {
    fetch(`${API_URL}/emergency-contacts`)
        .then(response => response.json())
        .then(contacts => {
            displayEmergencyContacts(contacts);
        })
        .catch(error => {
            console.error('Error loading contacts:', error);
            displayDefaultContacts();
        });
}

// Display emergency contacts
function displayEmergencyContacts(contacts) {
    const container = document.getElementById('contactsList');
    container.innerHTML = '';
    
    contacts.forEach(contact => {
        const card = document.createElement('div');
        card.className = 'contact-card';
        card.innerHTML = `
            <h3>${contact.name}</h3>
            <p class="contact-org">${contact.organization}</p>
            <p class="contact-phone">📞 <a href="tel:${contact.phone}">${contact.phone}</a></p>
            ${contact.email ? `<p class="contact-email">📧 ${contact.email}</p>` : ''}
            <p class="contact-type">${contact.service_type}</p>
        `;
        container.appendChild(card);
    });
}

// Display default contacts
function displayDefaultContacts() {
    const defaultContacts = [
        { name: 'National Emergency', organization: 'NDRF', phone: '112', service_type: 'Emergency' },
        { name: 'Fire Department', organization: 'Fire Services', phone: '101', service_type: 'Fire' },
        { name: 'Police', organization: 'Police Department', phone: '100', service_type: 'Security' },
        { name: 'Ambulance', organization: 'Medical Services', phone: '108', service_type: 'Medical' }
    ];
    displayEmergencyContacts(defaultContacts);
}

// Update dashboard
function updateDashboard() {
    // Get local progress
    const drillProgress = JSON.parse(localStorage.getItem('drillProgress') || '[]');
    
    // Update stats
    document.getElementById('drillsPracticed').textContent = drillProgress.length;
    
    const avgScore = drillProgress.length > 0 
        ? Math.round(drillProgress.reduce((sum, p) => sum + p.score, 0) / drillProgress.length)
        : 0;
    document.getElementById('safetyScore').textContent = avgScore + '%';
    
    // Update activity list
    const activityList = document.getElementById('activityList');
    if (drillProgress.length > 0) {
        const recentActivities = drillProgress.slice(-3).reverse();
        activityList.innerHTML = recentActivities.map(activity => `
            <div class="activity-item">
                <span>Completed drill - Score: ${activity.score}/100</span>
                <span class="activity-date">${new Date(activity.date).toLocaleDateString()}</span>
            </div>
        `).join('');
    }
}

// Filter disasters by region
function filterDisasters() {
    const filter = document.getElementById('regionFilter').value;
    // Implementation for filtering
    console.log('Filtering by region:', filter);
    loadDisasters(); // Reload with filter
}

// Start quiz (placeholder)
function startQuiz(disasterName) {
    alert(`Quiz for ${disasterName} coming soon! This feature will test your knowledge about ${disasterName} safety measures.`);
}
