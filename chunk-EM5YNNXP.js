import {
  HeroListEnterLeave
} from "./chunk-2L43HGQ2.js";
import {
  HEROES
} from "./chunk-LMTCVBF2.js";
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

// src/content/examples/animations/src/app/hero-list-enter-leave-page.ts
init_core();
init_core();
var HeroListEnterLeavePage = class _HeroListEnterLeavePage {
  heroes = HEROES.slice();
  onRemove(id) {
    this.heroes = this.heroes.filter((hero) => hero.id !== id);
  }
  static \u0275fac = function HeroListEnterLeavePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroListEnterLeavePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroListEnterLeavePage, selectors: [["app-hero-list-enter-leave-page"]], decls: 4, vars: 1, consts: [[3, "remove", "heroes"]], template: function HeroListEnterLeavePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Enter/Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "app-hero-list-enter-leave", 0);
      \u0275\u0275listener("remove", function HeroListEnterLeavePage_Template_app_hero_list_enter_leave_remove_3_listener($event) {
        return ctx.onRemove($event);
      });
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("heroes", ctx.heroes);
    }
  }, dependencies: [HeroListEnterLeave], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroListEnterLeavePage, [{
    type: Component,
    args: [{
      selector: "app-hero-list-enter-leave-page",
      template: `
    <section>
      <h2>Enter/Leave</h2>

      <app-hero-list-enter-leave
        [heroes]="heroes"
        (remove)="onRemove($event)"
      ></app-hero-list-enter-leave>
    </section>
  `,
      imports: [HeroListEnterLeave]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroListEnterLeavePage, { className: "HeroListEnterLeavePage", filePath: "src/content/examples/animations/src/app/hero-list-enter-leave-page.ts", lineNumber: 19 });
})();
export {
  HeroListEnterLeavePage
};
//# debugId=f0d0ef22-8901-5fc8-9652-c624073d41fa
//# sourceMappingURL=chunk-EM5YNNXP.js.map
