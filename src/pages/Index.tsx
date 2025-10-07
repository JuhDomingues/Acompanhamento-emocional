import { useState } from "react";
import { Brain, Calendar, Pill, TrendingUp, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DailyEntryForm from "@/components/DailyEntryForm";
import TimelineView from "@/components/TimelineView";
import MedicationTracker from "@/components/MedicationTracker";
import InsightsPanel from "@/components/InsightsPanel";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Meu Acompanhamento Emocional
                </h1>
                <p className="text-sm text-muted-foreground">Bipolaridade Tipo 2</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="dashboard" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="entry" className="gap-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Registro</span>
            </TabsTrigger>
            <TabsTrigger value="timeline" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Timeline</span>
            </TabsTrigger>
            <TabsTrigger value="medications" className="gap-2">
              <Pill className="w-4 h-4" />
              <span className="hidden sm:inline">Medicações</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Cognição</CardTitle>
                  <CardDescription>Último registro</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary">8/10</div>
                  <p className="text-sm text-muted-foreground mt-2">Clareza mental boa</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Atividade</CardTitle>
                  <CardDescription>Último registro</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-secondary">7/10</div>
                  <p className="text-sm text-muted-foreground mt-2">Energia equilibrada</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Humor</CardTitle>
                  <CardDescription>Último registro</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-success">7/10</div>
                  <p className="text-sm text-muted-foreground mt-2">Estável</p>
                </CardContent>
              </Card>
            </div>

            <InsightsPanel />
          </TabsContent>

          <TabsContent value="entry">
            <DailyEntryForm />
          </TabsContent>

          <TabsContent value="timeline">
            <TimelineView />
          </TabsContent>

          <TabsContent value="medications">
            <MedicationTracker />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;