import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const PORT = Number(process.env.PORT)   3000;

// Lazy initializer for GoogleGenAI
let aiInstance: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    console.warn('GEMINI_API_KEY is not configured or placeholder. Running in mock assistant mode.');
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API endpoint for AI Poetry Assistant
  app.post('/api/poetry-assistant', async (req, res) => {
    const { title, genre, content, prompt } = req.body;

    try {
      const aiClient = getAIClient();

      if (!aiClient) {
        // Mock beautiful response if no API key is provided
        const mockResponses: Record<string, string> = {
          'Lục bát': `### ❀ Nhận xét & Đánh giá Luật Thể (Lục bát)
- **Vần điệu**: Thể thơ lục bát yêu cầu gieo vần chân và vần lưng (chữ thứ 6 câu lục vần với chữ thứ 6 câu bát; chữ thứ 8 câu bát gieo vần với chữ thứ 6 câu lục tiếp theo). Bài thơ hiện tại có nhạc tính khá êm dịu, nhưng nhịp điệu có thể uyển chuyển hơn nữa.
- **Bằng trắc**: Quy luật bằng trắc (Nhị tam tứ ngũ lục thất bát - Bằng trắc tương đối chuẩn xác) đang được tuân thủ khá tốt.

### ✍ Gợi ý Câu Thơ Tiếp Theo
Nếu bạn đang tìm câu kết hoặc phát triển ý tiếp theo, hãy thử gieo vần chân bằng các chữ như **sầu, đâu, màu, sương**:
1. *Mây trôi gánh nặng ưu sầu,*
   *Sông dài nhuộm một màu thu phai.*
2. *Tìm về bến cũ hàng lau,*
   *Con đò ngủ muộn gối đầu bến sông.*

### 🎨 Phân Tích Hồn Thơ
- **Ý cảnh**: Bài viết gợi lên chiều sâu không gian tĩnh mịch, bàng bạc bóng dáng hoài niệm cổ xưa.
- **Lời khuyên**: Bạn có thể dùng thêm những hình ảnh gợi hình như *rêu phong*, *phím sầu*, *khói sóng* để tăng sức gợi tả cho ý thơ.`,
          'default': `### ❀ Nhận xét & Đánh giá Luật Thể
- **Vần điệu & Nhịp điệu**: Nhịp điệu thơ tự do đòi hỏi tính tự nhiên nhưng cần có sự liên kết ngầm về nhạc tính. Tiết tấu bài viết khá tốt, tạo cảm giác lắng đọng.
- **Ngắt nhịp**: Thử ngắt nhịp linh hoạt hơn (ví dụ nhịp 3/3 hoặc 2/4) để nhấn mạnh những động từ chỉ trạng thái tinh thần.

### ✍ Gợi ý Viết Tiếp & Từ Vựng
- **Chủ đề gợi ý**: Bạn có thể mở rộng ý thơ bằng cách miêu tả chuyển động của thiên nhiên (như vệt nắng phai, tiếng gió thở dài, khói sương mờ).
- **Từ gợi hình**: *Hư hao, bâng khuâng, mong manh, lãng đãng, cô tịch, thuở ấy*.

### 🎨 Phân Tích Hồn Thơ
- **Cảm xúc**: Mang đậm nỗi băn khoăn về thời gian và ký ức xa vời. Hồn thơ lãng mạn, kín đáo mà da diết.

*(Lưu ý: Bạn đang sử dụng Chế độ Mô phỏng do chưa cấu hình GEMINI_API_KEY trong tệp .env)*`
        };

        const responseText = mockResponses[genre] || mockResponses['default'];
        return res.json({ success: true, text: responseText, mode: 'mock' });
      }

      // Call the Gemini API with the 3.5-flash model
      const systemPrompt = `Bạn là một nhà thơ, nhà phê bình văn học lỗi lạc của Việt Nam, giữ vai trò Trợ lý Sáng tác Thơ 'Thi Nhạc'. Nhiệm vụ của bạn là hỗ trợ tác giả viết thơ theo các thể thơ truyền thống Việt Nam (Lục bát, Thất ngôn, Thơ tám chữ, Thơ tự do, Haiku Việt, v.v.).
Hãy thực hiện các yêu cầu sau dựa trên thông tin bài thơ và yêu cầu cụ thể của tác giả:
1. Kiểm tra luật bằng trắc, gieo vần, cách ngắt nhịp của bài thơ hiện tại. Chỉ ra chỗ sai hoặc chỗ cần cải thiện cụ thể theo luật thơ Việt Nam.
2. Đưa ra gợi ý viết tiếp hoặc gợi ý vần điệu phù hợp nhất (ví dụ: gieo vần cho chữ cuối, các từ đồng nghĩa giàu nhạc tính).
3. Phân tích hồn thơ, cảm xúc chủ đạo và ý nghĩa nghệ thuật của bài thơ một cách tinh tế.
Hãy trả lời bằng tiếng Việt, định dạng Markdown đẹp, hành văn thanh nhã, súc tích, truyền cảm hứng.`;

      const userPrompt = `
Tiêu đề bài thơ: ${title || 'Chưa đặt tên'}
Thể thơ: ${genre || 'Tự do'}
Bài thơ hiện tại:
"""
${content || '(Trống - Tác giả đang bắt đầu viết)'}
"""

Yêu cầu cụ thể của tác giả:
"${prompt || 'Nhận xét tổng quan bài thơ, gợi ý cách gieo vần và viết tiếp.'}"
`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + "\n\n" + userPrompt }] }
        ]
      });

      const outputText = response.text || "Xin lỗi, tôi chưa thể phân tích lúc này. Hãy thử lại sau.";
      return res.json({ success: true, text: outputText, mode: 'gemini' });

    } catch (error: any) {
      console.error('Gemini API Error:', error);
      return res.status(500).json({
        success: false,
        error: 'Không thể kết nối với Trợ lý AI. Vui lòng kiểm tra cấu hình khóa API.'
      });
    }
  });

  // Serve static build or delegate to Vite development server
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Dynamically derive dist path safely across CJS and ESM
    let currentDirname = '';
    if (typeof __dirname !== 'undefined') {
      currentDirname = __dirname;
    } else {
      const metaUrl = (import.meta as any).url;
      currentDirname = path.dirname(fileURLToPath(metaUrl));
    }
    const distPath = path.join(currentDirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Thi Nhạc Backend] Server running on http://localhost:${PORT}`);
  });
}

startServer();
