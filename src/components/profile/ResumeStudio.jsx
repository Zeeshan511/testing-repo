import React, { useState, useEffect } from 'react';
import { FileText, Download, Briefcase, PlusCircle, Brain, RefreshCw, Mail, Phone, MapPin, Globe, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getUserProfile, addJob } from '../../services/db';
import { generateJobRecommendations, optimizeResumeContent } from '../../services/openai';
import './ResumeStudio.css';

export default function ResumeStudio() {
  const { currentUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [displayData, setDisplayData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [currentTemplate, setCurrentTemplate] = useState('creative');
  const [isOptimizing, setIsOptimizing] = useState(false);

  const [aiJobs, setAiJobs] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (currentUser) {
          const data = await getUserProfile(currentUser.uid);
          if (data) {
             setProfileData(data);
             setDisplayData(data);
          }
        }
      } catch (err) {
         console.error("Failed to load profile for resume:", err);
      } finally {
         setIsLoading(false);
      }
    };
    fetchProfile();
  }, [currentUser]);

  const handleOptimizeContent = async () => {
     if (!profileData) return;
     setIsOptimizing(true);
     try {
       const optimized = await optimizeResumeContent(profileData);
       setDisplayData(optimized);
     } catch(err) {
       console.error("AI Error:", err);
       alert("Failed to polish resume with AI.");
     } finally {
       setIsOptimizing(false);
     }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAIAnalyze = async () => {
    if (!profileData) return;
    setIsAnalyzing(true);
    try {
      const results = await generateJobRecommendations(profileData);
      setAiJobs(results);
    } catch (err) {
      console.error(err);
      alert("Failed to analyze resume for jobs.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveJob = async (job) => {
    try {
      await addJob(currentUser.uid, {
        company: job.company,
        role: job.role,
        type: job.type,
        status: 'Applied',
        dateApplied: new Date().toISOString().split('T')[0],
        deadline: job.deadline,
        notes: `AI Recommended Match! Score: ${job.matchScore}. Reasoning: ${job.reasoning}`,
        resumeUrl: null,
        coverLetterUrl: null
      });
      alert(`Successfully added ${job.role} at ${job.company} to your Tracker!`);
    } catch (error) {
       console.error(error);
       alert("Failed to save AI job.");
    }
  };

  if (isLoading) return <div style={{padding: '40px'}}>Loading Studio...</div>;

  const fullName = displayData?.fullName || currentUser?.displayName || 'Your Name';
  // Use dynamically generated skills arrays if optimized, otherwise fallback to raw comma separation
  const techSkills = displayData?.technicalSkills ? displayData.technicalSkills : (displayData?.skills ? displayData.skills.split(',').map(s=>s.trim()) : []);
  const softSkills = displayData?.softSkills || [];
  
  // A helper component to render the creative template (what was previously main)
  const renderCreativeTemplate = () => (
    <>
      {/* LEFT SIDEBAR */}
      <div className="resume-sidebar">
        <div className="resume-avatar-container">
          {(displayData?.photoURL || currentUser?.photoURL) ? (
            <img src={displayData?.photoURL || currentUser?.photoURL} alt="Profile" className="resume-avatar"/>
          ) : (
            <div className="resume-avatar-placeholder"></div>
          )}
        </div>

        <div className="resume-sidebar-section">
          <h3 className="sidebar-title">Contact</h3>
          <div className="sidebar-contact-item">
            <div className="contact-label">Phone</div>
            <div className="contact-value">{displayData?.phone || 'Not Provided'}</div>
          </div>
          <div className="sidebar-contact-item">
            <div className="contact-label">Email</div>
            <div className="contact-value">{displayData?.email || currentUser?.email}</div>
          </div>
          <div className="sidebar-contact-item">
            <div className="contact-label">Address</div>
            <div className="contact-value">{displayData?.location || 'Not Provided'}</div>
          </div>
          {displayData?.linkedIn && (
            <div className="sidebar-contact-item">
              <div className="contact-label">LinkedIn</div>
              <div className="contact-value">{displayData.linkedIn.replace('https://', '').replace('www.', '')}</div>
            </div>
          )}
        </div>

        {displayData?.education && (
          <div className="resume-sidebar-section">
            <h3 className="sidebar-title">Education</h3>
            <div className="sidebar-text-block">
              {displayData.education}
            </div>
          </div>
        )}

        {techSkills.length > 0 && (
          <div className="resume-sidebar-section">
            <h3 className="sidebar-title">Technical Skills</h3>
            <ul className="sidebar-list">
              {techSkills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        )}

        {displayData?.languages && (
          <div className="resume-sidebar-section">
            <h3 className="sidebar-title">Language</h3>
            <div className="sidebar-text-block">
              {displayData.languages.split(',').map(lang => lang.trim()).map((lang, i) => (
                <div key={i} className="language-item">{lang}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT MAIN */}
      <div className="resume-main">
        <div className="resume-header-block">
          <h1 className="resume-name">{fullName}</h1>
          <h2 className="resume-title">{displayData?.professionalTitle || 'Professional Title'}</h2>
          {displayData?.summary && (
            <p className="resume-summary" style={{marginTop: '15px', color: '#475569', fontSize: '0.9rem', lineHeight: 1.5}}>
               {displayData.summary}
            </p>
          )}
        </div>

        <div className="resume-main-section">
          <h3 className="main-title">Experience</h3>
          
          {displayData?.workHistory ? (
             <div className="main-experience-container">
               <div className="experience-timeline-line"></div>
               <div className="experience-content-wrapper">
                  <div className="experience-marker"></div>
                  <p className="experience-body">{displayData.workHistory}</p>
               </div>
             </div>
          ) : (
             <div style={{color: '#94a3b8', marginTop: '20px', fontSize: '0.9rem'}}>
                No experience defined. Go to Profile Settings and fill out your Work History.
             </div>
          )}
        </div>

        {displayData?.projects && displayData.projects.length > 0 && (
          <div className="resume-main-section">
            <h3 className="main-title">Featured Projects</h3>
            {displayData.projects.map((proj, idx) => (
               <div key={idx} style={{marginBottom: '15px'}}>
                  <div style={{fontWeight: 700, color: '#2F3640'}}>{proj.name} | <span style={{fontWeight: 500, color: '#4f46e5'}}>{proj.tech}</span></div>
                  <div style={{fontSize: '0.9rem', color: '#475569', marginTop: '4px'}}>{proj.desc}</div>
               </div>
            ))}
          </div>
        )}
      </div>
    </>
  );

  const renderMinimalistTemplate = () => (
     <div className="minimalist-container">
        <div className="minimalist-header">
           <h1>{fullName}</h1>
           <h2>{displayData?.professionalTitle || 'Professional'}</h2>
           <div className="minimalist-contact">
              {displayData?.email && <span>{displayData.email}</span>}
              {displayData?.phone && <span>{displayData.phone}</span>}
              {displayData?.location && <span>{displayData.location}</span>}
              {displayData?.linkedIn && <span>{displayData.linkedIn.replace('https://', '')}</span>}
           </div>
        </div>

        {displayData?.summary && (
          <div className="minimalist-section">
             <h3>Professional Summary</h3>
             <p>{displayData.summary}</p>
          </div>
        )}

        {displayData?.workHistory && (
          <div className="minimalist-section">
             <h3>Professional Experience</h3>
             <div className="minimalist-body-text">{displayData.workHistory}</div>
          </div>
        )}

        {displayData?.projects && displayData.projects.length > 0 && (
          <div className="minimalist-section">
             <h3>Projects</h3>
             {displayData.projects.map((proj, idx) => (
                <div key={idx} className="minimalist-project">
                   <strong>{proj.name}</strong> ({proj.tech})<br/>
                   <span>{proj.desc}</span>
                </div>
             ))}
          </div>
        )}

        {techSkills.length > 0 && (
          <div className="minimalist-section">
             <h3>Skills</h3>
             <div className="minimalist-skills">
                <strong>Technical: </strong> {techSkills.join(', ')}<br />
                {softSkills.length > 0 && <><strong>Core: </strong> {softSkills.join(', ')}</>}
             </div>
          </div>
        )}
        
        {displayData?.education && (
          <div className="minimalist-section">
             <h3>Education</h3>
             <p>{displayData.education}</p>
          </div>
        )}
     </div>
  );

  const renderCompactTemplate = () => (
     <div className="compact-container">
        <div className="compact-header">
           <div className="compact-header-left">
              <h1>{fullName}</h1>
              <h2>{displayData?.professionalTitle || 'Professional'}</h2>
           </div>
           <div className="compact-header-right">
              {displayData?.email && <div>{displayData.email}</div>}
              {displayData?.phone && <div>{displayData.phone}</div>}
              {displayData?.linkedIn && <div>{displayData.linkedIn.replace('https://', '')}</div>}
           </div>
        </div>
        
        <div className="compact-grid">
           <div className="compact-main-col">
              {displayData?.summary && (
                <div className="compact-section">
                   <p style={{fontStyle: 'italic', marginBottom: '8px'}}>{displayData.summary}</p>
                </div>
              )}
              
              <div className="compact-section">
                 <h3>EXPERIENCE</h3>
                 <div className="compact-body">{displayData?.workHistory || 'No history provided.'}</div>
              </div>
           </div>
           <div className="compact-side-col">
              <div className="compact-section">
                 <h3>SKILLS</h3>
                 <div className="compact-tags">
                   {techSkills.map((s, i) => <span key={i}>{s}</span>)}
                 </div>
              </div>
              {displayData?.education && (
                <div className="compact-section">
                   <h3>EDUCATION</h3>
                   <div className="compact-body">{displayData.education}</div>
                </div>
              )}
           </div>
        </div>
     </div>
  );

  return (
    <div className="resume-studio-container">
      {/* Left: Resume Document Preview */}
      <div className="resume-preview-panel">
        <div className="preview-header">
          <div className="header-controls-left">
             <h3><FileText size={20} className="icon-blue" /> Resume Engine</h3>
             <select 
               className="template-select" 
               value={currentTemplate} 
               onChange={(e) => setCurrentTemplate(e.target.value)}
             >
                <option value="minimalist">Minimalist (ATS)</option>
                <option value="creative">Modern Creative</option>
                <option value="compact">Compact Grid</option>
             </select>
          </div>
          
          <div className="header-controls-right">
             <button className="optimize-btn" onClick={handleOptimizeContent} disabled={isOptimizing}>
               {isOptimizing ? <RefreshCw size={16} className="spin-animation" /> : <Sparkles size={16} />} 
               {isOptimizing ? 'Rewriting...' : 'AI Polish'}
             </button>
             <button className="download-btn" onClick={handlePrint}>
               <Download size={18} /> Export PDF
             </button>
          </div>
        </div>
        
        <div className="resume-canvas-wrapper">
          <div className={`resume-document template-${currentTemplate}`} id="resume-document-canvas">
             {currentTemplate === 'creative' && renderCreativeTemplate()}
             {currentTemplate === 'minimalist' && renderMinimalistTemplate()}
             {currentTemplate === 'compact' && renderCompactTemplate()}
          </div>
        </div>
      </div>

      {/* Right: AI Match Engine */}
      <div className="ai-match-panel">
         {aiJobs.length === 0 && !isAnalyzing ? (
           <div className="match-engine-intro">
              <Brain size={48} className="icon-purple" style={{marginBottom: '16px'}} />
              <h2>AI Job Matchmaker</h2>
              <p>Let our intelligence engine read your generated resume above and recommend exclusively tailored, high-probability job targets matching your precise skillset.</p>
              <button className="hero-btn" onClick={handleAIAnalyze}>
                <Briefcase size={20} /> Discover My Matches
              </button>
           </div>
         ) : isAnalyzing ? (
           <div className="match-engine-intro">
              <RefreshCw size={48} className="spin-animation icon-purple" style={{marginBottom: '16px'}} />
              <h2>Analyzing Trajectory...</h2>
              <p>Scanning your core competencies, aligning with industry requirements, and synthesizing active global roles.</p>
           </div>
         ) : (
           <>
              <h3 style={{marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a'}}>
                <Brain size={20} className="icon-purple" /> Found {aiJobs.length} Elite Matches
              </h3>
              <p style={{fontSize: '0.9rem', color: '#64748b'}}>Based on your technical experience and parsed trajectory.</p>
              
              <div className="job-recommendations-list">
                 {aiJobs.map((job, idx) => (
                    <div key={idx} className="job-recommendation-card">
                       <div className="rec-header">
                          <div>
                             <h4 className="rec-role">{job.role}</h4>
                             <div className="rec-company">{job.company}</div>
                          </div>
                          <span className="rec-score-badge">{job.matchScore} Match</span>
                       </div>
                       
                       <p className="rec-reasoning">{job.reasoning}</p>
                       
                       <div className="rec-actions">
                          <button className="btn-add-tracker" onClick={() => handleSaveJob(job)}>
                             <PlusCircle size={16} className="icon-green"/> Tracker
                          </button>
                       </div>
                    </div>
                 ))}
              </div>
              <button 
                onClick={handleAIAnalyze} 
                style={{marginTop: '16px', padding: '10px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, color: '#475569'}}
              >
                Refresh Search Parameters
              </button>
           </>
         )}
      </div>
    </div>
  );
}
