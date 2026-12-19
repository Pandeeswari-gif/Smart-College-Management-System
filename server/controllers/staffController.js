const Staff = require('../models/Staff');

// CREATE Staff
exports.createStaff = async (req, res) => {
    try {
        const staff = await Staff.create(req.body);

        res.status(201).json({
            message: 'Staff created successfully',
            data: staff
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET All Staff
exports.getStaff = async (req, res) => {
    try {
        const staff = await Staff.find().populate('department');

        res.status(200).json(staff);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET Staff By ID
exports.getStaffById = async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id).populate('department');

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json(staff);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE Staff
exports.updateStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('department');

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json({
            message: 'Staff updated successfully',
            data: staff
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE Staff
exports.deleteStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndDelete(req.params.id);

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json({ message: 'Staff deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};