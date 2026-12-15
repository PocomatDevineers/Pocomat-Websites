"use client";

import NextLink from "next/link";
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from "next/navigation";
import {
  useCallback,
  useEffect,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

type To = string | { pathname?: string; search?: string; hash?: string };

function resolveTo(to: To): string {
  if (typeof to === "string") return to;
  return `${to.pathname || ""}${to.search || ""}${to.hash || ""}` || "/";
}

export interface LinkProps
  extends Omit<ComponentPropsWithoutRef<typeof NextLink>, "href"> {
  to: To;
  replace?: boolean;
  children?: ReactNode;
}

export function Link({ to, replace, ...rest }: LinkProps) {
  return <NextLink href={resolveTo(to)} replace={replace} {...rest} />;
}

export function useLocation() {
  const pathname = usePathname() || "/";
  const params = useNextSearchParams();
  const qs = params?.toString() || "";
  return {
    pathname,
    search: qs ? `?${qs}` : "",
    hash: "",
    state: null,
    key: "default",
  };
}

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to: To | number, options?: { replace?: boolean }) => {
      if (typeof to === "number") {
        if (to < 0) router.back();
        else router.forward();
        return;
      }
      const href = resolveTo(to);
      if (options?.replace) router.replace(href);
      else router.push(href);
    },
    [router],
  );
}

export function useSearchParams() {
  const params = useNextSearchParams();
  const pathname = usePathname() || "/";
  const router = useRouter();

  const setSearchParams = useCallback(
    (
      next:
        | URLSearchParams
        | Record<string, string>
        | ((prev: URLSearchParams) => URLSearchParams),
      options?: { replace?: boolean },
    ) => {
      const current = new URLSearchParams(params?.toString() || "");
      const resolved =
        typeof next === "function"
          ? next(current)
          : next instanceof URLSearchParams
            ? next
            : new URLSearchParams(next);
      const qs = resolved.toString();
      const target = qs ? `${pathname}?${qs}` : pathname;
      if (options?.replace) router.replace(target);
      else router.push(target);
    },
    [params, pathname, router],
  );

  return [params, setSearchParams] as const;
}

export function useParams<
  T extends Record<string, string | string[]> = Record<string, string>,
>() {
  return useNextParams() as T;
}

export function Navigate({
  to,
  replace = true,
}: {
  to: To;
  replace?: boolean;
}) {
  const router = useRouter();
  const href = resolveTo(to);
  useEffect(() => {
    if (replace) router.replace(href);
    else router.push(href);
  }, [href, replace, router]);
  return null;
}
