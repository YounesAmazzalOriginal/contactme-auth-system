import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const username = cookieStore.get("username")?.value;
  const isLoggedIn = !!username;

  return (
    <main>
      <h1 className="px-10 py-2 font-bold text-3xl">
        {isLoggedIn ? "Welcome " + username.charAt(0).toUpperCase() + username.slice(1) : "Welcome Guest"}
      </h1>
    </main>
  );
}