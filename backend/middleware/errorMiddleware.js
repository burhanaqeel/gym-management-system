// backend/middleware/errorMiddleware.js

/**
 * Handle 404 errors for routes that don't exist
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Custom error handler to provide structured error responses
 * @param {object} err - Error object
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
export const errorHandler = (err, req, res, next) => {
  // If status code is 200, set it to 500 (server error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  // Set the response status code
  res.status(statusCode);
  
  // Log the error in development mode
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', err);
  }
  
  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.json({
      success: false,
      message: 'Validation Error',
      details: messages,
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  }
  
  // Handle Mongoose duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.json({
      success: false,
      message: `Duplicate value for ${field}. This ${field} is already in use.`,
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.json({
      success: false,
      message: 'Invalid token. Please log in again.',
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  }
  
  // Handle expired JWT
  if (err.name === 'TokenExpiredError') {
    return res.json({
      success: false,
      message: 'Your session has expired. Please log in again.',
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  }
  
  // Send the error response
  res.json({
    success: false,
    message: err.message || 'Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
}; 