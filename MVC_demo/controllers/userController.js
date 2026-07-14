const User = require('../models/userModel');

// Controller for user-related actions

// Get all users
exports.getAllUsers = async (req, res) => {
	try {
		const users = await User.find();
		res.status(200).json({ success: true, data: users });
	} catch (err) {
		res.status(500).json({ success: false, message: err.message });
	}
};

// Get a single user by id
exports.getUserById = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (!user) return res.status(404).json({ success: false, message: 'User not found' });
		res.status(200).json({ success: true, data: user });
	} catch (err) {
		res.status(500).json({ success: false, message: err.message });
	}
};

// Create a new user
exports.createUser = async (req, res) => {
	try {
		const newUser = await User.create(req.body);
		res.status(201).json({ success: true, data: newUser });
	} catch (err) {
		res.status(400).json({ success: false, message: err.message });
	}
};

// Update an existing user
exports.updateUser = async (req, res) => {
	try {
		const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
		if (!updated) return res.status(404).json({ success: false, message: 'User not found' });
		res.status(200).json({ success: true, data: updated });
	} catch (err) {
		res.status(400).json({ success: false, message: err.message });
	}
};

// Delete a user
exports.deleteUser = async (req, res) => {
	try {
		const deleted = await User.findByIdAndDelete(req.params.id);
		if (!deleted) return res.status(404).json({ success: false, message: 'User not found' });
		res.status(200).json({ success: true, data: null });
	} catch (err) {
		res.status(500).json({ success: false, message: err.message });
	}
};
