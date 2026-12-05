import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/hello-world/src/app/tailwind-app.component.ts
init_core();
init_core();
var HelloWorldComponent = class _HelloWorldComponent {
  message = "Hello Angular World!";
  static \u0275fac = function HelloWorldComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HelloWorldComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HelloWorldComponent, selectors: [["hello-world"]], decls: 2, vars: 1, consts: [[1, "text-pink-500", "dark:text-violet-500", "underline"]], template: function HelloWorldComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h1", 0);
      \u0275\u0275text(1);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.message);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HelloWorldComponent, [{
    type: Component,
    args: [{ selector: "hello-world", template: '<h1 class="text-pink-500 dark:text-violet-500 underline">{{ message }}</h1>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HelloWorldComponent, { className: "HelloWorldComponent", filePath: "src/content/examples/hello-world/src/app/tailwind-app.component.ts", lineNumber: 7 });
})();
export {
  HelloWorldComponent
};
//# debugId=1926f2e4-a781-50e6-9e37-e7b203df5e4d
//# sourceMappingURL=chunk-LRGEUCWW.js.map
