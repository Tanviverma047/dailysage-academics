const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Data Path
const DATA_PATH = path.join(__dirname, 'data.json');

// Helper to read data
const getData = () => {
    const rawData = fs.readFileSync(DATA_PATH);
    return JSON.parse(rawData);
};

// Helper to save data
const saveData = (data) => {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

// --- Routes ---

// Root welcome
app.get('/', (req, res) => {
    res.send('Daily Sage API is running. Please access the website via the Vite development port (usually http://localhost:5173).');
});

// Attendance
app.get('/api/attendance/:studentId', (req, res) => {
    const data = getData();
    const attendance = data.attendance.find(a => a.studentId === req.params.studentId);
    res.json(attendance || { error: 'Not found' });
});

// Lectures
app.get('/api/lectures', (req, res) => {
    const data = getData();
    res.json(data.lectures);
});

app.post('/api/lectures/complete/:id', (req, res) => {
    const data = getData();
    const lecture = data.lectures.find(l => l.id === parseInt(req.params.id));
    if (lecture) {
        lecture.status = 'Completed';
        saveData(data);
        res.json({ success: true, lecture });
    } else {
        res.status(404).json({ error: 'Lecture not found' });
    }
});

// Exams
app.get('/api/exams/applications/:studentId', (req, res) => {
    const data = getData();
    const apps = data.examApplications.filter(a => a.studentId === req.params.studentId);
    res.json(apps);
});

app.post('/api/exams/apply', (req, res) => {
    const data = getData();
    const newApp = {
        id: Date.now(),
        ...req.body,
        status: 'Pending'
    };
    data.examApplications.push(newApp);
    saveData(data);
    res.json(newApp);
});

// Question Papers
app.get('/api/papers', (req, res) => {
    const data = getData();
    res.json(data.papers);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
