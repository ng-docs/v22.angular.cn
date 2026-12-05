import {
  Component,
  Input,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵstyleProp
} from "./chunk-AVAIUZLS.js";

// src/content/examples/accessibility/src/app/progress-bar.component.ts
init_core();
init_core();
var ExampleProgressbarComponent = class _ExampleProgressbarComponent {
  /** Current value of the progressbar. */
  value = input(
    0,
    ...ngDevMode ? [{ debugName: "value" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function ExampleProgressbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExampleProgressbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExampleProgressbarComponent, selectors: [["app-example-progressbar"]], hostAttrs: ["role", "progressbar", "aria-valuemin", "0", "aria-valuemax", "100"], hostVars: 1, hostBindings: function ExampleProgressbarComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      \u0275\u0275attribute("aria-valuenow", ctx.value());
    }
  }, inputs: { value: [1, "value"] }, decls: 1, vars: 2, consts: [[1, "bar"]], template: function ExampleProgressbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElement(0, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275styleProp("width", ctx.value(), "%");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 300px;\n  height: 25px;\n  border: 1px solid black;\n  margin-top: 16px;\n}\n.bar[_ngcontent-%COMP%] {\n  background: blue;\n  height: 100%;\n}\n/*# sourceMappingURL=progress-bar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleProgressbarComponent, [{
    type: Component,
    args: [{ selector: "app-example-progressbar", template: '<div class="bar" [style.width.%]="value()"></div>', host: {
      // Sets the role for this component to "progressbar"
      role: "progressbar",
      // Sets the minimum and maximum values for the progressbar role.
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      // Binding that updates the current value of the progressbar.
      "[attr.aria-valuenow]": "value()"
    }, styles: ["/* src/content/examples/accessibility/src/app/progress-bar.component.css */\n:host {\n  display: block;\n  width: 300px;\n  height: 25px;\n  border: 1px solid black;\n  margin-top: 16px;\n}\n.bar {\n  background: blue;\n  height: 100%;\n}\n/*# sourceMappingURL=progress-bar.component.css.map */\n"] }]
  }], null, { value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExampleProgressbarComponent, { className: "ExampleProgressbarComponent", filePath: "src/content/examples/accessibility/src/app/progress-bar.component.ts", lineNumber: 24 });
})();

export {
  ExampleProgressbarComponent
};
//# debugId=65735a8f-0494-55b8-8507-cfa0e712ad6a
//# sourceMappingURL=chunk-OEOZPWPZ.js.map
