import {
  StatusSlider
} from "./chunk-HAJVGIOI.js";
import "./chunk-2ZKJAIR4.js";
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

// src/content/examples/animations/src/app/status-slider-page.ts
init_core();
init_core();
var StatusSliderPage = class _StatusSliderPage {
  static \u0275fac = function StatusSliderPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StatusSliderPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusSliderPage, selectors: [["app-status-slider-page"]], decls: 4, vars: 0, template: function StatusSliderPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Status Slider");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-status-slider");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [StatusSlider], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusSliderPage, [{
    type: Component,
    args: [{
      selector: "app-status-slider-page",
      template: `
    <section>
      <h2>Status Slider</h2>
      <app-status-slider />
    </section>
  `,
      imports: [StatusSlider]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusSliderPage, { className: "StatusSliderPage", filePath: "src/content/examples/animations/src/app/status-slider-page.ts", lineNumber: 14 });
})();
export {
  StatusSliderPage
};
//# debugId=4d7203b5-cf6b-59f4-b70e-062226ae21e7
//# sourceMappingURL=chunk-7BYGK6EE.js.map
