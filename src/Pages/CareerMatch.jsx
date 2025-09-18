import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Lightbulb, Sparkles, Briefcase, User } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import QuestionCard from "../components/career/QuestionCard";
import ResultsDisplay from "../components/career/ResultsDisplay";

const questions = [
  {
    id: "interests",
    title: "Your Interests & Passions",
    icon: <Lightbulb className="w-6 h-6" />,
    prompt: "What activities, subjects, or topics genuinely excite you? Think about what you enjoy doing in your free time, what you're curious about, or what subjects you find fascinating.",
    placeholder: "e.g., coding, helping people, creative writing, problem-solving, environmental issues..."
  },
  {
    id: "strengths",
    title: "Your Key Strengths",
    icon: <Sparkles className="w-6 h-6" />,
    prompt: "What are you naturally good at? Consider both hard skills (technical abilities) and soft skills (communication, leadership, creativity).",
    placeholder: "e.g., analytical thinking, public speaking, attention to detail, teamwork..."
  },
  {
    id: "experience",
    title: "Background & Experience",
    icon: <Briefcase className="w-6 h-6" />,
    prompt: "Tell us about your educational background, work experience, internships, or significant projects. What have you learned or accomplished?",
    placeholder: "e.g., studying computer science, worked in retail, led school projects..."
  },
  {
    id: "values",
    title: "Work Values & Goals",
    icon: <User className="w-6 h-6" />,
    prompt: "What matters most to you in a career? Consider work-life balance, impact on society, financial goals, or types of work environments you prefer.",
    placeholder: "e.g., making a positive impact, flexible schedule, high earning potential, collaborative environment..."
  }
];

export default function CareerMatchPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    interests: "",
    strengths: "",
    experience: "",
    values: ""
  });
  const [showResults, setShowResults] = useState(false);

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setShowResults(false);
    setCurrentStep(0);
    setFormData({
      interests: "",
      strengths: "",
      experience: "",
      values: ""
    });
  };

  const progress = ((currentStep + 1) / questions.length) * 100;
  const currentQuestion = questions[currentStep];
  const canProceed = formData[currentQuestion?.id]?.trim().length > 0;

  if (showResults) {
    return <ResultsDisplay formData={formData} onReset={resetForm} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Discover Your Perfect Career
          </h1>
          <p className="text-gray-600">
            Answer a few questions to get personalized AI-powered career recommendations
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <QuestionCard
              question={currentQuestion}
              value={formData[currentQuestion.id]}
              onChange={(value) => handleInputChange(currentQuestion.id, value)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button 
            variant="outline" 
            onClick={handleBack} 
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </Button>
          
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                 className={`w-3 h-3 rounded-full transition-colors ${
                  index <= currentStep ? "bg-indigo-500" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          <Button 
            onClick={handleNext}
            disabled={!canProceed}
            className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2"
          >
            {currentStep === questions.length - 1 ? "Get My Careers" : (
              <>Next <ArrowRight className="w-4 h-4" /></>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
