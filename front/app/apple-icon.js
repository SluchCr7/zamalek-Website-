import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          borderRadius: 36,
          border: '8px solid #E31B23',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 66,
            left: 0,
            right: 0,
            height: 16,
            background: '#E31B23',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 98,
            left: 0,
            right: 0,
            height: 16,
            background: '#E31B23',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.92)',
            padding: '10px 18px',
            borderRadius: 18,
            border: '2px solid #0B0C10',
          }}
        >
          <span style={{ fontSize: 34, fontWeight: 900, color: '#0B0C10', letterSpacing: -1 }}>
            ZSC
          </span>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#E31B23', letterSpacing: 2 }}>
            1911
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
