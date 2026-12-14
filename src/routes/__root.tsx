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

import appCss from "../styles.css?url";
import { LanguageProvider, useLanguage } from "@/components/site/language";
import { text } from "@/lib/site-data";
import { Shell } from "@/components/site/shell";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const { lang } = useLanguage();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {text(lang, "Страница не найдена", "Page not found", "Sahifa topilmadi")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {text(
            lang,
            "Эта страница не существует или была перемещена.",
            "The page you're looking for doesn't exist or has been moved.",
            "Bu sahifa mavjud emas yoki boshqa joyga koʻchirilgan.",
          )}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {text(lang, "На главную", "Go home", "Bosh sahifaga")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const { lang } = useLanguage();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {text(
            lang,
            "Не удалось загрузить страницу",
            "This page didn't load",
            "Sahifa yuklanmadi",
          )}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {text(
            lang,
            "Произошла ошибка. Попробуйте ещё раз или вернитесь на главную.",
            "Something went wrong on our end. You can try refreshing or head back home.",
            "Xatolik yuz berdi. Qayta urinib koʻring yoki bosh sahifaga qayting.",
          )}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {text(lang, "Попробовать ещё раз", "Try again", "Qayta urinish")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {text(lang, "На главную", "Go home", "Bosh sahifaga")}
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
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:site_name", content: "NOSTROMO" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap",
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
    <html lang="ru">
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
      {/* Required: nested routes render here. Removing <LanguageProvider><Shell><Outlet /></Shell></LanguageProvider> breaks all child routes. */}
      <LanguageProvider>
        <Shell>
          <Outlet />
        </Shell>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
