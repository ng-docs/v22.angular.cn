import {
  Toolbar,
  ToolbarWidget
} from "./chunk-S7MWKSEE.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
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
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/toolbar/src/vertical/app/app.ts
init_core();
init_core();
var App = class _App {
  bold = signal(
    false,
    ...ngDevMode ? [{ debugName: "bold" }] : (
      /* istanbul ignore next */
      []
    )
  );
  italic = signal(
    false,
    ...ngDevMode ? [{ debugName: "italic" }] : (
      /* istanbul ignore next */
      []
    )
  );
  underlined = signal(
    false,
    ...ngDevMode ? [{ debugName: "underlined" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 14, vars: 3, consts: [["ngToolbar", "", "orientation", "vertical", "aria-label", "Text Formatting Tools"], [1, "group"], ["ngToolbarWidget", "", "value", "undo", "type", "button", "aria-label", "undo", "translate", "no", 1, "material-symbols-outlined"], ["ngToolbarWidget", "", "value", "redo", "type", "button", "aria-label", "redo", "translate", "no", 1, "material-symbols-outlined"], ["role", "separator", 1, "separator"], ["ngToolbarWidget", "", "value", "bold", "type", "button", "aria-label", "bold", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "value", "italic", "type", "button", "aria-label", "italic", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "value", "underlined", "type", "button", "aria-label", "underlined", "translate", "no", 1, "material-symbols-outlined", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275text(3, " undo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 3);
      \u0275\u0275text(5, " redo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(6, "div", 4);
      \u0275\u0275elementStart(7, "div", 1)(8, "button", 5);
      \u0275\u0275listener("click", function App_Template_button_click_8_listener() {
        return ctx.bold.set(!ctx.bold());
      });
      \u0275\u0275text(9, " format_bold ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "button", 6);
      \u0275\u0275listener("click", function App_Template_button_click_10_listener() {
        return ctx.italic.set(!ctx.italic());
      });
      \u0275\u0275text(11, " format_italic ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 7);
      \u0275\u0275listener("click", function App_Template_button_click_12_listener() {
        return ctx.underlined.set(!ctx.underlined());
      });
      \u0275\u0275text(13, " format_underlined ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275attribute("aria-pressed", ctx.bold());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", ctx.italic());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", ctx.underlined());
    }
  }, dependencies: [Toolbar, ToolbarWidget], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n}\n[ngToolbar][_ngcontent-%COMP%] {\n  gap: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  padding: 1rem 0.5rem;\n  border-radius: 0.5rem;\n  background-color: var(--%NS%septenary-contrast);\n}\n.group[_ngcontent-%COMP%] {\n  gap: 0.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.separator[_ngcontent-%COMP%] {\n  height: 1px;\n  align-self: center;\n  width: calc(100% - 1rem);\n  background-color: var(--%NS%quinary-contrast);\n}\n[ngToolbarWidget][_ngcontent-%COMP%] {\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 4px;\n  font-size: 1.25rem;\n  background-color: transparent;\n  color: var(--%NS%primary-contrast);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 10%, transparent);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:active {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 15%, transparent);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus {\n  outline-offset: -1px;\n  outline: 1px solid color-mix(in srgb, var(--%NS%hot-pink) 60%, transparent);\n}\n[ngToolbarWidget][aria-pressed=true][_ngcontent-%COMP%], \n[ngToolbarWidget][aria-checked=true][_ngcontent-%COMP%] {\n  color: color-mix(in srgb, var(--%NS%hot-pink) 80%, var(--%NS%primary-contrast));\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 10%, transparent);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Toolbar, ToolbarWidget], template: '<div ngToolbar orientation="vertical" aria-label="Text Formatting Tools">\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="undo"\n      type="button"\n      aria-label="undo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      undo\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="redo"\n      type="button"\n      aria-label="redo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      redo\n    </button>\n  </div>\n\n  <div class="separator" role="separator"></div>\n\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="bold"\n      type="button"\n      aria-label="bold"\n      class="material-symbols-outlined"\n      [attr.aria-pressed]="bold()"\n      (click)="bold.set(!bold())"\n      translate="no"\n    >\n      format_bold\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="italic"\n      type="button"\n      aria-label="italic"\n      class="material-symbols-outlined"\n      [attr.aria-pressed]="italic()"\n      (click)="italic.set(!italic())"\n      translate="no"\n    >\n      format_italic\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="underlined"\n      type="button"\n      aria-label="underlined"\n      class="material-symbols-outlined"\n      [attr.aria-pressed]="underlined()"\n      (click)="underlined.set(!underlined())"\n      translate="no"\n    >\n      format_underlined\n    </button>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/toolbar/src/vertical/app/app.css */\n:host {\n  display: flex;\n  justify-content: flex-start;\n}\n[ngToolbar] {\n  gap: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  padding: 1rem 0.5rem;\n  border-radius: 0.5rem;\n  background-color: var(--septenary-contrast);\n}\n.group {\n  gap: 0.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.separator {\n  height: 1px;\n  align-self: center;\n  width: calc(100% - 1rem);\n  background-color: var(--quinary-contrast);\n}\n[ngToolbarWidget] {\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 4px;\n  font-size: 1.25rem;\n  background-color: transparent;\n  color: var(--primary-contrast);\n}\n[ngToolbarWidget]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 10%, transparent);\n}\n[ngToolbarWidget]:active {\n  background-color: color-mix(in srgb, var(--primary-contrast) 15%, transparent);\n}\n[ngToolbarWidget]:focus {\n  outline-offset: -1px;\n  outline: 1px solid color-mix(in srgb, var(--hot-pink) 60%, transparent);\n}\n[ngToolbarWidget][aria-pressed=true],\n[ngToolbarWidget][aria-checked=true] {\n  color: color-mix(in srgb, var(--hot-pink) 80%, var(--primary-contrast));\n  background-color: color-mix(in srgb, var(--hot-pink) 10%, transparent);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/toolbar/src/vertical/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=032602da-17f9-5561-954a-ef8ee0c8a926
//# sourceMappingURL=chunk-CFJGBDXW.js.map
