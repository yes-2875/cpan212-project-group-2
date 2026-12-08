import RegisterForm from '@/components/RegisterForm';
import { safeNextPath } from '@/lib/next-path';
import { Suspense } from 'react';

export const metadata = {
  title: 'Create an account',
};

export default function RegisterPage({ searchParams }) {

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
    <RegisterForm next={next} />
  );
}