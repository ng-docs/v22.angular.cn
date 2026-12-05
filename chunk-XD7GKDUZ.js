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

// src/content/examples/animations/src/app/open-close.4.ts
init_core();
init_core();
var OpenCloseChild = class _OpenCloseChild {
  isDisabled = false;
  isOpen = false;
  // #enddocregion toggle-animation
  toggleAnimations() {
    this.isDisabled = !this.isDisabled;
  }
  toggle() {
    this.isOpen = !this.isOpen;
  }
  static \u0275fac = function OpenCloseChild_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenCloseChild)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenCloseChild, selectors: [["app-open-close-toggle"]], decls: 9, vars: 3, consts: [["type", "button", 3, "click"], [1, "open-close-container"]], template: function OpenCloseChild_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "nav")(1, "button", 0);
      \u0275\u0275domListener("click", function OpenCloseChild_Template_button_click_1_listener() {
        return ctx.toggleAnimations();
      });
      \u0275\u0275text(2, "Toggle Animations");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "button", 0);
      \u0275\u0275domListener("click", function OpenCloseChild_Template_button_click_3_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(4, "Toggle Open/Closed");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(5, "div")(6, "div", 1)(7, "p");
      \u0275\u0275text(8);
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("@.disabled", ctx.isDisabled);
      \u0275\u0275advance();
      \u0275\u0275property("@childAnimation", ctx.isOpen ? "open" : "closed");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen ? "Open" : "Closed", "!");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */"], data: { animation: [
    trigger("childAnimation", [
      // ...
      // #enddocregion toggle-animation
      state("open", style({
        width: "250px",
        opacity: 1,
        backgroundColor: "yellow"
      })),
      state("closed", style({
        width: "100px",
        opacity: 0.8,
        backgroundColor: "blue"
      })),
      transition("* => *", [animate("1s")])
      // #docregion toggle-animation
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenCloseChild, [{
    type: Component,
    args: [{ selector: "app-open-close-toggle", animations: [
      trigger("childAnimation", [
        // ...
        // #enddocregion toggle-animation
        state("open", style({
          width: "250px",
          opacity: 1,
          backgroundColor: "yellow"
        })),
        state("closed", style({
          width: "100px",
          opacity: 0.8,
          backgroundColor: "blue"
        })),
        transition("* => *", [animate("1s")])
        // #docregion toggle-animation
      ])
    ], template: `<nav>
  <button type="button" (click)="toggleAnimations()">Toggle Animations</button>
  <button type="button" (click)="toggle()">Toggle Open/Closed</button>
</nav>
<!-- #docregion toggle-animation -->
<div [@.disabled]="isDisabled">
  <div [@childAnimation]="isOpen ? 'open' : 'closed'" class="open-close-container">
    <p>The box is now {{ isOpen ? 'Open' : 'Closed' }}!</p>
  </div>
</div>
<!-- #enddocregion toggle-animation -->
`, styles: ["/* src/content/examples/animations/src/app/open-close.css */\n:host {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenCloseChild, { className: "OpenCloseChild", filePath: "src/content/examples/animations/src/app/open-close.4.ts", lineNumber: 38 });
})();

export {
  OpenCloseChild
};
//# debugId=9b94d5a4-78ae-586b-a264-b47129eeca35
//# sourceMappingURL=chunk-XD7GKDUZ.js.map
