import {
  CdkDrag,
  CdkDropList,
  moveItemInArray
} from "./chunk-2C5X5FS6.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-OQQAJVND.js";
import "./chunk-KC2MTLQO.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/mixed-sorting/app/app.ts
init_core();
init_core();
function CdkDragDropMixedSortingExample_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
var CdkDragDropMixedSortingExample = class _CdkDragDropMixedSortingExample {
  items = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  drop(event) {
    moveItemInArray(this.items, event.previousIndex, event.currentIndex);
  }
  static \u0275fac = function CdkDragDropMixedSortingExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropMixedSortingExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropMixedSortingExample, selectors: [["cdk-drag-drop-mixed-sorting-example"]], decls: 3, vars: 0, consts: [["cdkDropList", "", "cdkDropListOrientation", "mixed", 1, "example-list", 3, "cdkDropListDropped"], ["cdkDrag", "", 1, "example-box"]], template: function CdkDragDropMixedSortingExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropMixedSortingExample_Template_div_cdkDropListDropped_0_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(1, CdkDragDropMixedSortingExample_For_2_Template, 2, 1, "div", 1, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.items);
    }
  }, dependencies: [CdkDropList, CdkDrag], styles: ["\n.example-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  width: 505px;\n  max-width: 100%;\n  gap: 15px;\n  padding: 15px;\n  border: solid 1px #ccc;\n  min-height: 60px;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border: solid 1px #ccc;\n  border-radius: 4px;\n  color: rgba(0, 0, 0, 0.87);\n  display: inline-block;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  text-align: center;\n  font-size: 14px;\n  min-width: 115px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropMixedSortingExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-mixed-sorting-example", imports: [CdkDropList, CdkDrag], template: '<div\n  cdkDropList\n  cdkDropListOrientation="mixed"\n  class="example-list"\n  (cdkDropListDropped)="drop($event)"\n>\n  @for (item of items; track item) {\n    <div class="example-box" cdkDrag>{{ item }}</div>\n  }\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/mixed-sorting/app/app.css */\n.example-list {\n  display: flex;\n  flex-wrap: wrap;\n  width: 505px;\n  max-width: 100%;\n  gap: 15px;\n  padding: 15px;\n  border: solid 1px #ccc;\n  min-height: 60px;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.example-box {\n  padding: 20px 10px;\n  border: solid 1px #ccc;\n  border-radius: 4px;\n  color: rgba(0, 0, 0, 0.87);\n  display: inline-block;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  text-align: center;\n  font-size: 14px;\n  min-width: 115px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropMixedSortingExample, { className: "CdkDragDropMixedSortingExample", filePath: "src/content/examples/drag-drop/src/mixed-sorting/app/app.ts", lineNumber: 13 });
})();
export {
  CdkDragDropMixedSortingExample
};
//# debugId=264e8303-f72e-59f7-bcc3-84c1a87d5915
//# sourceMappingURL=chunk-MAMMYG4Z.js.map
