const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Initialize SQLite database
const db = new sqlite3.Database(path.join(__dirname, '../database/disaster_edu.db'));

// Create tables if they don't exist
db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        role TEXT NOT NULL,
        school TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Disasters table
    db.run(`CREATE TABLE IF NOT EXISTS disasters (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        region TEXT NOT NULL,
        description TEXT,
        safety_measures TEXT,
        do_list TEXT,
        dont_list TEXT
    )`);

    // Educational modules table
    db.run(`CREATE TABLE IF NOT EXISTS modules (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        disaster_id INTEGER,
        content TEXT,
        difficulty_level TEXT,
        duration_minutes INTEGER,
        FOREIGN KEY (disaster_id) REFERENCES disasters(id)
    )`);

    // Drills table
    db.run(`CREATE TABLE IF NOT EXISTS drills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        disaster_type TEXT NOT NULL,
        instructions TEXT,
        duration_seconds INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // User progress table
    db.run(`CREATE TABLE IF NOT EXISTS user_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        module_id INTEGER,
        drill_id INTEGER,
        completed BOOLEAN DEFAULT 0,
        score INTEGER,
        completed_at DATETIME,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (module_id) REFERENCES modules(id),
        FOREIGN KEY (drill_id) REFERENCES drills(id)
    )`);

    // Emergency contacts table
    db.run(`CREATE TABLE IF NOT EXISTS emergency_contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        organization TEXT,
        phone TEXT NOT NULL,
        email TEXT,
        region TEXT,
        service_type TEXT
    )`);

    // Insert sample disaster data for India
    const disasters = [
        {
            name: 'Earthquake',
            type: 'Natural',
            region: 'North India (Himalayas)',
            description: 'Sudden shaking of earth surface due to tectonic movements',
            safety_measures: 'Drop, Cover, and Hold On. Stay away from windows and heavy objects.',
            do_list: 'Drop to hands and knees, Take cover under desk/table, Hold on to shelter, Stay where you are until shaking stops',
            dont_list: 'Do not run outside, Do not stand in doorway, Do not use elevators, Do not panic'
        },
        {
            name: 'Flood',
            type: 'Natural',
            region: 'Coastal Areas, River Plains',
            description: 'Overflow of water submerging usually dry land',
            safety_measures: 'Move to higher ground immediately. Avoid walking in moving water.',
            do_list: 'Listen to weather updates, Move to higher floors, Turn off electricity, Store drinking water',
            dont_list: 'Do not walk through moving water, Do not drive through floods, Do not touch electrical equipment'
        },
        {
            name: 'Fire',
            type: 'Man-made/Natural',
            region: 'All Regions',
            description: 'Uncontrolled burning causing damage to life and property',
            safety_measures: 'Use fire extinguisher for small fires. Evacuate for large fires.',
            do_list: 'Sound the alarm, Evacuate calmly, Use stairs not elevator, Call fire department',
            dont_list: 'Do not use elevators, Do not go back for belongings, Do not open hot doors'
        },
        {
            name: 'Cyclone',
            type: 'Natural',
            region: 'Eastern Coast (Bay of Bengal)',
            description: 'Violent rotating storm with strong winds and rain',
            safety_measures: 'Stay indoors in strongest part of building. Keep emergency kit ready.',
            do_list: 'Board up windows, Store water and food, Stay tuned to radio, Move to safe shelter',
            dont_list: 'Do not go outside, Do not use candles, Do not touch fallen power lines'
        }
    ];

    // Insert sample disasters
    const insertDisaster = db.prepare(`INSERT OR IGNORE INTO disasters 
        (name, type, region, description, safety_measures, do_list, dont_list) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`);
    
    disasters.forEach(d => {
        insertDisaster.run(d.name, d.type, d.region, d.description, 
            d.safety_measures, d.do_list, d.dont_list);
    });
    insertDisaster.finalize();

    // Insert sample emergency contacts
    const contacts = [
        { name: 'National Emergency', organization: 'NDRF', phone: '112', email: 'help@ndrf.gov.in', region: 'All India', service_type: 'Emergency' },
        { name: 'Fire Department', organization: 'Fire Services', phone: '101', email: '', region: 'All India', service_type: 'Fire' },
        { name: 'Police', organization: 'Police Department', phone: '100', email: '', region: 'All India', service_type: 'Security' },
        { name: 'Ambulance', organization: 'Medical Services', phone: '108', email: '', region: 'All India', service_type: 'Medical' },
        { name: 'Disaster Management', organization: 'NDMA', phone: '1078', email: 'controlroom@ndma.gov.in', region: 'All India', service_type: 'Disaster' }
    ];

    const insertContact = db.prepare(`INSERT OR IGNORE INTO emergency_contacts 
        (name, organization, phone, email, region, service_type) 
        VALUES (?, ?, ?, ?, ?, ?)`);
    
    contacts.forEach(c => {
        insertContact.run(c.name, c.organization, c.phone, c.email, c.region, c.service_type);
    });
    insertContact.finalize();

    // Insert sample drills
    const drills = [
        { 
            title: 'Earthquake Safety Drill', 
            disaster_type: 'Earthquake', 
            instructions: 'Practice Drop, Cover, and Hold On. When alarm sounds: 1) DROP to hands and knees, 2) Take COVER under desk, 3) HOLD ON until shaking stops', 
            duration: 60 
        },
        { 
            title: 'Fire Evacuation Drill', 
            disaster_type: 'Fire', 
            instructions: 'When fire alarm sounds: 1) Leave immediately via nearest exit, 2) Close doors behind you, 3) Use stairs never elevator, 4) Assemble at designated point', 
            duration: 180 
        },
        { 
            title: 'Flood Response Drill', 
            disaster_type: 'Flood', 
            instructions: 'Practice flood response: 1) Move to higher ground/floor, 2) Turn off main electrical switch, 3) Gather emergency supplies, 4) Listen to emergency broadcast', 
            duration: 120 
        }
    ];

    const insertDrill = db.prepare(`INSERT OR IGNORE INTO drills 
        (title, disaster_type, instructions, duration_seconds) 
        VALUES (?, ?, ?, ?)`);
    
    drills.forEach(d => {
        insertDrill.run(d.title, d.disaster_type, d.instructions, d.duration);
    });
    insertDrill.finalize();
});

// API Routes

// Get all disasters
app.get('/api/disasters', (req, res) => {
    db.all("SELECT * FROM disasters", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get specific disaster
app.get('/api/disasters/:id', (req, res) => {
    const { id } = req.params;
    db.get("SELECT * FROM disasters WHERE id = ?", [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(row);
    });
});

// Get all drills
app.get('/api/drills', (req, res) => {
    db.all("SELECT * FROM drills", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get emergency contacts
app.get('/api/emergency-contacts', (req, res) => {
    db.all("SELECT * FROM emergency_contacts", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Register user
app.post('/api/users/register', (req, res) => {
    const { name, email, role, school } = req.body;
    db.run(
        "INSERT INTO users (name, email, role, school) VALUES (?, ?, ?, ?)",
        [name, email, role, school],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ id: this.lastID, message: 'User registered successfully' });
        }
    );
});

// Record drill completion
app.post('/api/drills/complete', (req, res) => {
    const { user_id, drill_id, score } = req.body;
    db.run(
        "INSERT INTO user_progress (user_id, drill_id, completed, score, completed_at) VALUES (?, ?, 1, ?, datetime('now'))",
        [user_id, drill_id, score],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Drill completion recorded' });
        }
    );
});

// Get user progress
app.get('/api/users/:userId/progress', (req, res) => {
    const { userId } = req.params;
    db.all(
        `SELECT up.*, d.title as drill_title, d.disaster_type 
         FROM user_progress up 
         LEFT JOIN drills d ON up.drill_id = d.id 
         WHERE up.user_id = ?`,
        [userId],
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        }
    );
});

// Get educational modules
app.get('/api/modules', (req, res) => {
    db.all("SELECT * FROM modules", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Add educational module
app.post('/api/modules', (req, res) => {
    const { title, disaster_id, content, difficulty_level, duration_minutes } = req.body;
    db.run(
        "INSERT INTO modules (title, disaster_id, content, difficulty_level, duration_minutes) VALUES (?, ?, ?, ?, ?)",
        [title, disaster_id, content, difficulty_level, duration_minutes],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ id: this.lastID, message: 'Module added successfully' });
        }
    );
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Database initialized with sample data for Indian disaster scenarios');
});

module.exports = app;
