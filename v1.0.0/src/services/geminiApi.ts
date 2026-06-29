import type { KnowledgeCard } from '@/types'

const QWEN_API_KEY = import.meta.env.VITE_QWEN_API_KEY || ''

interface QwenResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
}

export async function analyzeImage(imageBase64: string): Promise<KnowledgeCard> {
  if (!QWEN_API_KEY) {
    throw new Error('QWEN_API_KEY 未配置，请在 .env 文件中设置')
  }

  const prompt = `你是一个专业的地理老师，擅长分析照片中的地理现象并提供教材级的知识解释。请分析这张照片，按照以下 JSON 格式返回结果：

{
  "title": "识别出的地理现象标题（如：侗族鼓楼与地域建筑文化）",
  "category": "知识类别（从以下选择：atmosphere, hydrology, geomorphology, biology, urban, agriculture）",
  "phenomenon": "照片中的地理现象描述（100字以内）",
  "principle": "课本中的地理原理解释（200字以内，结合高中地理知识点）",
  "examPoint": "高考考点提示（列举2-3个常考要点）",
  "thinking": "延伸思考问题（引导学生深入思考）",
  "textbookChapter": "对应的课本章节（如：必修二 · 第三章 地域文化与城乡景观）"
}

要求：
1. 标题要准确反映照片内容
2. category 必须从指定列表中选择最合适的一个
3. 原理部分要引用高中地理教材知识
4. 考点提示要贴近高考真题风格
5. 只返回 JSON 格式，不要包含其他文字`

  const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${QWEN_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'qwen-vl-plus',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: imageBase64 } },
            { type: 'text', text: prompt },
          ],
        },
      ],
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`API 请求失败: ${response.status} - ${errorText}`)
  }

  const data: QwenResponse = await response.json()
  const text = data.choices?.[0]?.message?.content || ''

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('无法解析 API 返回的 JSON')
    }
    const result = JSON.parse(jsonMatch[0]) as Omit<KnowledgeCard, 'id'>
    return {
      ...result,
      id: Date.now().toString(),
    }
  } catch (e) {
    throw new Error('解析 AI 响应失败')
  }
}
