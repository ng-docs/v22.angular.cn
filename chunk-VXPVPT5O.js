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
  Input,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/open-close.1.ts
init_core();
init_core();
var OpenCloseKeyframeComponent = class _OpenCloseKeyframeComponent {
  isOpen = false;
  toggle() {
    this.isOpen = !this.isOpen;
  }
  logging = input(
    false,
    ...ngDevMode ? [{ debugName: "logging" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onAnimationEvent(event) {
    if (!this.logging()) {
      return;
    }
  }
  static \u0275fac = function OpenCloseKeyframeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenCloseKeyframeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenCloseKeyframeComponent, selectors: [["app-open-close"]], inputs: { logging: [1, "logging"] }, decls: 5, vars: 2, consts: [["type", "button", 3, "click"], [1, "open-close-container"]], template: function OpenCloseKeyframeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "button", 0);
      \u0275\u0275domListener("click", function OpenCloseKeyframeComponent_Template_button_click_0_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(1, "Toggle Open/Close");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "div", 1);
      \u0275\u0275listener("@openClose.start", function OpenCloseKeyframeComponent_Template_div_animation_openClose_start_2_listener($event) {
        return ctx.onAnimationEvent($event);
      })("@openClose.done", function OpenCloseKeyframeComponent_Template_div_animation_openClose_done_2_listener($event) {
        return ctx.onAnimationEvent($event);
      });
      \u0275\u0275domElementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("@openClose", ctx.isOpen ? "open" : "closed");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("The box is now ", ctx.isOpen ? "Open" : "Closed", "!");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container[_ngcontent-%COMP%] {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */"], data: { animation: [
    // #docregion trigger
    trigger("openClose", [
      state("open", style({
        height: "200px",
        opacity: 1,
        backgroundColor: "yellow"
      })),
      state("close", style({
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
    // #enddocregion trigger
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenCloseKeyframeComponent, [{
    type: Component,
    args: [{ selector: "app-open-close", animations: [
      // #docregion trigger
      trigger("openClose", [
        state("open", style({
          height: "200px",
          opacity: 1,
          backgroundColor: "yellow"
        })),
        state("close", style({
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
      // #enddocregion trigger
    ], template: `<button type="button" (click)="toggle()">Toggle Open/Close</button>

<div
  [@openClose]="isOpen ? 'open' : 'closed'"
  (@openClose.start)="onAnimationEvent($event)"
  (@openClose.done)="onAnimationEvent($event)"
  class="open-close-container"
>
  <p>The box is now {{ isOpen ? 'Open' : 'Closed' }}!</p>
</div>
`, styles: ["/* src/content/examples/animations/src/app/open-close.css */\n:host {\n  display: block;\n  margin-top: 1rem;\n}\n.open-close-container {\n  border: 1px solid #dddddd;\n  margin-top: 1em;\n  padding: 20px 20px 0px 20px;\n  color: #000000;\n  font-weight: bold;\n  font-size: 20px;\n}\n/*# sourceMappingURL=open-close.css.map */\n"] }]
  }], null, { logging: [{ type: Input, args: [{ isSignal: true, alias: "logging", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenCloseKeyframeComponent, { className: "OpenCloseKeyframeComponent", filePath: "src/content/examples/animations/src/app/open-close.1.ts", lineNumber: 51 });
})();
export {
  OpenCloseKeyframeComponent
};
//# debugId=44c61f67-05ec-5535-bbfa-f3dfaf73c12b
//# sourceMappingURL=chunk-VXPVPT5O.js.map
