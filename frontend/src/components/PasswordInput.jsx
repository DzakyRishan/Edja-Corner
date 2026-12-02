import { useState } from 'react';

/**
 * Input password dengan tombol mata untuk menampilkan / menyembunyikan isi password.
 * Semua props lain diteruskan ke elemen <input>.
 */
export default function PasswordInput({ style, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <input
        {...props}
        type={visible ? 'text' : 'password'}
        style={{ width: '100%', paddingRight: 44, boxSizing: 'border-box', ...style }}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
        aria-pressed={visible}
        title={visible ? 'Sembunyikan password' : 'Tampilkan password'}
        style={{
          position: 'absolute',
          top: '50%',
          right: 8,
          transform: 'translateY(-50%)',
          background: 'transparent',
          border: 'none',
          padding: 6,
          cursor: 'pointer',
          color: '#64748b',
          fontSize: '1rem',
          lineHeight: 1,
          width: 'auto',
          boxShadow: 'none',
        }}
      >
        <i className={visible ? 'fas fa-eye-slash' : 'fas fa-eye'} />
      </button>
    </div>
  );
}
