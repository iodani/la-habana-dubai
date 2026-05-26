import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Aplica a todas las rutas excepto archivos estáticos y api
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
