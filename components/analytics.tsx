import Script from "next/script";

/*
  Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set.

  Without the variable this component renders nothing at all, so the site
  stays cookie-free until the business decides to switch tracking on. Every
  conversion point is tagged in the markup with `data-track`, and the inline
  listener below turns those clicks into `generate_lead` events — that is how
  you find out whether people actually use the quote form or just call.
*/

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  if (GA_ID === undefined || GA_ID === "") return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
      <Script id="ga4-events" strategy="afterInteractive">
        {`
          document.addEventListener('click', function (event) {
            var el = event.target.closest ? event.target.closest('[data-track]') : null;
            if (!el || typeof window.gtag !== 'function') return;
            window.gtag('event', 'generate_lead', {
              method: el.getAttribute('data-track'),
              label: el.getAttribute('href') || '',
              page: window.location.pathname
            });
          });
        `}
      </Script>
    </>
  );
}
