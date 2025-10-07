import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEO = ({ 
  title, 
  description, 
  keywords, 
  subject, 
  board, 
  classLevel, 
  contentType 
}) => {
  const location = useLocation();

  useEffect(() => {
    // Update document title
    document.title = title || 'Topper Guide - Premium CBSE & ICSE Study Materials';

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || 
        'Premium CBSE & ICSE study materials for Classes 7-12. AI-generated MCQs, Long Answer Notes, and HOTS Questions for Physics, Chemistry, Biology, and Computer Science.'
      );
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      const defaultKeywords = 'CBSE, ICSE, Physics, Chemistry, Biology, Computer Science, MCQs, Notes, HOTS Questions, Class 7-12, Study Materials';
      metaKeywords.setAttribute('content', keywords || defaultKeywords);
    }

    // Update canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', `https://topperguide.com${location.pathname}`);
    }

    // Update Open Graph tags
    const updateMetaTag = (property, content) => {
      const tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) {
        tag.setAttribute('content', content);
      }
    };

    updateMetaTag('og:title', title || 'Topper Guide - Premium CBSE & ICSE Study Materials');
    updateMetaTag('og:description', description || 
      'Premium CBSE & ICSE study materials for Classes 7-12. AI-generated MCQs, Long Answer Notes, and HOTS Questions'
    );
    updateMetaTag('og:url', `https://topperguide.com${location.pathname}`);

    // Update Twitter tags
    updateMetaTag('twitter:title', title || 'Topper Guide - Premium CBSE & ICSE Study Materials');
    updateMetaTag('twitter:description', description || 
      'Premium CBSE & ICSE study materials for Classes 7-12. AI-generated MCQs, Long Answer Notes, and HOTS Questions'
    );

    // Add structured data for educational content
    const generateStructuredData = () => {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "name": title || "Topper Guide Study Materials",
        "description": description || "Premium CBSE & ICSE study materials",
        "educationalAlignment": {
          "@type": "AlignmentObject",
          "educationalFramework": board ? `${board.toUpperCase()} Curriculum` : "CBSE & ICSE Curriculum",
          "targetName": subject ? `${subject} for Class ${classLevel}` : "Multiple Subjects",
          "targetUrl": `https://topperguide.com${location.pathname}`
        },
        "learningResourceType": contentType || "Study Material",
        "educationalLevel": classLevel ? `Class ${classLevel}` : "Classes 7-12"
      };

      // Remove existing structured data
      const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
      existingScripts.forEach(script => {
        if (script.id === 'dynamic-structured-data') {
          script.remove();
        }
      });

      // Add new structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'dynamic-structured-data';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    };

    generateStructuredData();

  }, [title, description, keywords, subject, board, classLevel, contentType, location.pathname]);

  return null;
};

export default SEO;

// Helper function to generate SEO props based on route
export const generateSEOParams = (pathname) => {
  const params = {};
  const pathParts = pathname.split('/').filter(part => part);
  
  if (pathParts.length >= 2) {
    params.board = pathParts[0];
    params.classLevel = pathParts[1];
  }
  
  if (pathParts.length >= 3) {
    params.subject = pathParts[2];
  }
  
  if (pathParts.length >= 4) {
    params.contentType = pathParts[3];
  }

  return params;
};

// Helper function to create page title
export const createPageTitle = (params) => {
  const { board, classLevel, subject, contentType } = params;
  
  let title = 'Topper Guide';
  
  if (board && classLevel && subject && contentType) {
    const contentTypeMap = {
      'mcqs': 'MCQs',
      'notes': 'Notes',
      'hots': 'HOTS Questions'
    };
    
    const subjectMap = {
      'physics': 'Physics',
      'chemistry': 'Chemistry',
      'biology': 'Biology',
      'computer': 'Computer Science'
    };
    
    title = `${subjectMap[subject]} ${contentTypeMap[contentType]} for Class ${classLevel} ${board.toUpperCase()} | Topper Guide`;
  } else if (board && classLevel && subject) {
    title = `${subjectMap[subject]} Study Materials for Class ${classLevel} ${board.toUpperCase()} | Topper Guide`;
  } else if (board && classLevel) {
    title = `Class ${classLevel} ${board.toUpperCase()} Study Materials | Topper Guide`;
  }
  
  return title;
};

// Helper function to create meta description
export const createMetaDescription = (params) => {
  const { board, classLevel, subject, contentType } = params;
  
  let description = 'Premium CBSE & ICSE study materials for Classes 7-12. ';
  
  if (board && classLevel && subject && contentType) {
    const contentTypeDesc = {
      'mcqs': 'Multiple Choice Questions',
      'notes': 'Comprehensive Notes',
      'hots': 'Higher Order Thinking Skills Questions'
    };
    
    const subjectDesc = {
      'physics': 'Physics',
      'chemistry': 'Chemistry',
      'biology': 'Biology',
      'computer': 'Computer Science'
    };
    
    description = `Download free ${contentTypeDesc[contentType]} for ${subjectDesc[subject]} Class ${classLevel} ${board.toUpperCase()}. ` +
                 `AI-generated study materials, practice questions, and detailed solutions.`;
  }
  
  return description;
};