import SubmitButton from "@/component/SubmitButton";
import { signIn } from "@/lib/auth";

const GithubSignIn = () => {
   ;
  return (
    <form onSubmit={async () => {
    "use server";
    await signIn("github");
  }}>
      <SubmitButton className="bg-black text-white px-4 py-2 rounded">
        Sign in with GitHub
      </SubmitButton>
    </form>
  );
};

export default GithubSignIn;
