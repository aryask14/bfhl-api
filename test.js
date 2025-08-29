const http = require('http');

// Test all the examples from the question
const testCases = [
    {
        name: "Example A",
        data: ["a", "1", "334", "4", "R", "$"]
    },
    {
        name: "Example B", 
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
    },
    {
        name: "Example C",
        data: ["A", "ABcD", "DOE"]
    },
    {
        name: "Custom Test - Mixed Data",
        data: ["123", "abc", "XYZ", "456", "@", "#", "789", "def"]
    }
];

function testAPI(testCase) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({ data: testCase.data });
        
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: '/bfhl',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    resolve({ status: res.statusCode, response });
                } catch (e) {
                    reject(new Error('Failed to parse response'));
                }
            });
        });

        req.on('error', (e) => {
            reject(e);
        });

        req.write(postData);
        req.end();
    });
}

async function runAllTests() {
    console.log('🚀 Starting BFHL API Tests...\n');
    console.log('=' .repeat(60));
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        console.log(`\n📋 ${testCase.name}`);
        console.log(`Input: ${JSON.stringify(testCase.data)}`);
        console.log('-'.repeat(40));
        
        try {
            const result = await testAPI(testCase);
            
            if (result.status === 200) {
                console.log('✅ Status: SUCCESS (200)');
                console.log('📊 Response:');
                console.log(JSON.stringify(result.response, null, 2));
                
                // Validate key requirements
                const response = result.response;
                console.log('\n🔍 Validation:');
                console.log(`   is_success: ${response.is_success ? '✅' : '❌'}`);
                console.log(`   user_id format: ${response.user_id ? '✅' : '❌'}`);
                console.log(`   sum as string: ${typeof response.sum === 'string' ? '✅' : '❌'}`);
                console.log(`   numbers as strings: ${response.odd_numbers.every(n => typeof n === 'string') && response.even_numbers.every(n => typeof n === 'string') ? '✅' : '❌'}`);
                
            } else {
                console.log(`❌ Status: FAILED (${result.status})`);
                console.log('Response:', result.response);
            }
            
        } catch (error) {
            console.log(`❌ Error: ${error.message}`);
        }
        
        if (i < testCases.length - 1) {
            console.log('\n' + '='.repeat(60));
        }
    }
    
    console.log('\n🎉 All tests completed!');
    console.log('\n📝 Next steps:');
    console.log('1. If all tests pass ✅ - Your API is ready!');
    console.log('2. Deploy to Vercel/Railway/Render');
    console.log('3. Push code to GitHub');
    console.log('4. Submit the form with your deployed URL');
}

// Run the tests
runAllTests().catch(console.error); 