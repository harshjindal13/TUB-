import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, Brain, Target, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, description, link, buttonText }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
  >
    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg">
            {icon}
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-4">{description}</p>
        <Link to={link}>
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
            {buttonText} <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Welcome to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              CareerPath AI
            </span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Discover your perfect career path with AI-powered personalized recommendations
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-indigo-600">AI-Powered</div>
              <p className="text-gray-600">Smart Matching</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-purple-600">Personalized</div>
              <p className="text-gray-600">Recommendations</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-cyan-600">Career</div>
              <p className="text-gray-600">Path Discovery</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Features */}
        <div className="grid lg:grid-cols-2 gap-8">
          <FeatureCard
            icon={<Compass className="w-6 h-6 text-indigo-600" />}
            title="Career Matching"
            description="Answer a few questions about your interests, strengths, and background, and get AI-powered career recommendations tailored specifically for you."
            link={createPageUrl("CareerMatch")}
            buttonText="Start Career Discovery"
          />
          
          {/* Placeholder for future features */}
          <FeatureCard
            icon={<Target className="w-6 h-6 text-purple-600" />}
            title="Skill Gap Analysis"
            description="Identify the skills you need to develop for your target career and get a personalized learning roadmap. (Coming Soon)"
            link="#"
            buttonText="Analyze Skills"
          />
        </div>

        {/* How it Works */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Share Your Profile</h3>
              <p className="text-gray-600">Tell us about your interests, strengths, and experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">Our AI analyzes your profile against thousands of career paths</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Recommendations</h3>
              <p className="text-gray-600">Receive personalized career matches with actionable next steps</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
