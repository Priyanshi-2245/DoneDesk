require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const flash = require('express-flash');
const methodOverride = require('method-override');
const morgan = require('morgan');

const connectDB = require('./config/db');
const indexRoutes = require('./routes/index');
const taskRoutes = require('./routes/tasks');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

/* ─── Database ───────────────────────────────────────────────────────── */
connectDB();

/* ─── View Engine ────────────────────────────────────────────────────── */
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

/* ─── Middleware ──────────────────────────────────────────────────────── */
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'donedesk-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 }, // 1 hour
  })
);
app.use(flash());

// Make flash messages available in all templates
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentPath = req.path;
  next();
});

/* ─── Routes ─────────────────────────────────────────────────────────── */
app.use('/', indexRoutes);
app.use('/tasks', taskRoutes);

/* ─── Error Handling ─────────────────────────────────────────────────── */
app.use(notFound);
app.use(errorHandler);

/* ─── Start Server ───────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`🚀 DoneDesk running at http://localhost:${PORT}`);
});
