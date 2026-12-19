const Department = require('../models/Department');

// CREATE Department
exports.createDepartment = async (req, res) => {
    try {
        const department = await Department.create(req.body);

        res.status(201).json({
            message: 'Department created successfully',
            data: department
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET All Departments
exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.find();

        res.status(200).json(departments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET Department By ID
exports.getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findById(req.params.id);

        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }

        res.status(200).json(department);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE Department
exports.updateDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }

        res.status(200).json({
            message: 'Department updated successfully',
            data: department
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE Department
exports.deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(req.params.id);

        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }

        res.status(200).json({ message: 'Department deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};