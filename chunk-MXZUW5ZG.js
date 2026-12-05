import {
  FavoriteColorReactive
} from "./chunk-EGCSCHFT.js";
import {
  FavoriteColorTemplate
} from "./chunk-626OLL3W.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/forms-overview/src/app/app.component.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  title = "forms-intro";
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 8, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Forms Overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "h2");
      \u0275\u0275text(3, "Reactive");
      \u0275\u0275elementEnd();
      \u0275\u0275element(4, "app-reactive-favorite-color");
      \u0275\u0275elementStart(5, "h2");
      \u0275\u0275text(6, "Template-Driven");
      \u0275\u0275elementEnd();
      \u0275\u0275element(7, "app-template-favorite-color");
    }
  }, dependencies: [FavoriteColorTemplate, FavoriteColorReactive], styles: ["\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [FavoriteColorTemplate, FavoriteColorReactive], template: "<!--The content below is only a placeholder and can be replaced.-->\n<h1>Forms Overview</h1>\n\n<h2>Reactive</h2>\n\n<app-reactive-favorite-color />\n\n<h2>Template-Driven</h2>\n\n<app-template-favorite-color />\n", styles: ["/* src/content/examples/forms-overview/src/app/app.component.css */\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/forms-overview/src/app/app.component.ts", lineNumber: 11 });
})();
export {
  AppComponent
};
//# debugId=8464ef92-837a-5d71-912f-ac91a12c4286
//# sourceMappingURL=chunk-MXZUW5ZG.js.map
