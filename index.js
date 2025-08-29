const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to check if a string is a number
function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

// Helper function to check if a string is an alphabet
function isAlphabet(str) {
    return /^[a-zA-Z]+$/.test(str);
}

// Helper function to check if a string is a special character
function isSpecialCharacter(str) {
    return /^[^a-zA-Z0-9]+$/.test(str);
}

// Helper function to convert string to alternating caps in reverse order
function toAlternatingCaps(str) {
    let result = '';
    let isUpper = true;
    
    for (let i = str.length - 1; i >= 0; i--) {
        const char = str[i];
        if (isAlphabet(char)) {
            result += isUpper ? char.toUpperCase() : char.toLowerCase();
            isUpper = !isUpper;
        }
    }
    
    return result;
}

// Main endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        // Initialize arrays and variables
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        let allAlphabets = '';

        // Process each element in the data array
        data.forEach(item => {
            const str = String(item);
            
            if (isNumber(str)) {
                const num = parseInt(str);
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
                sum += num;
            } else if (isAlphabet(str)) {
                alphabets.push(str.toUpperCase());
                allAlphabets += str;
            } else if (isSpecialCharacter(str)) {
                specialCharacters.push(str);
            }
        });

        // Generate user_id (you can customize this)
        const fullName = "john_doe";
        const currentDate = new Date();
        const day = String(currentDate.getDate()).padStart(2, '0');
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const year = currentDate.getFullYear();
        const user_id = `${fullName}_${day}${month}${year}`;

        // Prepare response
        const response = {
            is_success: true,
            user_id: user_id,
            email: "john@xyz.com",
            roll_number: "ABCD123",
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(sum),
            concat_string: toAlternatingCaps(allAlphabets)
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: "BFHL API is running",
        endpoint: "/bfhl",
        method: "POST",
        description: "Process arrays and return categorized data"
    });
});

// GET endpoint for testing (shows example request)
app.get('/bfhl', (req, res) => {
    res.json({
        message: "This endpoint only accepts POST requests",
        example_request: {
            data: ["a", "1", "334", "4", "R", "$"]
        },
        example_response: {
            is_success: true,
            user_id: "john_doe_29082025",
            email: "john@xyz.com",
            roll_number: "ABCD123",
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        },
        instructions: "Use POST method with JSON body containing 'data' array"
    });
});

// Test endpoint with predefined data
app.get('/test', (req, res) => {
    const testData = {
        data: ["a", "1", "334", "4", "R", "$"]
    };
    
    // Process the test data using the same logic
    const { data } = testData;
    
    // Initialize arrays and variables
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    let allAlphabets = '';

    // Process each element in the data array
    data.forEach(item => {
        const str = String(item);
        
        if (isNumber(str)) {
            const num = parseInt(str);
            if (num % 2 === 0) {
                evenNumbers.push(str);
            } else {
                oddNumbers.push(str);
            }
            sum += num;
        } else if (isAlphabet(str)) {
            alphabets.push(str.toUpperCase());
            allAlphabets += str;
        } else if (isSpecialCharacter(str)) {
            specialCharacters.push(str);
        }
    });

    // Generate user_id
    const fullName = "john_doe";
    const currentDate = new Date();
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const year = currentDate.getFullYear();
    const user_id = `${fullName}_${day}${month}${year}`;

    // Prepare response
    const response = {
        is_success: true,
        user_id: user_id,
        email: "john@xyz.com",
        roll_number: "ABCD123",
        odd_numbers: oddNumbers,
        even_numbers: evenNumbers,
        alphabets: alphabets,
        special_characters: specialCharacters,
        sum: String(sum),
        concat_string: toAlternatingCaps(allAlphabets)
    };

    res.json(response);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app; 