import { useState, useRef } from 'react';
import axios from 'axios';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Search, UserSearch, CheckCircle2, Info, Briefcase, GraduationCap, Award, ArrowRight, Settings2 } from 'lucide-react';
import TemplateOne from './components/TemplateOne';
import TemplateTwo from './components/TemplateTwo';
import TemplateThree from './components/TemplateThree';
import TemplateFour from './components/TemplateFour';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [employeeId, setEmployeeId] = useState('');
  const [employeeData, setEmployeeData] = useState(null);
  
  // Custom form inputs for the certificate
  const [certInputs, setCertInputs] = useState({
    issueDate: new Date().toISOString().split('T')[0],
    signatoryName: 'Jane Smith',
    customRemark: 'Outstanding Performance',
    internshipDuration: 'one-month',
    internshipRole: ''
  });
  
  // Controls the flow
  const [detailsConfirmed, setDetailsConfirmed] = useState(false);
  
  // PDF Generation State
  const [generating, setGenerating] = useState(false);
  const [generatedPdfLink, setGeneratedPdfLink] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState('template1');
  const certificateRef = useRef(null);

  const fetchEmployee = async () => {
    if (!employeeId.trim()) return;
    try {
      const response = await axios.get(`${API_URL}/employees/${employeeId}`);
      const data = response.data;
      data.department = data.department || 'General';
      data.status = data.status || 'Active';
      setEmployeeData(data);
      // Reset confirmation if querying a new employee
      setDetailsConfirmed(false); 
      setGeneratedPdfLink(null);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to fetch employee');
      setEmployeeData(null);
      setDetailsConfirmed(false);
    }
  };

  const handleInputChange = (e) => {
    setCertInputs(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleConfirmDetails = () => {
    setDetailsConfirmed(true);
    // Optionally auto-scroll down to the certificates smoothly
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
  };

  const handleGenerate = async (templateId) => {
    setActiveTemplate(templateId);
    setGenerating(true);

    setTimeout(async () => {
      if (!certificateRef.current) {
        setGenerating(false);
        return;
      }
      try {
        const element = certificateRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        
        // Template 4 is portrait (707 x 1000), all others are landscape (900 x 636)
        const isPortrait = templateId === 'template4';
        const pdfW = isPortrait ? 707 : 900;
        const pdfH = isPortrait ? 1000 : 636;
        const orientation = isPortrait ? 'p' : 'l';
        const pdf = new jsPDF(orientation, 'px', [pdfW, pdfH]);
        pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
        
        const pdfBlob = pdf.output('blob');
        
        const formData = new FormData();
        formData.append('certificate', pdfBlob, 'cert.pdf');
        formData.append('employee_id', employeeData.id || employeeId);
        formData.append('template_name', templateId);

        const response = await axios.post(`${API_URL}/certificates`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        // Use the backend link returned by the server
        setGeneratedPdfLink(`${API_URL.replace('/api', '')}${response.data.certificate.pdf_link}`);
      } catch (err) {
        console.error(err);
        alert("Error generating certificate.");
      } finally {
        setGenerating(false);
      }
    }, 500);
  };

  // Merge the database employee data with the custom user inputs for the templates
  const templateData = employeeData ? { ...employeeData, ...certInputs } : null;

  return (
    <div className="main-container">
      
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Certificate Generation</h1>
        <div className="breadcrumbs">
          Workspace &rsaquo; <span className="active">Verification & Issuance</span>
        </div>
      </header>

      {/* Search Input */}
      <section className="search-section">
        <label className="search-label">Enter Employee/Intern ID or Email</label>
        <div className="search-bar">
          <div className="search-input-wrapper">
            <UserSearch size={20} />
            <input 
              type="text" 
              placeholder="e.g. EMP001 or alexander@company.com" 
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchEmployee()}
            />
          </div>
          <button className="btn-select" onClick={fetchEmployee}>
            Select
          </button>
        </div>
      </section>

      {/* Verification & Custom Input Flow */}
      {employeeData && (
        <>
          {/* Readonly Verification Card */}
          <section className="card verification-card">
            <div className="verification-header">
              <div>
                <h2 className="verification-title">Employee Verification</h2>
                <p className="verification-subtitle">Verified identity and employment record from internal database.</p>
              </div>
              <div className="verified-badge">
                <CheckCircle2 size={14} /> VERIFIED PROFILE
              </div>
            </div>

            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{employeeData.first_name} {employeeData.last_name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Employee ID</span>
                <span className="detail-value">{employeeData.id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Designation</span>
                <span className="detail-value">{employeeData.role_or_course}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Department</span>
                <span className="detail-value">{employeeData.department}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Date of Joining</span>
                <span className="detail-value">
                  {new Date(employeeData.start_date).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className="detail-value">{employeeData.status}</span>
              </div>
            </div>

            <div className="info-banner">
              <Info size={18} className="info-icon" />
              <span>
                The information above is pulled directly from the master records. To update these details, please contact the <strong style={{color: 'var(--primary)'}}>HR Management</strong> module.
              </span>
            </div>
          </section>

          {/* Custom Details Input Form */}
          <section className="card">
            <div className="verification-header">
              <div>
                <h2 className="verification-title">Certificate Customization</h2>
                <p className="verification-subtitle">Input specific parameters for the final generated certificate.</p>
              </div>
              <Settings2 size={24} color="var(--text-muted)" />
            </div>

            <div className="input-form-grid">
              <div className="form-group">
                <label className="form-label">Issue Date Overlay</label>
                <input 
                  type="date" 
                  name="issueDate" 
                  value={certInputs.issueDate} 
                  onChange={handleInputChange} 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Signatory Name</label>
                <input 
                  type="text" 
                  name="signatoryName" 
                  value={certInputs.signatoryName} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Custom Endorsment/Remark</label>
                <input 
                  type="text" 
                  name="customRemark" 
                  value={certInputs.customRemark} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="e.g. For exemplary dedication to the Q1 project sprint."
                />
              </div>
              <div className="form-group">
                <label className="form-label">Internship Duration <span style={{fontSize:'0.65rem', color:'var(--text-label)'}}>(Template 4)</span></label>
                <input 
                  type="text" 
                  name="internshipDuration" 
                  value={certInputs.internshipDuration} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="e.g. one-month, three-month"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Internship Role <span style={{fontSize:'0.65rem', color:'var(--text-label)'}}>(Template 4)</span></label>
                <input 
                  type="text" 
                  name="internshipRole" 
                  value={certInputs.internshipRole || (employeeData?.role_or_course ?? '')} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="e.g. Full Stack Developer"
                />
              </div>
            </div>

            <button 
              className="btn-select btn-full" 
              onClick={handleConfirmDetails}
              disabled={detailsConfirmed}
              style={detailsConfirmed ? { background: 'var(--success-bg)', color: 'var(--success-text)'} : {}}
            >
              {detailsConfirmed ? (
                <> <CheckCircle2 size={20} /> Details Confirmed </>
              ) : (
                "Confirm & Proceed to Generation"
              )}
            </button>
          </section>
        </>
      )}

      {/* Generation Options - ONLY visible after confirmation */}
      {detailsConfirmed && (
        <section className="generation-options" style={{ animation: 'fadeIn 0.5s ease' }}>
          <h3 className="section-title">Select Template & Generate</h3>
          <div className="generate-list">
            
            <div className="generate-card" onClick={() => handleGenerate('template3')}>
              <div className="generate-icon-wrapper">
                <Briefcase size={24} />
              </div>
              <div className="generate-content">
                <h4 className="generate-title">Experience Certificate</h4>
                <p className="generate-desc">Official record of employment duration and roles.</p>
              </div>
              <ArrowRight size={20} className="generate-arrow" />
            </div>

            <div className="generate-card" onClick={() => handleGenerate('template2')}>
              <div className="generate-icon-wrapper">
                <GraduationCap size={24} />
              </div>
              <div className="generate-content">
                <h4 className="generate-title">Internship Certificate</h4>
                <p className="generate-desc">Validation of learning and project completion.</p>
              </div>
              <ArrowRight size={20} className="generate-arrow" />
            </div>

            <div className="generate-card" onClick={() => handleGenerate('template1')}>
              <div className="generate-icon-wrapper">
                <Award size={24} />
              </div>
              <div className="generate-content">
                <h4 className="generate-title">Performance Excellence</h4>
                <p className="generate-desc">Recognition of outstanding contribution to the firm.</p>
              </div>
              <ArrowRight size={20} className="generate-arrow" />
            </div>

            <div className="generate-card" onClick={() => handleGenerate('template4')}>
              <div className="generate-icon-wrapper">
                <GraduationCap size={24} />
              </div>
              <div className="generate-content">
                <h4 className="generate-title">ERA Internship Certificate</h4>
                <p className="generate-desc">Official ERA-branded certificate of internship completion.</p>
              </div>
              <ArrowRight size={20} className="generate-arrow" />
            </div>

          </div>
        </section>
      )}

      {/* Hidden Container for PDF Rendering */}
      <div className="pdf-render-container">
         <div
           className="certificate-wrapper"
           ref={certificateRef}
           style={activeTemplate === 'template4' ? { width: '707px', height: '1000px' } : {}}
         >
            {activeTemplate === 'template1' && <TemplateOne data={templateData} />}
            {activeTemplate === 'template2' && <TemplateTwo data={templateData} />}
            {activeTemplate === 'template3' && <TemplateThree data={templateData} />}
            {activeTemplate === 'template4' && <TemplateFour data={templateData} />}
          </div>
      </div>

      {(generating || generatedPdfLink) && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(255,255,255,0.8)', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
          <div style={{ background: 'white', padding: '2.5rem', borderRadius: '1rem', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '400px'}}>
            {generating ? (
              <>
                <h3 style={{marginBottom: '0.5rem'}}>Generating PDF...</h3>
                <p style={{color: '#6B7280'}}>Please wait while we prepare the certificate.</p>
              </>
            ) : (
              <>
                <CheckCircle2 size={48} color="var(--success-text)" style={{margin: '0 auto 1rem auto'}} />
                <h3 style={{marginBottom: '1rem', color: '#111827'}}>Generation Complete</h3>
                <p style={{color: '#6B7280', marginBottom: '1.5rem'}}>The certificate has been successfully archived in the master database.</p>
                
                <a href={generatedPdfLink} target="_blank" rel="noopener noreferrer" className="btn-select" style={{ display: 'inline-block', textDecoration: 'none', marginBottom: '1rem' }}>
                  View & Download PDF
                </a>
                
                <button onClick={() => setGeneratedPdfLink(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'block', width: '100%', textDecoration: 'underline' }}>
                  Close window
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

    </div>
  );
}

export default App;
