import {
  ActorFormReactiveComponent
} from "./chunk-PVB7N4PT.js";
import {
  ActorFormTemplateComponent
} from "./chunk-E3VA2LAF.js";
import "./chunk-6IURXPU6.js";
import {
  FormsModule,
  ReactiveFormsModule
} from "./chunk-3AATPJ6B.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/form-validation/src/app/app.component.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 5, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Form validation example");
      \u0275\u0275elementEnd();
      \u0275\u0275element(2, "app-actor-form-template")(3, "hr")(4, "app-actor-form-reactive");
    }
  }, dependencies: [
    ActorFormReactiveComponent,
    FormsModule,
    ReactiveFormsModule,
    ActorFormTemplateComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{
      selector: "app-root",
      template: `<h1>Form validation example</h1>
    <app-actor-form-template />
    <hr />
    <app-actor-form-reactive />`,
      imports: [
        ActorFormReactiveComponent,
        FormsModule,
        ReactiveFormsModule,
        ActorFormTemplateComponent
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/form-validation/src/app/app.component.ts", lineNumber: 20 });
})();
export {
  AppComponent
};
//# debugId=af88da15-cfc0-5414-ac20-1e20f7e773e9
//# sourceMappingURL=chunk-3GJLP3DG.js.map
