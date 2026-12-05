import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateLeaveListener,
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

// src/content/examples/animations/src/app/enter-and-leave/leave-event.ts
init_core();
init_core();
function LeaveEvent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275animateLeaveListener(function LeaveEvent_Conditional_6_Template_div_animateleave_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.leavingFn($event));
    });
    \u0275\u0275domElementStart(1, "p");
    \u0275\u0275text(2, "Goodbye");
    \u0275\u0275domElementEnd()();
  }
}
var LeaveEvent = class _LeaveEvent {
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
  leavingFn(event) {
    event.animationComplete();
  }
  static \u0275fac = function LeaveEvent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveEvent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveEvent, selectors: [["app-leave-binding"]], decls: 7, vars: 1, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "leave-container"]], template: function LeaveEvent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2")(1, "code");
      \u0275\u0275text(2, "animate.leave");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(3, " Function Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "button", 0);
      \u0275\u0275domListener("click", function LeaveEvent_Template_button_click_4_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(5, "Toggle Element");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(6, LeaveEvent_Conditional_6_Template, 3, 0, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.isShown() ? 6 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  height: 200px;\n}\n.leave-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n  opacity: 1;\n  transition: opacity 200ms ease-in;\n}\n@starting-style {\n  .leave-container[_ngcontent-%COMP%] {\n    opacity: 0;\n  }\n}\n.leave-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.leaving[_ngcontent-%COMP%] {\n  opacity: 0;\n  transform: translateY(20px);\n  transition: opacity 500ms ease-out, transform 500ms ease-out;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=leave-event.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveEvent, [{
    type: Component,
    args: [{ selector: "app-leave-binding", template: '<!-- #docplaster -->\n<h2><code>animate.leave</code> Function Example</h2>\n\n<button type="button" class="toggle-btn" (click)="toggle()">Toggle Element</button>\n\n@if (isShown()) {\n  <div class="leave-container" (animate.leave)="leavingFn($event)">\n    <p>Goodbye</p>\n  </div>\n}\n', styles: ["/* src/content/examples/animations/src/app/enter-and-leave/leave-event.css */\n:host {\n  display: block;\n  height: 200px;\n}\n.leave-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px;\n  font-weight: bold;\n  font-size: 20px;\n  opacity: 1;\n  transition: opacity 200ms ease-in;\n}\n@starting-style {\n  .leave-container {\n    opacity: 0;\n  }\n}\n.leave-container p {\n  margin: 0;\n}\n.leaving {\n  opacity: 0;\n  transform: translateY(20px);\n  transition: opacity 500ms ease-out, transform 500ms ease-out;\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=leave-event.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveEvent, { className: "LeaveEvent", filePath: "src/content/examples/animations/src/app/enter-and-leave/leave-event.ts", lineNumber: 9 });
})();
export {
  LeaveEvent
};
//# debugId=76938659-400c-557f-99a3-9a68beb3c169
//# sourceMappingURL=chunk-NACJO7DO.js.map
