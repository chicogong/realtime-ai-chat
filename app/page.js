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
      padding: 20,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* 背景装饰元素 */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        animation: 'float 20s linear infinite',
        pointerEvents: 'none'
      }}></div>

      <div style={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: 32,
        padding: 48,
        maxWidth: 440,
        width: '100%',
        boxShadow: '0 25px 80px rgba(0,0,0,0.15), 0 0 1px rgba(255,255,255,0.5) inset',
        border: '1px solid rgba(255,255,255,0.2)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            marginBottom: 20,
            fontSize: 32,
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            🎤
          </div>

          <h1 style={{
            fontSize: 32,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            marginBottom: 12,
            letterSpacing: '-0.5px'
          }}>
            AI 同声传译
          </h1>

          <p style={{
            color: '#64748b',
            fontSize: 16,
            margin: 0,
            fontWeight: 400,
            lineHeight: 1.5
          }}>
            支持多语言的实时语音识别与翻译
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            marginTop: 16,
            fontSize: 12,
            color: '#94a3b8'
          }}>
            <span style={{
              padding: '4px 12px',
              background: 'rgba(103, 126, 234, 0.1)',
              borderRadius: '20px',
              fontWeight: 500
            }}>
              🌐 多语言支持
            </span>
            <span style={{
              padding: '4px 12px',
              background: 'rgba(103, 126, 234, 0.1)',
              borderRadius: '20px',
              fontWeight: 500
            }}>
              ⚡ 实时处理
            </span>
          </div>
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
              background: 'linear-gradient(135deg, rgba(103, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
              border: '1px solid rgba(103, 126, 234, 0.1)',
              borderRadius: 20,
              padding: 24,
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 16
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(103, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                fontSize: 24
              }}>
                👋
              </div>
              <div style={{ flex: 1 }}>
                <p style={{
                  color: '#1e293b',
                  fontSize: 18,
                  margin: 0,
                  fontWeight: 600,
                  marginBottom: 4
                }}>
                  欢迎回来！
                </p>
                <p style={{
                  color: '#667eea',
                  fontSize: 14,
                  margin: 0,
                  fontWeight: 500,
                  opacity: 0.8
                }}>
                  {user?.primaryEmailAddress?.emailAddress || user?.firstName || '用户'}
                </p>
              </div>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-12 h-12 border-2 border-white shadow-lg"
                  }
                }}
              />
            </div>

            <a href="/interpreter" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              padding: '16px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: 16,
              fontSize: 18,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(103, 126, 234, 0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 35px rgba(103, 126, 234, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 25px rgba(103, 126, 234, 0.3)';
            }}>
              <span style={{ fontSize: 20 }}>🎤</span>
              <span>开始使用 AI 同声传译</span>
            </a>
          </div>
        </SignedIn>

        {/* 添加CSS动画 */}
        <style jsx>{`
          @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-10px) rotate(120deg); }
            66% { transform: translateY(5px) rotate(240deg); }
            100% { transform: translateY(0px) rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(103, 126, 234, 0.3); }
            50% { transform: scale(1.05); box-shadow: 0 0 30px rgba(103, 126, 234, 0.5); }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}