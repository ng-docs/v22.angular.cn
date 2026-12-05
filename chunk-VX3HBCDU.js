import {
  ALL_COUNTRIES,
  CountrySelector
} from "./chunk-3TB6ISPB.js";
import "./chunk-3II5AZHQ.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LZBWC2V3.js";
import "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import {
  FormField,
  form,
  required,
  validate
} from "./chunk-4N6MRBFQ.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/autocomplete/src/signal-forms/app/app.ts
init_core();
init_core();
var App = class _App {
  // Signal Forms setup
  model = signal(
    { country: "" },
    ...ngDevMode ? [{ debugName: "model" }] : (
      /* istanbul ignore next */
      []
    )
  );
  countryForm = form(this.model, (p) => {
    required(p.country, { message: "Country selection is required" });
    validate(p.country, (ctx) => {
      const value = ctx.value();
      if (value && !ALL_COUNTRIES.includes(value)) {
        return {
          kind: "invalidCountry",
          message: "Please select a valid country."
        };
      }
      return null;
    });
  });
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 2, vars: 1, consts: [[1, "form-container"], [3, "formField"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "country-selector", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("formField", ctx.countryForm.country);
      \u0275\u0275control();
    }
  }, dependencies: [CountrySelector, FormField], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [CountrySelector, FormField], template: '<div class="form-container">\n  <country-selector [formField]="countryForm.country"></country-selector>\n</div>\n', styles: ["/* src/content/examples/aria/autocomplete/src/signal-forms/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/autocomplete/src/signal-forms/app/app.ts", lineNumber: 11 });
})();
export {
  App
};
//# debugId=7ad9c8c9-bcc1-5250-8f7c-e9543cc675a4
//# sourceMappingURL=chunk-VX3HBCDU.js.map
