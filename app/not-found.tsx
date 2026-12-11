import Link from 'next/link';

export default function NotFound() {
  return <main className="min-h-screen grid place-items-center bg-[#f7f4ec] px-6 text-center"><div><p className="eyebrow">404</p><h1 className="editorial-title">Aradığınız sayfa bulunamadı.</h1><Link className="text-link justify-center" href="/">Ana sayfaya dönün</Link></div></main>;
}
