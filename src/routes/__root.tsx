import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { asset } from "@/lib/asset";
import appCss from "../styles.css?url";

const APP_NAME = "Adorno Thinks and Thanks";

export const Route = createRootRoute({
  head: () => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : import.meta.env.BASE_URL === "/adorno/"
          ? "https://boavistaludwig.github.io"
          : "https://adorno.thinks";
    const ogImage = `${origin}${asset("og.jpg")}`;
    const xBanner = `${origin}${asset("x-banner.jpg")}`;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: APP_NAME },
        {
          name: "description",
          content:
            "One focus: the migration crisis. Productize deportation and remigration, invent a work visa and a second-class citizenship, punish the waste and the releases.",
        },
        { name: "theme-color", content: "#f4f0e6" },
        { property: "og:title", content: APP_NAME },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "x:game:image", content: xBanner },
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: asset("/favicon.svg") },
        { rel: "stylesheet", href: appCss },
        { rel: "manifest", href: "/__grok/manifest.webmanifest" },
        { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,560;6..72,650&family=Outfit:wght@400;500;600&display=swap",
        },
      ],
    };
  },
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
