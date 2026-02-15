import Button from '@/components/Button';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-[#0a1e5e]">Let's Get Started</h1>
        <Button href="/contact" text="" size="large" />
      </div>
    </div>
  );
}
