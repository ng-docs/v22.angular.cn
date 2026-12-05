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

// src/content/examples/animations/src/app/native-css/auto-height.ts
init_core();
init_core();
var AutoHeight = class _AutoHeight {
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
  static \u0275fac = function AutoHeight_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AutoHeight)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutoHeight, selectors: [["app-auto-height"]], decls: 8, vars: 3, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "container"], [1, "content"]], template: function AutoHeight_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2");
      \u0275\u0275text(1, "Auto Height Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "button", 0);
      \u0275\u0275domListener("click", function AutoHeight_Template_button_click_2_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(3, "Toggle Open/Close");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "div", 1)(5, "div", 2)(6, "p");
      \u0275\u0275text(7);
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275classProp("open", ctx.isOpen());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen() ? "Open" : "Closed", "!");
    }
  }, styles: ["\n.container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-rows: 0fr;\n  overflow: hidden;\n  transition: grid-template-rows 1s;\n}\n.container.open[_ngcontent-%COMP%] {\n  grid-template-rows: 1fr;\n}\n.container[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  min-height: 0;\n  transition: visibility 1s;\n  padding: 0 20px;\n  visibility: hidden;\n  margin-top: 1em;\n  font-weight: bold;\n  font-size: 20px;\n  background: #3b82f6;\n  color: #ebebeb;\n  overflow: hidden;\n}\n.container.open[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  visibility: visible;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=auto-height.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutoHeight, [{
    type: Component,
    args: [{ selector: "app-auto-height", template: `<!-- #docplaster -->
<h2>Auto Height Example</h2>

<button type="button" class="toggle-btn" (click)="toggle()">Toggle Open/Close</button>

<div class="container" [class.open]="isOpen()">
  <div class="content">
    <p>The box is now {{ isOpen() ? 'Open' : 'Closed' }}!</p>
  </div>
</div>
`, styles: ["/* src/content/examples/animations/src/app/native-css/auto-height.css */\n.container {\n  display: grid;\n  grid-template-rows: 0fr;\n  overflow: hidden;\n  transition: grid-template-rows 1s;\n}\n.container.open {\n  grid-template-rows: 1fr;\n}\n.container .content {\n  min-height: 0;\n  transition: visibility 1s;\n  padding: 0 20px;\n  visibility: hidden;\n  margin-top: 1em;\n  font-weight: bold;\n  font-size: 20px;\n  background: #3b82f6;\n  color: #ebebeb;\n  overflow: hidden;\n}\n.container.open .content {\n  visibility: visible;\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=auto-height.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutoHeight, { className: "AutoHeight", filePath: "src/content/examples/animations/src/app/native-css/auto-height.ts", lineNumber: 9 });
})();
export {
  AutoHeight
};
//# debugId=d1326f55-ebb3-578b-a77c-10c69da30882
//# sourceMappingURL=chunk-QZPOH4KA.js.map
