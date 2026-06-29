import { Suspense } from 'react';
import { LoginForm } from './LoginForm';

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-background px-4 py-12" />}>
      <LoginForm />
    </Suspense>
  );
}
