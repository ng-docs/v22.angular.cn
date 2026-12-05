import {
  animate,
  keyframes,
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

// src/content/examples/animations/src/app/animations-package/open-close.ts
init_core();
init_core();
var OpenClose = class _OpenClose {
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
  static \u0275fac = function OpenClose_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenClose)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenClose, selectors: [["app-open-close"]], decls: 6, vars: 2, consts: [["type", "button", 3, "click"], [1, "open-close-container"]], template: function OpenClose_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "nav")(1, "button", 0);
      \u0275\u0275domListener("click", function OpenClose_Template_button_click_1_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(2, "Toggle Open/Close");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(3, "div", 1)(4, "p");
      \u0275\u0275text(5);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("@openClose", ctx.isOpen() ? "open" : "closed");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen() ? "Open" : "Closed", "!");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */"], data: { animation: [
    trigger("openClose", [
      state("open", style({
        height: "200px",
        opacity: 1,
        backgroundColor: "yellow"
      })),
      state("closed", style({
        height: "100px",
        opacity: 0.5,
        backgroundColor: "green"
      })),
      // ...
      transition("* => *", [
        animate("1s", keyframes([
          style({ opacity: 0.1, offset: 0.1 }),
          style({ opacity: 0.6, offset: 0.2 }),
          style({ opacity: 1, offset: 0.5 }),
          style({ opacity: 0.2, offset: 0.7 })
        ]))
      ])
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenClose, [{
    type: Component,
    args: [{ selector: "app-open-close", animations: [
      trigger("openClose", [
        state("open", style({
          height: "200px",
          opacity: 1,
          backgroundColor: "yellow"
        })),
        state("closed", style({
          height: "100px",
          opacity: 0.5,
          backgroundColor: "green"
        })),
        // ...
        transition("* => *", [
          animate("1s", keyframes([
            style({ opacity: 0.1, offset: 0.1 }),
            style({ opacity: 0.6, offset: 0.2 }),
            style({ opacity: 1, offset: 0.5 }),
            style({ opacity: 0.2, offset: 0.7 })
          ]))
        ])
      ])
    ], template: `<!-- #docplaster -->
<nav>
  <button type="button" (click)="toggle()">Toggle Open/Close</button>
</nav>

<div [@openClose]="isOpen() ? 'open' : 'closed'" class="open-close-container">
  <p>The box is now {{ isOpen() ? 'Open' : 'Closed' }}!</p>
</div>
`, styles: ["/* src/content/examples/animations/src/app/animations-package/open-close.css */\n:host {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenClose, { className: "OpenClose", filePath: "src/content/examples/animations/src/app/animations-package/open-close.ts", lineNumber: 41 });
})();
export {
  OpenClose
};
//# debugId=325f1e8a-e900-501e-a1e0-4f4eb5ee635c
//# sourceMappingURL=chunk-OKTZ4SK2.js.map
