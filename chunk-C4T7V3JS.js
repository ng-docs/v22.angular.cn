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
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/listbox/src/basic/app/app.ts
init_core();
init_core();
var _c0 = () => ["Option 1"];
function App_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 3);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 4);
    \u0275\u0275text(4, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r1 = ctx.$implicit;
    \u0275\u0275property("value", option_r1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r1);
  }
}
var App = class _App {
  /** The options available in the listbox. */
  options = [
    "Option 1",
    "Option 2",
    "Option 3",
    "Option 4",
    "Option 5",
    "Option 6",
    "Option 7",
    "Option 8"
  ];
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 4, vars: 2, consts: [[1, "listbox-container"], ["ngListbox", "", 3, "value"], ["ngOption", "", 3, "value"], [1, "example-option-text"], ["translate", "no", "aria-hidden", "true", 1, "example-option-check", "material-symbols-outlined"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275repeaterCreate(2, App_For_3_Template, 5, 2, "div", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("value", \u0275\u0275pureFunction0(1, _c0));
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.options);
    }
  }, dependencies: [Listbox, Option], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n}\n.listbox-container[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 11rem;\n  padding: 0.5rem;\n  border-radius: 0.5rem;\n  background-color: var(--%NS%septenary-contrast);\n  font-size: 0.9rem;\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px solid color-mix(in srgb, var(--%NS%hot-pink) 50%, transparent);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 5%, transparent);\n}\n[ngOption][_ngcontent-%COMP%]:not([aria-selected=true])   .example-option-check[_ngcontent-%COMP%] {\n  display: none;\n}\n.example-option-check[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.example-option-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Listbox, Option], template: `<div class="listbox-container">
  <div ngListbox [value]="['Option 1']">
    @for (option of options; track option) {
      <div ngOption [value]="option">
        <span class="example-option-text">{{ option }}</span>
        <span
          class="example-option-check material-symbols-outlined"
          translate="no"
          aria-hidden="true"
          >check</span
        >
      </div>
    }
  </div>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/listbox/src/basic/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n}\n.listbox-container {\n  width: 200px;\n  height: 11rem;\n  padding: 0.5rem;\n  border-radius: 0.5rem;\n  background-color: var(--septenary-contrast);\n  font-size: 0.9rem;\n}\n[ngListbox] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true] {\n  outline-offset: -2px;\n  outline: 2px solid color-mix(in srgb, var(--hot-pink) 50%, transparent);\n}\n[ngOption][aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n[ngOption]:not([aria-selected=true]) .example-option-check {\n  display: none;\n}\n.example-option-check {\n  font-size: 0.9rem;\n}\n.example-option-text {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/listbox/src/basic/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=eacafed3-e74f-52cd-92a9-5745f3ffa0d7
//# sourceMappingURL=chunk-C4T7V3JS.js.map
