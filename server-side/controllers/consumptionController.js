const Consumption = require('../models/Consumption');
const User = require('../models/User');
const KwPrice = require('../models/KwPrice');

// @desc    Create new consumption reading
// @route   POST /api/consumption
// @access  Private
exports.createConsumption = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;
    
    // Check if user has a meter number
    const user = await User.findById(req.user.id);
    if (!user.meterNumber && !req.body.meterNumber) {
      return res.status(400).json({
        success: false,
        error: 'Meter number is required'
      });
    }
    
    // Use user's meter number if not provided in request
    if (!req.body.meterNumber) {
      req.body.meterNumber = user.meterNumber;
    }

    // Get current KW price
    const currentKwPrice = await KwPrice.findOne().sort({ updatedAt: -1 });
    if (!currentKwPrice) {
      return res.status(400).json({
        success: false,
        error: 'No KW price set in the system'
      });
    }

    // Add current KW price to the consumption record
    req.body.kwPrice = currentKwPrice.value;
    
    const consumption = await Consumption.create(req.body);
    
    res.status(201).json({
      success: true,
      data: consumption
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all consumption readings
// @route   GET /api/consumption
// @access  Private
exports.getConsumptions = async (req, res, next) => {
  try {
    let query;
    
    // Copy req.query
    const reqQuery = { ...req.query };
    
    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];
    
    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);
    
    // Create query string
    let queryStr = JSON.stringify(reqQuery);
    
    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
    
    // Finding resource
    if (req.user.role !== 'admin') {
      // If not admin, only show readings for the user
      query = Consumption.find({ user: req.user.id, ...JSON.parse(queryStr) });
    } else {
      // If admin, show all readings or filter by user if specified
      query = Consumption.find(JSON.parse(queryStr));
    }
    
    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }
    
    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-readingDate');
    }
    
    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 25;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    // Count documents based on the same filter
    let countQuery = {};
    if (req.user.role !== 'admin') {
      countQuery = { user: req.user.id, ...JSON.parse(queryStr) };
    } else {
      countQuery = JSON.parse(queryStr);
    }
    
    const total = await Consumption.countDocuments(countQuery);
    
    query = query.skip(startIndex).limit(limit);
    
    // Populate with user data
    query = query.populate({
      path: 'user',
      select: 'fullName email meterNumber'
    });
    
    // Executing query
    const consumptions = await query;
    
    // Pagination result
    const pagination = {};
    
    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }
    
    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }
    
    res.status(200).json({
      success: true,
      count: consumptions.length,
      pagination,
      data: consumptions
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single consumption reading
// @route   GET /api/consumption/:id
// @access  Private
exports.getConsumption = async (req, res, next) => {
  try {
    const consumption = await Consumption.findById(req.params.id).populate({
      path: 'user',
      select: 'fullName email meterNumber'
    });
    
    if (!consumption) {
      return res.status(404).json({
        success: false,
        error: 'Consumption reading not found'
      });
    }
    
    // Make sure user is consumption owner or admin
    if (consumption.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this consumption reading'
      });
    }
    
    res.status(200).json({
      success: true,
      data: consumption
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update consumption reading
// @route   PUT /api/consumption/:id
// @access  Private/Admin
exports.updateConsumption = async (req, res, next) => {
  try {
    let consumption = await Consumption.findById(req.params.id);
    
    if (!consumption) {
      return res.status(404).json({
        success: false,
        error: 'Consumption reading not found'
      });
    }
    
    // Make sure user is consumption owner or admin
    if (consumption.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this consumption reading'
      });
    }
    
    consumption = await Consumption.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    res.status(200).json({
      success: true,
      data: consumption
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete consumption reading
// @route   DELETE /api/consumption/:id
// @access  Private/Admin
exports.deleteConsumption = async (req, res, next) => {
  try {
    const consumption = await Consumption.findById(req.params.id);
    
    if (!consumption) {
      return res.status(404).json({
        success: false,
        error: 'Consumption reading not found'
      });
    }
    
    // Make sure user is consumption owner or admin
    if (consumption.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this consumption reading'
      });
    }
    
    await consumption.deleteOne();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get consumption statistics
// @route   GET /api/consumption/stats
// @access  Private
exports.getConsumptionStats = async (req, res, next) => {
  try {
    // Get user's meter number
    const user = await User.findById(req.user.id);
    
    if (!user.meterNumber) {
      return res.status(400).json({
        success: false,
        error: 'User does not have a meter number assigned'
      });
    }
    
    // Get consumption data for the last 12 months
    const date = new Date();
    date.setMonth(date.getMonth() - 12);
    
    let matchQuery = {
      meterNumber: user.meterNumber,
      readingDate: { $gte: date }
    };
    
    // If admin and userId is provided, get stats for that user
    if (req.user.role === 'admin' && req.query.userId) {
      const targetUser = await User.findById(req.query.userId);
      if (!targetUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      if (!targetUser.meterNumber) {
        return res.status(400).json({
          success: false,
          error: 'Target user does not have a meter number assigned'
        });
      }
      
      matchQuery.meterNumber = targetUser.meterNumber;
    }
    
    const stats = await Consumption.aggregate([
      {
        $match: matchQuery
      },
      {
        $group: {
          _id: {
            year: { $year: '$readingDate' },
            month: { $month: '$readingDate' }
          },
          totalConsumption: { $sum: '$consumption' },
          totalCost: { $sum: '$cost' },
          avgConsumption: { $avg: '$consumption' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);
    
    // Format the response
    const formattedStats = stats.map(stat => ({
      year: stat._id.year,
      month: stat._id.month,
      totalConsumption: stat.totalConsumption,
      totalCost: stat.totalCost,
      avgConsumption: stat.avgConsumption,
      count: stat.count
    }));
    
    res.status(200).json({
      success: true,
      data: formattedStats
    });
  } catch (err) {
    next(err);
  }
};
