import Link from "next/link";
import { clsx } from "clsx";

const SITE = "https://maktouch.com";

// The tags a landing page puts in <Head>. Pass the result as children of
// next/head: it only reads its direct children, so this is a function that
// returns them, not a component.
export function appMeta({ title, description, path, icon, themeColor }) {
  return [
    <title key="title">{title}</title>,
    <meta key="description" name="description" content={description} />,
    <meta key="theme-color" name="theme-color" content={themeColor} />,
    <link key="canonical" rel="canonical" href={SITE + path} />,
    <meta key="og:type" property="og:type" content="website" />,
    <meta key="og:title" property="og:title" content={title} />,
    <meta
      key="og:description"
      property="og:description"
      content={description}
    />,
    <meta key="og:url" property="og:url" content={SITE + path} />,
    <meta key="og:image" property="og:image" content={SITE + icon} />,
    <meta key="twitter:card" name="twitter:card" content="summary" />,
  ];
}

export function AppPage({ children }) {
  return (
    <div className="mx-auto max-w-5xl pt-10 text-gray-900 sm:pt-16">
      {children}
    </div>
  );
}

// A screenshot in a phone's bezel. Screenshots are 660px wide, twice the
// widest they are shown.
export function Phone({ src, alt, className = "", eager = false }) {
  return (
    <div
      className={clsx(
        "flex-shrink-0 rounded-[2.25rem] bg-gray-900 p-2 shadow-xl ring-1 ring-gray-900/10",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        width={660}
        height={1434}
        loading={eager ? "eager" : "lazy"}
        className="block h-auto w-full rounded-[1.75rem]"
      />
    </div>
  );
}

// The App Store link. With no url yet, `comingSoon` says so; with neither,
// nothing is shown.
export function StoreLink({ url = "", comingSoon = false }) {
  if (url) {
    return (
      <a
        href={url}
        className="inline-flex items-center rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700"
      >
        Download on the App Store
      </a>
    );
  }

  if (comingSoon) {
    return (
      <span className="inline-flex items-center rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-500">
        Coming soon to the App Store
      </span>
    );
  }

  return null;
}

export function Hero({
  icon,
  name,
  title,
  children,
  details,
  store = null,
  shot,
}) {
  return (
    <header className="grid items-center gap-12 pb-12 md:grid-cols-2 md:gap-16">
      <div>
        <div className="flex items-center space-x-3">
          <img
            src={icon}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 rounded-xl shadow-sm"
          />
          <span className="text-lg font-medium">{name}</span>
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-lg text-gray-500">{children}</p>
        {store && <div className="mt-8">{store}</div>}
        <p className="mt-6 text-sm text-gray-500">{details}</p>
      </div>
      <div className="flex justify-center">
        <Phone {...shot} eager className="w-64 sm:w-72" />
      </div>
    </header>
  );
}

// A heading and its text beside one or two screenshots. `flip` puts the
// screenshots first on a wide screen.
export function Feature({
  label = null,
  labelClassName = "",
  title,
  children,
  shots,
  flip = false,
}) {
  const pair = shots.length > 1;

  return (
    <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16">
      <div className={clsx({ "md:order-2": flip })}>
        {label && (
          <p className={clsx("text-sm font-medium", labelClassName)}>{label}</p>
        )}
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
        <div className="mt-4 space-y-4 text-gray-500">{children}</div>
      </div>
      <div className="flex items-start justify-center space-x-4">
        {shots.map((shot, i) => (
          <Phone
            key={shot.src}
            {...shot}
            className={clsx(
              pair ? "w-1/2 max-w-[13rem]" : "w-64",
              pair && i === 1 && "mt-10"
            )}
          />
        ))}
      </div>
    </section>
  );
}

// The closing line of a page: one statement, with room for a sentence under it.
export function Closing({ title, children }) {
  return (
    <section className="border-t border-gray-200 py-12">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-4 max-w-2xl text-gray-500">{children}</p>
    </section>
  );
}

export function AppFooter({ children }) {
  return (
    <footer className="flex flex-wrap border-t border-gray-200 py-8 text-sm text-gray-500">
      {children}
      <span className="mb-2 sm:ml-auto">
        Made by{" "}
        <Link href="/">
          <a className="underline">Makara Sok</a>
        </Link>
      </span>
    </footer>
  );
}

export function FooterLink({ href, children }) {
  const className = "mb-2 mr-6 underline";

  if (href.startsWith("/")) {
    return (
      <Link href={href}>
        <a className={className}>{children}</a>
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
