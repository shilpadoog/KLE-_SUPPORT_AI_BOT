const dotenv=require('dotenv')
dotenv.config()
const { GoogleGenAI }= require("@google/genai");

const ai = new GoogleGenAI({apiKey:process.env.GEMINIKEY});

async function apicall(query){
    
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: query,
    });
    return interaction.output_text
}



module.exports=apicall