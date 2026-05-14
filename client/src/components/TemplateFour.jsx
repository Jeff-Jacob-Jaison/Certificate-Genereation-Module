import React from 'react';

/**
 * TemplateFour — ERA Certificate of Internship
 *
 * The entire visual design (logos, swoosh, body text, signatures) comes
 * directly from the original JPEG. Only the recipient name is rendered
 * dynamically on top via an absolutely-positioned overlay.
 *
 * The original image is 1414 × 2000 px.
 * We render at 707 × 1000 px (exactly half), so all percentage positions
 * calculated from the original map 1-to-1.
 *
 * Name block position in original image (measured):
 *   Top    ≈ 830 px  → 41.5% of 2000 px  → 415 px in 1000-tall container
 *   Left   ≈ 60 px   → 4.2%  of 1414 px  → ~30 px in 707-wide container
 *   Height ≈ 200 px  (covers name + underline area)
 */

const TemplateFour = ({ data }) => {
  const fullName = data ? `${data.first_name} ${data.last_name}` : 'Employee Name';

  return (
    <div style={styles.root}>
      {/* ── Full-image background ───────────────────────────────────── */}
      <img
        src="/era-cert-bg.jpeg"
        alt="ERA certificate background"
        style={styles.bg}
        draggable={false}
      />

      {/* ── Name overlay ────────────────────────────────────────────── */}
      {/*
        White rectangle to paint over the original printed name,
        then the dynamic name sits on top.
        Positions are tuned to the 707 × 1000 render size.
      */}
      <div style={styles.nameEraser} />

      <div style={styles.nameText}>
        {fullName}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:wght@800&display=swap');
      `}</style>
    </div>
  );
};

const styles = {
  root: {
    position: 'relative',
    width: '707px',
    height: '1000px',
    overflow: 'hidden',
    background: '#fff',
    fontFamily: 'sans-serif',
  },

  bg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '707px',
    height: '1000px',
    objectFit: 'fill',
    display: 'block',
    userSelect: 'none',
  },

  /* Paints over the original printed name — tightly bounded to avoid touching surrounding design */
  nameEraser: {
    position: 'absolute',
    top: '424px',
    left: '26px',
    width: '440px',
    height: '130px',
    background: '#ffffff',
    zIndex: 2,
  },

  /* Dynamic name on top */
  nameText: {
    position: 'absolute',
    top: '425px',
    left: '32px',
    width: '430px',
    fontFamily: "'Barlow', 'Arial Black', sans-serif",
    fontSize: '60px',
    fontWeight: '800',
    color: '#0D2233',
    lineHeight: '1.05',
    zIndex: 3,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
};

export default TemplateFour;
