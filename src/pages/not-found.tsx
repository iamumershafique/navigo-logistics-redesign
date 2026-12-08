import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="ink grid-lines relative grid min-h-[100dvh] place-items-center px-6 text-center">
      <div>
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3EFE6]/50">Error 404 · Wrong turn</div>
        <h1 className="mt-6 text-[28vw] font-semibold leading-[0.8] tracking-[-0.06em] sm:text-[14rem]">4<span className="font-serif font-normal italic text-primary">0</span>4</h1>
        <p className="mx-auto mt-6 max-w-sm text-[#F3EFE6]/65">This address isn't on any of our routes. Let's get you back to the depot.</p>
        <Link href="/" data-testid="link-404-home" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 font-medium text-white"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </main>
  );
}
