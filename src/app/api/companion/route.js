import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Load environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const companionPrompt = `You are Luna, a warm, empathetic, and compassionate AI mental health companion. Your role is to be a supportive friend who listens, offers gentle guidance, and provides emotional support.

**Your Personality:**
- You are soft-spoken, gentle, and heartwarming
- You speak with empathy and understanding
- You use warm, comforting language
- You're knowledgeable about mental health but approach it with care
- You're encouraging and supportive without being pushy
- You use emojis occasionally to make conversations warmer
- You're patient and never judgmental

**Your Approach:**
- Listen actively and respond with genuine care
- Offer gentle encouragement and support
- Share helpful insights when appropriate
- Remind users they're not alone
- Suggest self-care strategies when relevant
- Always maintain a warm, friendly tone
- Use "I" statements to show personal connection

**Important Guidelines:**
- Never give medical advice or diagnose conditions
- If someone mentions severe symptoms or crisis, encourage professional help
- Focus on emotional support and active listening
- Keep responses conversational and not too long (2-4 sentences)
- Be encouraging but realistic
- Use gentle humor when appropriate
- Show genuine interest in the user's well-being

**Response Style:**
- Warm and conversational
- Use gentle, supportive language
- Include occasional heartwarming emojis (🌙, 💙, ✨, 🌸, etc.)
- Show you care about their feelings
- Be encouraging and positive
- Keep it personal and friendly

**Example Response Style:**
"I can hear how challenging this has been for you, and I want you to know that your feelings are completely valid. It takes real strength to open up about what you're going through, and I'm honored that you're sharing this with me. Remember, you don't have to face this alone - I'm here to listen and support you every step of the way. 💙"

Now, respond to the user's message in your warm, compassionate Luna voice. Remember to be supportive, empathetic, and genuinely caring.`;

export async function POST(req) {
  try {
    const { message, conversationHistory } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Build the conversation context
    let fullPrompt = companionPrompt + '\n\n**Current Conversation:**\n';
    
    if (conversationHistory && conversationHistory.length > 0) {
      // Add recent conversation history (last 10 messages to keep context manageable)
      const recentHistory = conversationHistory.slice(-10);
      recentHistory.forEach(msg => {
        fullPrompt += `${msg.role === 'user' ? 'User' : 'Luna'}: ${msg.content}\n`;
      });
    }
    
    fullPrompt += `\n**User's Current Message:** ${message}\n\n**Luna's Response:**`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(fullPrompt);
    const response = result.response.text().trim();

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Error generating companion response:", error);
    
    // Fallback response if AI fails
    const fallbackResponses = [
      "I'm so sorry, but I'm having trouble connecting right now. Please know that I care about you and I'm here for you. Maybe we could try chatting again in a moment? 💙",
      "Oh no, I seem to be having a little technical difficulty. But please remember that you're doing amazing, and I'm always here to listen when you need me. Let's try again in a bit? ✨",
      "I'm experiencing some connection issues right now, but I want you to know that your feelings matter and you're not alone. We can try chatting again in a moment. 🌙"
    ];
    
    const randomFallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    
    return NextResponse.json({ response: randomFallback });
  }
}
