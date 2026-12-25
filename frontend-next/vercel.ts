// vercel.ts
import { routes, type VercelConfig } from "@vercel/config/v1"

const backend = process.env.NEXT_PUBLIC_API_URL
if (!backend) throw new Error("NEXT_PUBLIC_API_URL is not set")

export const config: VercelConfig = {
  rewrites: [routes.rewrite("/backend/:path*", `${backend}/:path*`)],
}
