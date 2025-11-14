const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// helper: create token
function createToken(user) {
  return jwt.sign({id: user._id, role: user.role, name: user.name, email: user.email}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
}

// POST /auth/signup
router.post('/signup', async (req,res) => {
  try {
    const {name,email,password,role} = req.body;
    if(!name||!email||!password) return res.status(400).json({msg:'Missing fields'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({msg:'Email exists'});
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({name,email,password:hashed,role});
    const token = createToken(user);
    res.cookie('token', token, {httpOnly:true, secure:process.env.NODE_ENV==='production', sameSite:'lax', maxAge:7*24*60*60*1000});
    res.json({user:{id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch(err) { console.error(err); res.status(500).json({msg:'Server error'}); }
});

// POST /auth/login
router.post('/login', async (req,res) => {
  try {
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid credentials'});
    const token = createToken(user);
    res.cookie('token', token, {httpOnly:true, secure:process.env.NODE_ENV==='production', sameSite:'lax', maxAge:7*24*60*60*1000});
    res.json({user:{id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch(err){ console.error(err); res.status(500).json({msg:'Server error'}); }
});

// GET /auth/me
router.get('/me', async (req,res) => {
  try {
    const token = req.cookies.token;
    if(!token) return res.status(401).json({msg:'Not authenticated'});
    const data = jwt.verify(token, JWT_SECRET);
    // optionally fetch fresh user from DB
    res.json({user: {id: data.id, name: data.name, email: data.email, role: data.role}});
  } catch(err) { console.error(err); res.status(401).json({msg:'Invalid token'}); }
});

module.exports = router;
