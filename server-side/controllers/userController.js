const User = require('../models/User');
const Consumption = require('../models/Consumption');
const KwPrice = require('../models/KwPrice');
const Payment = require('../models/Payment');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { fullName, address, phone } = req.body;
    
    // Find user by id (from auth middleware)
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Update user fields (country is not updateable)
    if (fullName) user.fullName = fullName;
    if (address) user.address = address;
    if (phone) user.phone = phone;

    // Save user
    const updatedUser = await user.save();

    // Remove password from response
    updatedUser.password = undefined;

    res.status(200).json({
      success: true,
      user: updatedUser
    });

  } catch (err) {
    console.error('Profile update error:', err);
    next(err);
  }
};

// @desc    Get all users (admin only)
// @route   GET /api/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find()
      .select('-password')
      .populate({
        path: 'consumptionHistory',
        options: { sort: { readingDate: -1 } }
      });
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user consumption
// @route   PUT /api/users/:id/consumption
// @access  Private/Admin
exports.getCurrentUser = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      const error = new Error('Not authenticated');
      error.statusCode = 401;
      return next(error);
    }

    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('consumptionHistory');

    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (err) {
    console.error('getCurrentUser error:', err);
    next(err);
  }
};

exports.updateUserConsumption = async (req, res, next) => {
  try {
    const { consumption, readingDate, kwPrice } = req.body;
    const userId = req.params.id;

    if (!consumption || !readingDate) {
      return res.status(400).json({
        success: false,
        error: 'Please provide both consumption value and date'
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      return next(error);
    }

    // Get current KW price
    const currentKwPrice = await KwPrice.findOne().sort({ updatedAt: -1 });
    if (!currentKwPrice) {
      return res.status(400).json({
        success: false,
        error: 'No KW price set in the system'
      });
    }

    // Always use the current KW price from the database
    const kwPriceToUse = currentKwPrice.value;
    
    console.log('Using KW price:', kwPriceToUse);

    // Parse the date string (YYYY-MM) and create date objects
    const [year, month] = readingDate.split('-').map(Number);
    
    // Create date objects for the first day of the month
    const readingDateObj = new Date(year, month - 1, 1);
    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59);
    
    console.log('Reading date:', readingDateObj);
    console.log('Start of month:', startOfMonth);
    console.log('End of month:', endOfMonth);
    
    const existingConsumption = await Consumption.findOne({
      user: user._id,
      readingDate: {
        $gte: startOfMonth,
        $lte: endOfMonth
      }
    });

    let consumptionRecord;
    
    if (existingConsumption) {
      // Update existing consumption
      existingConsumption.consumption = consumption;
      existingConsumption.readingDate = readingDateObj;
      // Ensure kwPrice is set for existing records too
      existingConsumption.kwPrice = existingConsumption.kwPrice || kwPriceToUse;
      consumptionRecord = await existingConsumption.save();
    
    } else {
      // Create new consumption record with current KW price
      consumptionRecord = await Consumption.create({
        user: user._id,
        consumption,
        readingDate: readingDateObj,
        kwPrice: kwPriceToUse
      });

      
      // Add the consumption to user's consumption history
      if (!user.consumptionHistory) {
        user.consumptionHistory = [];
      }
      user.consumptionHistory.push(consumptionRecord._id);
    }

    // Update user's last consumption
    user.lastReading = consumption;
    user.lastReadingDate = readingDate;
    await user.save();

    // Calculate the cost
    const cost = consumption * kwPriceToUse;

    // Set due date to the end of the next month
    const dueDate = new Date(year, month, 0, 23, 59, 59);
    dueDate.setMonth(dueDate.getMonth() + 1);

    // Check if a payment already exists for this consumption
    const existingPayment = await Payment.findOne({ consumption: consumptionRecord._id });

    if (!existingPayment) {
      // Create a new payment record
      await Payment.create({
        user: user._id,
        consumption: consumptionRecord._id,
        amount: cost,
        dueDate,
        status: 'pending',
        notes: `Payment for consumption in ${readingDate}`
      });
    }

    // Get updated user with consumption history
    const updatedUser = await User.findById(user._id)
      .select('-password')
      .populate({
        path: 'consumptionHistory',
        options: { sort: { readingDate: -1 } }
      });

    res.status(200).json({
      success: true,
      data: {
        user: updatedUser
      }
    });
  } catch (err) {
    console.error('Error updating consumption:', err);
    next(err);
  }
};

// @desc    Delete a user (admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (err) {
    console.error('Get profile error:', err);
    next(err);
  }
};
