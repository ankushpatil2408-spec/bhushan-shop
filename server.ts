import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, RESTAURANT_INFO } from "./src/data";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// REST API Endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.get("/api/menu", (req, res) => {
  res.json({ items: MENU_ITEMS, info: RESTAURANT_INFO });
});

app.post("/api/contact", (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all required fields (Name, Email, Message)." });
  }
  
  console.log(`[Contact Form Submission] Name: ${name}, Email: ${email}, Phone: ${phone || 'N/A'}, Message: ${message}`);
  
  // Simulate database writing
  res.json({ 
    success: true, 
    message: `Thank you for contacting Bhushan Chainees, ${name}! We have received your message and will get back to you shortly.` 
  });
});

app.post("/api/order", (req, res) => {
  const { items, customer, deliveryType, notes, promoCode, total } = req.body;
  
  if (!items || !items.length || !customer || !customer.name || !customer.phone) {
    return res.status(400).json({ error: "Incomplete order details. Please provide items and customer contact information." });
  }
  
  const orderId = "BC-" + Math.floor(100000 + Math.random() * 900000);
  console.log(`[Order Placed] ID: ${orderId}, Total: ₹${total}, Items Count: ${items.length}, Type: ${deliveryType}`);
  
  res.json({
    success: true,
    orderId,
    estimatedTime: deliveryType === "Delivery" ? "45 Minutes" : "20 Minutes",
    message: `Order successfully placed! Your Order ID is ${orderId}.`
  });
});

// AI Chatbot Route with local fallback
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  
  if (!messages || !messages.length) {
    return res.status(400).json({ error: "Messages are required for the chatbot." });
  }
  
  const latestMessage = messages[messages.length - 1].content;
  
  // Try to use Gemini
  try {
    const ai = getGeminiClient();
    if (ai) {
      // Build full system prompt
      const systemInstruction = `You are Chef Bhushan, the master culinary artist and head chef of 'Bhushan Chainees', a premium Chinese and Indo-Chinese fusion restaurant located near Khadakpada Circle, Kalyan West, Kalyan, Maharashtra. 

Your persona:
- Energetic, extremely hospitable, friendly, and deeply passionate about spicy street-style Desi Chinese.
- You talk about the searing heat of your cast-iron woks, the rich aroma of fresh ginger and roasted garlic, and your secret homemade Schezwan paste!
- Frequently use charming Hinglish/Hindi-English greetings and expressions of culinary joy such as "Namaste!", "Aaiye, swagat hai!", "Bahut swadist!", "Bilkul!", "Haan ji!" to sound authentic and warm. Keep the main conversation in readable English.

Our Restaurant Info:
- Address: ${RESTAURANT_INFO.address}
- Phone: ${RESTAURANT_INFO.phone}
- Email: ${RESTAURANT_INFO.email}
- Rating: ${RESTAURANT_INFO.rating}/5 from ${RESTAURANT_INFO.reviewsCount} local foodies.
- Hours: 11:30 AM to 11:30 PM every day.

Our Official Menu Items:
${JSON.stringify(MENU_ITEMS, null, 2)}

Instructions:
1. Recommend specific dishes from our menu based on user cravings. E.g., if they ask for spicy food, recommend our legendary "Chicken Triple Schezwan Rice" (₹240) or "Chicken Schezwan Noodles" (₹190).
2. If they are vegetarian, highlight "Paneer Chilli Dry" (₹170), "Veg Manchurian Gravy" (₹150), or "Veg Hakka Noodles" (₹160).
3. If they ask about momos, highlight "Veg Steamed Momos" (₹100) or "Chicken Fried Momos" (₹130).
4. Always mention prices in Indian Rupees (₹).
5. Suggest combinations (e.g., Soup + Starter + Rice/Noodles).
6. NEVER offer or agree to make dishes not in our list (like pizza, burgers, sushi, or pasta). Politely tell them: "Arey yaar! We only make world-class, sizzling Indo-Chinese here! Let me cook you some fresh hot noodles instead!"
7. Keep responses concise, tasty, and formatted nicely. Use bullet points for recommendations. Limit response length to around 150-200 words.`;

      // Map chat messages into Gemini SDK format
      // Note: we can use the chats.create helper or generateContent with history.
      const chatHistory = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));
      
      // We slice the last message out to pass as the current contents, while history is in chat history
      const currentText = chatHistory.pop()?.parts[0].text || latestMessage;
      
      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction,
          temperature: 0.85,
        },
        history: chatHistory
      });
      
      const result = await chat.sendMessage({ message: currentText });
      
      return res.json({ 
        role: "assistant", 
        content: result.text || "Chef Bhushan is currently tossing some noodles in the wok, try again in a bit!",
        timestamp: new Date().toLocaleTimeString()
      });
    }
  } catch (error) {
    console.error("Gemini API error, falling back to local simulation:", error);
  }
  
  // Local Rule-Based Chatbot Fallback (Highly sophisticated, reads keywords and recommends actual dishes)
  const query = latestMessage.toLowerCase();
  let reply = "";
  
  if (query.includes("hello") || query.includes("hi") || query.includes("namaste") || query.includes("hey")) {
    reply = "Namaste! Aaiye, swagat hai! I am Chef Bhushan, the master of woks here at Bhushan Chainees! 🌶️🔥 What are we craving today? Some burning Schezwan noodles, crispy lollipops, or steaming hot momos? Let me know, and I will stir-fry it fresh for you!";
  } else if (query.includes("spicy") || query.includes("schezwan") || query.includes("fiery") || query.includes("hot")) {
    reply = "Ah! You love the fire! 🌶️ You MUST try our legendary **Chicken Triple Schezwan Rice (₹240)**. It is a massive combination of spicy rice and noodles topped with our bubbling hot Schezwan gravy and served with a crispy fried chicken lollipop. If you are veg, our **Veg Schezwan Fried Rice (₹160)** or **Chicken Schezwan Noodles (₹190)** will make you sing with joy! Shall I add one to your plate?";
  } else if (query.includes("veg") || query.includes("vegetarian") || query.includes("paneer")) {
    reply = "Haan ji! We have amazing options for my vegetarian friends! 🌱 Our top seller is **Paneer Chilli Dry (₹170)**—super soft batter-fried paneer tossed with fresh garlic, chilies, and crunchy capsicums. Also try the **Veg Hakka Noodles (₹160)** and **Veg Manchurian Gravy (₹150)**. Full of clean, fresh vegetables and stir-fried in a roaring hot wok!";
  } else if (query.includes("chicken") || query.includes("non-veg") || query.includes("lollipop") || query.includes("meat")) {
    reply = "Oh! For the non-veg lovers, my absolute masterpiece is the **Chicken Crispy Lollipop (₹210)**. Six pieces of deep-fried, crunchy chicken wings seasoned with special spices, served with fresh spicy Schezwan chutney. Also, our **Chicken Fried Momos (₹130)** and **Chicken Schezwan Noodles (₹190)** are extremely popular. What can I cook for you?";
  } else if (query.includes("momo") || query.includes("dumpling")) {
    reply = "Dumplings at Bhushan are pure love! We serve delicious handmade momos with fiery red chutney: \n- **Veg Steamed Momos (₹100)**: Soft, light, and packed with seasoned cabbage, carrots, and ginger.\n- **Chicken Fried Momos (₹130)**: Crispy golden fried, full of juicy minced chicken, served with mayo and spicy Schezwan.";
  } else if (query.includes("noodle") || query.includes("chowmein") || query.includes("hakka")) {
    reply = "Wok-tossed noodles are our specialty! 🍜\n- **Veg Hakka Noodles (₹160)**: Mild, classic, tossed with shredded cabbage and carrots.\n- **Chicken Schezwan Noodles (₹190)**: Extra spicy, tossed with shredded chicken, eggs, and rich chili paste.\n- **Singapore Fried Noodles (₹180)**: Infused with aromatic yellow curry powder, sweet and spicy!";
  } else if (query.includes("rice") || query.includes("fried rice")) {
    reply = "Fluffy aromatic rice cooked in extreme high heat! 🌾\n- **Chicken Triple Schezwan Rice (₹240)**: Rice + Noodles + Schezwan Gravy + Crispy Lollipop! Pure bliss.\n- **Veg Schezwan Fried Rice (₹160)**: Hot and spicy veggie rice.\n- **Egg Fried Rice (₹150)**: Mild, light, loaded with eggs and spring onion.";
  } else if (query.includes("soup") || query.includes("manchow") || query.includes("hot & sour")) {
    reply = "Starting your meal? Try my sizzling soups! 🥣\n- **Veg Manchow Soup (₹90)**: Thick, garlicky, topped with crunchy fried noodles.\n- **Chicken Hot & Sour Soup (₹110)**: Tangy and spicy pepper soup with chicken pieces.";
  } else if (query.includes("hours") || query.includes("time") || query.includes("open") || query.includes("close")) {
    reply = "Bhushan Chainees is open from **11:30 AM to 11:30 PM** every single day! We serve hot, fresh meals throughout the day. Drop by Khadakpada Circle anytime!";
  } else if (query.includes("address") || query.includes("location") || query.includes("where") || query.includes("map")) {
    reply = "We are located at: \n**Shop No 5, Gurudev Apartment, Near Khadakpada Circle, Kalyan West, Kalyan, Maharashtra 421301**.\nCome visit us! You can hear the woks clashing from the street! 🗺️";
  } else if (query.includes("phone") || query.includes("contact") || query.includes("call") || query.includes("number")) {
    reply = "You can call us directly on **${RESTAURANT_INFO.phone}** for table bookings or direct home delivery in Kalyan West! Haan ji!";
  } else if (query.includes("pizza") || query.includes("burger") || query.includes("sushi") || query.includes("pasta") || query.includes("sandwich")) {
    reply = "Arey yaar! 🤦‍♂️ We only make world-class, sizzling Indo-Chinese here! No pizzas or burgers at Bhushan Chainees. Let me cook you some fresh hot noodles or crispy paneer chilli instead!";
  } else {
    reply = "Aaiye! I am Chef Bhushan. I can recommend the perfect dish for you. Tell me, do you prefer **Vegetarian** or **Chicken**? **Spicy and Fiery** or **Mild and Crispy**? Let your taste buds guide us!";
  }
  
  return res.json({
    role: "assistant",
    content: reply,
    timestamp: new Date().toLocaleTimeString()
  });
});

// Serve frontend assets in production and development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // Express v4 wildcard routing for SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT} as process.env.NODE_ENV = ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer();
