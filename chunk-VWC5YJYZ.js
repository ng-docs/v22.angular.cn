import {
  animate,
  state,
  style,
  transition,
  trigger
} from "./chunk-2ZKJAIR4.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/animations-package/auto-height.ts
init_core();
init_core();
var AutoHeight = class _AutoHeight {
  isOpen = signal(
    false,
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AutoHeight, selectors: [["app-open-close"]], decls: 8, vars: 2, consts: [["type", "button", 3, "click"], [1, "container"], [1, "content"]], template: function AutoHeight_Template(rf, ctx) {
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
      \u0275\u0275property("@openClose", ctx.isOpen() ? true : false);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen() ? "Open" : "Closed", "!");
    }
  }, styles: ["\n.container[_ngcontent-%COMP%] {\n  display: block;\n  overflow: hidden;\n}\n.container[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  padding: 20px;\n  margin-top: 1em;\n  font-weight: bold;\n  font-size: 20px;\n  background: #3b82f6;\n  color: #ebebeb;\n}\n/*# sourceMappingURL=auto-height.css.map */"], data: { animation: [
    trigger("openClose", [
      state("true", style({ height: "*" })),
      state("false", style({ height: "0px" })),
      transition("false <=> true", animate(1e3))
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutoHeight, [{
    type: Component,
    args: [{ selector: "app-open-close", animations: [
      trigger("openClose", [
        state("true", style({ height: "*" })),
        state("false", style({ height: "0px" })),
        transition("false <=> true", animate(1e3))
      ])
    ], template: `<!-- #docplaster -->
<h2>Auto Height Example</h2>

<button type="button" (click)="toggle()">Toggle Open/Close</button>

<div class="container" [@openClose]="isOpen() ? true : false">
  <div class="content">
    <p>The box is now {{ isOpen() ? 'Open' : 'Closed' }}!</p>
  </div>
</div>
`, styles: ["/* src/content/examples/animations/src/app/animations-package/auto-height.css */\n.container {\n  display: block;\n  overflow: hidden;\n}\n.container .content {\n  padding: 20px;\n  margin-top: 1em;\n  font-weight: bold;\n  font-size: 20px;\n  background: #3b82f6;\n  color: #ebebeb;\n}\n/*# sourceMappingURL=auto-height.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AutoHeight, { className: "AutoHeight", filePath: "src/content/examples/animations/src/app/animations-package/auto-height.ts", lineNumber: 16 });
})();
export {
  AutoHeight
};
//# debugId=7f8203b6-724e-5e5d-9946-2fa6df87a780
//# sourceMappingURL=chunk-VWC5YJYZ.js.map
