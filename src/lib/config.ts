export const baseUrl =
  process.env.BASE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://hytalemodding.dev"
    : "http://localhost:3000"); 