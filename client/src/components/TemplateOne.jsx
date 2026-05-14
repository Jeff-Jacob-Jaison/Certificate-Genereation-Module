import React from 'react';
import { CheckCircle } from 'lucide-react';

const TemplateOne = ({ data }) => {
  return (
    <div className="cert-template" style={{ backgroundColor: '#FCFBF8' }}>
      <div className="cert-border" style={{ borderColor: '#B8860B' }}>
        
        <div style={{ position: 'absolute', top: 30, right: 30, opacity: 0.1 }}>
          <CheckCircle size={100} color="#B8860B" />
        </div>

        <h1 className="cert-title" style={{ color: '#B8860B' }}>Certificate of Excellence</h1>
        <div className="cert-subtitle">Awarded For Outstanding Contribution</div>
        
        <div className="cert-presented-to">This certificate is proudly presented to</div>
        
        <div className="cert-name">
          {data ? `${data.first_name} ${data.last_name}` : 'Employee Name'}
        </div>
        
        <div className="cert-body">
          In recognition of their dedication, commitment to excellence, and 
          superior performance in the role of <strong>{data ? data.role_or_course : 'Role'}</strong>. 
          Your hard work has been an invaluable asset to the company since {data?.start_date ? new Date(data.start_date).toLocaleDateString('en-GB') : 'Start Date'}.
          <br /><br />
          <em style={{ color: '#000', fontWeight: '500'}}>{data?.customRemark || ''}</em>
        </div>
        
        <div className="cert-footer">
          <div className="signature-block">
            <div className="signature-line" style={{ position: 'relative' }}>
              <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2rem', position: 'absolute', bottom: '5px', left: '20px', color: '#111827', whiteSpace: 'nowrap' }}>
                {data?.signatoryName || 'John Doe'}
              </span>
            </div>
            <span className="signature-label">Chief Executive Officer</span>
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

export default TemplateOne;
