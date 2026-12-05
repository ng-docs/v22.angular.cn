import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵinterpolate1,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵstyleMap,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/native-css/stagger.ts
init_core();
init_core();
function Stagger_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    \u0275\u0275styleMap(\u0275\u0275interpolate1("--index: ", $index_r2));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
function Stagger_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "ul", 2);
    \u0275\u0275repeaterCreate(1, Stagger_Conditional_5_For_2_Template, 2, 4, "li", 3, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.items);
  }
}
var Stagger = class _Stagger {
  show = signal(
    true,
    ...ngDevMode ? [{ debugName: "show" }] : (
      /* istanbul ignore next */
      []
    )
  );
  items = [1, 2, 3];
  refresh() {
    this.show.set(false);
    setTimeout(() => {
      this.show.set(true);
    }, 10);
  }
  static \u0275fac = function Stagger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Stagger)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Stagger, selectors: [["app-stagger"]], decls: 6, vars: 1, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "items-container"], [1, "items"], [1, "item", 3, "style"], [1, "item"]], template: function Stagger_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h1");
      \u0275\u0275text(1, "Stagger Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "button", 0);
      \u0275\u0275domListener("click", function Stagger_Template_button_click_2_listener() {
        return ctx.refresh();
      });
      \u0275\u0275text(3, "Refresh");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "div", 1);
      \u0275\u0275conditionalCreate(5, Stagger_Conditional_5_Template, 3, 0, "ul", 2);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.show() ? 5 : -1);
    }
  }, styles: ["\n.items-container[_ngcontent-%COMP%] {\n  min-height: 4.5rem;\n}\n.items[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.items[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  transition-property: opacity, transform;\n  transition-duration: 500ms;\n  transition-delay: calc(200ms * var(--%NS%index));\n}\n@starting-style {\n  .items[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n    opacity: 0;\n    transform: translateX(-10px);\n  }\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=stagger.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Stagger, [{
    type: Component,
    args: [{ selector: "app-stagger", template: '<!-- #docplaster -->\n<h1>Stagger Example</h1>\n<button type="button" class="toggle-btn" (click)="refresh()">Refresh</button>\n<div class="items-container">\n  @if (show()) {\n    <ul class="items">\n      @for (item of items; track $index) {\n        <li class="item" style="--index: {{ $index }}">{{ item }}</li>\n      }\n    </ul>\n  }\n</div>\n', styles: ["/* src/content/examples/animations/src/app/native-css/stagger.css */\n.items-container {\n  min-height: 4.5rem;\n}\n.items {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.items .item {\n  transition-property: opacity, transform;\n  transition-duration: 500ms;\n  transition-delay: calc(200ms * var(--index));\n}\n@starting-style {\n  .items .item {\n    opacity: 0;\n    transform: translateX(-10px);\n  }\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=stagger.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Stagger, { className: "Stagger", filePath: "src/content/examples/animations/src/app/native-css/stagger.ts", lineNumber: 9 });
})();
export {
  Stagger
};
//# debugId=9124bff9-7a3c-5c43-8f55-f09bfba6eb89
//# sourceMappingURL=chunk-BHKWUKGL.js.map
