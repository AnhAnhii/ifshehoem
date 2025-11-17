import { GoogleGenAI } from "@google/genai";

export const getRelationshipIdea = async (promptType: 'date' | 'goal' | 'challenge'): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Không tìm thấy API key. Vui lòng kiểm tra lại.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompts = {
      date: "Gợi ý một ý tưởng hẹn hò sáng tạo, lãng mạn và đơn giản cho một cặp đôi. Viết thật ngắn gọn và truyền cảm hứng bằng tiếng Việt.",
      goal: "Gợi ý một mục tiêu chung ý nghĩa cho một cặp đôi cùng nhau thực hiện. Viết thật ngắn gọn và tạo động lực bằng tiếng Việt.",
      challenge: "Gợi ý một thử thách nhỏ, vui vẻ và gắn kết cho một cặp đôi. Ví dụ: 'Cùng nhau nấu một món ăn chưa từng thử', 'Tái hiện lại buổi hẹn hò đầu tiên'. Viết thật ngắn gọn bằng tiếng Việt."
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompts[promptType],
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    return "Xin lỗi, mình chưa nghĩ ra ý tưởng nào lúc này. Bạn thử lại sau nhé.";
  }
};