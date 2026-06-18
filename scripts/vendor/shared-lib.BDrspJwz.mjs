import { t as e } from "./rolldown-runtime.B3Ac26FU.mjs";
import {
  A as t,
  C as n,
  D as r,
  M as i,
  N as a,
  P as o,
  T as s,
  c,
  g as l,
  k as u,
  l as d,
  o as f,
  v as p,
} from "./react.BUGVdSKZ.mjs";
import { S as m, a as h, r as g, t as _ } from "./motion.0r-HEMAl.mjs";
import {
  C as v,
  N as y,
  X as b,
  Z as ee,
  b as x,
  h as S,
  nt as te,
  ot as ne,
  r as C,
  s as re,
  st as ie,
  u as ae,
  y as w,
  z as T,
} from "./framer.LietFjH4.mjs";
function E(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var D,
  O,
  oe,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R = e(() => {
    (f(),
      T(),
      _(),
      n(),
      (D = [`ouQ_27hdZ`, `m67dvRxGy`, `Yfimf0YrF`]),
      (O = `framer-zajRA`),
      (oe = {
        m67dvRxGy: `framer-v-1grs062`,
        ouQ_27hdZ: `framer-v-1i51e39`,
        Yfimf0YrF: `framer-v-wsqkyq`,
      }),
      (k = { damping: 40, delay: 0, mass: 1, stiffness: 400, type: `spring` }),
      (A = { damping: 40, delay: 0, mass: 1, stiffness: 600, type: `spring` }),
      (j = ({ value: e, children: n }) => {
        let r = u(h),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return c(h.Provider, { value: a, children: n });
      }),
      (M = m.create(a)),
      (N = { "Phone Open": `Yfimf0YrF`, Desktop: `ouQ_27hdZ`, Phone: `m67dvRxGy` }),
      (P = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: N[r.variant] ?? r.variant ?? `ouQ_27hdZ`,
      })),
      (F = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (I = ie(
        l(function (e, t) {
          let { activeLocale: n, setLocale: i } = te(),
            { style: a, className: o, layoutId: s, variant: l, ...u } = P(e),
            {
              baseVariant: f,
              classNames: h,
              clearLoadingGesture: _,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: ie,
              setVariant: w,
              variants: T,
            } = ne({
              cycleOrder: D,
              defaultVariant: `ouQ_27hdZ`,
              variant: l,
              variantClassNames: oe,
            }),
            N = F(e, T),
            { activeVariantCallback: I, delay: L } = b(f),
            R = I(async (...e) => {
              w(`Yfimf0YrF`);
            }),
            z = I(async (...e) => {
              w(`m67dvRxGy`);
            }),
            B = r(null),
            V = () => !![`m67dvRxGy`, `Yfimf0YrF`].includes(f),
            H = p(),
            U = [],
            W = ee();
          return c(g, {
            id: s ?? H,
            children: c(M, {
              animate: T,
              initial: !1,
              children: c(j, {
                value: k,
                children: d(m.nav, {
                  ...u,
                  ...x,
                  className: v(O, ...U, `framer-1i51e39`, o, h),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  "data-hide-scrollbars": !0,
                  layoutDependency: N,
                  layoutId: `ouQ_27hdZ`,
                  ref: t ?? B,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `rgba(0, 0, 0, 0.1)`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backdropFilter: `blur(10px)`,
                    backgroundColor: `rgba(0, 0, 0, 0.3)`,
                    WebkitBackdropFilter: `blur(10px)`,
                    ...a,
                  },
                  variants: {
                    Yfimf0YrF: {
                      "--border-bottom-width": `0px`,
                      "--border-left-width": `0px`,
                      "--border-right-width": `0px`,
                      "--border-top-width": `0px`,
                    },
                  },
                  ...E(
                    {
                      m67dvRxGy: { "data-framer-name": `Phone` },
                      Yfimf0YrF: { "data-framer-name": `Phone Open` },
                    },
                    f,
                    S
                  ),
                  children: [
                    d(m.div, {
                      className: `framer-1i7w5nd`,
                      "data-framer-name": `Name`,
                      layoutDependency: N,
                      layoutId: `jajM9X8Lg`,
                      ...E(
                        {
                          m67dvRxGy: { "data-highlight": !0, onTap: R },
                          Yfimf0YrF: { "data-highlight": !0, onTap: z },
                        },
                        f,
                        S
                      ),
                      children: [
                        c(ae, {
                          href: { webPageId: `JWuExVL3X` },
                          nodeId: `vYxKFsFUl`,
                          children: c(m.a, {
                            className: `framer-da9avw framer-1uaayx5`,
                            "data-framer-name": `Logo`,
                            layoutDependency: N,
                            layoutId: `vYxKFsFUl`,
                            children: c(re, {
                              background: {
                                alt: ``,
                                fit: `fit`,
                                loading: y(
                                  (W?.y || 0) + (20 + ((W?.height || 64) - 40 - 42) / 2) + 0 + 1
                                ),
                                pixelHeight: 68,
                                pixelWidth: 155,
                                positionX: `center`,
                                positionY: `center`,
                                src: `../../assets/images/UEpiO4i7VjSoAnBmRzgJtNDVtZM.png`,
                              },
                              className: `framer-191lb5r`,
                              layoutDependency: N,
                              layoutId: `YJ5wg0YpJ`,
                              ...E(
                                {
                                  m67dvRxGy: {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      loading: y((W?.y || 0) + 0 + 0 + 11 + 1),
                                      pixelHeight: 68,
                                      pixelWidth: 155,
                                      positionX: `center`,
                                      positionY: `center`,
                                      src: `../../assets/images/UEpiO4i7VjSoAnBmRzgJtNDVtZM.png`,
                                    },
                                  },
                                  Yfimf0YrF: {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      loading: y((W?.y || 0) + 0 + 0 + 11 + 1),
                                      pixelHeight: 68,
                                      pixelWidth: 155,
                                      positionX: `center`,
                                      positionY: `center`,
                                      src: `../../assets/images/UEpiO4i7VjSoAnBmRzgJtNDVtZM.png`,
                                    },
                                  },
                                },
                                f,
                                S
                              ),
                            }),
                          }),
                        }),
                        V() &&
                          d(m.div, {
                            className: `framer-1pwuivu`,
                            "data-framer-name": `Icon`,
                            layoutDependency: N,
                            layoutId: `nGxrMnD1r`,
                            children: [
                              c(m.div, {
                                className: `framer-wahoqx`,
                                "data-framer-name": `Bottom`,
                                layoutDependency: N,
                                layoutId: `A_3D5Wdos`,
                                style: {
                                  backgroundColor: `rgb(153, 153, 153)`,
                                  borderBottomLeftRadius: 10,
                                  borderBottomRightRadius: 10,
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                                  rotate: 0,
                                },
                                variants: {
                                  m67dvRxGy: {
                                    backgroundColor: `var(--token-c14065e7-5a4d-4109-85cf-bca8f791260a, rgb(255, 255, 255))`,
                                  },
                                  Yfimf0YrF: {
                                    backgroundColor: `var(--token-c14065e7-5a4d-4109-85cf-bca8f791260a, rgb(255, 255, 255))`,
                                    rotate: -45,
                                  },
                                },
                              }),
                              c(m.div, {
                                className: `framer-19m1yf1`,
                                "data-framer-name": `Top`,
                                layoutDependency: N,
                                layoutId: `yGeSrfkGC`,
                                style: {
                                  backgroundColor: `rgb(153, 153, 153)`,
                                  borderBottomLeftRadius: 10,
                                  borderBottomRightRadius: 10,
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                                  rotate: 0,
                                },
                                variants: {
                                  m67dvRxGy: {
                                    backgroundColor: `var(--token-c14065e7-5a4d-4109-85cf-bca8f791260a, rgb(255, 255, 255))`,
                                  },
                                  Yfimf0YrF: {
                                    backgroundColor: `var(--token-c14065e7-5a4d-4109-85cf-bca8f791260a, rgb(255, 255, 255))`,
                                    rotate: 45,
                                  },
                                },
                              }),
                            ],
                          }),
                      ],
                    }),
                    c(j, {
                      ...E({ m67dvRxGy: { value: A }, Yfimf0YrF: { value: A } }, f, S),
                      children: c(m.div, {
                        className: `framer-1enjgsw`,
                        "data-framer-name": `Links`,
                        layoutDependency: N,
                        layoutId: `Wql18L2HB`,
                        style: { opacity: 1 },
                        variants: { m67dvRxGy: { opacity: 0 } },
                      }),
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-zajRA.framer-1uaayx5, .framer-zajRA .framer-1uaayx5 { display: block; }`,
          `.framer-zajRA.framer-1i51e39 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: 64px; justify-content: flex-start; overflow: visible; padding: 20px 32px 20px 32px; position: relative; width: 1200px; }`,
          `.framer-zajRA .framer-1i7w5nd { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-zajRA .framer-da9avw { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 42px; justify-content: center; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: 150px; }`,
          `.framer-zajRA .framer-191lb5r { flex: none; height: 40px; position: relative; width: 148px; }`,
          `.framer-zajRA .framer-1pwuivu { flex: none; height: 40px; overflow: hidden; position: relative; width: 40px; }`,
          `.framer-zajRA .framer-wahoqx { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(62.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-zajRA .framer-19m1yf1 { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(37.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-zajRA .framer-1enjgsw { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; min-height: 30px; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-zajRA.framer-1i51e39, .framer-zajRA .framer-1i7w5nd, .framer-zajRA .framer-da9avw, .framer-zajRA .framer-1enjgsw { gap: 0px; } .framer-zajRA.framer-1i51e39 > *, .framer-zajRA .framer-1i7w5nd > *, .framer-zajRA .framer-1enjgsw > * { margin: 0px; margin-left: calc(20px / 2); margin-right: calc(20px / 2); } .framer-zajRA.framer-1i51e39 > :first-child, .framer-zajRA .framer-1i7w5nd > :first-child, .framer-zajRA .framer-da9avw > :first-child, .framer-zajRA .framer-1enjgsw > :first-child { margin-left: 0px; } .framer-zajRA.framer-1i51e39 > :last-child, .framer-zajRA .framer-1i7w5nd > :last-child, .framer-zajRA .framer-da9avw > :last-child, .framer-zajRA .framer-1enjgsw > :last-child { margin-right: 0px; } .framer-zajRA .framer-da9avw > * { margin: 0px; margin-left: calc(10px / 2); margin-right: calc(10px / 2); } }`,
          `.framer-zajRA.framer-v-1grs062.framer-1i51e39 { flex-direction: column; gap: 0px; overflow: hidden; padding: 0px; width: 390px; }`,
          `.framer-zajRA.framer-v-1grs062 .framer-1i7w5nd { cursor: pointer; gap: unset; height: 64px; justify-content: space-between; order: 0; padding: 0px 16px 0px 16px; width: 100%; z-index: 2; }`,
          `.framer-zajRA.framer-v-1grs062 .framer-da9avw, .framer-zajRA.framer-v-wsqkyq .framer-da9avw { order: 0; }`,
          `.framer-zajRA.framer-v-1grs062 .framer-1pwuivu, .framer-zajRA.framer-v-wsqkyq .framer-1pwuivu { height: 44px; order: 1; width: 44px; }`,
          `.framer-zajRA.framer-v-1grs062 .framer-1enjgsw { align-content: flex-start; align-items: flex-start; flex: none; flex-direction: column; gap: 0px; justify-content: flex-start; min-height: 56px; order: 1; padding: 0px 20px 0px 20px; width: 100%; z-index: 2; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-zajRA.framer-v-1grs062.framer-1i51e39, .framer-zajRA.framer-v-1grs062 .framer-1i7w5nd, .framer-zajRA.framer-v-1grs062 .framer-1enjgsw { gap: 0px; } .framer-zajRA.framer-v-1grs062.framer-1i51e39 > *, .framer-zajRA.framer-v-1grs062 .framer-1enjgsw > * { margin: 0px; margin-bottom: calc(0px / 2); margin-top: calc(0px / 2); } .framer-zajRA.framer-v-1grs062.framer-1i51e39 > :first-child, .framer-zajRA.framer-v-1grs062 .framer-1enjgsw > :first-child { margin-top: 0px; } .framer-zajRA.framer-v-1grs062.framer-1i51e39 > :last-child, .framer-zajRA.framer-v-1grs062 .framer-1enjgsw > :last-child { margin-bottom: 0px; } .framer-zajRA.framer-v-1grs062 .framer-1i7w5nd > *, .framer-zajRA.framer-v-1grs062 .framer-1i7w5nd > :first-child, .framer-zajRA.framer-v-1grs062 .framer-1i7w5nd > :last-child { margin: 0px; } }`,
          `.framer-zajRA.framer-v-wsqkyq.framer-1i51e39 { flex-direction: column; gap: 0px; height: min-content; max-height: calc(var(--framer-viewport-height, 100vh) * 1); overflow: auto; overscroll-behavior: contain; padding: 0px 16px 120px 16px; width: 390px; }`,
          `.framer-zajRA.framer-v-wsqkyq .framer-1i7w5nd { cursor: pointer; gap: unset; height: 64px; justify-content: space-between; order: 0; width: 100%; z-index: 2; }`,
          `.framer-zajRA.framer-v-wsqkyq .framer-wahoqx, .framer-zajRA.framer-v-wsqkyq .framer-19m1yf1 { top: calc(50.00000000000002% - 2px / 2); }`,
          `.framer-zajRA.framer-v-wsqkyq .framer-1enjgsw { align-content: flex-start; align-items: flex-start; flex: none; flex-direction: column; gap: 0px; justify-content: flex-start; min-height: 80px; order: 1; padding: 0px 0px 24px 0px; width: 100%; z-index: 2; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-zajRA.framer-v-wsqkyq.framer-1i51e39, .framer-zajRA.framer-v-wsqkyq .framer-1i7w5nd, .framer-zajRA.framer-v-wsqkyq .framer-1enjgsw { gap: 0px; } .framer-zajRA.framer-v-wsqkyq.framer-1i51e39 > *, .framer-zajRA.framer-v-wsqkyq .framer-1enjgsw > * { margin: 0px; margin-bottom: calc(0px / 2); margin-top: calc(0px / 2); } .framer-zajRA.framer-v-wsqkyq.framer-1i51e39 > :first-child, .framer-zajRA.framer-v-wsqkyq .framer-1enjgsw > :first-child { margin-top: 0px; } .framer-zajRA.framer-v-wsqkyq.framer-1i51e39 > :last-child, .framer-zajRA.framer-v-wsqkyq .framer-1enjgsw > :last-child { margin-bottom: 0px; } .framer-zajRA.framer-v-wsqkyq .framer-1i7w5nd > *, .framer-zajRA.framer-v-wsqkyq .framer-1i7w5nd > :first-child, .framer-zajRA.framer-v-wsqkyq .framer-1i7w5nd > :last-child { margin: 0px; } }`,
          `.framer-zajRA[data-border="true"]::after, .framer-zajRA [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
          `.framer-zajRA[data-hide-scrollbars="true"]::-webkit-scrollbar, .framer-zajRA [data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,
          `.framer-zajRA[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb, .framer-zajRA [data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,
        ],
        `framer-zajRA`
      )),
      (L = I),
      (I.displayName = `Navigation`),
      (I.defaultProps = { height: 64, width: 1200 }),
      x(I, {
        variant: {
          options: [`ouQ_27hdZ`, `m67dvRxGy`, `Yfimf0YrF`],
          optionTitles: [`Desktop`, `Phone`, `Phone Open`],
          title: `Variant`,
          type: C.Enum,
        },
      }),
      w(I, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  z,
  B,
  V,
  H = e(() => {
    (f(),
      n(),
      (z = {
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (B = {
        ...z,
        borderRadius: 6,
        background: `rgba(149, 149, 149, 0.1)`,
        border: `1px dashed rgba(149, 149, 149, 0.15)`,
        color: `#a5a5a5`,
        flexDirection: `column`,
      }),
      (V = l((e, t) => c(`div`, { style: B, ref: t }))));
  }),
  U = e(() => {
    H();
  }),
  W,
  G,
  K = e(() => {
    G = (e) => {
      if (!W) {
        let t = e.forwardRef(({ color: t = `currentColor`, size: n = 24, ...r }, i) =>
          e.createElement(
            `svg`,
            {
              ref: i,
              xmlns: `http://www.w3.org/2000/svg`,
              width: n,
              height: n,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: t,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              ...r,
            },
            e.createElement(`path`, { d: `M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z` }),
            e.createElement(`polyline`, { points: `9 22 9 12 15 12 15 22` })
          )
        );
        ((t.displayName = `Home`), (W = t));
      }
      return W;
    };
  }),
  se = e(() => {
    (K(), K());
  });
function ce(e, n, r = ``, i, a) {
  let o = t(() => {
    if (r == null || r?.length === 0) return null;
    let t = r.toLowerCase().replace(/-|\s/g, ``);
    return a[t] ?? J(e, t);
  }, [i, r]);
  return n ? i : o;
}
var q,
  J,
  le = e(() => {
    (n(),
      T(),
      (q = {
        onClick: { type: C.EventHandler },
        onMouseDown: { type: C.EventHandler },
        onMouseUp: { type: C.EventHandler },
        onMouseEnter: { type: C.EventHandler },
        onMouseLeave: { type: C.EventHandler },
      }),
      (J = (e, t) => e.find((e) => e.toLowerCase().includes(t))));
  });
function Y(e) {
  let {
    color: t,
    selectByList: n,
    iconSearch: a,
    iconSelection: l,
    onClick: u,
    onMouseDown: d,
    onMouseUp: f,
    onMouseEnter: p,
    onMouseLeave: m,
    mirrored: h,
  } = e;
  r(!1);
  let g = ce(X, n, a, l, $),
    [_, v] = o(g === `Home` ? G(s) : null);
  async function y() {
    let e = !0;
    try {
      let t = await import(`${Z}${g}.js@0.0.29`);
      e && v(t.default(s));
    } catch (t) {
      (console.log(t), e && v(null));
    }
    return () => {
      e = !1;
    };
  }
  i(() => {
    y();
  }, [g]);
  let b = S.current() === S.canvas ? c(V, {}) : null;
  return c(`div`, {
    style: { display: `contents` },
    onClick: u,
    onMouseEnter: p,
    onMouseLeave: m,
    onMouseDown: d,
    onMouseUp: f,
    children: _
      ? c(_, {
          style: { width: `100%`, height: `100%`, transform: h ? `scale(-1, 1)` : void 0 },
          color: t,
        })
      : b,
  });
}
var X,
  Z,
  Q,
  $,
  ue = e(() => {
    (f(),
      n(),
      T(),
      U(),
      se(),
      le(),
      (X =
        `activity.airplay.alert-circle.alert-octagon.alert-triangle.align-center.align-justify.align-left.align-right.anchor.aperture.archive.arrow-down.arrow-down-circle.arrow-down-left.arrow-down-right.arrow-left.arrow-left-circle.arrow-right.arrow-right-circle.arrow-up.arrow-up-circle.arrow-up-left.arrow-up-right.at-sign.award.bar-chart.bar-chart-2.battery.battery-charging.bell.bell-off.bluetooth.bold.book.book-open.bookmark.box.briefcase.calendar.camera.camera-off.cast.check.check-circle.check-square.chevron-down.chevron-left.chevron-right.chevron-up.chevrons-down.chevrons-left.chevrons-right.chevrons-up.chrome.circle.clipboard.clock.cloud.cloud-drizzle.cloud-lightning.cloud-off.cloud-rain.cloud-snow.code.codepen.codesandbox.coffee.columns.command.compass.copy.corner-down-left.corner-down-right.corner-left-down.corner-left-up.corner-right-down.corner-right-up.corner-up-left.corner-up-right.cpu.credit-card.crop.crosshair.database.delete.disc.divide.divide-circle.divide-square.dollar-sign.download.download-cloud.dribbble.droplet.edit.edit-2.edit-3.external-link.eye.eye-off.facebook.fast-forward.feather.figma.file.file-minus.file-plus.file-text.film.filter.flag.folder.folder-minus.folder-plus.framer.frown.gift.git-branch.git-commit.git-merge.git-pull-request.github.gitlab.globe.grid.hard-drive.hash.headphones.heart.help-circle.hexagon.home.image.inbox.info.instagram.italic.key.layers.layout.life-buoy.link.link-2.linkedin.list.loader.lock.log-in.log-out.mail.map.map-pin.maximize.maximize-2.meh.menu.message-circle.message-square.mic.mic-off.minimize.minimize-2.minus.minus-circle.minus-square.monitor.moon.more-horizontal.more-vertical.mouse-pointer.move.music.navigation.navigation-2.octagon.package.paperclip.pause.pause-circle.pen-tool.percent.phone.phone-call.phone-forwarded.phone-incoming.phone-missed.phone-off.phone-outgoing.pie-chart.play.play-circle.plus.plus-circle.plus-square.pocket.power.printer.radio.refresh-ccw.refresh-cw.repeat.rewind.rotate-ccw.rotate-cw.rss.save.scissors.search.send.server.settings.share.share-2.shield.shield-off.shopping-bag.shopping-cart.shuffle.sidebar.skip-back.skip-forward.slack.slash.sliders.smartphone.smile.speaker.square.star.stop-circle.sun.sunrise.sunset.tablet.tag.target.terminal.thermometer.thumbs-down.thumbs-up.toggle-left.toggle-right.tool.trash.trash-2.trello.trending-down.trending-up.triangle.truck.tv.twitch.twitter.type.umbrella.underline.unlock.upload.upload-cloud.user.user-check.user-minus.user-plus.user-x.users.video.video-off.voicemail.volume.volume-1.volume-2.volume-x.watch.wifi.wifi-off.wind.x.x-circle.x-octagon.x-square.youtube.zap.zap-off.zoom-in.zoom-out`.split(
          `.`
        )),
      (Z = `https://framer.com/m/feather-icons/`),
      (Q = X.map((e) => e.charAt(0).toUpperCase() + e.slice(1))),
      ($ = X.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {})),
      (Y.displayName = `Feather`),
      (Y.defaultProps = {
        width: 24,
        height: 24,
        iconSelection: `home`,
        iconSearch: `Home`,
        color: `#66F`,
        selectByList: !0,
        mirrored: !1,
      }),
      x(Y, {
        selectByList: {
          type: C.Boolean,
          title: `Select`,
          enabledTitle: `List`,
          disabledTitle: `Search`,
          defaultValue: Y.defaultProps.selectByList,
        },
        iconSelection: {
          type: C.Enum,
          options: X,
          optionTitles: Q,
          defaultValue: Y.defaultProps.iconSelection,
          title: `Name`,
          hidden: ({ selectByList: e }) => !e,
          description: `Find every icon name on the [Feather site](https://feathericons.com/)`,
        },
        iconSearch: {
          type: C.String,
          title: `Name`,
          placeholder: `Menu, Wifi, Box…`,
          hidden: ({ selectByList: e }) => e,
        },
        mirrored: {
          type: C.Boolean,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          defaultValue: Y.defaultProps.mirrored,
        },
        color: { type: C.Color, title: `Color`, defaultValue: Y.defaultProps.color },
        ...q,
      }));
  });
function de(e, t) {
  return {
    description: `CoCreate Ventures is an Idea stage VC fund that primarily focuses on Campus Entrepreneurs, working with Industry partners, Higher Educational Institutions.`,
    favicon: `https://framerusercontent.com/assets/JRf0JmolengDpVoiUm6WdYeki1w.png`,
    robots: `max-image-preview:large`,
    socialImage: `https://framerusercontent.com/assets/mKC8CdaESJS1OIJMAu2R4Yjw8k.jpg`,
    title: `CoCreate Ventures`,
  };
}
var fe = e(() => {});
export { L as a, ue as i, de as n, R as o, Y as r, fe as t };
//# sourceMappingURL=shared-lib.BDrspJwz.mjs.map
