let r;
var t = (o) => {
  if (!r) {
    const n = o.forwardRef(({ color: i = "currentColor", size: e = 24, ...s }, l) => {
      return o.createElement(
        "svg",
        {
          ref: l,
          xmlns: "http://www.w3.org/2000/svg",
          width: e,
          height: e,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: i,
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          ...s,
        },
        o.createElement("polyline", { points: "1 4 1 10 7 10" }),
        o.createElement("polyline", { points: "23 20 23 14 17 14" }),
        o.createElement("path", {
          d: "M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15",
        })
      );
    });
    ((n.displayName = "RefreshCcw"), (r = n));
  }
  return r;
};
const __FramerMetadata__ = {
  exports: {
    default: { type: "reactComponent", slots: [], annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
export { __FramerMetadata__, t as default };
