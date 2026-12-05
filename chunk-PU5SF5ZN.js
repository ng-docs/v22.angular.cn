import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/native-css/open-close.ts
init_core();
init_core();
var OpenClose = class _OpenClose {
  isOpen = signal(
    true,
    ...ngDevMode ? [{ debugName: "isOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggle() {
    this.isOpen.update((isOpen) => !isOpen);
  }
  static \u0275fac = function OpenClose_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenClose)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenClose, selectors: [["app-open-close"]], decls: 7, vars: 3, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "open-close-container"]], template: function OpenClose_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2");
      \u0275\u0275text(1, "Open / Close Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "button", 0);
      \u0275\u0275domListener("click", function OpenClose_Template_button_click_2_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(3, "Toggle Open/Close");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "div", 1)(5, "p");
      \u0275\u0275text(6);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275classProp("open", ctx.isOpen());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen() ? "Open" : "Closed", "!");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  font-weight: bold;\n  font-size: 20px;\n  height: 100px;\n  opacity: 0.8;\n  background: #3b82f6;\n  color: #ebebeb;\n  transition-property:\n    height,\n    opacity,\n    background-color,\n    color;\n  transition-duration: 1s;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.open[_ngcontent-%COMP%] {\n  transition-duration: 0.5s;\n  height: 200px;\n  opacity: 1;\n  background: #475569;\n  color: #f9fafb;\n}\n/*# sourceMappingURL=open-close.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenClose, [{
    type: Component,
    args: [{ selector: "app-open-close", template: `<!-- #docplaster -->
<h2>Open / Close Example</h2>

<button type="button" class="toggle-btn" (click)="toggle()">Toggle Open/Close</button>

<div class="open-close-container" [class.open]="isOpen()">
  <p>The box is now {{ isOpen() ? 'Open' : 'Closed' }}!</p>
</div>
`, styles: ["/* src/content/examples/animations/src/app/native-css/open-close.css */\n:host {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  font-weight: bold;\n  font-size: 20px;\n  height: 100px;\n  opacity: 0.8;\n  background: #3b82f6;\n  color: #ebebeb;\n  transition-property:\n    height,\n    opacity,\n    background-color,\n    color;\n  transition-duration: 1s;\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.open {\n  transition-duration: 0.5s;\n  height: 200px;\n  opacity: 1;\n  background: #475569;\n  color: #f9fafb;\n}\n/*# sourceMappingURL=open-close.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenClose, { className: "OpenClose", filePath: "src/content/examples/animations/src/app/native-css/open-close.ts", lineNumber: 9 });
})();
export {
  OpenClose
};
//# debugId=976ac050-8571-529b-8bad-591ed076ba6f
//# sourceMappingURL=chunk-PU5SF5ZN.js.map
