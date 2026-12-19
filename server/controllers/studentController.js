const Student = require('../models/Students');

// CREATE Student
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: 'Student created successfully',
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET All Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('department');

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET Student By ID
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).populate('department');

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE Student
exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('department');

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE Student
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};