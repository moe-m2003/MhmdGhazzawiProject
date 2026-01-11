const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Consumption = require('./Consumption');

const UserSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please provide your full name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      'Please provide a valid email'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
    validate: {
      validator: function(v) {
        // Remove any spaces, dashes, or parentheses
        const cleanPhone = v.replace(/[\s\-\(\)]/g, '');
        
        // Check Lebanese phone number format
        if (cleanPhone.startsWith('+961')) {
          return cleanPhone.length === 12; // +961 + 8 digits
        } else if (cleanPhone.startsWith('961')) {
          return cleanPhone.length === 11; // 961 + 8 digits
        } else if (cleanPhone.startsWith('03') || 
                   cleanPhone.startsWith('70') || 
                   cleanPhone.startsWith('71') || 
                   cleanPhone.startsWith('76') || 
                   cleanPhone.startsWith('81')) {
          return cleanPhone.length === 8; // Local format: 8 digits
        }
        return false;
      },
      message: 'Please enter a valid Lebanese phone number'
    }
  },
  country: {
    type: String,
    default: 'Lebanon'
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  address: {
    type: String,
    required: [true, 'Please provide your address']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [8, 'Password must be at least 8 characters'],
    select: false
  },
  meterNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  lastReading: {
    type: Number,
    default: 0
  },
  lastReadingDate: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Encrypt password using bcrypt
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Add virtuals to the schema
UserSchema.set('toJSON', { virtuals: true });
UserSchema.set('toObject', { virtuals: true });

// Virtual field to get user's consumptions
UserSchema.virtual('consumptionHistory', {
  ref: 'Consumption',
  localField: '_id',
  foreignField: 'user',
  options: { sort: { readingDate: -1 } }
});

// Add isAdmin virtual property
UserSchema.virtual('isAdmin').get(function() {
  return this.role === 'admin';
});

// Sign JWT and return
UserSchema.methods.getSignedJwtToken = function() {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Add virtuals to the schema
UserSchema.set('toJSON', { virtuals: true });
UserSchema.set('toObject', { virtuals: true });

// Virtual field to get user's consumptions
UserSchema.virtual('consumptionHistory', {
  ref: 'Consumption',
  localField: '_id',
  foreignField: 'user',
  options: { sort: { readingDate: -1 } }
});

module.exports = mongoose.model('User', UserSchema);
