import GithubSignIn from '@/component/ui/auth/Github-sign-in'
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import React from 'react'

const page = async() => {
    const session = await auth();
      if (session) redirect("/");
      
  return (
    <div>
      <h1>Sign In</h1>
      <GithubSignIn />
    </div>
  )
}

export default page