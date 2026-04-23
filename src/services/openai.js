export async function analyzeResume(resumeText) {
  // Simulate network delay for realistic UI loading
  await new Promise(r => setTimeout(r, 1500));
  
  // Calculate a simple hash of the resume text to generate pseudo-random dynamic results
  let hash = 0;
  const text = resumeText || "default";
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash) + text.charCodeAt(i);
    hash |= 0; 
  }
  const positiveHash = Math.abs(hash);

  // Score between 60 and 96
  const score = 60 + (positiveHash % 37);

  const possibleSkills = ["Cloud Architecture", "System Design", "Advanced React Patterns", "GraphQL", "Docker", "Kubernetes", "TypeScript", "Node.js", "Python", "Machine Learning", "Data Engineering", "CI/CD"];
  const possibleCourses = ["AWS Certified Developer", "React: The Complete Guide on Udemy", "Complete Node.js Developer", "Docker and Kubernetes: The Complete Guide", "Grokking the System Design Interview", "TypeScript Masterclass"];
  const possibleEdits = [
    "Your resume looks great, but you should quantify your bullet points (e.g., 'Increased performance by 25%').",
    "Include a link to your GitHub or interactive portfolio in the header.",
    "Tailor your skills section to strictly match the job descriptions you are targeting.",
    "Add more action verbs at the beginning of your experience bullet points.",
    "Ensure your formatting is consistent throughout the document.",
    "Consider adding a brief summary section at the top of your resume."
  ];

  // Pick pseudo-random skills based on hash
  const numSkills = 2 + (positiveHash % 3);
  const skillsToLearn = [];
  for (let i = 0; i < numSkills; i++) {
    const skillIndex = (positiveHash + i * 13) % possibleSkills.length;
    if (!skillsToLearn.includes(possibleSkills[skillIndex])) {
      skillsToLearn.push(possibleSkills[skillIndex]);
    }
  }

  // Pick courses
  const numCourses = 1 + (positiveHash % 2);
  const courses = [];
  for (let i = 0; i < numCourses; i++) {
    const courseIndex = (positiveHash + i * 17) % possibleCourses.length;
    if (!courses.includes(possibleCourses[courseIndex])) {
      courses.push(possibleCourses[courseIndex]);
    }
  }

  // Pick edits
  const numEdits = 2 + (positiveHash % 2);
  const resumeEdits = [];
  for (let i = 0; i < numEdits; i++) {
    const editIndex = (positiveHash + i * 23) % possibleEdits.length;
    if (!resumeEdits.includes(possibleEdits[editIndex])) {
      resumeEdits.push(possibleEdits[editIndex]);
    }
  }

  return {
    score,
    skillsToLearn,
    courses,
    resumeEdits
  };
}

export async function analyzeJobMatch(resumeText, jobDescription) {
  // Simulate network delay
  await new Promise(r => setTimeout(r, 1200));

  let hash = 0;
  const combinedText = (resumeText || "") + (jobDescription || "");
  for (let i = 0; i < combinedText.length; i++) {
    hash = ((hash << 5) - hash) + combinedText.charCodeAt(i);
    hash |= 0; 
  }
  const positiveHash = Math.abs(hash);
  
  const matchPercentage = 65 + (positiveHash % 32);

  const possibleSuggestions = [
    "Strong match detected. Highlight your relevant experience more prominently.",
    "Add more details about your backend integration work.",
    "Consider mentioning your experience with modern state management.",
    "Your skills align well, but emphasize your leadership and mentoring experience.",
    "Include specific metrics that show the impact of your previous work.",
    "Ensure your resume specifically uses the keywords from this job description."
  ];

  const numSuggestions = 2 + (positiveHash % 2);
  const smartSuggestions = [];
  for (let i = 0; i < numSuggestions; i++) {
    const index = (positiveHash + i * 7) % possibleSuggestions.length;
    if (!smartSuggestions.includes(possibleSuggestions[index])) {
      smartSuggestions.push(possibleSuggestions[index]);
    }
  }

  return {
    matchPercentage,
    smartSuggestions
  };
}

export async function simulateAutoFillJob(url) {
  // Simulate network delay parsing the URL
  await new Promise(r => setTimeout(r, 1800));

  const lowerUrl = (url || '').trim().toLowerCase();

  // Smart URL Domain Extractor
  let dynamicCompanyName = "Tech Innovators Inc.";
  try {
    const validUrlStr = lowerUrl.startsWith('http') ? lowerUrl : 'https://' + lowerUrl;
    const urlObj = new URL(validUrlStr);
    const domainParts = urlObj.hostname.replace('www.', '').split('.');
    
    // Usually the company name is right before the top-level domain (.com, .org)
    if (domainParts.length >= 2) {
      let coreName = domainParts[domainParts.length - 2];
      // Handle special double TLDs like .co.uk or .com.au
      if (coreName === 'co' || coreName === 'com' || coreName === 'ac') {
         coreName = domainParts[domainParts.length - 3] || coreName;
      }
      dynamicCompanyName = coreName.charAt(0).toUpperCase() + coreName.slice(1);
    } else if (domainParts.length === 1) {
      dynamicCompanyName = domainParts[0].charAt(0).toUpperCase() + domainParts[0].slice(1);
    }
  } catch (e) {
    // Fallback if URL parsing completely fails
    if (lowerUrl.includes('netflix')) dynamicCompanyName = "Netflix";
    if (lowerUrl.includes('microsoft')) dynamicCompanyName = "Microsoft";
  }

  if (lowerUrl.includes('ibm')) {
    return {
      company: "IBM",
      role: "Cloud Solutions Architect",
      type: "Full-time",
      deadline: "2026-05-15",
      description: "Join IBM's hybrid cloud team. Experience with Kubernetes, Red Hat OpenShift, and enterprise architecture is highly desired."
    };
  }

  if (lowerUrl.includes('tcs') || lowerUrl.includes('tata')) {
    return {
      company: "Tata Consultancy Services (TCS)",
      role: "System Engineer",
      type: "Full-time",
      deadline: "2026-04-30",
      description: "TCS is hiring System Engineers for global clients. Strong background in Java, Python, and SQL databases required."
    };
  }

  if (lowerUrl.includes('google')) {
    return {
      company: "Google",
      role: "Software Engineer III",
      type: "Full-time",
      deadline: "2026-06-01",
      description: "Design, develop, and deploy large scale distributed systems. C++, Java, or Go proficiency expected."
    };
  }

  // Generic Mock using the Dynamically Extracted Company
  return {
    company: dynamicCompanyName,
    role: lowerUrl.includes('manager') ? "Product Manager" : "Senior Software Engineer",
    type: "Full-time",
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: `We are looking for an experienced professional to join ${dynamicCompanyName} and drive technological excellence.`
  };
}

export async function generateInterviewPrep(role, company) {
  // Simulate network delay generating the tailored prep
  await new Promise(r => setTimeout(r, 2000));

  const safeCompany = company || 'this company';
  const safeRole = role || 'this position';

  return {
    questions: [
      `Could you introduce yourself and explain why you're a perfect fit for the ${safeRole} role at ${safeCompany}?`,
      `What do you consider to be your most significant career accomplishment relevant to ${safeCompany}?`,
      `Describe a time you tackled a highly ambiguous project. How did you break it down?`,
      `Can you explain how you would architect a scalable solution or approach for one of ${safeCompany}'s core challenges?`,
      `Tell me about a time you had a disagreement with a stakeholder or manager. How was it resolved?`,
      `What specific skills are you hoping to develop further while working as a ${safeRole}?`,
      `Describe a situation where you made a critical mistake in a past role. What did you learn from it?`,
      `How do you prioritize your work when you have multiple competing deadlines assigned to you?`,
      `Why do you want to transition to ${safeCompany} specifically right now in your career?`
    ],
    answers: [
      `Highlight your core skills, mention past successes, and align them with the mission of ${safeCompany}.`,
      `Pick a project with measurable impact (e.g., increased revenue, saved time).`,
      `Discuss your project management framework and how you handle uncertainty.`,
      `Focus on modularity, splitting code efficiently, and using established design patterns.`,
      `Emphasize empathy, active listening, and reaching a data-driven consensus.`,
      `Mention industry trends and tools relevant to ${safeRole}.`,
      `Take accountability, admit the flaw, and explain the preventative steps you put in place afterward.`,
      `Discuss tools (Jira, Trello) or frameworks (Eisenhower Matrix) you use to organize tasks.`,
      `Reference their recent product launches or cultural values and how they align with your goals.`
    ],
    tips: [
      `Research ${safeCompany}'s recent news and incorporate them into your answers.`,
      `Ensure you use the STAR method (Situation, Task, Action, Result) for behavioral questions.`,
      `Be prepared to whiteboard a system design question specifically focused on the ${safeRole} domain.`
    ]
  };
}

export async function searchGlobalJobs(keyword) {
  // Simulate network delay finding jobs across the world
  await new Promise(r => setTimeout(r, 1200));

  const k = (keyword || '').toLowerCase();
  
  // Massive Database of Real Top-Tier Companies for ultra-realistic global simulation
  const techGiants = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Spotify', 'Tesla', 'Nvidia', 'IBM', 'Salesforce', 'Oracle', 'SAP', 'Adobe', 'Cisco', 'Intel', 'AMD'];
  const startups = ['Stripe', 'Airbnb', 'Notion', 'Figma', 'Vercel', 'Linear', 'Anthropic', 'OpenAI', 'Uber', 'Lyft', 'Pinterest', 'Reddit', 'Discord', 'Slack', 'Datadog', 'Snowflake'];
  const finance = ['JPMorgan Chase', 'Goldman Sachs', 'Bloomberg', 'Morgan Stanley', 'Citi', 'Visa', 'Mastercard', 'PayPal', 'Square'];
  const consultancies = ['TCS', 'Infosys', 'Accenture', 'Deloitte', 'Cognizant', 'Wipro', 'Capgemini'];
  const aerospace = ['SpaceX', 'Blue Origin', 'NASA', 'Lockheed Martin', 'Boeing'];
  const allRealCompanies = [...techGiants, ...startups, ...finance, ...consultancies, ...aerospace];

  // Try to extract if the user specifically typed a real company name
  let targetedCompany = allRealCompanies.find(c => k.includes(c.toLowerCase()));
  
  // Clean up the role name by strictly removing company names and generic filler words
  let rolePart = keyword;
  for (const c of allRealCompanies) {
    rolePart = rolePart.replace(new RegExp(`${c}`, 'gi'), '');
  }
  rolePart = rolePart.replace(/(?:company|companies|jobs|job|roles|role|vacancies|vacancy|at|for|in)/gi, '')
                     .replace(/\s+/g, ' ').trim() || 'Software Engineer';

  // Format role string capitalizing each word
  const formattedRole = rolePart.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ').trim();

  // Route companies intelligently based on the role domain if no specific company was typed
  let pool = allRealCompanies;
  if (k.includes('ai') || k.includes('ml') || k.includes('machine learning')) {
      pool = ['OpenAI', 'Anthropic', 'Google DeepMind', 'Nvidia', 'Tesla', 'Meta', 'Hugging Face', ...techGiants];
  } else if (k.includes('finance') || k.includes('bank') || k.includes('quant')) {
      pool = finance;
  } else if (k.includes('aero') || k.includes('space')) {
      pool = aerospace;
  } else if (k.includes('consult')) {
      pool = consultancies;
  } else if (k.includes('startup')) {
      pool = startups;
  }

  // Shuffle the selected pool securely
  const shuffledPool = [...pool].sort(() => 0.5 - Math.random());
  
  // Decide dynamically to return between 6 and 8 matching vacancies
  const numJobs = Math.floor(Math.random() * 3) + 6; 
  const prefixes = ['Senior', 'Lead', 'Principal', 'Staff', 'Junior', 'Associate', 'Director of', 'Head of', ''];
  const results = [];

  for (let i = 0; i < numJobs; i++) {
     const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
     const roleLevel = prefix ? `${prefix} ${formattedRole}` : formattedRole;
     
     // Provide mostly the targeted company, but sprinkle in 20% competitors
     let assignedCompany = targetedCompany;
     if (!targetedCompany || Math.random() > 0.8) {
         assignedCompany = shuffledPool[i % shuffledPool.length];
     }

     const type = Math.random() > 0.6 ? 'Full-time' : (Math.random() > 0.5 ? 'Remote' : 'Contract');
     const daysRemaining = Math.floor(Math.random() * 45) + 5;

     results.push({
      id: `global-${i}-${Date.now()}`,
      company: assignedCompany,
      role: roleLevel.trim(),
      type: type,
      status: 'Open',
      deadline: new Date(Date.now() + daysRemaining * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      appliedDate: new Date().toISOString(), 
      notes: `Global vacancy discovered at ${assignedCompany}. Highly rated employer.`
    });
  }

  return results;
}

export async function evaluateInterviewSession(job, transcript = '') {
  // Simulate network delay to represent deep processing 
  await new Promise(r => setTimeout(r, 2500));

  const safeTranscript = (transcript || '').trim();
  
  if (!safeTranscript) {
    // Edge Case: They were completely silent or mic was broken
    return {
      score: 35,
      posture: { status: 'Needs Improvement', feedback: 'No audio detected. Ensure you are facing the camera and actively engaged.' },
      tonality: { status: 'Needs Improvement', feedback: 'No voice detected. Ensure your microphone is active and you speak up.' },
      fluency: { status: 'Needs Improvement', feedback: 'Silent session. Unable to track fluency.' },
      overallGood: ['You successfully started the session. Ensure your hardware works for the next attempt!'],
      overallImprove: ['Check your microphone settings.', 'Speak loud and clearly.', 'Practice answering out loud.']
    };
  }

  const words = safeTranscript.split(/\s+/);
  const wordCount = words.length;

  // 1. Evaluate Fluency (Filler Words)
  const fillerWords = ['um', 'uh', 'like', 'literally', 'basically', 'you know', 'sort of'];
  let fillerCount = 0;
  const lowerTranscript = safeTranscript.toLowerCase();
  fillerWords.forEach(fw => {
    // Count occurrences of filler words
    const regex = new RegExp(`\\b${fw}\\b`, 'g');
    const matches = lowerTranscript.match(regex);
    if (matches) fillerCount += matches.length;
  });

  const fillerRatio = fillerCount / (wordCount || 1);
  let fluencyStatus = 'Excellent';
  let fluencyFeedback = 'Exceptional vocabulary and structure. Minimal filler words detected in your speech.';
  let fluencyScorePenalty = 0;

  if (fillerRatio > 0.05) {
     fluencyStatus = 'Needs Improvement';
     fluencyFeedback = `High usage of filler words detected (you said filler words like "um" or "like" ${fillerCount} times). Try to pause silently instead of filling the gap.`;
     fluencyScorePenalty = 15;
  } else if (fillerRatio > 0.02) {
     fluencyStatus = 'Good';
     fluencyFeedback = `Clear delivery for the most part, but you did rely on filler words a few times (${fillerCount} total).`;
     fluencyScorePenalty = 5;
  }

  // 2. Evaluate Tonality/Engagement (Word Count / Pace)
  // Assuming a ~2 min session, < 50 words is very low engagement.
  let tonalityStatus = 'Good';
  let tonalityFeedback = 'Pace was steady. You communicated clearly.';
  let lengthPenalty = 0;

  if (wordCount < 40) {
     tonalityStatus = 'Needs Improvement';
     tonalityFeedback = `Extremely brief answers (${wordCount} words total). You need to elaborate and explain your thoughts in much more depth.`;
     lengthPenalty = 20;
  } else if (wordCount > 250) {
     tonalityStatus = 'Needs Improvement';
     tonalityFeedback = `Very rapid speaking pace or overly verbose (${wordCount} words). Ensure you breathe, pace yourself, and stay concise.`;
     lengthPenalty = 10;
  } else if (wordCount > 100) {
     tonalityStatus = 'Excellent';
     tonalityFeedback = `Clear, confident tone. Incredible depth and a perfect pace (${wordCount} words effectively utilized).`;
  }

  // 3. Evaluate Posture (We still simulate this visually via a hash since we lack CV)
  const postureHash = wordCount % 3;
  const postureStatuses = ['Excellent', 'Good', 'Needs Improvement'];
  const postureFeedbacks = [
    'Maintained strong eye contact and upright posture throughout the session.',
    'Good posture, but consider leaning in slightly to show more engagement.',
    'You had a tendency to look away from the camera. Try to maintain eye contact with the lens.'
  ];

  // 4. Base Score & Alignment
  let baseScore = 95 - fluencyScorePenalty - lengthPenalty;
  
  // Bonus: If they mentioned specific keywords
  const jobKeywords = (job?.role || '').toLowerCase().split(' ');
  let mentionedKeywords = 0;
  jobKeywords.forEach(kw => {
     if (kw.length > 3 && lowerTranscript.includes(kw)) mentionedKeywords++;
  });
  if (mentionedKeywords > 0) baseScore += 5; // Bonus for relevance

  // Cap Score
  baseScore = Math.max(0, Math.min(100, baseScore));

  const overallGood = [];
  const overallImprove = [];

  if (fluencyStatus === 'Excellent') overallGood.push('Incredible fluency. You sounded extremely professional and articulate.');
  if (tonalityStatus === 'Excellent') overallGood.push('Excellent pacing and thorough elaboration of your answers.');
  if (mentionedKeywords > 0) overallGood.push(`You successfully tailored your vocabulary to the ${job?.role} role!`);
  if (postureHash === 0) overallGood.push('Great body language and eye contact.');

  // Fallback good points if empty
  if (overallGood.length === 0) {
     overallGood.push('You successfully completed the practice session! Getting repititions in is the best way to improve.');
     overallGood.push('Keep applying the STAR method to your behavioral questions.');
  }

  if (fluencyStatus === 'Needs Improvement') overallImprove.push('Focus heavily on reducing your filler words ("um," "like"). It distracts from your core message.');
  if (wordCount < 40) overallImprove.push('You need to provide significantly more detail. Use the STAR method to structure longer, evidence-based answers.');
  if (wordCount > 250) overallImprove.push('Practice summarizing your thoughts better so you don\'t ramble off-topic.');
  if (postureHash === 2) overallImprove.push('Ensure your camera is eye-level and try not to look away while speaking.');

  if (overallImprove.length === 0) {
     overallImprove.push('Maintain this energy level for the real interview.');
     overallImprove.push('Try to weave in specific metrics (e.g., "grew revenue by 20%") to make your answers even stronger.');
  }

  // Debug transcript logging for dev tracing
  console.log("Raw Transcript from Interview: ", safeTranscript);

  return {
    score: baseScore,
    posture: {
      status: postureStatuses[postureHash],
      feedback: postureFeedbacks[postureHash]
    },
    tonality: {
      status: tonalityStatus,
      feedback: tonalityFeedback
    },
    fluency: {
      status: fluencyStatus,
      feedback: fluencyFeedback
    },
    overallGood: overallGood.slice(0, 3), // max 3
    overallImprove: overallImprove.slice(0, 3)
  };
}

export async function generateJobRecommendations(resumeData) {
  // Simulate network delay for AI processing
  await new Promise(r => setTimeout(r, 2000));

  const textToHash = (resumeData?.skills || "") + (resumeData?.professionalTitle || "") + (resumeData?.workHistory || "default");
  let hash = 0;
  for (let i = 0; i < textToHash.length; i++) {
    hash = ((hash << 5) - hash) + textToHash.charCodeAt(i);
    hash |= 0;
  }
  const posHash = Math.abs(hash);

  // Global mock companies
  const techGiants = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Spotify', 'Tesla'];
  const startups = ['Stripe', 'Airbnb', 'Notion', 'Figma', 'Vercel', 'Linear', 'Anthropic', 'OpenAI', 'Datadog'];
  const finance = ['JPMorgan Chase', 'Goldman Sachs', 'Bloomberg', 'Morgan Stanley', 'Stripe', 'Square'];
  
  const allPool = [...techGiants, ...startups, ...finance].sort(() => 0.5 - Math.random());
  
  // Decide what roles to suggest based on text keywords
  const tl = textToHash.toLowerCase();
  
  let suggestedPrefix = 'Software';
  if (tl.includes('manager') || tl.includes('product')) suggestedPrefix = 'Product';
  if (tl.includes('data') || tl.includes('sql') || tl.includes('analytics')) suggestedPrefix = 'Data';
  if (tl.includes('design') || tl.includes('ux') || tl.includes('ui')) suggestedPrefix = 'UX/UI';
  if (tl.includes('market') || tl.includes('seo')) suggestedPrefix = 'Marketing';
  
  // Create 4 tailored recommendations
  const roles = [
    `${suggestedPrefix} Engineer`,
    `Senior ${suggestedPrefix} Specialist`,
    `Lead ${suggestedPrefix} Architect`,
    `${suggestedPrefix} Developer`
  ];
  
  const recommendedJobs = [];
  for (let i = 0; i < 4; i++) {
      const company = allPool[i % allPool.length];
      const matchScore = 80 + ((posHash + i * 7) % 20); // 80 - 99%
      
      const roleName = tl.includes('frontend') || tl.includes('react') ? `Frontend ${suggestedPrefix} Engineer` : roles[i];
      
      recommendedJobs.push({
          company: company,
          role: roleName.replace('Software Engineer', 'Engineer'), // Clean up if it doubled up
          type: Math.random() > 0.5 ? 'Full-time' : 'Remote',
          deadline: new Date(Date.now() + (14 + i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          matchScore: matchScore + "%",
          reasoning: `Highly aligns with your experience in ${resumeData?.skills?.split(',')[0] || 'your core competencies'}.`
      });
  }

  return recommendedJobs;
}

export async function optimizeResumeContent(resumeData) {
  // Simulate OpenAI GPT-4 network delay for content parsing and rewriting
  await new Promise(r => setTimeout(r, 2500));

  const safeHistory = resumeData?.workHistory || "Software Developer at Unknown Company";
  
  // Transform text into hard-hitting bullet points
  const rawParagraphs = safeHistory.split('\n').filter(p => p.trim().length > 0);
  
  let polishedHistory = "";
  if (rawParagraphs.length === 0 || rawParagraphs[0] === "Software Developer at Unknown Company") {
     polishedHistory = "• Spearheaded end-to-end development of robust software architectures.\n• Optimized legacy codebase performance by 40% using modern engineering standards.\n• Led cross-functional teams to deliver critical product milestones ahead of schedule.";
  } else {
     rawParagraphs.forEach((para, idx) => {
        let text = para.trim();
        // If it already looks like a bullet point or header, leave it mostly intact, just polish
        if (!text.startsWith('•') && !text.startsWith('-') && text.length > 25) {
            const verbs = ["Engineered", "Optimized", "Architected", "Spearheaded", "Directed", "Executed"];
            const randomVerb = verbs[idx % verbs.length];
            text = `• ${randomVerb} ${text.charAt(0).toLowerCase() + text.slice(1)}`;
        }
        polishedHistory += text + "\n";
     });
  }

  // Segment skills into Technical and Soft Skills
  const allSkills = (resumeData?.skills || "React, JavaScript, Communication, Node.js, Leadership, Data Analysis").split(',').map(s => s.trim()).filter(s => s.length > 0);
  const techKeywords = ['react', 'node', 'javascript', 'python', 'java', 'sql', 'aws', 'docker', 'css', 'html', 'git', 'api', 'cloud', 'data', 'design', 'ui'];
  
  const optimizedTechnicalSkills = [];
  const optimizedSoftSkills = [];
  
  allSkills.forEach(skill => {
     const isTech = techKeywords.some(kw => skill.toLowerCase().includes(kw));
     if (isTech) {
        optimizedTechnicalSkills.push(skill);
     } else {
        optimizedSoftSkills.push(skill);
     }
  });
  
  if (optimizedTechnicalSkills.length === 0) optimizedTechnicalSkills.push("Full-Stack Architecture", "RESTful APIs", "Cloud Deployments");
  if (optimizedSoftSkills.length === 0) optimizedSoftSkills.push("Cross-functional Leadership", "Agile Methodology", "Strategic Planning");

  // Generate Projects and Certifications dynamically to fulfill the Template Requirements
  const generatedProjects = [
    { name: "Enterprise Job Tracker System", tech: "React, Node.js, Firebase", desc: "Built a highly available, modular SaaS platform supporting concurrent AI operations." },
    { name: "Predictive Analytics Engine", tech: "Python, TensorFlow, AWS", desc: "Developed machine learning pipelines capable of 95% accuracy in matching algorithms." }
  ];

  const generatedCertifications = [
    "AWS Certified Solutions Architect - Associate",
    "Professional Scrum Master (PSM I)"
  ];

  // Synthesize Summary
  const fallbackTitle = resumeData?.professionalTitle || 'Professional';
  const summary = `Dynamic and results-driven ${fallbackTitle} with proven expertise in driving operational excellence and technological innovation. Adept at leveraging modern frameworks to architect scalable solutions while fostering collaborative, high-performance team environments. Quantifiably tracked a 30% increase in workflow efficiency through advanced process implementation.`;

  return {
    ...resumeData,
    workHistory: polishedHistory.trim(),
    technicalSkills: optimizedTechnicalSkills,
    softSkills: optimizedSoftSkills,
    summary,
    projects: generatedProjects,
    certifications: generatedCertifications
  };
}
