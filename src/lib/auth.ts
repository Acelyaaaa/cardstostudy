import { auth, currentUser } from "@clerk/nextjs/server";
import { createUser, getUserByClerkId } from "@/lib/db";


const OWNER_EMAILS = (process.env.OWNER_EMAILS ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

function withOwnerPlan<T extends { email?: string | null }>(user: T): T {
  if (user.email && OWNER_EMAILS.includes(user.email.toLowerCase())) {
    return { ...user, subscription_tier: "premium" };
  }
  return user;
}

export async function getOrCreateUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const existing = await getUserByClerkId(userId);
  if (existing) return withOwnerPlan(existing);

  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses?.[0]?.emailAddress ??
    "";
  const name =
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
    "Student";

  return withOwnerPlan(await createUser(userId, email, name));
}