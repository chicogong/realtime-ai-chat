"use client";
import { SignIn, SignedIn, SignedOut, UserButton, useUser } from '@clerk/nextjs';

export default function Home() {
  const { isLoaded, user } = useUser();

  if (!isLoaded) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: 18 }}>加载中...</div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        background: 'white',
        borderRadius: 24,
        padding: 40,
        maxWidth: 420,
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎤</div>
          <h1 style={{
            fontSize: 28,
            fontWeight: 600,
            color: '#1a202c',
            margin: 0,
            marginBottom: 8
          }}>
            AI 同声传译
          </h1>
          <p style={{
            color: '#718096',
            fontSize: 14,
            margin: 0
          }}>
            实时语音识别与翻译系统
          </p>
        </div>

        <SignedOut>
          <div style={{
            display: 'flex',
            justifyContent: 'center'
          }}>
            <SignIn
              routing="hash"
              appearance={{
                elements: {
                  rootBox: {
                    width: '100%'
                  },
                  card: {
                    border: 'none',
                    boxShadow: 'none',
                    width: '100%'
                  }
                }
              }}
            />
          </div>
        </SignedOut>

        <SignedIn>
          <div>
            <div style={{
              background: '#f7fafc',
              borderRadius: 12,
              padding: 20,
              marginBottom: 20,
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: 32, marginBottom: 8 }}>👋</div>
                <p style={{
                  color: '#2d3748',
                  fontSize: 16,
                  margin: 0,
                  fontWeight: 500
                }}>
                  欢迎回来
                </p>
                <p style={{
                  color: '#667eea',
                  fontSize: 14,
                  margin: 0,
                  marginTop: 4,
                  wordBreak: 'break-all'
                }}>
                  {user?.primaryEmailAddress?.emailAddress || user?.firstName}
                </p>
              </div>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10"
                  }
                }}
              />
            </div>

            <a href="/interpreter" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '14px 20px',
              background: '#667eea',
              color: 'white',
              textDecoration: 'none',
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 12,
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#5a67d8';
            }}
            onMouseOut={(e) => {
              e.target.style.background = '#667eea';
            }}>
              <span>🎤</span>
              <span>进入同声传译</span>
            </a>
          </div>
        </SignedIn>
      </div>
    </div>
  );
}