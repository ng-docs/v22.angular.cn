import {
  BypassSecurityComponent
} from "./chunk-KCDKTAUJ.js";
import {
  InnerHtmlBindingComponent
} from "./chunk-NMAGKXBY.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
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

// src/content/examples/security/src/app/app.component.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 4, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Security");
      \u0275\u0275elementEnd();
      \u0275\u0275element(2, "app-inner-html-binding")(3, "app-bypass-security");
    }
  }, dependencies: [BypassSecurityComponent, InnerHtmlBindingComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{
      selector: "app-root",
      template: `
    <h1>Security</h1>
    <app-inner-html-binding />
    <app-bypass-security />
  `,
      imports: [BypassSecurityComponent, InnerHtmlBindingComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/security/src/app/app.component.ts", lineNumber: 15 });
})();
export {
  AppComponent
};
//# debugId=1ccfc3db-d79d-5b3b-a592-50e6630fd331
//# sourceMappingURL=chunk-VDLP3CCG.js.map
