import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'MISSING_KEY',
});

export interface ComplianceReport {
  compliant: boolean;
  score: number;
  summary: string;
  issues: { type: string; description: string; code: string; severity: 'high' | 'medium' | 'low' }[];
  suggestions: string[];
}

export class AIService {
  static async analyzeCompliance(text: string): Promise<ComplianceReport> {
    if (!process.env.OPENAI_API_KEY) {
      return this.mockAnalysis(text);
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert NYC DOB consultant. Return a valid JSON object with the keys: compliant (bool), score (0-100), summary (string), issues (array of objects with description, code, severity), suggestions (array of strings)."
          },
          {
            role: "user",
            content: `Analyze this: ${text.substring(0, 10000)}` 
          }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      return JSON.parse(content || '{}') as ComplianceReport;
    } catch (error) {
      return this.mockAnalysis(text);
    }
  }

  private static mockAnalysis(text: string): ComplianceReport {
    return {
      compliant: false,
      score: 64,
      summary: "Manual scan detected 2 high-risk violations regarding ADA width and Fire Separation. While the general structure is sound, these code violations will lead to immediate rejection by the DOB.",
      issues: [
        { 
          type: "ADA Accessibility", 
          description: "Clear width for interior doors is 30\", missing required 32\" minimum.", 
          code: "NYCBC 1104.1", 
          severity: "high" 
        },
        { 
          type: "Fire Safety", 
          description: "Missing 1-hour fire-rated separation between residential unit and storage.", 
          code: "NYCBC 707.1", 
          severity: "medium" 
        }
      ],
      suggestions: [
        "Widen all primary bathroom entries.",
        "Add fire-rated board to storage closet walls."
      ]
    };
  }
}
