import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { StudioMotion } from "../components/site/StudioMotion";
import { SiteHeader } from "../components/site/SiteHeader";
import { BottomNav } from "../components/site/BottomNav";
import { SiteFooter } from "../components/site/SiteFooter";
import { WhatsAppFab } from "../components/WhatsAppFab";
import { DEFAULT_WHATSAPP_TEXT } from "../lib/whatsapp";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Nu am găsit pagina</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Adresa s-a schimbat sau pagina nu mai există.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Înapoi acasă
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Pagina nu s-a încărcat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Încearcă din nou sau revino la pagina principală.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Încearcă din nou
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Înapoi acasă
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#08090e" },
      { title: "DIGITAL FLOW | Web Design & Marketing" },
      {
        name: "description",
        content: "DIGITAL FLOW - website-uri moderne și servicii de promovare pentru afaceri.",
      },
      { name: "author", content: "DIGITAL FLOW" },
      { property: "og:site_name", content: "DIGITAL FLOW" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:title", content: "DIGITAL FLOW | Web Design & Marketing" },
      {
        property: "og:description",
        content: "DIGITAL FLOW - website-uri moderne și servicii de promovare pentru afaceri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      {
        rel: "preload",
        as: "font",
        href: "/fonts/dm-sans-latin-wght-normal.woff2",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        href: "/fonts/dm-sans-latin-ext-wght-normal.woff2",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteChrome>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SiteChrome>
    </QueryClientProvider>
  );
}

/** DIGITAL FLOW header, bottom bar and footer; demo sites bring their own and keep only WhatsApp. */
function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const preview = useRouterState({ select: (s) => s.location.searchStr === "?preview=mobile" });
  const demo = /^\/demo\/(noir|aurelia|vero|barber|origin|atlas)/.exec(pathname)?.[1];

  if (demo) {
    const name = demo.toUpperCase();
    const demoFont: string | undefined = (
      {
        noir: "Michroma&family=Sora:wght@300;400;500;600",
        aurelia: "Bodoni+Moda:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500;600",
        vero: "Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Karla:wght@400;500;600;700",
      } as Record<string, string>
    )[demo];
    return (
      <>
        {demoFont && (
          <link
            rel="stylesheet"
            href={"https://fonts.googleapis.com/css2?family=" + demoFont + "&display=swap"}
          />
        )}
        {children}
        {!preview && (
          <>
            <Link
              to="/portofoliu"
              aria-label="Înapoi la portofoliul DIGITAL FLOW"
              className="fixed bottom-4 left-4 z-[70] inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4169FF] bg-[#08090e] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] shadow-lg transition-colors hover:bg-[#20232A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4169FF]"
              style={{
                marginBottom:
                  demo === "vero"
                    ? "calc(64px + env(safe-area-inset-bottom, 0px))"
                    : "env(safe-area-inset-bottom, 0px)",
              }}
            >
              <span aria-hidden="true">←</span> Înapoi la DIGITAL FLOW
            </Link>
            <WhatsAppFab
              aboveNav={demo === "vero"}
              text={`Bună! Am văzut demo-ul ${name} pe site-ul DIGITAL FLOW și aș vrea un website asemănător.`}
            />
          </>
        )}
      </>
    );
  }

  return (
    <div className="df-studio flex min-h-dvh flex-col bg-background font-sans text-foreground">
      <a
        href="#continut"
        className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Sari la conținut
      </a>
      <SiteHeader />
      <StudioMotion />
      <main id="continut" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <BottomNav />
      {pathname !== "/contact" && <WhatsAppFab aboveNav text={DEFAULT_WHATSAPP_TEXT} />}
    </div>
  );
}
