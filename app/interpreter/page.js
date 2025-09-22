"use client";
import { SignedIn, SignedOut, useUser } from '@clerk/nextjs';
import { useEffect } from "react";

export default function Interpreter() {
  const { isLoaded, user } = useUser();

  useEffect(() => {
    if (isLoaded && user) {
      // 如果已登录，重定向到静态HTML页面
      window.location.href = '/interpreter.html';
    }
  }, [isLoaded, user]);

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
    <>
      <SignedOut>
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
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
            <h2 style={{
              fontSize: 24,
              fontWeight: 600,
              color: '#1a202c',
              margin: 0,
              marginBottom: 12
            }}>
              需要登录
            </h2>
            <p style={{
              color: '#718096',
              fontSize: 14,
              marginBottom: 24
            }}>
              请先登录以使用 AI 同声传译功能
            </p>
            <a
              href="/"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: '#667eea',
                color: 'white',
                textDecoration: 'none',
                borderRadius: 12,
                fontSize: 16,
                fontWeight: 600,
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#5a67d8';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#667eea';
              }}
            >
              返回登录
            </a>
          </div>
        </div>
      </SignedOut>

      <SignedIn>
        {/* 用户已登录，会自动跳转到 interpreter.html */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}>
          <div style={{ color: 'white', fontSize: 18 }}>正在跳转到传译界面...</div>
        </div>
      </SignedIn>
    </>
  );
}