import {
  HeroListGroups
} from "./chunk-6WPNIGNM.js";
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

// src/content/examples/animations/src/app/hero-list-group-page.ts
init_core();
init_core();
var HeroListGroupPage = class _HeroListGroupPage {
  heroes = HEROES.slice();
  onRemove(id) {
    this.heroes = this.heroes.filter((hero) => hero.id !== id);
  }
  static \u0275fac = function HeroListGroupPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroListGroupPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroListGroupPage, selectors: [["app-hero-list-groups-page"]], decls: 4, vars: 1, consts: [[3, "remove", "heroes"]], template: function HeroListGroupPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Hero List Group");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "app-hero-list-groups", 0);
      \u0275\u0275listener("remove", function HeroListGroupPage_Template_app_hero_list_groups_remove_3_listener($event) {
        return ctx.onRemove($event);
      });
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("heroes", ctx.heroes);
    }
  }, dependencies: [HeroListGroups], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroListGroupPage, [{
    type: Component,
    args: [{
      selector: "app-hero-list-groups-page",
      template: `
    <section>
      <h2>Hero List Group</h2>

      <app-hero-list-groups [heroes]="heroes" (remove)="onRemove($event)" />
    </section>
  `,
      imports: [HeroListGroups]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroListGroupPage, { className: "HeroListGroupPage", filePath: "src/content/examples/animations/src/app/hero-list-group-page.ts", lineNumber: 16 });
})();
export {
  HeroListGroupPage
};
//# debugId=3c0a235f-9dda-5e41-9ab7-2afe4cbf56ec
//# sourceMappingURL=chunk-GE7RPF6Z.js.map
