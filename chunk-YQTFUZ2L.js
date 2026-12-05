import {
  animate,
  query,
  stagger,
  style,
  transition,
  trigger
} from "./chunk-2ZKJAIR4.js";
import {
  Component,
  HostBinding,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵsyntheticHostProperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/animations-package/stagger.ts
init_core();
init_core();
function Stagger_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 1);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
var Stagger = class _Stagger {
  items = [1, 2, 3];
  static \u0275fac = function Stagger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Stagger)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Stagger, selectors: [["app-stagger"]], hostVars: 1, hostBindings: function Stagger_HostBindings(rf, ctx) {
    if (rf & 2) {
      \u0275\u0275syntheticHostProperty("@pageAnimations", ctx.items);
    }
  }, decls: 5, vars: 0, consts: [[1, "items"], [1, "item"]], template: function Stagger_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h2");
      \u0275\u0275text(1, "Stagger Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "ul", 0);
      \u0275\u0275repeaterCreate(3, Stagger_For_4_Template, 2, 1, "li", 1, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.items);
    }
  }, styles: ["\n.items[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=stagger.css.map */"], data: { animation: [
    trigger("pageAnimations", [
      transition(":enter", [
        query(".item", [
          style({ opacity: 0, transform: "translateY(-10px)" }),
          stagger(200, [animate("500ms ease-in", style({ opacity: 1, transform: "none" }))])
        ])
      ])
    ])
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Stagger, [{
    type: Component,
    args: [{ selector: "app-stagger", animations: [
      trigger("pageAnimations", [
        transition(":enter", [
          query(".item", [
            style({ opacity: 0, transform: "translateY(-10px)" }),
            stagger(200, [animate("500ms ease-in", style({ opacity: 1, transform: "none" }))])
          ])
        ])
      ])
    ], template: '<!-- #docplaster -->\n<h2>Stagger Example</h2>\n\n<ul class="items">\n  @for (item of items; track item) {\n    <li class="item">{{ item }}</li>\n  }\n</ul>\n', styles: ["/* src/content/examples/animations/src/app/animations-package/stagger.css */\n.items {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=stagger.css.map */\n"] }]
  }], null, { items: [{
    type: HostBinding,
    args: ["@pageAnimations"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Stagger, { className: "Stagger", filePath: "src/content/examples/animations/src/app/animations-package/stagger.ts", lineNumber: 21 });
})();
export {
  Stagger
};
//# debugId=88cabb96-08f7-5fc4-8ae5-dba7b025ee0d
//# sourceMappingURL=chunk-YQTFUZ2L.js.map
