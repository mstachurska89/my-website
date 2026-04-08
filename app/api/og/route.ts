import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
    return new ImageResponse(
          (
                  <div
                    style={{
                                background: 'linear-gradient(135deg, #550b14 0%, #1c1210 100%)',
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '40px',
                                fontFamily: 'system-ui, -apple-system, sans-serif',
                              }}
                  >
                    <div style={{ fontSize: '180px', fontWeight: '700', color: '#f8f8f7', letterSpacing: '20px', marginBottom: '40px' }}>
                      MS
                    </div>
                    <div style={{ fontSize: '48px', fontWeight: '600', color: '#cbc0b2', textAlign: 'center', marginBottom: '20px' }}>
                      AI Governance Delivery Lead
                    </div>
                    <div style={{ fontSize: '32px', fontWeight: '400', color: '#7e6961', textAlign: 'center' }}>
                      EU AI Act compliance · Start-up speed
                    </div>
                  </div>
                ),
          { width: 1200, height: 630 }
        );
  }
