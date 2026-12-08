import LoginForm from '@/components/LoginForm';
import { safeNextPath } from '@/lib/next-path';
import { Suspense } from 'react';

export const metadata = {
  title: 'Log in',
};

// A Server Component reads ?next= from the URL and passes it to the form.
export default function LoginPage({ searchParams }) {

  return (
    <>
      <h1>Create an account</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Content searchParams={searchParams} />
      </Suspense>
    </>
  );
}
  
async function Content({ searchParams }) {
  const query = await searchParams;
  const next = safeNextPath(query.next);
  
  return (
    <LoginForm next={next} />
  );
}