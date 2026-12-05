import {
  ExampleProgressbarComponent
} from "./chunk-OEOZPWPZ.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/accessibility/src/app/app.component.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  progress = 0;
  setProgress($event) {
    this.progress = +$event.target.value;
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 6, vars: 2, consts: [["for", "progress-value"], ["id", "progress-value", "type", "number", "min", "0", "max", "100", 3, "input", "value"], ["aria-label", "Example of a progress bar", 3, "value"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Accessibility Example");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "label", 0);
      \u0275\u0275text(3, " Enter an example progress value ");
      \u0275\u0275elementStart(4, "input", 1);
      \u0275\u0275listener("input", function AppComponent_Template_input_input_4_listener($event) {
        return ctx.setProgress($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275element(5, "app-example-progressbar", 2);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.progress);
      \u0275\u0275advance();
      \u0275\u0275property("value", ctx.progress);
    }
  }, dependencies: [ExampleProgressbarComponent], styles: ["\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [ExampleProgressbarComponent], template: '<h1>Accessibility Example</h1>\n<!-- #docregion template -->\n<label for="progress-value">\n  Enter an example progress value\n  <input\n    id="progress-value"\n    type="number"\n    min="0"\n    max="100"\n    [value]="progress"\n    (input)="setProgress($event)"\n  />\n</label>\n\n<!-- The user of the progressbar sets an aria-label to communicate what the progress means. -->\n<app-example-progressbar [value]="progress" aria-label="Example of a progress bar" />\n<!-- #enddocregion template -->\n', styles: ["/* src/content/examples/accessibility/src/app/app.component.css */\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/accessibility/src/app/app.component.ts", lineNumber: 10 });
})();
export {
  AppComponent
};
//# debugId=993ffe3c-42e3-51c1-b045-4d02f1e6c093
//# sourceMappingURL=chunk-FCRDEVES.js.map
