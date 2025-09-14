
"use client";

import { useState, useEffect, useMemo, type ChangeEvent } from "react";
import { Save, History, Trash2, FilePlus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import type { Exam, CalculationHistoryItem, ScoreKey } from "@/lib/types";
import { exams } from "@/lib/exams";
import { ExplanationModal } from "./explanation-modal";

export function ExamScorer() {
  const { toast } = useToast();
  const [selectedExam, setSelectedExam] = useState<Exam>(exams[0]);
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [scores, setScores] = useState<Record<string, number>>({});
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(`${selectedExam.id}_history`);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      } else {
        setHistory([]);
      }
    } catch (error) {
      console.error("Failed to load history from localStorage", error);
      setHistory([]);
    }
     setActiveHistoryId(null);
  }, [selectedExam]);

  useEffect(() => {
    const initialInputs = selectedExam.inputFields.reduce(
      (acc, field) => ({ ...acc, [field.key]: 0 }),
      {}
    );
    setInputs(initialInputs);
  }, [selectedExam]);

  useEffect(() => {
    if (Object.keys(inputs).length > 0) {
      const newScores = selectedExam.calculateScores(inputs);
      setScores(newScores);
    }
  }, [inputs, selectedExam]);
  
  const handleExamChange = (examId: string) => {
    const newExam = exams.find((exam) => exam.id === examId);
    if (newExam) {
      setSelectedExam(newExam);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numberValue = Math.max(0, Number(value));
    setInputs((prev) => ({ ...prev, [name]: numberValue }));
    setActiveHistoryId(null);
  };

  const saveToHistory = () => {
    const newHistoryItem: CalculationHistoryItem = {
      id: new Date().toISOString(),
      timestamp: new Date().toLocaleString(),
      inputs,
      scores,
      examId: selectedExam.id,
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem(`${selectedExam.id}_history`, JSON.stringify(updatedHistory));
    toast({
      title: "Calculation Saved",
      description: `Your ${selectedExam.name} scores have been saved.`,
    });
  };

  const loadFromHistory = (item: CalculationHistoryItem) => {
    setInputs(item.inputs);
    setActiveHistoryId(item.id);
    toast({
      title: "Loaded from History",
      description: `Loaded calculation from ${item.timestamp}.`,
    });
  };

  const deleteFromHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedHistory = history.filter((item) => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem(`${selectedExam.id}_history`, JSON.stringify(updatedHistory));
    toast({
      title: "History Item Deleted",
      variant: "destructive",
    });
    if (activeHistoryId === id) {
      clearInputs();
    }
  };

  const clearInputs = () => {
    const initialInputs = selectedExam.inputFields.reduce(
      (acc, field) => ({ ...acc, [field.key]: 0 }),
      {}
    );
    setInputs(initialInputs);
    setActiveHistoryId(null);
    toast({
      title: "Inputs Cleared",
      description: "All input fields have been reset.",
    });
  };

  const scoreCards = useMemo(() => {
    if (!scores) return [];
    return Object.keys(selectedExam.formulas).map((key) => {
      const scoreKey = key as ScoreKey<typeof selectedExam.id>;
      const scoreValue = scores[scoreKey];
      const displayValue = isNaN(scoreValue) ? '...' : scoreValue;

      return (
        <Card key={scoreKey} className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {selectedExam.formulas[scoreKey].name}
            </CardTitle>
            <ExplanationModal
              scoreName={selectedExam.formulas[scoreKey].name}
              formula={selectedExam.formulas[scoreKey].formula}
              calculatedScore={scores[scoreKey]}
              inputParameters={inputs}
            />
          </CardHeader>
          <CardContent className="flex-grow flex items-center">
            <div className="text-4xl font-bold text-primary">{displayValue}</div>
          </CardContent>
        </Card>
      );
    });
  }, [scores, inputs, selectedExam]);

  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>Input Parameters</CardTitle>
                    <CardDescription>
                      Select an exam and enter the scores for each trial.
                    </CardDescription>
                  </div>
                  <div className="w-full sm:w-auto">
                    <Label htmlFor="exam-select">Select Exam</Label>
                     <Select value={selectedExam.id} onValueChange={handleExamChange}>
                        <SelectTrigger id="exam-select" className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Select an exam" />
                        </SelectTrigger>
                        <SelectContent>
                            {exams.map(exam => (
                              <Tooltip key={exam.id} delayDuration={300}>
                                <TooltipTrigger asChild>
                                  <SelectItem value={exam.id}>
                                    {exam.name}
                                  </SelectItem>
                                </TooltipTrigger>
                                <TooltipContent side="right" align="start" sideOffset={8}>
                                  <p>{exam.description}</p>
                                </TooltipContent>
                              </Tooltip>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {selectedExam.inputFields.map(({ key, label }) => (
                    <div key={key} className="space-y-2">
                      <Label htmlFor={key}>{label}</Label>
                      <Input
                        id={key}
                        name={key}
                        type="number"
                        value={inputs[key] ?? 0}
                        onChange={handleInputChange}
                        min="0"
                        className="text-base"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Calculated Scores for {selectedExam.name}</CardTitle>
                <CardDescription>
                  Scores are calculated dynamically. Click the sparkles icon for an AI-generated explanation.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {scoreCards}
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-2">
              <Button onClick={saveToHistory}>
                <Save className="mr-2 h-4 w-4" /> Save Calculation
              </Button>
              <Button onClick={clearInputs} variant="outline">
                <FilePlus className="mr-2 h-4 w-4" /> New Calculation
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  <CardTitle>Calculation History</CardTitle>
                </div>
                {history.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => {
                    if (confirm("Are you sure you want to delete all history? This action cannot be undone.")) {
                      setHistory([]);
                      localStorage.removeItem(`${selectedExam.id}_history`);
                    }
                  }}>
                    Clear All
                  </Button>
                )}
              </div>
              <CardDescription>View and manage past calculations for the {selectedExam.name}.</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length > 0 ? (
                <ul className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                  {history.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => loadFromHistory(item)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${activeHistoryId === item.id ? 'bg-accent/20 border-accent' : 'hover:bg-accent/10'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm">
                            {item.timestamp}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground hover:text-destructive"
                            onClick={(e) => deleteFromHistory(item.id, e)}
                            aria-label="Delete history item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 truncate">
                          {Object.entries(item.scores).slice(0, 2).map(([key, value]) => `${selectedExam.formulas[key]?.name || key}: ${value}`).join(' | ')}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <p>No saved calculations yet.</p>
                  <p className="text-sm">Click "Save Calculation" to get started.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
