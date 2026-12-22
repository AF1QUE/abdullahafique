import { ImageResponse } from 'next/og'
import { site } from '../site'

export function GET(request: Request) {
  const title = new URL(request.url).searchParams.get('title') || site.name

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          padding: 88,
          backgroundColor: '#fafafa',
          color: '#171717',
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>{title}</div>
        {title !== site.name && (
          <div style={{ marginTop: 28, fontSize: 32, color: '#525252' }}>{site.name}</div>
        )}
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
