import React from 'react';
import { SignUp } from '@clerk/react';

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-[80vh] py-10">
      <SignUp path="/sign-up" signInUrl="/sign-in" />
    </div>
  );
}
