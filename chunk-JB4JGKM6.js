import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/enter-and-leave/enter.ts
init_core();
init_core();
function Enter_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275animateEnter("enter-animation");
    \u0275\u0275domElementStart(1, "p");
    \u0275\u0275text(2, "The box is entering.");
    \u0275\u0275domElementEnd()();
  }
}
var Enter = class _Enter {
  isShown = signal(
    false,
    ...ngDevMode ? [{ debugName: "isShown" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggle() {
    this.isShown.update((isShown) => !isShown);
  }
  static \u0275fac = function Enter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Enter)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Enter, selectors: [["app-enter"]], decls: 7, vars: 1, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "enter-container"]], template: function Enter_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2")(1, "code");
      \u0275\u0275text(2, "animate.enter");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(3, " Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "button", 0);
      \u0275\u0275domListener("click", function Enter_Template_button_click_4_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(5, "Toggle Element");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(6, Enter_Conditional_6_Template, 3, 0, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.isShown() ? 6 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  height: 200px;\n}\n.enter-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n}\n.enter-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.enter-animation[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slide-fade 1s;\n}\n@keyframes _ngcontent-%COMP%_slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=enter.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Enter, [{
    type: Component,
    args: [{ selector: "app-enter", template: '<!-- #docplaster -->\n<h2><code>animate.enter</code> Example</h2>\n\n<button type="button" class="toggle-btn" (click)="toggle()">Toggle Element</button>\n\n@if (isShown()) {\n  <div class="enter-container" animate.enter="enter-animation">\n    <p>The box is entering.</p>\n  </div>\n}\n', styles: ["/* src/content/examples/animations/src/app/enter-and-leave/enter.css */\n:host {\n  display: block;\n  height: 200px;\n}\n.enter-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n}\n.enter-container p {\n  margin: 0;\n}\n.enter-animation {\n  animation: slide-fade 1s;\n}\n@keyframes slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=enter.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Enter, { className: "Enter", filePath: "src/content/examples/animations/src/app/enter-and-leave/enter.ts", lineNumber: 9 });
})();
export {
  Enter
};
//# debugId=180467bb-66ce-51b1-800d-bebf7bf1870a
//# sourceMappingURL=chunk-JB4JGKM6.js.map
