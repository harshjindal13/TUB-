import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { InvokeLLM } from '@/integrations/Core';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingState = () => (
    <div className="text-center py-20">
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 mx-auto border-4 border-indigo-200 border-t-indigo-600 rounded-full"
        />
        <h2 className="text-2xl font-semibold mt-6">Analyzing Your Profile</h2>
        <p className="text-gray-600 mt-2">Our AI is crafting your personalized career recommendations...</p>
    </div>
);

const CareerCard = ({ career, index }) => {
    const { career_title, description, why_it_fits, salary_range, required_education } = career;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
        >
            <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900">{career_title}</h3>
                <p className="text-sm text-indigo-600 font-medium mt-1">{salary_range}</p>
                <p className="mt-4 text-gray-700">{description}</p>
                
                <div className="mt-4 bg-indigo-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-indigo-800">Why it's a good fit for you:</h4>
                    <p className="text-sm text-indigo-700 mt-1">{why_it_fits}</p>
                </div>

                 <div className="mt-4">
                    <h4 className="font-semibold text-gray-800">Path to this career:</h4>
                    <p className="text-sm text-gray-600 mt-1">{required_education}</p>
                </div>
            </div>
        </motion.div>
    );
};


export default function ResultsPage() {
    const location = useLocation();
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResults = async () => {
            const params = new URLSearchParams(location.search);
            const interests = params.get('interests');
            const strengths = params.get('strengths');
            const experience = params.get('experience');

            if (!interests || !strengths) {
                setError("Not enough information provided to generate career paths.");
                setIsLoading(false);
                return;
            }

            const prompt = `
                A student has provided the following information about themselves:
                - Interests: "${interests}"
                - Strengths: "${strengths}"
                - Education & Experience: "${experience}"

                Based on this profile, recommend 3 specific and diverse career paths. For each career, provide:
                1. A 'career_title'.
                2. A brief 'description' of the career (2-3 sentences).
                3. A personalized 'why_it_fits' explanation, directly linking it to their stated interests and strengths (2 sentences).
                4. A typical 'salary_range' in USD for this career (e.g., $60,000 - $90,000).
                5. A summary of the 'required_education' or key skills needed to enter this field.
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
                                        career_title: { type: "string" },
                                        description: { type: "string" },
                                        why_it_fits: { type: "string" },
                                        salary_range: { type: "string" },
                                        required_education: { type: "string" },
                                    },
                                    required: ["career_title", "description", "why_it_fits", "salary_range", "required_education"],
                                },
                            },
                        },
                    },
                });

                if (response && response.careers) {
                    setResults(response.careers);
                } else {
                    throw new Error("AI response was not in the expected format.");
                }
            } catch (err) {
                console.error(err);
                setError("An error occurred while generating your career paths. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchResults();
    }, [location.search]);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <Link to={createPageUrl("Discover")} className="mb-8 inline-block">
                    <Button variant="ghost">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back to Form
                    </Button>
                </Link>

                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <LoadingState key="loading" />
                    ) : error ? (
                        <div key="error" className="text-center py-20 bg-red-50 text-red-700 rounded-lg">
                            <h2 className="text-2xl font-semibold">Oops! Something went wrong.</h2>
                            <p>{error}</p>
                        </div>
                    ) : (
                        <div key="results">
                            <h1 className="text-4xl font-bold text-center mb-4">Your Personalized Career Paths</h1>
                            <p className="text-center text-gray-600 mb-12">Based on your profile, here are a few careers where you could shine.</p>

                            <div className="grid md:grid-cols-1 gap-8">
                                {results.map((career, index) => (
                                    <CareerCard key={index} career={career} index={index} />
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
