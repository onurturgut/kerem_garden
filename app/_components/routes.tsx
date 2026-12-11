'use client';

import {useParams, useSearchParams} from 'next/navigation';
import {Suspense} from 'react';
import {AdminPage, LoginPage} from '@/components/admin/pages';
import {HomePage, PublicPage} from '@/components/public/pages';

export function HomeRoute() { return <HomePage/>; }
export function PublicRoute({page}: {page: string}) { return <PublicPage page={page}/>; }
export function PublicDetailRoute({page}: {page: string}) { const params=useParams<{slug: string}>(); return <PublicPage page={page} slug={params.slug}/>; }
export function LoginRoute() { return <LoginPage/>; }
function AdminRouteContent({page}: {page: string}) { const params=useParams<{id?: string}>(); const search=useSearchParams(); return <AdminPage page={page} id={params.id} date={search.get('date') ?? undefined} request={search.get('request') ?? undefined}/>; }
export function AdminRoute({page}: {page: string}) { return <Suspense fallback={<div className="admin-shell"><div className="empty-state">Yönetim paneli hazırlanıyor…</div></div>}><AdminRouteContent page={page}/></Suspense>; }
