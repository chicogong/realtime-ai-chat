"use client";
import { useState } from "react";
import { useAuth } from "./layout";

export default function Home() {
  const { user, loading, signInWithEmail, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || isLoading) return;
    setIsLoading(true);
    const { error } = await signInWithEmail(email);
    setIsLoading(false);
    if (!error) setSent(true);
  };

  if (loading) {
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

        {!user ? (
          sent ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: 12,
                padding: 20,
                marginBottom: 20
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>📧</div>
                <p style={{
                  color: '#065f46',
                  fontSize: 16,
                  fontWeight: 500,
                  margin: 0,
                  marginBottom: 8
                }}>
                  邮件已发送！
                </p>
                <p style={{
                  color: '#047857',
                  fontSize: 14,
                  margin: 0,
                  wordBreak: 'break-all'
                }}>
                  {email}
                </p>
                <p style={{
                  color: '#6b7280',
                  fontSize: 13,
                  marginTop: 12,
                  margin: 0
                }}>
                  请查收邮件并点击链接登录
                </p>
              </div>
              <button
                onClick={() => { setSent(false); setEmail(""); }}
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#f7f7ff';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'white';
                }}
              >
                重新发送
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: 20 }}>
                <label style={{
                  display: 'block',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#4a5568',
                  marginBottom: 8
                }}>
                  邮箱地址
                </label>
                <input
                  type="email"
                  placeholder="请输入您的邮箱"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    fontSize: 15,
                    border: '2px solid #e2e8f0',
                    borderRadius: 12,
                    outline: 'none',
                    transition: 'border-color 0.2s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                  }}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  background: isLoading ? '#9ca3af' : '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: 12,
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
                onMouseOver={(e) => {
                  if (!isLoading) e.target.style.background = '#5a67d8';
                }}
                onMouseOut={(e) => {
                  if (!isLoading) e.target.style.background = '#667eea';
                }}
              >
                {isLoading ? (
                  <>
                    <span style={{
                      display: 'inline-block',
                      width: 16,
                      height: 16,
                      border: '2px solid #ffffff30',
                      borderTopColor: 'white',
                      borderRadius: '50%',
                      animation: 'spin 0.6s linear infinite'
                    }}></span>
                    发送中...
                  </>
                ) : (
                  <>📧 发送登录链接</>
                )}
              </button>
              <p style={{
                textAlign: 'center',
                color: '#718096',
                fontSize: 13,
                marginTop: 20,
                lineHeight: 1.5
              }}>
                无需密码，我们将发送一个安全的<br/>
                登录链接到您的邮箱
              </p>
            </form>
          )
        ) : (
          <div>
            <div style={{
              background: '#f7fafc',
              borderRadius: 12,
              padding: 20,
              marginBottom: 20,
              textAlign: 'center'
            }}>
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
                {user.email}
              </p>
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

            <button
              onClick={signOut}
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#f7f7ff';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'white';
              }}
            >
              退出登录
            </button>
          </div>
        )}

        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}