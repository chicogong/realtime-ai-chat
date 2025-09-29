"use client";
import { SignedIn, SignedOut, useUser } from '@clerk/nextjs';
import { useEffect } from "react";

const LoadingSpinner = () => (
  <div style={{
    display: 'inline-block',
    width: 20,
    height: 20,
    border: '2px solid rgba(255,255,255,0.3)',
    borderRadius: '50%',
    borderTopColor: 'white',
    animation: 'spin 0.8s linear infinite'
  }}></div>
);

const AuthPrompt = () => (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  }}>
    <div style={{
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: 32,
      padding: 48,
      maxWidth: 440,
      width: '100%',
      boxShadow: '0 25px 80px rgba(0,0,0,0.15)',
      textAlign: 'center'
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        marginBottom: 24,
        fontSize: 32
      }}>
        🔒
      </div>

      <h2 style={{
        fontSize: 28,
        fontWeight: 700,
        color: '#1e293b',
        margin: 0,
        marginBottom: 16
      }}>
        需要登录访问
      </h2>

      <p style={{
        color: '#64748b',
        fontSize: 16,
        marginBottom: 32,
        lineHeight: 1.5
      }}>
        请先登录以使用 AI 同声传译功能
      </p>

      <a
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '16px 32px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: 16,
          fontSize: 16,
          fontWeight: 600,
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 25px rgba(103, 126, 234, 0.3)'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 12px 35px rgba(103, 126, 234, 0.4)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 25px rgba(103, 126, 234, 0.3)';
        }}
      >
        <span>←</span>
        <span>返回登录</span>
      </a>
    </div>
  </div>
);

const LoadingRedirect = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    gap: 16
  }}>
    <LoadingSpinner />
    <div style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>
      正在跳转到同声传译界面...
    </div>

    <style jsx>{`
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default function Interpreter() {
  const { isLoaded, user } = useUser();

  useEffect(() => {
    if (isLoaded && user) {
      // 延迟跳转，提供更好的用户体验
      const timer = setTimeout(() => {
        window.location.href = '/interpreter.html';
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [isLoaded, user]);

  if (!isLoaded) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        gap: 16
      }}>
        <LoadingSpinner />
        <div style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>
          加载中...
        </div>

        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <SignedOut>
        <AuthPrompt />
      </SignedOut>

      <SignedIn>
        <LoadingRedirect />
      </SignedIn>
    </>
  );
}