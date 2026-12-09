import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/router";
import { findMenuItemByHref } from "@/components/menu/menuItems";
import { MenuPage } from "@/components/menu/MenuPage";
import { loadInitial } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const activeMenuItem = findMenuItemByHref(router.pathname);

  useEffect(() => {
    dispatch(loadInitial());
  }, [dispatch]);

  if (activeMenuItem) {
    return (
      <MenuPage activeItem={activeMenuItem} pageKey={router.pathname}>
        {children}
      </MenuPage>
    );
  }

  return <>{children}</>;
}
