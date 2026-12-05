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

// src/content/examples/animations/src/app/status-slider.ts
init_core();
init_core();
var StatusSlider = class _StatusSlider {
  status = "inactive";
  toggle() {
    if (this.status === "active") {
      this.status = "inactive";
    } else {
      this.status = "active";
    }
  }
  static \u0275fac = function StatusSlider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StatusSlider)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusSlider, selectors: [["app-status-slider"]], decls: 5, vars: 2, consts: [["type", "button", 3, "click"], [1, "box"]], template: function StatusSlider_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "nav")(1, "button", 0);
      \u0275\u0275domListener("click", function StatusSlider_Template_button_click_1_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(2, "Toggle Status");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(3, "div", 1);
      \u0275\u0275text(4);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("@slideStatus", ctx.status);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.status == "active" ? "Active" : "Inactive", "\n");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.box[_ngcontent-%COMP%] {\n  width: 300px;\n  border: 5px solid black;\n  display: block;\n  line-height: 300px;\n  text-align: center;\n  font-size: 50px;\n  color: white;\n}\n/*# sourceMappingURL=status-slider.css.map */"], data: { animation: [
    trigger("slideStatus", [
      state("inactive", style({ backgroundColor: "blue" })),
      state("active", style({ backgroundColor: "#754600" })),
      // #docregion keyframesWithOffsets
      transition("* => active", [
        animate("2s", keyframes([
          style({ backgroundColor: "blue", offset: 0 }),
          style({ backgroundColor: "red", offset: 0.8 }),
          style({ backgroundColor: "#754600", offset: 1 })
        ]))
      ]),
      transition("* => inactive", [
        animate("2s", keyframes([
          style({ backgroundColor: "#754600", offset: 0 }),
          style({ backgroundColor: "red", offset: 0.2 }),
          style({ backgroundColor: "blue", offset: 1 })
        ]))
      ]),
      // #enddocregion keyframesWithOffsets
      // #docregion keyframes
      transition("* => active", [
        animate("2s", keyframes([
          style({ backgroundColor: "blue" }),
          style({ backgroundColor: "red" }),
          style({ backgroundColor: "orange" })
        ]))
        // #enddocregion keyframes
      ])
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusSlider, [{
    type: Component,
    args: [{ selector: "app-status-slider", animations: [
      trigger("slideStatus", [
        state("inactive", style({ backgroundColor: "blue" })),
        state("active", style({ backgroundColor: "#754600" })),
        // #docregion keyframesWithOffsets
        transition("* => active", [
          animate("2s", keyframes([
            style({ backgroundColor: "blue", offset: 0 }),
            style({ backgroundColor: "red", offset: 0.8 }),
            style({ backgroundColor: "#754600", offset: 1 })
          ]))
        ]),
        transition("* => inactive", [
          animate("2s", keyframes([
            style({ backgroundColor: "#754600", offset: 0 }),
            style({ backgroundColor: "red", offset: 0.2 }),
            style({ backgroundColor: "blue", offset: 1 })
          ]))
        ]),
        // #enddocregion keyframesWithOffsets
        // #docregion keyframes
        transition("* => active", [
          animate("2s", keyframes([
            style({ backgroundColor: "blue" }),
            style({ backgroundColor: "red" }),
            style({ backgroundColor: "orange" })
          ]))
          // #enddocregion keyframes
        ])
      ])
    ], template: `<nav>
  <button type="button" (click)="toggle()">Toggle Status</button>
</nav>

<div [@slideStatus]="status" class="box">
  {{ status == 'active' ? 'Active' : 'Inactive' }}
</div>
`, styles: ["/* src/content/examples/animations/src/app/status-slider.css */\n:host {\n  display: block;\n}\n.box {\n  width: 300px;\n  border: 5px solid black;\n  display: block;\n  line-height: 300px;\n  text-align: center;\n  font-size: 50px;\n  color: white;\n}\n/*# sourceMappingURL=status-slider.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusSlider, { className: "StatusSlider", filePath: "src/content/examples/animations/src/app/status-slider.ts", lineNumber: 51 });
})();

export {
  StatusSlider
};
//# debugId=4bc3f9d9-d7cc-58dc-b64c-c2e33a239b19
//# sourceMappingURL=chunk-HAJVGIOI.js.map
