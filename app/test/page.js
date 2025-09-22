"use client";
import { useEffect, useState } from "react";

export default function TestPage() {
  const [clerkStatus, setClerkStatus] = useState("检查中...");
  const [envVars, setEnvVars] = useState({});

  useEffect(() => {
    // 检查 Clerk 是否加载
    if (window.Clerk) {
      setClerkStatus("✅ Clerk 已加载");
    } else {
      setClerkStatus("❌ Clerk 未加载");
    }

    // 检查环境变量
    setEnvVars({
      publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?
        "✅ 已设置" : "❌ 未设置",
      signInUrl: process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "未设置",
      signUpUrl: process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "未设置",
    });
  }, []);

  return (
    <main style={{ padding: "24px", fontFamily: "monospace" }}>
      <h1>Clerk 诊断页面</h1>

      <div style={{ background: "#f5f5f5", padding: "16px", marginTop: "20px", borderRadius: "8px" }}>
        <h3>1. Clerk 加载状态</h3>
        <p>{clerkStatus}</p>
      </div>

      <div style={{ background: "#f5f5f5", padding: "16px", marginTop: "20px", borderRadius: "8px" }}>
        <h3>2. 环境变量</h3>
        <p>Publishable Key: {envVars.publishableKey}</p>
        <p>Sign In URL: {envVars.signInUrl}</p>
        <p>Sign Up URL: {envVars.signUpUrl}</p>
      </div>

      <div style={{ background: "#f5f5f5", padding: "16px", marginTop: "20px", borderRadius: "8px" }}>
        <h3>3. 当前 URL</h3>
        <p>{typeof window !== 'undefined' ? window.location.href : 'N/A'}</p>
      </div>

      <div style={{ background: "#ffe", padding: "16px", marginTop: "20px", borderRadius: "8px", border: "1px solid #dd0" }}>
        <h3>📋 Clerk Dashboard 设置检查清单</h3>
        <ol>
          <li>登录 Clerk Dashboard: https://dashboard.clerk.com</li>
          <li>进入 <strong>Configure → Domains</strong></li>
          <li>确保包含 localhost:3000</li>
          <li>进入 <strong>Configure → Email, Phone, Username</strong></li>
          <li>确保 Email address 已启用</li>
          <li>选择 Email verification code 或 link</li>
          <li>确保使用开发密钥 (pk_test_ 和 sk_test_)</li>
        </ol>
      </div>

      <div style={{ marginTop: "30px" }}>
        <a href="/" style={{ color: "blue" }}>← 返回首页</a>
      </div>
    </main>
  );
}