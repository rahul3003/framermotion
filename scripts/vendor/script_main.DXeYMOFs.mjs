import { t as e } from "./rolldown-runtime.B3Ac26FU.mjs";
import {
  C as t,
  D as n,
  I as r,
  L as i,
  M as a,
  N as o,
  P as s,
  R as c,
  _ as l,
  a as u,
  h as d,
  i as f,
  j as p,
  n as m,
  r as h,
  t as g,
  u as _,
  x as v,
} from "./react.BUGVdSKZ.mjs";
import {
  B as y,
  K as b,
  L as x,
  Q as S,
  R as C,
  U as w,
  V as T,
  Y as E,
  at as D,
  c as O,
  d as k,
  dt as A,
  f as j,
  i as M,
  l as N,
  nt as P,
  o as F,
  q as I,
  ut as L,
  z as R,
} from "./framer.LietFjH4.mjs";
async function z({ routeId: e, pathVariables: t, localeId: r, collectionItemId: i }) {
  let l = H[e].page.preload(),
    u = _(k, {
      children: _(F, {
        children: _(N, {
          children: _(j, {
            isWebsite: !0,
            environment: `site`,
            routeId: e,
            pathVariables: t,
            routes: H,
            collectionUtils: W,
            framerSiteId: G,
            notFoundPage: T(
              () => import(`./7tFHC7cOIHCYMclj1cZhyL0__FJnCIga4grHrKqm8HE.D4-i-Nve.mjs`)
            ),
            isReducedMotion: void 0,
            localeId: r,
            locales: U,
            preserveQueryParams: void 0,
            siteCanonicalURL: `https://cocreate.ventures`,
            EditorBar:
              c === void 0
                ? void 0
                : (() => {
                    if (q) {
                      console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                      return;
                    }
                    return T(async () => {
                      c.__framer_editorBarDependencies = {
                        __version: 3,
                        framer: { useCurrentRoute: S, useLocaleInfo: P, useRouter: D },
                        react: {
                          createElement: _,
                          Fragment: o,
                          memo: d,
                          useCallback: p,
                          useEffect: a,
                          useRef: n,
                          useState: s,
                          useLayoutEffect: v,
                        },
                        "react-dom": { createPortal: f },
                      };
                      let { createEditorBar: e } = await import(`init.mjs`);
                      return { default: e() };
                    });
                  })(),
            adaptLayoutToTextDirection: !1,
            loadSnippetsModule: new O(
              () => import(`./0N1V8wrDiR2NKgrIH1dzW5Rm38AQnslp1iIhL5sFEpI.CmsQfWtr.mjs`)
            ),
            initialCollectionItemId: i,
          }),
          value: {
            autobahnNavigation: !0,
            disableCustomCode: !1,
            editorBarDisableFrameAncestorsSecurity: !1,
            motionDivToDiv: !1,
            onPageLocalizationSupport: !0,
            onPageMoveTool: !0,
            synchronousNavigationOnDesktop: !1,
            yieldOnTap: !1,
          },
        }),
      }),
      value: { routes: {} },
    });
  return (await l, u);
}
function B() {
  K && c.__framer_events.push(arguments);
}
async function V(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || c.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    B(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, a, o, s;
    if (e)
      ((s = JSON.parse(t.dataset.framerHydrateV2)),
        (r = s.routeId),
        (i = s.localeId),
        (a = s.pathVariables),
        (o = s.breakpoints),
        (r = b(H, r)));
    else {
      b(H, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((a ??= {}), (a[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = x(H, decodeURIComponent(location.pathname), !0, U);
        ((r = e.routeId), (i = e.localeId), (a = e.pathVariables));
      }
    }
    let u = z({ routeId: r, localeId: i, pathVariables: a, collectionItemId: s?.collectionItemId });
    c !== void 0 &&
      (async () => {
        let e = H[r],
          t = U.find(({ id: e }) => (i ? e === i : e === `default`)).code,
          n = s?.collectionItemId ?? null;
        if (n === null && e?.collectionId && W) {
          let r = await W[e.collectionId]?.(),
            [i] = Object.values(a);
          r && typeof i == `string` && (n = (await r.getRecordIdBySlug(i, t || void 0)) ?? null);
        }
        let o = Intl.DateTimeFormat().resolvedOptions(),
          l = o.timeZone,
          u = o.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          c.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: G ?? null,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: c.location.href,
              hostname: c.location.hostname || null,
              pathname: c.location.pathname || null,
              hash: c.location.hash || null,
              search: c.location.search || null,
              timezone: l,
              locale: u,
            },
            `eager`,
          ]),
          await A({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let d = await u;
    e
      ? (L(`framer-rewrite-breakpoints`, () => {
          (I(o), c.__framer_onRewriteBreakpoints?.(o));
        }),
        (q ? (e) => e() : l)(() => {
          (w(), E(), g(t, d, { onRecoverableError: n }));
        }))
      : h(t, { onRecoverableError: n }).render(d);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var H, U, W, G, K, q;
e(() => {
  if (
    (r(),
    R(),
    t(),
    u(),
    m(),
    (H = {
      JWuExVL3X: {
        elements: {
          ECgDW8qnT: `1`,
          F6LweTtwm: `4`,
          LDTiyaBgH: `5`,
          smhvM24Mi: `2`,
          uNpuUo0ZQ: `6`,
          wnCJP1mAY: `3`,
        },
        page: T(() => import(`./ArSSvUCVdQDClYbZKYbsyKmE7ZguVcYln4y8uTfBlo8.Bw_pf9yw.mjs`)),
        path: `/`,
      },
      Ri1UZHkB3: {
        elements: {},
        page: T(() => import(`./7tFHC7cOIHCYMclj1cZhyL0__FJnCIga4grHrKqm8HE.D4-i-Nve.mjs`)),
        path: `/404`,
      },
      JpqpbMmlU: {
        elements: {},
        page: T(() => import(`./I4cXtx5EwTjjq2XHkRtKtkkf_6boCBQ_2CbCIyoj-Po.DxIzBcXq.mjs`)),
        path: `/privacy-policy`,
      },
    }),
    (U = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
    (W = { iqyaWtqTZ: async () => (await import(`./iqyaWtqTZ.CcmpTaW5.mjs`))?.utils }),
    (G = `fbc4e5d0780f2f54dc7705daa89daace1abbda25c4812e96bb035f792415eb19`),
    (K = typeof document < `u`),
    (q = K && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(i.userAgent)),
    K)
  ) {
    ((c.__framer_importFromPackage = (e, t) => () =>
      _(M, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
      (c.__framer_events = c.__framer_events || []),
      C(),
      y());
    let e = document.getElementById(`main`);
    `framerHydrateV2` in e.dataset ? V(!0, e) : V(!1, e);
  }
})();
export { z as getPageRoot };
//# sourceMappingURL=script_main.DXeYMOFs.mjs.map
