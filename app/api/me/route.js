import { auth, currentUser } from "@clerk/nextjs/server";

export async function GET() {
  const { userId } = await auth();

  // 未登录返回 401
  if (!userId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const user = await currentUser();

  // 返回用户信息
  return Response.json({
    userId,
    email: user?.emailAddresses?.[0]?.emailAddress || null,
    firstName: user?.firstName,
    lastName: user?.lastName,
    createdAt: user?.createdAt
  });
}