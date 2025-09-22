"use client";
import { useAuth } from "../layout";
import { useEffect } from "react";

export default function Interpreter() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      // 如果已登录，重定向到静态HTML页面
      window.location.href = '/interpreter.html';
    }
  }, [user, loading]);

  if (loading) return <div style={{ padding: 50 }}>Loading...</div>;

  if (!user) {
    return (
      <div style={{ padding: 50, textAlign: 'center' }}>
        <h2>请先登录</h2>
        <a href="/" style={{ color: '#667eea' }}>返回首页登录</a>
      </div>
    );
  }

  return null;
}