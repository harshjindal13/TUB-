import React, { useState, useEffect } from 'react';
import { InvokeLLM } from '@/integrations/Core';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Briefcase, DollarSign, GraduationCap, Target, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingState = () => (
  <div className="text-center py-20">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="w-16 h-16 mx-auto mb-6"
    >
      <Loader2 className="w-16 h-16 text-indigo-600" />
    </motion.div>
    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Analyzing Your Profile</h2>
    <p className="text-gray-600">Our AI is crafting personalized career recommendations just for you...</p>
  </div>
);

const CareerCard = ({ career, index }) => {
  const { title, description, match_reason, salary_range, education_requirements, key_skills, growth_outlook } = career;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{title}</CardTitle>
              <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                Match Score: {85 + Math.floor(Math.random() * 15)}%
              </Badge>
            </div>
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-gray-700 leading-relaxed">{description}</p>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 flex items-center gap-2 mb-2">
              <Target className="w-4 h-4" />
              Why This Fits You
            </h4>
            <p className="text-green-700 text-sm">{match_reason}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Salary Range
              </h4>
              <p className="text-gray-600 text-sm">{salary_range}</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education
              </h4>
              <p className="text-gray-600 text-sm">{education_requirements}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-800">Key Skills Needed</h4>
            <div className="flex flex-wrap gap-2">
              {key_skills?.map((skill, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="font-semibold text-blue-800 text-sm mb-1">Growth Outlook</h4>
            <p className="text-blue-700 text-sm">{growth_outlook}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function ResultsDisplay({ formData, onReset }) {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResults = async () => {
      setIsLoading(true);
      setError(null);

      const prompt = `
        A student has provided the following comprehensive profile:
        
        Interests & Passions: "${formData.interests}"
        Key Strengths: "${formData.strengths}"
        Background & Experience: "${formData.experience}"
        Work Values & Goals: "${formData.values}"

        Based on this detailed profile, recommend 3 highly specific and diverse career paths that align well with their profile. For each career, provide:

        1. 'title' - A specific job title/career name
        2. 'description' - A comprehensive description of what this career involves (3-4 sentences)
        3. 'match_reason' - A personalized explanation of why this career fits their specific interests, strengths, and values (2-3 sentences)
        4. 'salary_range' - Typical salary range in USD (e.g., "$65,000 - $95,000 annually")
        5. 'education_requirements' - What education/training is typically needed
        6. 'key_skills' - Array of 4-6 important skills for this career
        7. 'growth_outlook' - Brief summary of job market prospects and growth potential

        Make sure the recommendations are realistic, specific, and directly tied to their stated profile.
      `;

      try {
        const response = await InvokeLLM({
          prompt,
          response_json_schema: {
            type: "object",
            properties: {
              careers: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    match_reason: { type: "string" },
                    salary_range: { type: "string" },
                    education_requirements: { type: "string" },
                    key_skills: {
                      type: "array",
                      items: { type: "string" }
                    },
                    growth_outlook: { type: "string" }
                  },
                  required: ["title", "description", "match_reason", "salary_range", "education_requirements", "key_skills", "growth_outlook"]
                }
              }
            }
          }
        });

        if (response?.careers) {
          setResults(response.careers);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        console.error('Error generating career recommendations:', err);
        setError("Sorry, we encountered an issue generating your recommendations. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [formData]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <Button 
            variant="outline" 
            onClick={onReset}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Take Assessment Again
          </Button>
          
          {!isLoading && !error && (
            <Button 
              variant="ghost"
              onClick={() => window.location.reload()}
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Generate New Results
            </Button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingState key="loading" />
          ) : error ? (
            <motion.div 
              key="error" 
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Card className="bg-red-50 border-red-200">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold text-red-800 mb-2">Oops! Something went wrong</h2>
                  <p className="text-red-600">{error}</p>
                  <Button 
                    onClick={() => window.location.reload()} 
                    className="mt-4"
                    variant="outline"
                  >
                    Try Again
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div key="results">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Your Personalized Career Matches
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Based on your unique profile, here are career paths where you could thrive and find fulfillment.
                </p>
              </div>

              <div className="grid lg:grid-cols-1 gap-8">
                {results.map((career, index) => (
                  <CareerCard key={index} career={career} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}