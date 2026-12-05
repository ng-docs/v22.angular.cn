import {
  OpenClose
} from "./chunk-G7R4ZYYR.js";
import "./chunk-2ZKJAIR4.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/open-close-page.ts
init_core();
init_core();
var OpenClosePage = class _OpenClosePage {
  logging = false;
  toggleLogging() {
    this.logging = !this.logging;
  }
  static \u0275fac = function OpenClosePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenClosePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenClosePage, selectors: [["app-open-close-page"]], decls: 7, vars: 2, consts: [["type", "checkbox", "id", "log-checkbox", 3, "click", "checked"], ["for", "log-checkbox"], [3, "logging"]], template: function OpenClosePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Open Close Component");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "input", 0);
      \u0275\u0275listener("click", function OpenClosePage_Template_input_click_3_listener() {
        return ctx.toggleLogging();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "label", 1);
      \u0275\u0275text(5, "Console Log Animation Events");
      \u0275\u0275elementEnd();
      \u0275\u0275element(6, "app-open-close", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("checked", ctx.logging);
      \u0275\u0275advance(3);
      \u0275\u0275property("logging", ctx.logging);
    }
  }, dependencies: [OpenClose], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenClosePage, [{
    type: Component,
    args: [{
      selector: "app-open-close-page",
      template: `
    <section>
      <h2>Open Close Component</h2>
      <input type="checkbox" id="log-checkbox" [checked]="logging" (click)="toggleLogging()" />
      <label for="log-checkbox">Console Log Animation Events</label>

      <app-open-close [logging]="logging" />
    </section>
  `,
      imports: [OpenClose]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenClosePage, { className: "OpenClosePage", filePath: "src/content/examples/animations/src/app/open-close-page.ts", lineNumber: 17 });
})();
export {
  OpenClosePage
};
//# debugId=419c9f82-65e2-5d6d-bd7f-8378030cd89c
//# sourceMappingURL=chunk-TUPBW6TA.js.map
