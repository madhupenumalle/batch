import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'student'
  );
  
  CREATE TABLE IF NOT EXISTS colleges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    location TEXT,
    district TEXT,
    latitude REAL,
    longitude REAL,
    courses TEXT,
    fees TEXT,
    placement_rate TEXT,
    scholarships TEXT,
    website TEXT
  );

  CREATE TABLE IF NOT EXISTS chats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    message TEXT,
    is_bot BOOLEAN,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM colleges').get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare(`
    INSERT INTO colleges (name, location, district, latitude, longitude, courses, fees, placement_rate, scholarships, website)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const colleges = [
    ['BVCITS (Bonam Venkata Chalamayya Institute of Technology and Science)', 'Amalapuram', 'Konaseema', 16.5787, 82.0061, 'CSE, ECE, EEE, ME, CE, AI&ML', '₹55,000/year', '78%', 'Available for merit students', 'https://bvcits.edu.in/'],
    ['BVC Engineering College', 'Odalarevu', 'Konaseema', 16.4809, 81.9968, 'CSE, ECE, IT', '₹60,000/year', '80%', 'State Govt Scholarships', 'https://bvce.edu.in/'],
    ['AIMS (Amalapuram Institute of Management Sciences)', 'Mummidivaram', 'Konaseema', 16.6430, 82.1153, 'CSE, ECE, EEE', '₹50,000/year', '70%', 'Available', 'https://aimscollege.edu.in/'],
    ['SIET (Srinivasa Institute of Engineering and Technology)', 'Cheyyeru, Amalapuram', 'Konaseema', 16.6115, 82.0256, 'CSE, ECE, ME', '₹52,000/year', '75%', 'Available', 'https://sietamp.edu.in/'],
    ['Swarnandhra College of Engineering and Technology', 'Narsapur', 'West Godavari', 16.4345, 81.6811, 'CSE, ECE, IT, ME', '₹65,000/year', '82%', 'Merit based', 'https://swarnandhra.ac.in/'],
    ['Aditya University', 'Surampalem', 'Kakinada', 17.0898, 82.0670, 'CSE, ECE, IT, AI, Data Science', '₹75,000/year', '90%', 'Merit & Sports', 'https://aditya.ac.in/'],
    ['SRKR Engineering College', 'Bhimavaram', 'West Godavari', 16.5658, 81.5228, 'CSE, ECE, IT, ME, CE', '₹85,000/year', '88%', 'Available', 'https://srkrec.edu.in/']
  ];

  colleges.forEach(c => insert.run(...c));
}

export default db;
