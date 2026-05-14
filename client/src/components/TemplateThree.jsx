import React from 'react';
import { Briefcase } from 'lucide-react';

const TemplateThree = ({ data }) => {
  return (
    <div className="cert-template" style={{ backgroundColor: '#F8FAF9' }}>
      <div className="cert-border" style={{ borderColor: '#065F46' }}>
        
        <div style={{ position: 'absolute', top: 30, right: 30, opacity: 0.1 }}>
          <Briefcase size={100} color="#065F46" />
        </div>

        <h1 className="cert-title" style={{ color: '#065F46' }}>Experience Certificate</h1>
        <div className="cert-subtitle" style={{ color: '#047857' }}>Record of Employment</div>
        
        <div className="cert-presented-to">To Whomsoever It May Concern,</div>
        
        <div className="cert-name" style={{ fontFamily: "'Inter', sans-serif", fontSize: '2.5rem', fontWeight: 700, marginBottom: '2rem' }}>
          {data ? `${data.first_name} ${data.last_name}` : 'Employee Name'}
        </div>
        
        <div className="cert-body">
          This is to certify that <strong>{data ? `${data.first_name} ${data.last_name}` : 'Employee Name'}</strong> has been employed with us 
          under the designation of <strong>{data ? data.role_or_course : 'Role'}</strong>. 
          Their tenure extended from {data?.start_date ? new Date(data.start_date).toLocaleDateString('en-GB') : 'Start Date'} 
          {data?.end_date ? ` to ${new Date(data.end_date).toLocaleDateString('en-GB')}` : ' to present'}. 
          During this period, we found them to be highly professional and hardworking.
          <br /><br />
          <em style={{ color: '#065F46', fontWeight: '500'}}>{data?.customRemark || ''}</em>
        </div>
        
        <div className="cert-footer">
          <div className="signature-block">
            <div className="signature-line" style={{ position: 'relative' }}>
              <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2rem', position: 'absolute', bottom: '5px', left: '20px', color: '#111827', whiteSpace: 'nowrap' }}>
                {data?.signatoryName || 'HR Management'}
              </span>
            </div>
            <span className="signature-label">Head of Human Resources</span>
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

export default TemplateThree;
