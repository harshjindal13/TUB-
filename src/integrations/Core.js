// Mock LLM integration - replace with your actual LLM service
export const InvokeLLM = async ({ prompt, response_json_schema }) => {
  // This is a mock implementation - replace with your actual LLM service
  console.log('LLM Prompt:', prompt);
  console.log('Expected Schema:', response_json_schema);
  
  // Mock response for career recommendations
  const mockResponse = {
    careers: [
      {
        title: "Software Engineer",
        description: "Design, develop, and maintain software applications and systems. Work with programming languages, frameworks, and tools to create solutions for various industries.",
        match_reason: "Your interest in problem-solving and technical skills align perfectly with software engineering. Your analytical thinking and attention to detail are highly valued in this field.",
        salary_range: "$70,000 - $120,000 annually",
        education_requirements: "Bachelor's degree in Computer Science or related field, or equivalent experience",
        key_skills: ["Programming", "Problem Solving", "Teamwork", "Communication", "Continuous Learning", "System Design"],
        growth_outlook: "Excellent growth prospects with 22% projected job growth over the next decade"
      },
      {
        title: "Data Analyst",
        description: "Collect, process, and analyze data to help organizations make informed decisions. Use statistical methods and data visualization tools to identify trends and patterns.",
        match_reason: "Your analytical mindset and interest in working with information make you well-suited for data analysis. Your attention to detail will help you spot important patterns in data.",
        salary_range: "$55,000 - $85,000 annually",
        education_requirements: "Bachelor's degree in Statistics, Mathematics, Economics, or related field",
        key_skills: ["Statistical Analysis", "Data Visualization", "SQL", "Excel", "Critical Thinking", "Communication"],
        growth_outlook: "Strong growth potential with increasing demand for data-driven decision making"
      },
      {
        title: "Project Manager",
        description: "Plan, execute, and oversee projects from start to finish. Coordinate teams, manage resources, and ensure projects are completed on time and within budget.",
        match_reason: "Your organizational skills and ability to work with people make you a natural fit for project management. Your communication skills will help you coordinate effectively with teams.",
        salary_range: "$65,000 - $100,000 annually",
        education_requirements: "Bachelor's degree in Business, Management, or related field. PMP certification preferred.",
        key_skills: ["Leadership", "Communication", "Organization", "Risk Management", "Budgeting", "Team Coordination"],
        growth_outlook: "Steady growth with opportunities across all industries"
      }
    ]
  };
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  return mockResponse;
};
