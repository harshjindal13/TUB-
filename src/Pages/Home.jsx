import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, BrainCircuit, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, description }) => (
  <motion.div
    className="bg-white/50 backdrop-blur-lg p-6 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-lg transition-shadow duration-300"
    whileHover={{ y: -5 }}
  >
    <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </motion.div>
);

export default function HomePage() {
  return (
    <div className="container mx-auto px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Find Your Future.{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-cyan-500">
            Personalized.
          </span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Stop the guesswork. Our AI analyzes your unique interests, strengths, and experiences to illuminate the perfect career path for you.
        </p>
        <Link to={createPageUrl("Discover")}>
          <Button size="lg" className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6 rounded-full group">
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </motion.div>

      <motion.div 
        className="mt-24 grid md:grid-cols-3 gap-8 text-left"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.2 }}
      >
        <FeatureCard
          icon={<Star className="w-6 h-6 text-indigo-500" />}
          title="Explore Your Passions"
          description="Tell us what you love, from hobbies to subjects. We'll find careers where your passions can thrive."
        />
        <FeatureCard
          icon={<BrainCircuit className="w-6 h-6 text-indigo-500" />}
          title="AI-Powered Matching"
          description="Our advanced algorithm goes beyond keywords to understand you, providing nuanced and surprising career suggestions."
        />
        <FeatureCard
          icon={<Briefcase className="w-6 h-6 text-indigo-500" />}
          title="Actionable Pathways"
          description="Get clear, practical advice on the skills, education, and steps needed to launch your dream career."
        />
      </motion.div>
    </div>
  );
}
