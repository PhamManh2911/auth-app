export function isSafeRelativePath(path: string) {
  return (
    path.startsWith("/") && !path.startsWith("//") && !path.includes("http")
  );
}
