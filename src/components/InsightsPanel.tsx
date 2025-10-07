import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, TrendingUp, TrendingDown, AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { generateInsights, type InsightResponse, type DailyEntry, type MedicationAdherence } from "@/services/insightsService";
import { toast } from "sonner";

interface InsightsPanelProps {
  entries?: DailyEntry[];
  medicationAdherence?: MedicationAdherence;
}

const InsightsPanel = ({ entries = [], medicationAdherence = { total: 30, taken: 28 } }: InsightsPanelProps) => {
  const [insights, setInsights] = useState<InsightResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInsights = async () => {
    // Verificar se a API key está configurada
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      setError('Configure sua chave da OpenAI no arquivo .env.local');
      return;
    }

    // Se não houver dados suficientes, usar dados de exemplo
    if (entries.length < 3) {
      const sampleEntries: DailyEntry[] = Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        cognition: 7 + Math.floor(Math.random() * 2),
        activity: 7 + Math.floor(Math.random() * 2),
        mood: 6 + Math.floor(Math.random() * 3),
        notes: i === 3 ? "Dormi bem, me senti produtivo" : undefined
      }));
      entries = sampleEntries;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await generateInsights(entries, medicationAdherence);
      setInsights(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao gerar insights';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInsights();
  }, []);

  const getPatternIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <TrendingUp className="w-5 h-5 text-success mt-0.5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-warning mt-0.5" />;
      case 'alert':
        return <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />;
      default:
        return <Brain className="w-5 h-5 text-primary mt-0.5" />;
    }
  };

  const getPatternStyles = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-success/10 border-success/30';
      case 'warning':
        return 'bg-warning/10 border-warning/30';
      case 'alert':
        return 'bg-destructive/10 border-destructive/30';
      default:
        return 'bg-primary/10 border-primary/30';
    }
  };

  const getBadgeStyles = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-success/20 text-success border-success/30';
      case 'warning':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'alert':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      default:
        return 'bg-primary/20 text-primary border-primary/30';
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <div className="w-4 h-4" />; // placeholder
    }
  };

  return (
    <Card className="shadow-xl border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-2xl">Insights e Padrões - IA</CardTitle>
              <CardDescription>
                Análise gerada por IA baseada no conhecimento do Dr. Renato Silva
              </CardDescription>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={loadInsights}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
              <p className="text-sm text-muted-foreground">Gerando insights personalizados...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
              <div>
                <h4 className="font-semibold text-destructive">Erro ao carregar insights</h4>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && insights && (
          <>
            {/* Padrões Identificados */}
            {insights.patterns.map((pattern, idx) => (
              <div key={idx} className={`p-4 border rounded-lg ${getPatternStyles(pattern.type)}`}>
                <div className="flex items-start gap-3">
                  {getPatternIcon(pattern.type)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{pattern.title}</h4>
                      <Badge variant="outline" className={getBadgeStyles(pattern.type)}>
                        {pattern.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {pattern.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Recomendações */}
            {insights.recommendations.map((rec, idx) => (
              <div key={idx} className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{rec.title}</h4>
                      <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                        Dr. Renato Silva
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {rec.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Métricas */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Média Cognição</span>
                  {getTrendIcon(insights.metrics.cognitionTrend)}
                </div>
                <p className="text-2xl font-bold">{insights.metrics.avgCognition.toFixed(1)}/10</p>
                <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
              </div>

              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Média Atividade</span>
                  {getTrendIcon(insights.metrics.activityTrend)}
                </div>
                <p className="text-2xl font-bold">{insights.metrics.avgActivity.toFixed(1)}/10</p>
                <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
              </div>

              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Média Humor</span>
                  {getTrendIcon(insights.metrics.moodTrend)}
                </div>
                <p className="text-2xl font-bold">{insights.metrics.avgMood.toFixed(1)}/10</p>
                <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
              </div>
            </div>

            {/* Adesão Medicamentosa */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Adesão Medicamentosa</span>
                <Badge className={
                  (medicationAdherence.taken / medicationAdherence.total) >= 0.9
                    ? "bg-success text-success-foreground"
                    : "bg-warning text-warning-foreground"
                }>
                  {((medicationAdherence.taken / medicationAdherence.total) * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-2xl font-bold">{medicationAdherence.taken}/{medicationAdherence.total} dias</p>
              <p className="text-xs text-muted-foreground">
                {(medicationAdherence.taken / medicationAdherence.total) >= 0.9 ? 'Excelente adesão' : 'Atenção: melhorar adesão'}
              </p>
            </div>
          </>
        )}

        <div className="p-3 bg-muted/50 rounded-lg text-xs text-muted-foreground">
          <p className="font-medium mb-1">💡 Nota:</p>
          <p>
            Estes insights são gerados por IA baseados nos princípios do Dr. Renato Silva e devem ser
            compartilhados com seus profissionais de saúde. Eles não substituem avaliação clínica profissional.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsightsPanel;