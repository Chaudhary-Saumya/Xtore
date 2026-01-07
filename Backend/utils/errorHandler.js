class ErrorHandler {
  // Send success response
  static success(res, data = null, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      data,
      message,
      timestamp: new Date().toISOString()
    });
  }

  // Send error response
  static error(res, message = 'Internal Server Error', statusCode = 500, error = null) {
    const response = {
      success: false,
      message,
      timestamp: new Date().toISOString()
    };

    // Include error details in development
    if (process.env.NODE_ENV === 'development' && error) {
      response.error = error.message;
      response.stack = error.stack;
    }

    return res.status(statusCode).json(response);
  }

  // Handle validation errors
  static validationError(res, errors) {
    return this.error(res, errors.join(', '), 400);
  }

  // Handle not found errors
  static notFound(res, message = 'Resource not found') {
    return this.error(res, message, 404);
  }

  // Handle unauthorized errors
  static unauthorized(res, message = 'Unauthorized access') {
    return this.error(res, message, 401);
  }

  // Handle forbidden errors
  static forbidden(res, message = 'Forbidden access') {
    return this.error(res, message, 403);
  }

  // Handle conflict errors
  static conflict(res, message = 'Resource conflict') {
    return this.error(res, message, 409);
  }

  // Wrap async controller functions for automatic error handling
  static asyncHandler(fn) {
    return (req, res, next) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }
}

module.exports = ErrorHandler;
