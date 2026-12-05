import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/about.ts
init_core();
init_core();
var About = class _About {
  static \u0275fac = function About_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _About)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _About, selectors: [["app-about"]], decls: 2, vars: 0, template: function About_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, " Angular's animations library makes it easy to define and apply animation effects such as page and list transitions.\n");
      \u0275\u0275domElementEnd();
    }
  }, styles: ["\n/*# sourceMappingURL=about.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(About, [{
    type: Component,
    args: [{ selector: "app-about", template: "<p>\n  Angular's animations library makes it easy to define and apply animation effects such as page and\n  list transitions.\n</p>\n", styles: ["/* src/content/examples/animations/src/app/about.css */\n/*# sourceMappingURL=about.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(About, { className: "About", filePath: "src/content/examples/animations/src/app/about.ts", lineNumber: 8 });
})();
export {
  About
};
//# debugId=dd46e2bb-49e1-52b4-9514-e8ee3826ca43
//# sourceMappingURL=chunk-P3HNBX6W.js.map
