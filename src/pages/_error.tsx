import React from 'react';
import Head from 'next/head';

interface ErrorProps {
  statusCode?: number;
}

// Minimal, server-safe error page for pages-dir error fallback used during export.
export default function ErrorPage({ statusCode }: ErrorProps) {
  const code = statusCode ?? 500;
  return (
    <>
      <Head>
        <title>Error</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>
      <main className="min-h-screen flex items-center justify-center font-sans">
        <div className="text-center">
          <h1 className="text-4xl m-0">An error occurred</h1>
          <p className="mt-2">Status code: {code}</p>
          <p>If you keep seeing this, contact the site owner.</p>
        </div>
      </main>
    </>
  );
}
