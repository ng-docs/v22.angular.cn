import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  NgControlStatus,
  ReactiveFormsModule
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";

// src/content/examples/forms-overview/src/app/reactive/favorite-color/favorite-color.component.ts
init_core();
init_core();
var FavoriteColorReactive = class _FavoriteColorReactive {
  favoriteColorControl = new FormControl("");
  static \u0275fac = function FavoriteColorReactive_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FavoriteColorReactive)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FavoriteColorReactive, selectors: [["app-reactive-favorite-color"]], decls: 2, vars: 1, consts: [["type", "text", 3, "formControl"]], template: function FavoriteColorReactive_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0, " Favorite Color: ");
      \u0275\u0275elementStart(1, "input", 0);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("formControl", ctx.favoriteColorControl);
      \u0275\u0275control();
    }
  }, dependencies: [ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, FormControlDirective], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FavoriteColorReactive, [{
    type: Component,
    args: [{
      selector: "app-reactive-favorite-color",
      template: ` Favorite Color: <input type="text" [formControl]="favoriteColorControl" /> `,
      imports: [ReactiveFormsModule]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FavoriteColorReactive, { className: "FavoriteColorReactive", filePath: "src/content/examples/forms-overview/src/app/reactive/favorite-color/favorite-color.component.ts", lineNumber: 9 });
})();

export {
  FavoriteColorReactive
};
//# debugId=777f16a8-d824-59f1-9bfc-ae62da3836a7
//# sourceMappingURL=chunk-EGCSCHFT.js.map
