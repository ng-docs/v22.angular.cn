import {
  RouterLink,
  RouterOutlet
} from "./chunk-6FB4JJDZ.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  VERSION,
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

// src/content/examples/routing-with-urlmatcher/src/app/app.ts
init_core();
init_core();
var App = class _App {
  name = "Angular " + VERSION.major;
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 6, vars: 0, consts: [["routerLink", "/@Angular"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2");
      \u0275\u0275text(1, "Routing with Custom Matching");
      \u0275\u0275elementEnd();
      \u0275\u0275text(2, " Navigate to ");
      \u0275\u0275elementStart(3, "a", 0);
      \u0275\u0275text(4, "my profile");
      \u0275\u0275elementEnd();
      \u0275\u0275element(5, "router-outlet");
    }
  }, dependencies: [RouterOutlet, RouterLink], styles: ["\np[_ngcontent-%COMP%] {\n  font-family: Lato;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet, RouterLink], template: '<h2>Routing with Custom Matching</h2>\n\nNavigate to <a routerLink="/@Angular">my profile</a>\n\n<router-outlet />\n', styles: ["/* src/content/examples/routing-with-urlmatcher/src/app/app.css */\np {\n  font-family: Lato;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/routing-with-urlmatcher/src/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=ed18c95d-bf40-52eb-8b96-0dc99f33ac37
//# sourceMappingURL=chunk-TM23ZF2Y.js.map
