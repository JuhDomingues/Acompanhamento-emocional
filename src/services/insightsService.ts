import openai from '@/lib/openai';
import DR_RENATO_SILVA_KNOWLEDGE from '@/lib/drRenatoSilvaKnowledge';

export interface DailyEntry {
  date: string;
  cognition: number;
  activity: number;
  mood: number;
  notes?: string;
}

export interface MedicationAdherence {
  total: number;
  taken: number;
}

export interface InsightResponse {
  patterns: Array<{
    type: 'positive' | 'warning' | 'alert';
    title: string;
    description: string;
    category: string;
  }>;
  recommendations: Array<{
    title: string;
    description: string;
  }>;
  metrics: {
    avgCognition: number;
    avgActivity: number;
    avgMood: number;
    cognitionTrend: 'up' | 'down' | 'stable';
    activityTrend: 'up' | 'down' | 'stable';
    moodTrend: 'up' | 'down' | 'stable';
  };
}

/**
 * Gera insights personalizados usando IA baseada no conhecimento do Dr. Renato Silva
 */
export async function generateInsights(
  entries: DailyEntry[],
  medicationAdherence: MedicationAdherence
): Promise<InsightResponse> {

  // Preparar dados para análise
  const recentEntries = entries.slice(-30); // últimos 30 dias

  const avgCognition = calculateAverage(recentEntries.map(e => e.cognition));
  const avgActivity = calculateAverage(recentEntries.map(e => e.activity));
  const avgMood = calculateAverage(recentEntries.map(e => e.mood));

  const adherenceRate = medicationAdherence.total > 0
    ? (medicationAdherence.taken / medicationAdherence.total) * 100
    : 0;

  // Construir prompt para a IA
  const prompt = `
Você é um assistente especializado em bipolaridade tipo 2, treinado com os princípios clínicos do Dr. Renato Silva.

**CONTEXTO DO PACIENTE (últimos 30 dias):**
- Média Cognição: ${avgCognition.toFixed(1)}/10
- Média Atividade: ${avgActivity.toFixed(1)}/10
- Média Humor: ${avgMood.toFixed(1)}/10
- Adesão Medicamentosa: ${adherenceRate.toFixed(0)}%

**HISTÓRICO RECENTE (últimos 7 dias):**
${recentEntries.slice(-7).map(e =>
  `Data: ${e.date} | Cognição: ${e.cognition}/10 | Atividade: ${e.activity}/10 | Humor: ${e.mood}/10${e.notes ? ' | Nota: ' + e.notes : ''}`
).join('\n')}

**TENDÊNCIAS:**
- Cognição: ${calculateTrend(recentEntries.slice(-7).map(e => e.cognition))}
- Atividade: ${calculateTrend(recentEntries.slice(-7).map(e => e.activity))}
- Humor: ${calculateTrend(recentEntries.slice(-7).map(e => e.mood))}

Com base nos princípios do Dr. Renato Silva e nos dados acima, forneça uma análise em JSON com a seguinte estrutura:

{
  "patterns": [
    {
      "type": "positive" | "warning" | "alert",
      "title": "Título do padrão identificado",
      "description": "Descrição detalhada (2-3 frases) do que foi observado e sua relevância clínica",
      "category": "Estabilidade" | "Atividade" | "Humor" | "Cognição" | "Medicação"
    }
  ],
  "recommendations": [
    {
      "title": "Título da recomendação",
      "description": "Orientação específica baseada nos princípios do Dr. Renato Silva (2-3 frases)"
    }
  ]
}

**DIRETRIZES:**
1. Identifique 2-3 padrões relevantes (positivos, avisos ou alertas)
2. Use a escala 1-10 como referência: 1-3 baixo, 4-5 moderado, 6-7 bom, 8-10 excelente
3. ALERTA se: atividade 9-10 sustentada, humor extremos (1-4 ou 9-10), oscilações >2 pontos
4. Dê 2-3 recomendações práticas e personalizadas
5. Sempre mencione a importância da comunicação com o psiquiatra quando relevante
6. Use linguagem empática e encorajadora
7. Baseie-se nos princípios do Dr. Renato Silva sobre bipolaridade tipo 2

Responda APENAS com o JSON, sem texto adicional.
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Você é um assistente especializado em bipolaridade tipo 2. ${DR_RENATO_SILVA_KNOWLEDGE}`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500,
      response_format: { type: "json_object" }
    });

    const aiResponse = JSON.parse(completion.choices[0].message.content || "{}");

    return {
      patterns: aiResponse.patterns || [],
      recommendations: aiResponse.recommendations || [],
      metrics: {
        avgCognition,
        avgActivity,
        avgMood,
        cognitionTrend: calculateTrend(recentEntries.slice(-7).map(e => e.cognition)),
        activityTrend: calculateTrend(recentEntries.slice(-7).map(e => e.activity)),
        moodTrend: calculateTrend(recentEntries.slice(-7).map(e => e.mood))
      }
    };

  } catch (error) {
    console.error('Erro ao gerar insights:', error);
    throw new Error('Não foi possível gerar insights. Verifique sua conexão e tente novamente.');
  }
}

// Funções auxiliares
function calculateAverage(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

function calculateTrend(values: number[]): 'up' | 'down' | 'stable' {
  if (values.length < 2) return 'stable';

  const firstHalf = values.slice(0, Math.floor(values.length / 2));
  const secondHalf = values.slice(Math.floor(values.length / 2));

  const avgFirst = calculateAverage(firstHalf);
  const avgSecond = calculateAverage(secondHalf);

  const diff = avgSecond - avgFirst;

  if (diff > 0.5) return 'up';
  if (diff < -0.5) return 'down';
  return 'stable';
}

export { calculateAverage, calculateTrend };
