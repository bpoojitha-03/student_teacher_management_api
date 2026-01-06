const ApiResponse = require("../utils/apiResponse");

const errorHandler = (err, req, res, next) => {
    // Log the error for the developer to see in the terminal
    console.error(`Error: ${err.message}`);

    // Set status code (use 500 if not specified)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json(
        new ApiResponse(false, err.message || "Internal Server Error")
    );
};

module.exports = errorHandler;