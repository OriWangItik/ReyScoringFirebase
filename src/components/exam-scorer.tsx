
"use client";

import { useState, useEffect, useMemo, useRef, type ChangeEvent } from "react";
import { Save, History, Trash2, FilePlus, PlusCircle, BrainCircuit } from "lucide-react";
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
import type { Exam, CalculationHistoryItem, Score, ScoreKey } from "@/lib/types";
import { exams } from "@/lib/exams";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function ExamScorer() {
  const { toast } = useToast();
  const [selectedExam, setSelectedExam] = useState<Exam>(exams[0]);
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [scores, setScores] = useState<Record<string, Score>>({});
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientAge, setClientAge] = useState("");
  const [clientGender, setClientGender] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const clientDetailsCardRef = useRef<HTMLDivElement>(null);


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
      const age = parseFloat(clientAge);
      if (isNaN(age) || !clientGender) {
         // Clear scores if age or gender is not valid
         const clearedScores = Object.keys(selectedExam.formulas).reduce((acc, key) => {
            acc[key] = { raw: NaN, tScore: NaN };
            return acc;
        }, {} as Record<string, Score>);
        // Also clear scores for input fields
        selectedExam.inputFields.forEach(field => {
            clearedScores[field.key] = { raw: NaN, tScore: NaN };
        });
        setScores(clearedScores);
        return;
      }
      const newScores = selectedExam.calculateScores(inputs, age, clientGender);
      setScores(newScores);
    }
  }, [inputs, selectedExam, clientAge, clientGender]);
  
  const handleExamChange = (examId: string) => {
    const newExam = exams.find((exam) => exam.id === examId);
    if (newExam) {
      setSelectedExam(newExam);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let numberValue = parseInt(value, 10);
    
    if (isNaN(numberValue)) {
        numberValue = 0;
    }

    if (value.length > 1 && value.startsWith('0')) {
        e.target.value = value.replace(/^0+/, '');
        if (e.target.value === '') numberValue = 0;
        else numberValue = parseInt(e.target.value, 10);
    }
    
    const sanitizedValue = Math.max(0, Math.min(100, numberValue));
    
    setInputs((prev) => ({ ...prev, [name]: sanitizedValue }));
    
    if (e.target.value !== String(sanitizedValue) && e.target.value !== '') {
         e.target.value = String(sanitizedValue);
    }

    setActiveHistoryId(null);
  };

    const handleClientNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const sanitizedValue = value.replace(/[^a-zA-Z\s]/g, '').slice(0, 30);
        setClientName(sanitizedValue);
        if (sanitizedValue) setValidationErrors(v => v.filter(i => i !== 'client-name'));
    };
    
    const handleClientAgeChange = (e: ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;
  
      // Allow only numbers and one decimal point
      value = value.replace(/[^0-9.]/g, '');
  
      // Ensure only one decimal point
      const parts = value.split('.');
      if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
      }
      
      // Limit to one decimal place
      if (parts[1] && parts[1].length > 1) {
        value = parts[0] + '.' + parts[1].substring(0, 1);
      }

      // Prevent leading zeros unless it's a decimal like "0.5"
      if (value.length > 1 && value.startsWith('0') && !value.startsWith('0.')) {
          value = value.replace(/^0+/, '');
      }
      
      if (value === ".") {
        value = "0.";
      }

      setClientAge(value);
      
      const numberValue = parseFloat(value);
      if (!isNaN(numberValue) && numberValue >= 3 && numberValue <= 150) {
        setValidationErrors(v => v.filter(i => i !== 'client-age'));
      }
  };
    
    const handleAgeBlur = () => {
        const numberValue = parseFloat(clientAge);
        if (isNaN(numberValue) || numberValue < 3 || numberValue > 150) {
            setClientAge("");
            setValidationErrors(v => [...v, 'client-age']);
            toast({
                title: "Invalid Age",
                description: "Age must be between 3 and 150 for norm-adjustment.",
                variant: "destructive",
            });
        } else {
            setClientAge(String(numberValue));
            setValidationErrors(v => v.filter(i => i !== 'client-age'));
        }
    };


  const handleAddNote = () => {
    if (notes.length < 5) {
      setNotes([...notes, ""]);
    } else {
      toast({
        title: "Note Limit Reached",
        description: "You can add a maximum of 5 notes.",
        variant: "destructive",
      });
    }
  };

  const handleNoteChange = (index: number, value: string) => {
    const newNotes = [...notes];
    newNotes[index] = value;
    setNotes(newNotes);
  };

  const handleRemoveNote = (index: number) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };
  
  const saveToHistory = () => {
    const errors = [];
    if (!clientName) errors.push('client-name');
    const ageNum = parseFloat(clientAge);
    if (isNaN(ageNum) || ageNum < 3 || ageNum > 150) errors.push('client-age');
    if (!clientGender) errors.push('client-gender');

    setValidationErrors(errors);

    if (errors.length > 0) {
      toast({
        title: "Missing Information",
        description: "Please fill out the highlighted fields before saving.",
        variant: "destructive",
      });
      
      const firstErrorId = errors[0];
      const elementToFocus = document.getElementById(firstErrorId);
      if (elementToFocus) {
        clientDetailsCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => elementToFocus.focus(), 500);
      }
      return;
    }

    const newHistoryItem: CalculationHistoryItem = {
      id: new Date().toISOString(),
      timestamp: new Date().toLocaleString(),
      inputs,
      scores,
      examId: selectedExam.id,
      clientDetails: {
        name: clientName,
        age: clientAge,
        gender: clientGender,
        notes: notes,
      },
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
    if (item.clientDetails) {
      setClientName(item.clientDetails.name);
      setClientAge(item.clientDetails.age);
      setClientGender(item.clientDetails.gender);
      setNotes(item.clientDetails.notes || []);
    }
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
    setClientName("");
    setClientAge("");
    setClientGender("");
    setNotes([]);
    setActiveHistoryId(null);
    setValidationErrors([]);
    toast({
      title: "Inputs Cleared",
      description: "All input fields have been reset.",
    });
  };

  const scoreCards = useMemo(() => {
    if (!scores) return [];
    const age = parseFloat(clientAge);
    const ageIsValid = !isNaN(age) && age >= 3 && age <= 150;
    const genderIsValid = !!clientGender;
    const scoringIsValid = ageIsValid && genderIsValid;


    return Object.keys(selectedExam.formulas).map((key) => {
      const scoreKey = key as ScoreKey<typeof selectedExam.id>;
      const score = scores[scoreKey];
      const tScoreValue = score?.tScore;
      
      const displayTScore = isNaN(tScoreValue) ? '...' : tScoreValue;

      const formula = selectedExam.formulas[scoreKey].formula;
      
      let needed = [];
      if (!ageIsValid) needed.push("age");
      if (!genderIsValid) needed.push("gender");

      return (
        <Card key={scoreKey}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <CardTitle className="text-sm font-medium cursor-help">
                    {selectedExam.formulas[scoreKey].name}
                  </CardTitle>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Formula: {formula}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardHeader>
          <CardContent>
             <div className="flex items-baseline gap-4">
                <span className={`text-4xl font-bold ${scoringIsValid ? 'text-primary' : 'text-muted-foreground'}`}>
                   {scoringIsValid ? displayTScore : "..."}
                </span>
                 <span className={`text-lg font-semibold ${scoringIsValid ? 'text-foreground' : 'text-muted-foreground'}`}>
                   {scoringIsValid ? "T" : `(${needed.join(' & ')} needed)`} 
                </span>
            </div>
          </CardContent>
        </Card>
      );
    });
  }, [scores, selectedExam, clientAge, clientGender]);

  const age = parseFloat(clientAge);
  const ageIsValid = !isNaN(age) && age >= 3 && age <= 150;
  const genderIsValid = !!clientGender;
  const scoringIsValid = ageIsValid && genderIsValid;

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-8">
            <Card ref={clientDetailsCardRef}>
              <CardHeader>
                <CardTitle>Client Details</CardTitle>
                <CardDescription>Enter the client's information below. Age and Gender are required for norm-based scoring.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="client-name">Name</Label>
                    <Input id="client-name" value={clientName} onChange={handleClientNameChange} maxLength={30} placeholder="e.g., Jane Doe" className={cn(validationErrors.includes('client-name') && 'border-destructive')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client-age">Age</Label>
                    <Input id="client-age" type="text" value={clientAge} onChange={handleClientAgeChange} onBlur={handleAgeBlur} placeholder="e.g., 42.5" className={cn(validationErrors.includes('client-age') && 'border-destructive')}/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client-gender">Gender</Label>
                    <Select value={clientGender} onValueChange={(value) => {setClientGender(value); if (value) setValidationErrors(v => v.filter(i => i !== 'client-gender'))}}>
                      <SelectTrigger id="client-gender" className={cn(validationErrors.includes('client-gender') && 'border-destructive')}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Notes</Label>
                  <div className="space-y-2">
                    {notes.map((note, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Textarea
                          value={note}
                          onChange={(e) => handleNoteChange(index, e.target.value)}
                          placeholder={`Note ${index + 1}...`}
                          className="flex-grow"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveNote(index)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Remove note"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  {notes.length < 5 && (
                     <Button variant="outline" size="sm" onClick={handleAddNote}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Note
                     </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>{selectedExam.name}</CardTitle>
                    <CardDescription>
                      {selectedExam.description}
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
                              <SelectItem key={exam.id} value={exam.id}>
                                {exam.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4">
                  {selectedExam.inputFields.map(({ key, label }) => {
                    const tScore = scores[key]?.tScore;
                    const displayTScore = isNaN(tScore) ? '...' : tScore;
                    return (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Label htmlFor={key}>{label}</Label>
                            {scoringIsValid && (
                                <span className="text-xs font-semibold text-foreground/80">{displayTScore} T</span>
                            )}
                          </div>
                          <Input
                            id={key}
                            name={key}
                            type="number"
                            value={inputs[key] ?? 0}
                            onChange={handleInputChange}
                            min="0"
                            max="100"
                            className="text-base"
                          />
                        </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                 <div className="flex items-center gap-2">
                    <BrainCircuit className="h-6 w-6 text-primary" />
                    <CardTitle>Calculated Scores for {selectedExam.name}</CardTitle>
                 </div>
                <CardDescription>
                  Scores are calculated dynamically based on raw inputs, client age, and gender.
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
              </div>
              <CardDescription>View and manage past calculations for the {selectedExam.name}.</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length > 0 ? (
                <ul className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                  {history.map((item) => {
                    const historyExam = exams.find(e => e.id === item.examId);
                    const examName = historyExam?.name || item.examId.toUpperCase();
                    return (
                      <li key={item.id}>
                        <div
                          onClick={() => loadFromHistory(item)}
                          className={cn(
                            'w-full text-left p-3 rounded-lg border transition-colors cursor-pointer',
                            activeHistoryId === item.id ? 'bg-accent/20 border-accent' : 'hover:bg-accent/10'
                          )}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === 'Enter' && loadFromHistory(item)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 truncate">
                              <p className="font-semibold text-sm truncate">
                                {item.clientDetails?.name ? `${item.clientDetails.name} | ${examName}` : examName}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {item.timestamp}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                              onClick={(e) => deleteFromHistory(item.id, e)}
                              aria-label="Delete history item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </li>
                    )
                  })}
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
    </>
  );
}
