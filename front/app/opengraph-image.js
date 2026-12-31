import { ImageResponse } from 'next/og';

export const alt = 'نادي الزمالك الرياضي — مدرسة الفن والهندسة | Zamalek SC';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #F4F5F8 65%, #FFE4E6 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 80px',
          position: 'relative',
          color: '#0B0C10',
        }}
      >
        {/* Twin Zamalek Red Stripes */}
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 0,
            right: 0,
            height: 28,
            background: '#E31B23',
            opacity: 0.92,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 278,
            left: 0,
            right: 0,
            height: 28,
            background: '#E31B23',
            opacity: 0.92,
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: '#0B0C10',
              color: '#FFFFFF',
              padding: '12px 26px',
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            <span>EST. 1911 • CAIRO, EGYPT</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#E31B23', letterSpacing: 4 }}>
            ZAMALEK SC
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            background: 'rgba(255,255,255,0.94)',
            padding: '36px 44px',
            borderRadius: 32,
            border: '2px solid #E4E5EC',
            zIndex: 2,
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: '#0B0C10', lineHeight: 1.05 }}>
            ZAMALEK SPORTING CLUB
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#525560' }}>
            The Pride of Art & Engineering • Official Digital Home
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
