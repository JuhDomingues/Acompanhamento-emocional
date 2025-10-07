import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Save } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DailyEntryForm = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [cognition, setCognition] = useState([7]);
  const [activity, setActivity] = useState([7]);
  const [mood, setMood] = useState([7]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Registro salvo com sucesso!");
    // Reset form
    setNotes("");
  };

  const getScoreColor = (score: number) => {
    if (score <= 3) return "text-destructive";
    if (score <= 5) return "text-warning";
    if (score <= 7) return "text-secondary";
    return "text-success";
  };

  const getScoreLabel = (score: number) => {
    if (score <= 3) return "Baixo";
    if (score <= 5) return "Moderado";
    if (score <= 7) return "Bom";
    return "Excelente";
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Registro Diário</CardTitle>
        <CardDescription>
          Avalie como você está se sentindo hoje nos três aspectos principais
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <Label>Data do registro</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP", { locale: ptBR }) : "Selecione a data"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(day) => day && setDate(day)}
                  initialFocus
                  locale={ptBR}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="cognition">Cognição</Label>
                <span className={cn("text-2xl font-bold", getScoreColor(cognition[0]))}>
                  {cognition[0]}/10
                </span>
              </div>
              <Slider
                id="cognition"
                min={1}
                max={10}
                step={1}
                value={cognition}
                onValueChange={setCognition}
                className="cursor-pointer"
              />
              <p className="text-sm text-muted-foreground">
                Clareza mental, concentração, memória: {getScoreLabel(cognition[0])}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="activity">Atividade</Label>
                <span className={cn("text-2xl font-bold", getScoreColor(activity[0]))}>
                  {activity[0]}/10
                </span>
              </div>
              <Slider
                id="activity"
                min={1}
                max={10}
                step={1}
                value={activity}
                onValueChange={setActivity}
                className="cursor-pointer"
              />
              <p className="text-sm text-muted-foreground">
                Nível de energia e disposição: {getScoreLabel(activity[0])}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="mood">Humor</Label>
                <span className={cn("text-2xl font-bold", getScoreColor(mood[0]))}>
                  {mood[0]}/10
                </span>
              </div>
              <Slider
                id="mood"
                min={1}
                max={10}
                step={1}
                value={mood}
                onValueChange={setMood}
                className="cursor-pointer"
              />
              <p className="text-sm text-muted-foreground">
                Estado emocional geral: {getScoreLabel(mood[0])}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Anotações do dia</Label>
            <Textarea
              id="notes"
              placeholder="Descreva eventos importantes, sensações, pensamentos ou qualquer coisa relevante sobre seu dia..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-32 resize-none"
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            <Save className="w-4 h-4 mr-2" />
            Salvar Registro
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default DailyEntryForm;