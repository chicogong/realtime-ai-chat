"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../components/AuthProvider";
import Link from "next/link";

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        加载中...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>用户中心</h1>
      <div style={{
        background: "#f5f5f5",
        padding: "20px",
        borderRadius: "8px",
        marginTop: "20px"
      }}>
        <h2>用户信息</h2>
        <p><strong>用户 ID:</strong> {user.id}</p>
        <p><strong>邮箱:</strong> {user.email}</p>
        <p><strong>注册时间:</strong> {new Date(user.created_at).toLocaleString()}</p>
        <p><strong>最后登录:</strong> {new Date(user.last_sign_in_at || user.created_at).toLocaleString()}</p>
      </div>

      <div style={{ marginTop: "30px", display: "flex", gap: "20px" }}>
        <Link href="/chat" style={{
          background: "#007bff",
          color: "#fff",
          padding: "12px 24px",
          borderRadius: "6px",
          textDecoration: "none",
          display: "inline-block"
        }}>
          开始聊天
        </Link>

        <Link href="/" style={{
          background: "#28a745",
          color: "#fff",
          padding: "12px 24px",
          borderRadius: "6px",
          textDecoration: "none",
          display: "inline-block"
        }}>
          返回首页
        </Link>

        <button
          onClick={signOut}
          style={{
            background: "#dc3545",
            color: "#fff",
            padding: "12px 24px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}
        >
          退出登录
        </button>
      </div>
    </main>
  );
}