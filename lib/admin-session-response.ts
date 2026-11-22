export function isAdminSessionExpired(response: Pick<Response, "status" | "redirected" | "url">): boolean {
  if (response.status === 401) return true;
  if (!response.redirected) return false;
  try {
    const pathname = new URL(response.url).pathname.replace(/\/+$/, "");
    return pathname === "/login" || pathname === "/admin/login";
  } catch {
    return false;
  }
}
