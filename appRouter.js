const express = require('express');
const router = express.Router();


const USERS = {
admin: {
username: 'admin',
password: 'password123',
name: 'Shashidhar'
}
};


function requireAuth(req, res, next) {
if (!req.session.user) {
req.session.message = { type: 'warning', text: 'Please log in to access the dashboard.' };
return res.redirect('/login');
}
next();
}


router.get('/', (req, res) => {
res.render('home', { title: 'Home' });
});


router.get('/login', (req, res) => {
if (req.session.user) {
req.session.message = { type: 'info', text: "You're already logged in." };
return res.redirect('/dashboard');
}
res.render('login', { title: 'Login' });
});


router.post('/login', (req, res) => {
const { username, password } = req.body;
const user = USERS[username];


if (!user || user.password !== password) {
req.session.message = { type: 'danger', text: 'Invalid username or password.' };
return res.redirect('/login');
}


req.session.user = { username: user.username, name: user.name };
req.session.message = { type: 'success', text: `Welcome, ${user.name}!` };
res.redirect('/dashboard');
});


router.get('/dashboard', requireAuth, (req, res) => {
res.render('dashboard', { title: 'Dashboard' });
});


router.get('/logout', (req, res) => {
req.session.destroy(err => {
if (err) {
console.error('Session destroy error:', err);
return res.redirect('/');
}
res.redirect('/');
 });
});

module.exports = router;