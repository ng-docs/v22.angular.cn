import {
  animate,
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

// src/content/examples/animations/src/app/open-close.ts
init_core();
init_core();
var OpenClose = class _OpenClose {
  // #enddocregion events1, events, component
  logging = input(
    false,
    ...ngDevMode ? [{ debugName: "logging" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // #docregion component
  isOpen = true;
  toggle() {
    this.isOpen = !this.isOpen;
  }
  // #enddocregion component
  // #docregion events1, events
  onAnimationEvent(event) {
    if (!this.logging()) {
      return;
    }
    console.warn(`Animation Trigger: ${event.triggerName}`);
    console.warn(`Phase: ${event.phaseName}`);
    console.warn(`Total time: ${event.totalTime}`);
    console.warn(`From: ${event.fromState}`);
    console.warn(`To: ${event.toState}`);
    console.warn(`Element: ${event.element}`);
  }
  static \u0275fac = function OpenClose_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenClose)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OpenClose, selectors: [["app-open-close"]], inputs: { logging: [1, "logging"] }, decls: 5, vars: 2, consts: [["type", "button", 3, "click"], [1, "open-close-container"]], template: function OpenClose_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "button", 0);
      \u0275\u0275domListener("click", function OpenClose_Template_button_click_0_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(1, "Toggle Open/Close");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "div", 1);
      \u0275\u0275listener("@openClose.start", function OpenClose_Template_div_animation_openClose_start_2_listener($event) {
        return ctx.onAnimationEvent($event);
      })("@openClose.done", function OpenClose_Template_div_animation_openClose_done_2_listener($event) {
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
    trigger("openClose", [
      // #docregion state1
      // ...
      // #enddocregion events1
      state("open", style({
        height: "200px",
        opacity: 1,
        backgroundColor: "yellow"
      })),
      // #enddocregion state1
      // #docregion state2
      state("closed", style({
        height: "100px",
        opacity: 0.8,
        backgroundColor: "blue"
      })),
      // #enddocregion state2, trigger-wildcard1
      // #docregion transition1
      transition("open => closed", [animate("1s")]),
      // #enddocregion transition1
      // #docregion transition2
      transition("closed => open", [animate("0.5s")]),
      // #enddocregion transition2, component
      // #docregion trigger-wildcard1
      transition("* => closed", [animate("1s")]),
      transition("* => open", [animate("0.5s")]),
      // #enddocregion trigger-wildcard1
      // #docregion trigger-wildcard2
      transition("open <=> closed", [animate("0.5s")]),
      // #enddocregion trigger-wildcard2
      // #docregion transition4
      transition("* => open", [animate("1s", style({ opacity: "*" }))]),
      // #enddocregion transition4
      transition("* => *", [animate("1s")])
      // #enddocregion trigger-transition
      // #docregion component, trigger-wildcard1, events1
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenClose, [{
    type: Component,
    args: [{ selector: "app-open-close", animations: [
      trigger("openClose", [
        // #docregion state1
        // ...
        // #enddocregion events1
        state("open", style({
          height: "200px",
          opacity: 1,
          backgroundColor: "yellow"
        })),
        // #enddocregion state1
        // #docregion state2
        state("closed", style({
          height: "100px",
          opacity: 0.8,
          backgroundColor: "blue"
        })),
        // #enddocregion state2, trigger-wildcard1
        // #docregion transition1
        transition("open => closed", [animate("1s")]),
        // #enddocregion transition1
        // #docregion transition2
        transition("closed => open", [animate("0.5s")]),
        // #enddocregion transition2, component
        // #docregion trigger-wildcard1
        transition("* => closed", [animate("1s")]),
        transition("* => open", [animate("0.5s")]),
        // #enddocregion trigger-wildcard1
        // #docregion trigger-wildcard2
        transition("open <=> closed", [animate("0.5s")]),
        // #enddocregion trigger-wildcard2
        // #docregion transition4
        transition("* => open", [animate("1s", style({ opacity: "*" }))]),
        // #enddocregion transition4
        transition("* => *", [animate("1s")])
        // #enddocregion trigger-transition
        // #docregion component, trigger-wildcard1, events1
      ])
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OpenClose, { className: "OpenClose", filePath: "src/content/examples/animations/src/app/open-close.ts", lineNumber: 59 });
})();

export {
  OpenClose
};
//# debugId=d47aa176-a6a0-5402-a919-84753fc156aa
//# sourceMappingURL=chunk-G7R4ZYYR.js.map
