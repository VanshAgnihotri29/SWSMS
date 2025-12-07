

export const validators = {
    
    required: (value) => {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            return 'This field is required';
        }
        return null;
    },

    
    email: (value) => {
        if (!value) return null;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) ? null : 'Please enter a valid email address';
    },

    
    phone: (value) => {
        if (!value) return null;
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.test(value) ? null : 'Please enter a valid phone number';
    },

    
    minLength: (min) => (value) => {
        if (!value) return null;
        return value.length >= min ? null : `Must be at least ${min} characters`;
    },

    
    maxLength: (max) => (value) => {
        if (!value) return null;
        return value.length <= max ? null : `Must be no  more than ${max} characters`;
    },

    
    min: (minimum) => (value) => {
        if (value === '' || value === null || value === undefined) return null;
        const num = parseFloat(value);
        return num >= minimum ? null : `Must be at least ${minimum}`;
    },

    
    max: (maximum) => (value) => {
        if (value === '' || value === null || value === undefined) return null;
        const num = parseFloat(value);
        return num <= maximum ? null : `Must be no more than ${maximum}`;
    },

    
    positive: (value) => {
        if (value === '' || value === null || value === undefined) return null;
        const num = parseFloat(value);
        return num > 0 ? null : 'Must be a positive number';
    },

    
    integer: (value) => {
        if (value === '' || value === null || value === undefined) return null;
        return Number.isInteger(Number(value)) ? null : 'Must be a whole number';
    },

    
    price: (value) => {
        if (value === '' || value === null || value === undefined) return null;
        const num = parseFloat(value);
        if (isNaN(num)) return 'Must be a number';
        if (num < 0) return 'Price cannot be negative';
        if (num > 999999) return 'Price is too high';
        return null;
    },

    
    stock: (value) => {
        if (value === '' || value === null || value === undefined) return null;
        const num = parseInt(value);
        if (isNaN(num)) return 'Must be a number';
        if (num < 0) return 'Stock cannot be negative';
        if (!Number.isInteger(num)) return 'Must be a whole number';
        return null;
    },

    
    sku: (value) => {
        if (!value) return null;
        const skuRegex = /^[A-Z]{3}-[A-Z]{3}-\d{3}$/;
        return skuRegex.test(value) ? null : 'Format: ABC-XYZ-123';
    },

    
    barcode: (value) => {
        if (!value) return null;
        const barcodeRegex = /^\d{13}$/;
        return barcodeRegex.test(value) ? null : 'Must be 13 digits';
    }
};


export const validateField = (value, validatorArray) => {
    for (const validator of validatorArray) {
        const error = validator(value);
        if (error) return error;
    }
    return null;
};


export const validateForm = (values, rules) => {
    const errors = {};

    Object.keys(rules).forEach(field => {
        const error = validateField(values[field], rules[field]);
        if (error) {
            errors[field] = error;
        }
    });

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};


export const validationRules = {
    product: {
        name: [validators.required, validators.minLength(2), validators.maxLength(100)],
        category: [validators.required],
        price: [validators.required, validators.price],
        cost: [validators.price],
        stock: [validators.required, validators.stock],
        sku: [validators.sku],
        barcode: [validators.barcode]
    },

    customer: {
        name: [validators.required, validators.minLength(2), validators.maxLength(100)],
        email: [validators.required, validators.email],
        phone: [validators.required, validators.phone],
        loyaltyPoints: [validators.min(0)],
        address: [validators.maxLength(200)]
    },

    expense: {
        description: [validators.required, validators.minLength(3), validators.maxLength(200)],
        amount: [validators.required, validators.price],
        category: [validators.required]
    },

    user: {
        name: [validators.required, validators.minLength(2), validators.maxLength(100)],
        email: [validators.required, validators.email],
        role: [validators.required]
    },

    supplier: {
        name: [validators.required, validators.minLength(2), validators.maxLength(100)],
        contact: [validators.required, validators.email],
        phone: [validators.required, validators.phone]
    }
};


export const formatters = {
    price: (value) => {
        const num = parseFloat(value);
        return isNaN(num) ? '0.00' : num.toFixed(2);
    },

    phone: (value) => {
        const cleaned = ('' + value).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return '(' + match[1] + ') ' + match[2] + '-' + match[3];
        }
        return value;
    },

    uppercase: (value) => {
        return value ? value.toUpperCase() : '';
    }
};
