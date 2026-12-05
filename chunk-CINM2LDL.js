import {
  Listbox,
  Option
} from "./chunk-3II5AZHQ.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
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
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/listbox/src/horizontal/material/app/app.ts
init_core();
init_core();
function App_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "span", 2);
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const amenity_r1 = ctx.$implicit;
    \u0275\u0275property("value", amenity_r1)("label", amenity_r1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(amenity_r1);
  }
}
var App = class _App {
  /** The options available in the listbox. */
  amenities = ["Washer / Dryer", "Ramp access", "Garden", "Cats OK", "Dogs OK", "Smoke-free"];
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 3, vars: 0, consts: [["ngListbox", "", "aria-label", "Amenities", "orientation", "horizontal", "selectionMode", "explicit", "multi", "", 1, "material-listbox"], ["ngOption", "", 3, "value", "label"], ["translate", "no", "aria-hidden", "true", 1, "check-icon", "material-symbols-outlined"], [1, "option-label"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, App_For_2_Template, 5, 3, "div", 1, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.amenities);
    }
  }, dependencies: [Listbox, Option], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  font-size: 0.8rem;\n  font-family: var(--%NS%inter-font);\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 0.5rem;\n  display: flex;\n  flex-wrap: wrap;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  border-radius: 0.3rem;\n  padding: 0.3rem 0.5rem;\n  color: var(--%NS%hot-pink);\n  border: 1px solid var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 5%, transparent);\n}\n[ngOption][_ngcontent-%COMP%]:focus {\n  outline: 2px solid var(--%NS%hot-pink);\n  outline-offset: 2px;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 15%, transparent);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%page-background);\n  background-color: var(--%NS%hot-pink);\n}\n.check-icon[_ngcontent-%COMP%] {\n  width: 0;\n  font-size: 1.25rem;\n  overflow: hidden;\n  transition: width 0.2s ease-in-out, padding-right 0.2s ease-in-out;\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%]   .check-icon[_ngcontent-%COMP%] {\n  width: 1.5rem;\n  padding-right: 0.2rem;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Listbox, Option], template: '<div\n  ngListbox\n  class="material-listbox"\n  aria-label="Amenities"\n  orientation="horizontal"\n  selectionMode="explicit"\n  multi\n>\n  @for (amenity of amenities; track amenity) {\n    <div ngOption [value]="amenity" [label]="amenity">\n      <span class="check-icon material-symbols-outlined" translate="no" aria-hidden="true"\n        >check</span\n      >\n      <span class="option-label">{{ amenity }}</span>\n    </div>\n  }\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/listbox/src/horizontal/material/app/app.css */\n:host {\n  font-size: 0.8rem;\n  font-family: var(--inter-font);\n}\n[ngListbox] {\n  gap: 0.5rem;\n  display: flex;\n  flex-wrap: wrap;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  border-radius: 0.3rem;\n  padding: 0.3rem 0.5rem;\n  color: var(--hot-pink);\n  border: 1px solid var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n[ngOption]:focus {\n  outline: 2px solid var(--hot-pink);\n  outline-offset: 2px;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--hot-pink) 15%, transparent);\n}\n[ngOption][aria-selected=true] {\n  color: var(--page-background);\n  background-color: var(--hot-pink);\n}\n.check-icon {\n  width: 0;\n  font-size: 1.25rem;\n  overflow: hidden;\n  transition: width 0.2s ease-in-out, padding-right 0.2s ease-in-out;\n}\n[ngOption][aria-selected=true] .check-icon {\n  width: 1.5rem;\n  padding-right: 0.2rem;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/listbox/src/horizontal/material/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=fdcd23a0-7acf-5192-9fc8-b8eb1629330a
//# sourceMappingURL=chunk-CINM2LDL.js.map
