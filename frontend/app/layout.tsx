import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Multi-Agent Marketing Brain | AI Creative Director',
  description: 'Production-grade Multi-Agent Marketing Studio powered by LangGraph, RAG Vector Search & Quality Evaluation Matrix.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#080B10] text-slate-100 min-h-screen antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
