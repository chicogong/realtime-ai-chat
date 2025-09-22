"use client";
import { useState } from "react";
import { useAuth } from "../components/AuthProvider";
import Link from "next/link";

export default function Home() {
  const { user, loading, signInWithEmail, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    const { error } = await signInWithEmail(email);

    if (!error) {
      setEmailSent(true);
    } else {
      alert("发送验证邮件失败: " + error.message);
    }
    setIsSubmitting(false);
  };

  if (loading) {
    return (
      <main style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div>加载中...</div>
      </main>
    );
  }

  return (
    <main style={{
      maxWidth: "600px",
      margin: "80px auto",
      padding: "0 20px",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>AI 智能聊天助手</h1>
      <p style={{ color: "#666", marginBottom: "40px", fontSize: "18px" }}>
        基于 GPT 的实时对话系统
      </p>

      {!user ? (
        <div style={{
          background: "#f9f9f9",
          borderRadius: "12px",
          padding: "40px",
          marginTop: "40px"
        }}>
          {!emailSent ? (
            <>
              <p style={{ fontSize: "20px", marginBottom: "24px" }}>👋 开始您的 AI 之旅</p>
              <form onSubmit={handleSignIn} style={{ marginBottom: "20px" }}>
                <input
                  type="email"
                  placeholder="输入您的邮箱"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "16px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    marginBottom: "16px",
                    boxSizing: "border-box"
                  }}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    background: isSubmitting ? "#ccc" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "#fff",
                    padding: "14px 32px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    fontSize: "16px",
                    fontWeight: "500",
                    width: "100%",
                    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)"
                  }}
                >
                  {isSubmitting ? "发送中..." : "发送登录链接"}
                </button>
              </form>
              <p style={{ marginTop: "20px", color: "#999", fontSize: "14px" }}>
                ✨ 输入邮箱后，我们会发送一个登录链接到您的邮箱
              </p>
            </>
          ) : (
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#4CAF50", marginBottom: "16px" }}>
                ✅ 验证邮件已发送！
              </h3>
              <p style={{ marginBottom: "20px", color: "#666" }}>
                请检查您的邮箱 <strong>{email}</strong>
              </p>
              <p style={{ fontSize: "14px", color: "#999", marginBottom: "20px" }}>
                点击邮件中的链接即可登录（可能在垃圾邮件中）
              </p>
              <button
                onClick={() => {
                  setEmailSent(false);
                  setEmail("");
                }}
                style={{
                  background: "#fff",
                  color: "#666",
                  padding: "10px 20px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                重新发送
              </button>
            </div>
          )}
        </div>
      ) : (
        <div style={{
          background: "#f0f9ff",
          borderRadius: "12px",
          padding: "30px",
          marginTop: "40px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "24px"
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: "bold"
            }}>
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: "18px" }}>欢迎回来，{user.email}！</span>
          </div>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "20px" }}>
            <Link href="/chat" style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              padding: "12px 28px",
              textDecoration: "none",
              borderRadius: "8px",
              display: "inline-block",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)"
            }}>
              🤖 开始聊天
            </Link>

            <Link href="/dashboard" style={{
              background: "#fff",
              color: "#333",
              padding: "12px 28px",
              textDecoration: "none",
              borderRadius: "8px",
              display: "inline-block",
              fontSize: "16px",
              border: "2px solid #e5e5e5"
            }}>
              📊 用户中心
            </Link>
          </div>

          <button
            onClick={signOut}
            style={{
              background: "transparent",
              color: "#999",
              padding: "8px 16px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            退出登录
          </button>
        </div>
      )}

      {user && (
        <div style={{
          marginTop: "40px",
          padding: "20px",
          background: "#f9f9f9",
          borderRadius: "8px"
        }}>
          <h3 style={{ marginBottom: "16px" }}>功能特性</h3>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            textAlign: "left"
          }}>
            <div>✅ 实时 AI 对话</div>
            <div>✅ 流式响应输出</div>
            <div>✅ 上下文记忆</div>
            <div>✅ 安全认证保护</div>
          </div>
        </div>
      )}
    </main>
  );
}