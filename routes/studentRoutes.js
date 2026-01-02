const express = require('express');
const router = express.Router();

let students = [
    { id: 1, name: "DHONI", team: "CSK", age: 47 },
    { id: 2, name: "DJ BRAVO", team: "CSK", age: 40}
];

// GET all students
router.get('/', (req, res) => {
    res.json(students);
});

// POST a new student
router.post('/', (req, res) => {
    const newStudent = req.body;
    newStudent.id = students.length + 1;
    students.push(newStudent);
    res.status(201).json({
        message: "CSK PLAYER was added successfully",
        students
    });
});

// PUT update a student by ID
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedStudent = req.body;

    students = students.map(student =>
        student.id === id ? { ...student, ...updatedStudent } : student
    );

    res.json({
        message: "csk player was updated successfully",
        students
    });
});

module.exports = router;