import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Lightbulb, Briefcase, Sparkles, User, School } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const steps = [
  { id: "interests", title: "Your Interests", icon: <Lightbulb className="w-6 h-6" />, prompt: "What do you enjoy doing in your free time? Think about hobbies, subjects you like, or topics you're curious about." },
  { id: "strengths", title: "Your Strengths", icon: <Sparkles className="w-6 h-6" />, prompt: "What are you good at? This could be anything from problem-solving and creativity to being organized or working with people." },
  { id: "experience", title: "Background & Experience", icon: <Briefcase className="w-6 h-6" />, prompt: "Briefly describe your education level and any work or volunteer experience you have. What have you learned?" },
];

export default function DiscoverPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    interests: "",
    strengths: "",
    experience: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to results page with data
      const queryParams = new URLSearchParams(formData).toString();
      navigate(createPageUrl(`Results?${queryParams}`));
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        <div className="w-full max-w-2xl">
            <h1 className="text-3xl font-bold text-center mb-2">Tell Us About Yourself</h1>
            <p className="text-center text-gray-600 mb-8">The more we know, the better your recommendations will be.</p>
            <Progress value={progress} className="w-full mb-8 h-2" />

            <div className="relative h-64">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="absolute w-full"
                    >
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="text-indigo-500">{steps[currentStep].icon}</div>
                                <h2 className="text-xl font-semibold">{steps[currentStep].title}</h2>
                            </div>
                            <p className="text-gray-600 mb-4">{steps[currentStep].prompt}</p>
                            <Textarea
                                name={steps[currentStep].id}
                                value={formData[steps[currentStep].id]}
                                onChange={handleInputChange}
                                placeholder="Be as detailed as you like..."
                                className="h-24"
                            />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="flex justify-between items-center mt-8">
                <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                </Button>
                <Button onClick={handleNext} disabled={!formData[steps[currentStep].id]}>
                    {currentStep === steps.length - 1 ? "Get My Careers" : "Next"}
                    {currentStep < steps.length - 1 && <ArrowRight className="ml-2 w-4 h-4" />}
                </Button>
            </div>
        </div>
    </div>
  );
}
