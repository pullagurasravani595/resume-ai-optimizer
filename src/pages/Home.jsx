import React, {useState} from 'react'

// AIzaSyAtWXrqX5K11GWeKuIFzBjekm9K2Bua_-A

const parseGeminiResponse = (text) => {
    const sections = {
        coverLetter: '',
        resumeContent: '',
        keywordAnalysis: '',
        atsScore: ''
    };

    const coverLetterMatch = text.match(/1\.\s*Tailored Cover Letter[\s\S]*?(?=\n2\.|$)/);
    const resumeMatch = text.match(/2\.\s*Updated Resume Content[\s\S]*?(?=\n3\.|$)/);
    const keywordMatch = text.match(/3\.\s*Keyword Match Analysis[\s\S]*?(?=\n4\.|$)/);
    const atsMatch = text.match(/4\.\s*ATS Score[\s\S]*?$/);

    if (coverLetterMatch) sections.coverLetter = coverLetterMatch[0];
    if (resumeMatch) sections.resumeContent = resumeMatch[0];
    if (keywordMatch) sections.keywordAnalysis = keywordMatch[0];
    if (atsMatch) sections.atsScore = atsMatch[0];

    return sections;
};

const ResponseSection = ({ title, content }) => {
    const lines = content.split('\n').filter(line => line.trim());
    
    return (
        <div style={{ 
            marginBottom: '25px', 
            padding: '30px', 
            backgroundColor: 'white',
            borderRadius: '10px', 
            boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
            border: '2px solid transparent',
            background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #667eea 0%, #764ba2 100%) border-box',
            animation: 'slideIn 0.4s ease-out'
        }}>
            <h3 style={{ 
                color: '#667eea', 
                marginBottom: '20px', 
                marginTop: 0,
                fontSize: '20px',
                fontWeight: '700'
            }}>
                {title}
            </h3>
            <div style={{ lineHeight: '1.8', color: '#444', fontSize: '15px' }}>
                {lines.map((line, idx) => {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
                        return (
                            <div key={idx} style={{ 
                                marginLeft: '25px', 
                                marginBottom: '12px',
                                paddingLeft: '10px',
                                borderLeft: '2px solid #667eea'
                            }}>
                                {trimmed}
                            </div>
                        );
                    }
                    if (/^\d+\.|^[A-Z].*:/.test(trimmed)) {
                        return (
                            <div key={idx} style={{ 
                                fontWeight: '700', 
                                marginTop: '15px', 
                                marginBottom: '10px',
                                color: '#333',
                                fontSize: '16px'
                            }}>
                                {trimmed}
                            </div>
                        );
                    }
                    return (
                        <div key={idx} style={{ 
                            marginBottom: '10px',
                            color: '#555'
                        }}>
                            {trimmed}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

function Home() {
  
    const [formData, setFormData] = useState({
        companyName: '',
        applyingAs: 'Fresher',
        coverLetterTone: 'Formal',
        jobDescription: '',
        currentResume: ''
    })

    const [gemeniResponse, setGeminiResponse] = useState('');

    const handleGenerateData = async () => {
        const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';
        const prompt = `You are a professional career coach and resume optimization expert. Your task is to generate a personalized cover letter, improve the resume content, 
                        and provide an ATS (Applicant Tracking System) analysis.

                        Inputs:
                        Company Name: ${formData.companyName}
                        Experience Level: ${formData.applyingAsA}  (Fresher / Experienced)
                        Job Description: ${formData.jobDescription}
                        Current Resume: ${formData.currentResume} (If empty, assume no resume exists and create a draft)
                        Preferred Tone: ${formData.coverLetterTone}
                        
                        Output (format clearly in sections):

                        1. Tailored Cover Letter  
                        Write a professional cover letter addressed to ${formData.companyName}.  
                        Use the specified tone: ${formData.coverLetterTone}.  
                        Highlight relevant skills and experiences based on the job description.  

                        2. Updated Resume Content  
                        Suggest optimized resume summary, bullet points, and skills tailored to ${formData.jobDescription}.  
                        Ensure the content is concise, achievement-focused, and ATS-friendly.  

                        3. Keyword Match Analysis  
                        Extract the most important keywords from the job description.  
                        Check if they exist in the provided resume (if given).  
                        List missing keywords that should be added.  

                        4. ATS Score Estimate (0–100)  
                        Provide a rough ATS match score for the current resume against the job description.  
                        Explain the reasoning briefly (e.g., missing keywords, formatting issues, irrelevant content).  

                        Ensure the response is structured, clear, and easy to display in a React app.`
        
        const options = {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                'X-goog-api-key': 'AIzaSyAtWXrqX5K11GWeKuIFzBjekm9K2Bua_-A'
            },
            body: `{"contents":[{"parts":[{"text":"${prompt}"}]}]}`
        };

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            console.log("gemeni ai response Data: ", data.candidates[0].content.parts[0].text);
            setGeminiResponse(data.candidates[0].content.parts[0].text);
        } catch (error) {
            console.error(error);
        }
    }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {/* Header Section */}
            <div style={{ textAlign: 'center', color: 'white', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '10px' }}>AI Resume Builder</h1>
                <p style={{ fontSize: '18px', opacity: '0.95', margin: 0 }}>Create your professional resume with AI-powered suggestions</p>
            </div>

            {/* Form Card */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '30px' }}>Enter Your Details</h2>
                
                <form>
                    {/* Input Fields Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '30px' }}>
                        <div>
                            <label htmlFor="companyName" className="form-label" style={{ fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>Company Name</label>
                            <input type="text" className="form-control" id="companyName" placeholder="Enter company name" value={formData.companyName} onChange={(e) => setFormData({...formData, companyName: e.target.value})} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd' }} />
                            <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>Company you are applying to</small>
                        </div>
                        
                        <div>
                            <label htmlFor="ApplyingAsA" className="form-label" style={{ fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>Applying as</label>
                            <select className="form-select" id="ApplyingAsA" value={formData.applyingAs} onChange={(e) => setFormData({...formData, applyingAs: e.target.value})} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd' }}>
                                <option value="Fresher">Fresher</option>
                                <option value="Experienced">Experienced</option>
                            </select>
                            <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>Your experience level</small>
                        </div>

                        <div>
                            <label htmlFor="coverLetterTone" className="form-label" style={{ fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>Cover Letter Tone</label>
                            <select className="form-select" id="coverLetterTone" value={formData.coverLetterTone} onChange={(e) => setFormData({...formData, coverLetterTone: e.target.value})} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd' }}>
                                <option value="Formal">Formal</option>
                                <option value="Informal">Informal</option>
                                <option value="Casual">Casual</option>
                            </select>
                            <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>Preferred tone for your cover letter</small>
                        </div>
                    </div>

                    {/* Textarea Fields */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '30px' }}>
                        <div>
                            <label htmlFor="jobDescription" className="form-label" style={{ fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>Job Description</label>
                            <textarea className="form-control" id="jobDescription" placeholder="Paste the job description here..." rows="8" value={formData.jobDescription} onChange={(e) => setFormData({...formData, jobDescription: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                        </div>

                        <div>
                            <label htmlFor="currentResume" className="form-label" style={{ fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>Current Resume Content</label>
                            <textarea className="form-control" id="currentResume" placeholder="Paste your current resume content here... (optional)" rows="8" value={formData.currentResume} onChange={(e) => setFormData({...formData, currentResume: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="button" 
                        onClick={handleGenerateData}
                        style={{ 
                            width: '100%',
                            padding: '14px 30px',
                            fontSize: '16px',
                            fontWeight: '600',
                            color: 'white',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'transform 0.2s, boxShadow 0.2s',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        ✨ Generate Resume & Cover Letter
                    </button>
                </form>
            </div>

            {/* Response Section */}
            {gemeniResponse && (
                <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '600', color: 'white', marginBottom: '30px', textAlign: 'center' }}>Your AI-Generated Content</h2>
                    {(() => {
                        const sections = parseGeminiResponse(gemeniResponse);
                        return (
                            <div style={{ display: 'grid', gap: '25px' }}>
                                {sections.coverLetter && <ResponseSection title="📄 Tailored Cover Letter" content={sections.coverLetter} />}
                                {sections.resumeContent && <ResponseSection title="📝 Updated Resume Content" content={sections.resumeContent} />}
                                {sections.keywordAnalysis && <ResponseSection title="🔍 Keyword Match Analysis" content={sections.keywordAnalysis} />}
                                {sections.atsScore && <ResponseSection title="📊 ATS Score Estimate" content={sections.atsScore} />}
                            </div>
                        );
                    })()}
                </div>
            )}
        </div>

        <style>{`
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            .form-control, .form-select {
                transition: all 0.3s ease;
            }
            .form-control:focus, .form-select:focus {
                border-color: #667eea !important;
                box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important;
            }
        `}</style>
    </div>
  )
}

export default Home