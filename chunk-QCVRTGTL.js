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

// src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts
init_core();
init_core();
function CdkDragDropHorizontalSortingExample_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const timePeriod_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(timePeriod_r1);
  }
}
var CdkDragDropHorizontalSortingExample = class _CdkDragDropHorizontalSortingExample {
  timePeriods = [
    "Bronze age",
    "Iron age",
    "Middle ages",
    "Early modern period",
    "Long nineteenth century"
  ];
  drop(event) {
    moveItemInArray(this.timePeriods, event.previousIndex, event.currentIndex);
  }
  static \u0275fac = function CdkDragDropHorizontalSortingExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropHorizontalSortingExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropHorizontalSortingExample, selectors: [["cdk-drag-drop-horizontal-sorting-example"]], decls: 3, vars: 0, consts: [["cdkDropList", "", "cdkDropListOrientation", "horizontal", 1, "example-list", 3, "cdkDropListDropped"], ["cdkDrag", "", 1, "example-box"]], template: function CdkDragDropHorizontalSortingExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropHorizontalSortingExample_Template_div_cdkDropListDropped_0_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(1, CdkDragDropHorizontalSortingExample_For_2_Template, 2, 1, "div", 1, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.timePeriods);
    }
  }, dependencies: [CdkDropList, CdkDrag], styles: ["\n.example-list[_ngcontent-%COMP%] {\n  width: 1000px;\n  max-width: 100%;\n  border: solid 1px #ccc;\n  min-height: 60px;\n  display: flex;\n  flex-direction: row;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border-right: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  flex-grow: 1;\n  flex-basis: 0;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box[_ngcontent-%COMP%]:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .example-box[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropHorizontalSortingExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-horizontal-sorting-example", imports: [CdkDropList, CdkDrag], template: '<div\n  cdkDropList\n  cdkDropListOrientation="horizontal"\n  class="example-list"\n  (cdkDropListDropped)="drop($event)"\n>\n  @for (timePeriod of timePeriods; track timePeriod) {\n    <div class="example-box" cdkDrag>{{ timePeriod }}</div>\n  }\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/horizontal-sorting/app/app.css */\n.example-list {\n  width: 1000px;\n  max-width: 100%;\n  border: solid 1px #ccc;\n  min-height: 60px;\n  display: flex;\n  flex-direction: row;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n}\n.example-box {\n  padding: 20px 10px;\n  border-right: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  flex-grow: 1;\n  flex-basis: 0;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging .example-box:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropHorizontalSortingExample, { className: "CdkDragDropHorizontalSortingExample", filePath: "src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts", lineNumber: 13 });
})();
export {
  CdkDragDropHorizontalSortingExample
};
//# debugId=50da2830-959c-5c75-94f7-5f97839b8939
//# sourceMappingURL=chunk-QCVRTGTL.js.map
