import AuthProvider from "../components/AuthProvider";

export const metadata = {
  title: "AI 实时聊天系统",
  description: "基于 Supabase 和 OpenAI 的实时 AI 聊天应用",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body style={{ fontFamily: "sans-serif", margin: 0, padding: 0 }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}