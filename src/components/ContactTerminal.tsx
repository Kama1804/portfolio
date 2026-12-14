import { useState } from 'react';
import { play } from '../utils/sfx';

/** Retro comms panel: one-click copy email + links. */
export default function ContactTerminal({ email, linkedin, github }: { email: string; linkedin: string; github: string }) {
  const [label, setLabel] = useState('COPY EMAIL');
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel('COPIED ✓');
      setStatus('Email address copied');
      play('select');
    } catch {
      setLabel('COPY FAILED');
    }
    window.setTimeout(() => { setLabel('COPY EMAIL'); setStatus(''); }, 2000);
  };

  return (
    <>
      <div className="email-box">
        <a className="email-box-addr" href={`mailto:${email}`}>{email}</a>
        <button className="btn btn--primary email-box-copy" type="button" onClick={copy}>[ {label} ]</button>
      </div>
      <div className="comms-links">
        <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">[ LINKEDIN ↗ ]</a>
        <a className="btn" href={github} target="_blank" rel="noopener noreferrer">[ GITHUB ↗ ]</a>
      </div>
      <p className="sr-only" role="status">{status}</p>
    </>
  );
}
