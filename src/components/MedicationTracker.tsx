import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Pill, Clock } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Medication {
  id: string;
  name: string;
  times: string[];
}

interface MedicationLog {
  medicationId: string;
  time: string;
  taken: boolean;
  date: string;
}

const MedicationTracker = () => {
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: "1",
      name: "Lítio",
      times: ["08:00", "20:00"]
    }
  ]);
  const [logs, setLogs] = useState<MedicationLog[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [newMedName, setNewMedName] = useState("");
  const [newMedTime, setNewMedTime] = useState("");
  const [newMedTimes, setNewMedTimes] = useState<string[]>([]);

  const today = format(new Date(), "yyyy-MM-dd");

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName || newMedTimes.length === 0) {
      toast.error("Preencha todos os campos");
      return;
    }
    
    const newMed: Medication = {
      id: Date.now().toString(),
      name: newMedName,
      times: newMedTimes
    };
    
    setMedications([...medications, newMed]);
    toast.success("Medicação adicionada!");
    setIsOpen(false);
    setNewMedName("");
    setNewMedTimes([]);
  };

  const handleAddTime = () => {
    if (newMedTime && !newMedTimes.includes(newMedTime)) {
      setNewMedTimes([...newMedTimes, newMedTime].sort());
      setNewMedTime("");
    }
  };

  const handleRemoveTime = (time: string) => {
    setNewMedTimes(newMedTimes.filter(t => t !== time));
  };

  const isTaken = (medicationId: string, time: string) => {
    return logs.some(
      log => log.medicationId === medicationId && 
             log.time === time && 
             log.date === today && 
             log.taken
    );
  };

  const toggleMedication = (medicationId: string, time: string) => {
    const existing = logs.find(
      log => log.medicationId === medicationId && 
             log.time === time && 
             log.date === today
    );

    if (existing) {
      setLogs(logs.map(log => 
        log === existing ? { ...log, taken: !log.taken } : log
      ));
    } else {
      setLogs([...logs, {
        medicationId,
        time,
        taken: true,
        date: today
      }]);
    }
    
    toast.success(existing?.taken ? "Desmarcado" : "Medicação marcada como tomada!");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Controle de Medicações</CardTitle>
              <CardDescription>
                Gerencie suas medicações e acompanhe a adesão ao tratamento
              </CardDescription>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Medicação
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Adicionar Medicação</DialogTitle>
                  <DialogDescription>
                    Configure uma nova medicação e seus horários
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddMedication} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="medName">Nome da medicação</Label>
                    <Input
                      id="medName"
                      placeholder="Ex: Lítio, Lamotrigina..."
                      value={newMedName}
                      onChange={(e) => setNewMedName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="medTime">Horários</Label>
                    <div className="flex gap-2">
                      <Input
                        id="medTime"
                        type="time"
                        value={newMedTime}
                        onChange={(e) => setNewMedTime(e.target.value)}
                      />
                      <Button type="button" onClick={handleAddTime} variant="outline">
                        Adicionar
                      </Button>
                    </div>
                    
                    {newMedTimes.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {newMedTimes.map(time => (
                          <div
                            key={time}
                            className="flex items-center gap-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm"
                          >
                            <Clock className="w-3 h-3" />
                            {time}
                            <button
                              type="button"
                              onClick={() => handleRemoveTime(time)}
                              className="ml-1 hover:text-destructive"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button type="submit" className="w-full">
                    Adicionar Medicação
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
              <span className="font-medium">Hoje</span>
              <span className="text-sm text-muted-foreground">
                {format(new Date(), "dd 'de' MMMM", { locale: ptBR })}
              </span>
            </div>

            {medications.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Pill className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Nenhuma medicação cadastrada</p>
              </div>
            ) : (
              <div className="space-y-4">
                {medications.map((med) => (
                  <Card key={med.id}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Pill className="w-5 h-5 text-primary" />
                        {med.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {med.times.map((time) => {
                          const taken = isTaken(med.id, time);
                          return (
                            <div
                              key={time}
                              className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <Checkbox
                                  checked={taken}
                                  onCheckedChange={() => toggleMedication(med.id, time)}
                                  id={`${med.id}-${time}`}
                                />
                                <Label
                                  htmlFor={`${med.id}-${time}`}
                                  className="cursor-pointer flex items-center gap-2"
                                >
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  <span className={taken ? "line-through text-muted-foreground" : ""}>
                                    {time}
                                  </span>
                                </Label>
                              </div>
                              {taken && (
                                <span className="text-xs text-success font-medium">
                                  ✓ Tomada
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MedicationTracker;