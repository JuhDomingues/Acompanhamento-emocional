import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus, Circle, Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface TimelineEvent {
  id: string;
  date: Date;
  title: string;
  description: string;
  category: "positive" | "negative" | "neutral";
}

const TimelineView = () => {
  const [events, setEvents] = useState<TimelineEvent[]>([
    {
      id: "1",
      date: new Date(2025, 0, 15),
      title: "Início do tratamento",
      description: "Primeira consulta com a psiquiatra, início da medicação",
      category: "positive"
    }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | null>(null);
  const [date, setDate] = useState<Date>(new Date());
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<"positive" | "negative" | "neutral">("neutral");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingEvent) {
      // Editar evento existente
      const updatedEvent: TimelineEvent = {
        ...editingEvent,
        date,
        title,
        description,
        category
      };
      setEvents(events.map(ev => ev.id === editingEvent.id ? updatedEvent : ev)
        .sort((a, b) => b.date.getTime() - a.date.getTime()));
      toast.success("Evento atualizado!");
      setEditingEvent(null);
    } else {
      // Adicionar novo evento
      const newEvent: TimelineEvent = {
        id: Date.now().toString(),
        date,
        title,
        description,
        category
      };
      setEvents([...events, newEvent].sort((a, b) => b.date.getTime() - a.date.getTime()));
      toast.success("Evento adicionado à timeline!");
    }

    setIsOpen(false);
    setTitle("");
    setDescription("");
    setCategory("neutral");
  };

  const handleEdit = (event: TimelineEvent) => {
    setEditingEvent(event);
    setDate(event.date);
    setTitle(event.title);
    setDescription(event.description);
    setCategory(event.category);
    setIsOpen(true);
  };

  const handleDelete = (eventId: string) => {
    setEvents(events.filter(ev => ev.id !== eventId));
    toast.success("Evento removido da timeline");
  };

  const handleDialogClose = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Limpar formulário ao fechar
      setEditingEvent(null);
      setDate(new Date());
      setTitle("");
      setDescription("");
      setCategory("neutral");
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "positive": return "bg-success/20 border-success";
      case "negative": return "bg-destructive/20 border-destructive";
      default: return "bg-muted border-border";
    }
  };

  const getCategoryDotColor = (cat: string) => {
    switch (cat) {
      case "positive": return "fill-success";
      case "negative": return "fill-destructive";
      default: return "fill-muted-foreground";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Timeline de Eventos</CardTitle>
              <CardDescription>
                Registre momentos importantes da sua vida e tratamento
              </CardDescription>
            </div>
            <Dialog open={isOpen} onOpenChange={handleDialogClose}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Evento
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>{editingEvent ? "Editar Evento" : "Novo Evento"}</DialogTitle>
                  <DialogDescription>
                    {editingEvent ? "Edite as informações do evento" : "Adicione um evento importante à sua timeline"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Data do evento</Label>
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

                  <div className="space-y-2">
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      placeholder="Ex: Mudança de emprego"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o que aconteceu e como você se sentiu..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-24 resize-none"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Tipo de evento</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        type="button"
                        variant={category === "positive" ? "default" : "outline"}
                        onClick={() => setCategory("positive")}
                        className={category === "positive" ? "bg-success hover:bg-success/90" : ""}
                      >
                        Positivo
                      </Button>
                      <Button
                        type="button"
                        variant={category === "neutral" ? "default" : "outline"}
                        onClick={() => setCategory("neutral")}
                      >
                        Neutro
                      </Button>
                      <Button
                        type="button"
                        variant={category === "negative" ? "destructive" : "outline"}
                        onClick={() => setCategory("negative")}
                      >
                        Negativo
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    {editingEvent ? "Salvar Alterações" : "Adicionar à Timeline"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative space-y-6">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
            
            {events.map((event) => (
              <div key={event.id} className="relative pl-12 pb-6">
                <Circle className={cn("absolute left-2 w-5 h-5", getCategoryDotColor(event.category))} />
                
                <Card className={cn("border-l-4", getCategoryColor(event.category))}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <time className="text-sm text-muted-foreground">
                          {format(event.date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </time>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(event)}
                            className="h-8 w-8 p-0"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(event.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelineView;