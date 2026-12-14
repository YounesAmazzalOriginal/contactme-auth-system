import { cookies } from "next/headers";


export default async function Nav() {
  const cookieStore = await cookies();
  const username = cookieStore.get("username")?.value;
  const isLoggedIn = !!username;

  return (
    <nav className="flex justify-between px-10 py-8">
      <a href="/" className="font-bold text-xl">
        Contactme
        <span className="text-primary">.</span>
      </a>

      <ul className="flex items-center gap-10">
        {isLoggedIn ? (
          <>
            <li><a href="">Add contact</a></li>
            <li><a href="">Contacts</a></li>
            <form action="/api/auth/logout" method="POST">
              <button type="submit">
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </form>
            <div className="w-10 h-10 rounded-full text-sm flex justify-center items-center border-black border-1">
              {username.charAt(0).toUpperCase() + username.charAt(1).toUpperCase()}
            </div>
          </>
        ) : (
          <>
            <li><a href="/signup">Signup</a></li>
            <li><a href="/login">Login</a></li>
          </>
        )}
      </ul>
    </nav>
  );
}