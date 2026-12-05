import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AVAIUZLS.js";

// src/content/examples/forms-overview/src/app/template/favorite-color/favorite-color.component.ts
init_core();
init_core();
var FavoriteColorTemplate = class _FavoriteColorTemplate {
  favoriteColor = signal(
    "",
    ...ngDevMode ? [{ debugName: "favoriteColor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function FavoriteColorTemplate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FavoriteColorTemplate)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FavoriteColorTemplate, selectors: [["app-template-favorite-color"]], decls: 2, vars: 1, consts: [["type", "text", 3, "ngModelChange", "ngModel"]], template: function FavoriteColorTemplate_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0, " Favorite Color: ");
      \u0275\u0275elementStart(1, "input", 0);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function FavoriteColorTemplate_Template_input_ngModelChange_1_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.favoriteColor, $event) || (ctx.favoriteColor = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.favoriteColor);
      \u0275\u0275control();
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FavoriteColorTemplate, [{
    type: Component,
    args: [{
      selector: "app-template-favorite-color",
      template: ` Favorite Color: <input type="text" [(ngModel)]="favoriteColor" /> `,
      imports: [FormsModule]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FavoriteColorTemplate, { className: "FavoriteColorTemplate", filePath: "src/content/examples/forms-overview/src/app/template/favorite-color/favorite-color.component.ts", lineNumber: 9 });
})();

export {
  FavoriteColorTemplate
};
//# debugId=60e4a4f7-76b0-5c65-9d59-529d8ed931a9
//# sourceMappingURL=chunk-626OLL3W.js.map
