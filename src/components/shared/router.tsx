'use client';

import NextLink from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {useCallback, type ComponentProps} from 'react';

type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & {
  to: string;
  params?: Record<string, string>;
  search?: Record<string, string | number | boolean | undefined>;
};

function target(to: string, params?: LinkProps['params'], search?: LinkProps['search']) {
  let pathname = to;
  for (const [key, value] of Object.entries(params ?? {})) pathname = pathname.replace(`$${key}`, encodeURIComponent(value));
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(search ?? {})) if (value !== undefined) query.set(key, String(value));
  return `${pathname}${query.size ? `?${query}` : ''}`;
}

export function Link({to, params, search, ...props}: LinkProps) {
  return <NextLink href={target(to, params, search)} {...props}/>;
}

export function useNavigate() {
  const router = useRouter();
  return useCallback(({to, params, search}: Pick<LinkProps, 'to' | 'params' | 'search'>) => router.push(target(to, params, search)), [router]);
}

export function useLocation<T = string>(options?: {select?: (location: {pathname: string}) => T}) {
  const pathname = usePathname();
  return options?.select ? options.select({pathname}) : ({pathname} as T);
}
