const Joi = require('joi');

// Joi schema for user signup
const signupSchema = Joi.object({
    email: Joi.string()
        .email({ 
            minDomainSegments: 2, 
            tlds: { allow: true } 
        })
        .required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty'
        }),
    
    password: Joi.string()
        .min(6)
        .max(128)
        .required()
        .messages({
            'string.min': 'Password must be at least 6 characters long',
            'string.max': 'Password cannot exceed 128 characters',
            'any.required': 'Password is required',
            'string.empty': 'Password cannot be empty'
        }),
    
    name: Joi.string()
        .min(1)
        .max(100)
        .trim()
        .optional()
        .allow('')
        .messages({
            'string.min': 'Name must be at least 1 character long',
            'string.max': 'Name cannot exceed 100 characters'
        })
});

// Joi schema for user login
const loginSchema = Joi.object({
    email: Joi.string()
        .email({ 
            minDomainSegments: 2, 
            tlds: { allow: true } 
        })
        .required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty'
        }),
    
    password: Joi.string()
        .min(1)
        .max(128)
        .required()
        .messages({
            'string.min': 'Password is required',
            'string.max': 'Password cannot exceed 128 characters',
            'any.required': 'Password is required',
            'string.empty': 'Password cannot be empty'
        })
});



// Generic validation middleware factory
const validateRequest = (schema, property = 'body') => {
    return (req, res, next) => {
        try {            
            const dataToValidate = req[property];
            
            // Perform validation
            const { error, value } = schema.validate(dataToValidate, {
                abortEarly: false, // Return all validation errors, not just the first one
                allowUnknown: false, // Don't allow fields not defined in schema
                stripUnknown: true // Remove unknown fields from the validated data
            });
            
            if (error) {
                const errorDetails = error.details.map(detail => ({
                    field: detail.path.join('.'),
                    message: detail.message,
                    value: detail.context?.value
                }));
                
                console.error(`Validation failed for ${req.route?.path || req.path}:`, {
                    timestamp: new Date().toISOString(),
                    errors: errorDetails,
                    originalData: dataToValidate
                });
                
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errorDetails.map(err => ({
                        field: err.field,
                        message: err.message
                    }))
                });
            }
            
            // Replace the original data with validated and sanitized data
            req[property] = value;
            
            console.log(`Validation successful for ${req.route?.path || req.path}:`, new Date().toISOString());
            next();
            
        } catch (validationError) {
            console.error(`Validation middleware error for ${req.route?.path || req.path}:`, {
                timestamp: new Date().toISOString(),
                error: validationError.message,
                stack: validationError.stack
            });
            
            return res.status(500).json({
                success: false,
                message: 'Internal server error during validation'
            });
        }
    };
};

// Specific validation middlewares for each endpoint
const validateSignup = validateRequest(signupSchema);
const validateLogin = validateRequest(loginSchema);

module.exports = {
    validateSignup,
    validateLogin,
    validateRequest,
    signupSchema,
    loginSchema
}; 