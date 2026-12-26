const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const studentModel = require('../models/studentModel');

function signToken(student) {
  return jwt.sign(
    { id: student.id, email: student.email, full_name: student.full_name },
    process.env.JWT_SECRET || 'skillpath_ai_local_dev_secret_2026',
    { expiresIn: '7d' }
  );
}

async function register(req, res) {
  try {
    const { fullName, email, password, college, degree, graduationYear, targetRole, skillLevel } = req.body;

    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existing = await studentModel.findByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const student = await studentModel.createStudent({
      fullName,
      email,
      passwordHash,
      college,
      degree,
      graduationYear,
      targetRole,
      skillLevel,
    });

    const token = signToken(student);
    res.status(201).json({ token, student });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Failed to create account. Please try again.' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await studentModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const safeStudent = await studentModel.findById(user.id);
    const token = signToken(safeStudent);
    res.json({ token, student: safeStudent });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
}

async function getProfile(req, res) {
  try {
    const student = await studentModel.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    res.json({ student });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile.' });
  }
}

async function updateProfile(req, res) {
  try {
    const { full_name, college, degree, graduation_year, target_role, skill_level, bio, skills } = req.body;
    if (full_name !== undefined && full_name.trim().length < 2) {
      return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    }

    const updated = await studentModel.updateStudent(req.user.id, {
      full_name,
      college,
      degree,
      graduation_year,
      target_role,
      skill_level,
      bio,
      skills,
    });
    res.json({ student: updated });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Failed to update profile.' });
  }
}

module.exports = { register, login, getProfile, updateProfile };
