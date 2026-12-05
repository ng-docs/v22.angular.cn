import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateLeave,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/native-css/remove.ts
init_core();
init_core();
function Remove_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275animateLeave("deleting");
    \u0275\u0275domElementStart(1, "p");
    \u0275\u0275text(2, "The box is inserted");
    \u0275\u0275domElementEnd()();
  }
}
var Remove = class _Remove {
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
  static \u0275fac = function Remove_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Remove)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Remove, selectors: [["app-remove"]], decls: 6, vars: 1, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "insert-container"]], template: function Remove_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2");
      \u0275\u0275text(1, "Remove Element Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "nav")(3, "button", 0);
      \u0275\u0275domListener("click", function Remove_Template_button_click_3_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(4, "Toggle Element");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(5, Remove_Conditional_5_Template, 3, 0, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.isShown() ? 5 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.insert-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n  opacity: 1;\n  transition: opacity 200ms ease-in;\n}\n@starting-style {\n  .insert-container[_ngcontent-%COMP%] {\n    opacity: 0;\n  }\n}\n.insert-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.deleting[_ngcontent-%COMP%] {\n  opacity: 0;\n  transform: translateY(20px);\n  transition: opacity 500ms ease-out, transform 500ms ease-out;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=remove.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Remove, [{
    type: Component,
    args: [{ selector: "app-remove", template: '<!-- #docplaster -->\n<h2>Remove Element Example</h2>\n\n<nav>\n  <button type="button" class="toggle-btn" (click)="toggle()">Toggle Element</button>\n</nav>\n\n@if (isShown()) {\n  <div class="insert-container" animate.leave="deleting">\n    <p>The box is inserted</p>\n  </div>\n}\n', styles: ["/* src/content/examples/animations/src/app/native-css/remove.css */\n:host {\n  display: block;\n}\n.insert-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n  opacity: 1;\n  transition: opacity 200ms ease-in;\n}\n@starting-style {\n  .insert-container {\n    opacity: 0;\n  }\n}\n.insert-container p {\n  margin: 0;\n}\n.deleting {\n  opacity: 0;\n  transform: translateY(20px);\n  transition: opacity 500ms ease-out, transform 500ms ease-out;\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=remove.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Remove, { className: "Remove", filePath: "src/content/examples/animations/src/app/native-css/remove.ts", lineNumber: 9 });
})();
export {
  Remove
};
//# debugId=c7814b9d-9c77-5c8d-97d1-50d63dac46f4
//# sourceMappingURL=chunk-2O2U7KVM.js.map
