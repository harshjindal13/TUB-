// Utility functions for the application

export const createPageUrl = (pageName) => {
  const pageMap = {
    'Home': '/',
    'Discover': '/discover',
    'CareerMatch': '/career-match',
    'Dashboard': '/dashboard',
    'Results': '/results'
  };
  
  return pageMap[pageName] || '/';
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
