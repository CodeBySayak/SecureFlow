const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testModels() {
  const apiKey = process.env.GEMINI_API_KEY || 'your-api-key-here';
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const modelsToTest = ['gemini-1.5-flash', 'gemini-1.5-flash-latest', 'gemini-pro'];
  
  for (const modelName of modelsToTest) {
    console.log(`Testing model: ${modelName}...`);
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent('Say hello');
      console.log(`✅ Success for ${modelName}:`, result.response.text().trim());
    } catch (err) {
      console.error(`❌ Error for ${modelName}:`, err.message);
    }
  }
}

testModels();
