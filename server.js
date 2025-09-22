const express = require('express');
const path = require('path');
const session = require('express-session');
const morgan = require('morgan');


const app = express();
const PORT = process.env.PORT || 3000;


if (process.env.NODE_ENV === 'production') {
app.set('trust proxy', 1);
}


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use('/public', express.static(path.join(__dirname, 'public')));


app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));


const ONE_DAY = 1000 * 60 * 60 * 24;
app.use(
session({
secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
resave: false,
saveUninitialized: false,
cookie: {
httpOnly: true,
sameSite: 'lax',
secure: process.env.NODE_ENV === 'production',
maxAge: ONE_DAY
}
})
);


app.use((req, res, next) => {
res.locals.isAuthenticated = Boolean(req.session.user);
res.locals.currentUser = req.session.user || null;
res.locals.message = req.session.message || null;
delete req.session.message; 
next();
});


const appRouter = require('./routes/appRouter');
app.use('/', appRouter);


app.use((req, res) => {
res.status(404).render('home', {
title: 'Not Found',
notFound: true
});
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});