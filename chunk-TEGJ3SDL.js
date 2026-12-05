import {
  HEROES
} from "./chunk-LMTCVBF2.js";
import {
  HeroListAuto
} from "./chunk-27TFHMTS.js";
import "./chunk-2ZKJAIR4.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/hero-list-auto-page.ts
init_core();
init_core();
var HeroListAutoCalcPage = class _HeroListAutoCalcPage {
  heroes = HEROES.slice();
  onRemove(id) {
    this.heroes = this.heroes.filter((hero) => hero.id !== id);
  }
  static \u0275fac = function HeroListAutoCalcPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroListAutoCalcPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroListAutoCalcPage, selectors: [["app-hero-list-auto-page"]], decls: 4, vars: 1, consts: [[3, "remove", "heroes"]], template: function HeroListAutoCalcPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Automatic Calculation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "app-hero-list-auto", 0);
      \u0275\u0275listener("remove", function HeroListAutoCalcPage_Template_app_hero_list_auto_remove_3_listener($event) {
        return ctx.onRemove($event);
      });
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("heroes", ctx.heroes);
    }
  }, dependencies: [HeroListAuto], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroListAutoCalcPage, [{
    type: Component,
    args: [{
      selector: "app-hero-list-auto-page",
      template: `
    <section>
      <h2>Automatic Calculation</h2>

      <app-hero-list-auto [heroes]="heroes" (remove)="onRemove($event)" />
    </section>
  `,
      imports: [HeroListAuto]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroListAutoCalcPage, { className: "HeroListAutoCalcPage", filePath: "src/content/examples/animations/src/app/hero-list-auto-page.ts", lineNumber: 16 });
})();
export {
  HeroListAutoCalcPage
};
//# debugId=08b810eb-bc17-5cab-b8c8-5b1b1e7ada80
//# sourceMappingURL=chunk-TEGJ3SDL.js.map
