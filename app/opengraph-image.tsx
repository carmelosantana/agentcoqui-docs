import { ImageResponse } from 'next/og'

// Drawn once, at build time, to match the homepage's og.png.
export const dynamic = 'force-static'
export const alt = 'Coqui Docs'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#f9f9f3',
          color: '#181b23',
        }}
      >
        <div style={{ display: 'flex', color: '#253fce', fontSize: '44px' }}>Coqui Docs</div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: '84px',
            lineHeight: 1.08,
            letterSpacing: '-0.04em',
          }}
        >
          <span>Install it, run it,</span>
          <span style={{ color: '#253fce' }}>extend it in PHP.</span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '22px',
            padding: '28px 36px',
            borderRadius: '8px',
            background: '#191d2c',
            color: '#fafbff',
            fontSize: '32px',
          }}
        >
          <span style={{ color: '#a9bbff' }}>$</span>
          <span>curl -fsSL https://agentcoqui.com/install | bash</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
