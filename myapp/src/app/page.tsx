import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import Login from '../components/Login';
import Logout from "@/components/Logout";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    return (
      <div>
        <h2>Your name is {session.user?.name}</h2>
        <div><Logout/></div>
      </div>
    );
  }

  return (
    <div>
      <Login />
    </div>
  );
}
