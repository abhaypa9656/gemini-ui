import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyC7suX1vkLCv_rZ2HPMoJ9JuwvkEWx6UfA";
const MODEL_NAME = "gemini-1.5-flash-latest";

async function runChat(prompt) {
  const genAI = new GoogleGenerativeAI(API_KEY);

  const model = genAI.getGenerativeModel({
    model: MODEL_NAME,
  });

  const result = await model.generateContent(prompt);

  return result.response.text();
}

export default runChat;
