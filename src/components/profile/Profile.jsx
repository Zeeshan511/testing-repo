import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, User, Briefcase, Mail, Phone, MapPin, 
  Link as LinkIcon, Info, Globe, LogOut, Camera
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getUserProfile, updateUserProfile, uploadDocument } from '../../services/db';
import { updateProfile } from 'firebase/auth';
import './Profile.css';

export default function Profile({ onBack }) {
  const { currentUser, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingObj, setIsUploadingObj] = useState(false);
  const [message, setMessage] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: currentUser?.displayName || '',
    professionalTitle: '',
    email: currentUser?.email || '',
    phone: '',
    location: '',
    linkedIn: '',
    github: '',
    portfolio: '',
    skills: '',
    workHistory: '',
    education: '',
    languages: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (currentUser) {
          const data = await getUserProfile(currentUser.uid);
          if (data) {
            setFormData(prev => ({
              ...prev,
              ...data
            }));
          }
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'Image must be less than 2MB' });
      return;
    }

    setIsUploadingObj(true);
    setMessage(null);

    try {
      // Bypass Firebase Storage completely by generating a clean Base64 data string
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = async () => {
          const canvas = document.createElement('canvas');
          const max_size = 250;
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          
          try {
             await updateUserProfile(currentUser.uid, { ...formData, photoURL: dataUrl });
             setFormData(prev => ({ ...prev, photoURL: dataUrl }));
             setMessage({ type: 'success', text: 'Profile picture securely embedded directly into Database!' });
          } catch(err) {
             console.error("Firestore database profile update error:", err);
             setMessage({ type: 'error', text: 'Failed to write picture to database.' });
          } finally {
             setIsUploadingObj(false);
          }
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error uploading image:", error);
      setMessage({ type: 'error', text: `Failed to upload profile picture: ${error.message || error}` });
      setIsUploadingObj(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      await updateUserProfile(currentUser.uid, formData);
      if (formData.fullName && formData.fullName !== currentUser.displayName) {
        await updateProfile(currentUser, { displayName: formData.fullName });
      }
      setMessage({ type: 'success', text: 'Profile saved successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error("Error saving profile:", error);
      setMessage({ type: 'error', text: `Failed to save profile: ${error.message || error}` });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      {/* Top Header */}
      <div className="profile-top-bar-wrapper">
        <div className="profile-top-bar">
          <button className="back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
          </button>
          <h2>Profile Settings</h2>
          <div style={{ width: 36 }}></div> {/* Spacer for centering */}
        </div>
      </div>

      <div className="profile-hero-section">
        <div className="profile-avatar-section">
          <div className="avatar-wrapper" onClick={() => fileInputRef.current?.click()} title="Change Profile Picture">
            {(formData.photoURL || currentUser?.photoURL) ? (
              <img src={formData.photoURL || currentUser.photoURL} alt="User Avatar" className="avatar-img" />
            ) : (
              <div className="avatar-placeholder">
                <User size={40} color="#fff" />
              </div>
            )}
            <div className="avatar-edit-overlay">
              <Camera size={20} color="#fff" />
            </div>
            {isUploadingObj && <div className="avatar-uploading-spinner"></div>}
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            accept="image/*"
            onChange={handleImageUpload}
          />
          <h3 className="profile-name">{formData.fullName || 'User'}</h3>
        </div>
      </div>

      <div className="profile-content">
        {message && (
          <div className={`profile-message ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Personal Information */}
        <div className="profile-card">
          <div className="card-header">
            <h4>Personal Information</h4>
          </div>
          <div className="card-body">
            <div className="input-with-icon">
              <label className="floating-label">Full Name</label>
              <User size={18} className="input-icon" />
              <input 
                type="text" 
                name="fullName" 
                value={formData.fullName} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Professional Title</label>
              <Briefcase size={18} className="input-icon" />
              <input 
                type="text" 
                name="professionalTitle" 
                value={formData.professionalTitle} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Email</label>
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder=" " 
                readOnly
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Phone</label>
              <Phone size={18} className="input-icon" />
              <input 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Location</label>
              <MapPin size={18} className="input-icon" />
              <input 
                type="text" 
                name="location" 
                value={formData.location} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>
          </div>
        </div>

        {/* Online Presence */}
        <div className="profile-card">
          <div className="card-header">
            <h4>Online Presence</h4>
          </div>
          <div className="card-body">
            <div className="input-with-icon">
              <label className="floating-label">LinkedIn URL</label>
              <LinkIcon size={18} className="input-icon" />
              <input 
                type="url" 
                name="linkedIn" 
                value={formData.linkedIn} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">GitHub URL</label>
              <LinkIcon size={18} className="input-icon" />
              <input 
                type="url" 
                name="github" 
                value={formData.github} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Portfolio URL</label>
              <LinkIcon size={18} className="input-icon" />
              <input 
                type="url" 
                name="portfolio" 
                value={formData.portfolio} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>
          </div>
        </div>

        {/* Experience & Skills */}
        <div className="profile-card">
          <div className="card-header">
            <h4>Experience & Skills</h4>
          </div>
          <div className="card-body">
            <div className="input-with-icon">
              <label className="floating-label">Skills</label>
              <Info size={18} className="input-icon" />
              <input 
                type="text" 
                name="skills" 
                value={formData.skills} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon textarea-icon-wrapper">
              <label className="floating-label">Work History</label>
              <Briefcase size={18} className="input-icon align-top" />
              <textarea 
                name="workHistory" 
                value={formData.workHistory} 
                onChange={handleChange} 
                placeholder=" " 
                rows={3}
              ></textarea>
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Education</label>
              <Info size={18} className="input-icon" />
              <input 
                type="text" 
                name="education" 
                value={formData.education} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>

            <div className="input-with-icon">
              <label className="floating-label">Languages</label>
              <Globe size={18} className="input-icon" />
              <input 
                type="text" 
                name="languages" 
                value={formData.languages} 
                onChange={handleChange} 
                placeholder=" " 
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="profile-actions">
          <button 
            className="save-btn profile-primary-btn" 
            onClick={handleSave} 
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save & Sync Profile'}
          </button>
          
          <button className="logout-btn profile-outline-btn" onClick={logout}>
            <LogOut size={20} />
            <span>Logout from Account</span>
          </button>
        </div>
        
      </div>
    </div>
  );
}
