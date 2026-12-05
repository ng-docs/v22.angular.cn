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
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts
init_core();
init_core();
function EnterBinding_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275animateEnter(function EnterBinding_Conditional_6_Template_animateenter_cb() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.enterClass());
    });
    \u0275\u0275domElementStart(1, "p");
    \u0275\u0275text(2, "The box is entering.");
    \u0275\u0275domElementEnd()();
  }
}
var EnterBinding = class _EnterBinding {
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
  enterClass = signal(
    "enter-animation",
    ...ngDevMode ? [{ debugName: "enterClass" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function EnterBinding_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EnterBinding)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EnterBinding, selectors: [["app-enter-binding"]], decls: 7, vars: 1, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "enter-container"]], template: function EnterBinding_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2")(1, "code");
      \u0275\u0275text(2, "animate.enter");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(3, " Binding Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "button", 0);
      \u0275\u0275domListener("click", function EnterBinding_Template_button_click_4_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(5, "Toggle Element");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(6, EnterBinding_Conditional_6_Template, 3, 0, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.isShown() ? 6 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  height: 200px;\n}\n.enter-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n}\n.enter-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.enter-animation[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slide-fade 1s;\n}\n@keyframes _ngcontent-%COMP%_slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=enter-binding.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EnterBinding, [{
    type: Component,
    args: [{ selector: "app-enter-binding", template: '<!-- #docplaster -->\n<h2><code>animate.enter</code> Binding Example</h2>\n\n<button type="button" class="toggle-btn" (click)="toggle()">Toggle Element</button>\n\n@if (isShown()) {\n  <div class="enter-container" [animate.enter]="enterClass()">\n    <p>The box is entering.</p>\n  </div>\n}\n', styles: ["/* src/content/examples/animations/src/app/enter-and-leave/enter-binding.css */\n:host {\n  display: block;\n  height: 200px;\n}\n.enter-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n}\n.enter-container p {\n  margin: 0;\n}\n.enter-animation {\n  animation: slide-fade 1s;\n}\n@keyframes slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=enter-binding.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EnterBinding, { className: "EnterBinding", filePath: "src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts", lineNumber: 9 });
})();
export {
  EnterBinding
};
//# debugId=d42f899f-1847-529a-8b27-915aaead2e26
//# sourceMappingURL=chunk-F2Z6HO3C.js.map
