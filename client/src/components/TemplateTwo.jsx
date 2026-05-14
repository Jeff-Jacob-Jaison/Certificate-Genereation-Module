import React from 'react';
import { FileText } from 'lucide-react';

const TemplateTwo = ({ data }) => {
  return (
    <div className="cert-template" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="cert-border" style={{ borderColor: '#0369A1' }}>
        
        <div style={{ position: 'absolute', top: 30, left: 30, opacity: 0.1 }}>
          <FileText size={100} color="#0369A1" />
        </div>

        <h1 className="cert-title" style={{ color: '#0369A1' }}>Certificate of Completion</h1>
        <div className="cert-subtitle" style={{ color: '#0EA5E9' }}>Internship Program</div>
        
        <div className="cert-presented-to">This is to certify that</div>
        
        <div className="cert-name">
          {data ? `${data.first_name} ${data.last_name}` : 'Intern Name'}
        </div>
        
        <div className="cert-body">
          has successfully completed the <strong>{data ? data.role_or_course : 'Program'}</strong>. 
          During the period from {data?.start_date ? new Date(data.start_date).toLocaleDateString('en-GB') : 'Start Date'} 
          {data?.end_date ? ` to ${new Date(data.end_date).toLocaleDateString('en-GB')}` : ' onwards'}, 
          they demonstrated excellent skills, professional behavior, and remarkable dedication to their responsibilities.
          <br /><br />
          <em style={{ color: '#0369A1', fontWeight: '500'}}>{data?.customRemark || ''}</em>
        </div>
        
        <div className="cert-footer">
          <div className="signature-block">
            <div className="signature-line" style={{ position: 'relative' }}>
              <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2rem', position: 'absolute', bottom: '5px', left: '10px', color: '#111827', whiteSpace: 'nowrap' }}>
                {data?.signatoryName || 'Jane Smith'}
              </span>
            </div>
            <span className="signature-label">Program Director</span>
          </div>
          
          <div className="signature-block">
            <div className="signature-line" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
              <span style={{ fontSize: '1rem', color: '#4B5563', paddingBottom: '5px' }}>
                {data?.issueDate ? new Date(data.issueDate).toLocaleDateString('en-GB') : new Date().toLocaleDateString('en-GB')}
              </span>
            </div>
            <span className="signature-label">Date of Issuance</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TemplateTwo;
