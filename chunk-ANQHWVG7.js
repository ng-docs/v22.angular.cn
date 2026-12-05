import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateLeave,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/native-css/reorder.ts
init_core();
init_core();
function Reorder_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li", 2);
    \u0275\u0275animateLeave("fade");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
var Reorder = class _Reorder {
  show = signal(
    true,
    ...ngDevMode ? [{ debugName: "show" }] : (
      /* istanbul ignore next */
      []
    )
  );
  items = ["stuff", "things", "cheese", "paper", "scissors", "rock"];
  randomize() {
    const randItems = [...this.items];
    const newItems = [];
    for (let i of this.items) {
      const max = this.items.length - newItems.length;
      const randNum = Math.floor(Math.random() * max);
      newItems.push(...randItems.splice(randNum, 1));
    }
    this.items = newItems;
  }
  static \u0275fac = function Reorder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Reorder)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Reorder, selectors: [["app-reorder"]], decls: 7, vars: 0, consts: [["type", "button", 1, "toggle-btn", 3, "click"], [1, "items"], [1, "item"]], template: function Reorder_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h1");
      \u0275\u0275text(1, "Reordering List Example");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(2, "button", 0);
      \u0275\u0275domListener("click", function Reorder_Template_button_click_2_listener() {
        return ctx.randomize();
      });
      \u0275\u0275text(3, "Randomize");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "ul", 1);
      \u0275\u0275repeaterCreate(5, Reorder_For_6_Template, 2, 1, "li", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.items);
    }
  }, styles: ["\n.items[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.items[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n  transition-property: opacity, transform;\n  transition-duration: 500ms;\n}\n@starting-style {\n  .items[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%] {\n    opacity: 0;\n    transform: translateX(-10px);\n  }\n}\n.items[_ngcontent-%COMP%]   .item.fade[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fade-out 500ms;\n}\n@keyframes _ngcontent-%COMP%_fade-out {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--%NS%primary-contrast, black);\n  color: var(--%NS%primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=reorder.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Reorder, [{
    type: Component,
    args: [{ selector: "app-reorder", template: '<!-- #docplaster -->\n<h1>Reordering List Example</h1>\n<button type="button" class="toggle-btn" (click)="randomize()">Randomize</button>\n\n<ul class="items">\n  @for (item of items; track item) {\n    <li class="item" animate.leave="fade">{{ item }}</li>\n  }\n</ul>\n', styles: ["/* src/content/examples/animations/src/app/native-css/reorder.css */\n.items {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.items .item {\n  transition-property: opacity, transform;\n  transition-duration: 500ms;\n}\n@starting-style {\n  .items .item {\n    opacity: 0;\n    transform: translateX(-10px);\n  }\n}\n.items .item.fade {\n  animation: fade-out 500ms;\n}\n@keyframes fade-out {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.toggle-btn {\n  background: transparent;\n  border: 1px solid var(--primary-contrast, black);\n  color: var(--primary-contrast, black);\n  padding: 10px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=reorder.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Reorder, { className: "Reorder", filePath: "src/content/examples/animations/src/app/native-css/reorder.ts", lineNumber: 9 });
})();
export {
  Reorder
};
//# debugId=6b4a9b05-119f-57fc-b254-6d6dd1f21878
//# sourceMappingURL=chunk-ANQHWVG7.js.map
