const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

// Load env
dotenv.config();

const app = express();

// Security Middlewares

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
});
app.use('/api', limiter);

// Cors
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('User Management System API is running...');
});

const PORT = process.env.PORT || 5000;

const seedAdminUser = async () => {
  const adminExists = await User.findOne({ email: 'admin@purplemerit.com' });
  if (!adminExists) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Pass123!', salt);
    await User.create({
      name: 'System Administrator',
      email: 'admin@purplemerit.com',
      password: hashedPassword,
      role: 'Admin',
      status: 'active'
    });
    console.log('✅ Default Admin created: admin@purplemerit.com / Pass123!');
  }
};

const startServer = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/user-mgmt';
    
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected securely.');
    
    // Seed initial demo admin user
    await seedAdminUser();

    app.listen(PORT, () => console.log(`🚀 Server running dynamically on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
