import {
  CdkDrag,
  CdkDropList,
  moveItemInArray,
  transferArrayItem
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/enter-predicate/app/app.ts
init_core();
init_core();
function CdkDragDropEnterPredicateExample_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const number_r1 = ctx.$implicit;
    \u0275\u0275property("cdkDragData", number_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(number_r1);
  }
}
function CdkDragDropEnterPredicateExample_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const number_r2 = ctx.$implicit;
    \u0275\u0275property("cdkDragData", number_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(number_r2);
  }
}
var CdkDragDropEnterPredicateExample = class _CdkDragDropEnterPredicateExample {
  all = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  even = [10];
  drop(event) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }
  /** Predicate function that only allows even numbers to be dropped into a list. */
  evenPredicate(item) {
    return item.data % 2 === 0;
  }
  /** Predicate function that doesn't allow items to be dropped into a list. */
  noReturnPredicate() {
    return false;
  }
  static \u0275fac = function CdkDragDropEnterPredicateExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropEnterPredicateExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropEnterPredicateExample, selectors: [["cdk-drag-drop-enter-predicate-example"]], decls: 12, vars: 4, consts: [[1, "example-container"], ["id", "all", "cdkDropList", "", "cdkDropListConnectedTo", "even", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData", "cdkDropListEnterPredicate"], ["cdkDrag", "", 1, "example-box", 3, "cdkDragData"], ["id", "even", "cdkDropList", "", "cdkDropListConnectedTo", "all", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData", "cdkDropListEnterPredicate"]], template: function CdkDragDropEnterPredicateExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2");
      \u0275\u0275text(2, "Available numbers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 1);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropEnterPredicateExample_Template_div_cdkDropListDropped_3_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(4, CdkDragDropEnterPredicateExample_For_5_Template, 2, 2, "div", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 0)(7, "h2");
      \u0275\u0275text(8, "Even numbers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 3);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropEnterPredicateExample_Template_div_cdkDropListDropped_9_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(10, CdkDragDropEnterPredicateExample_For_11_Template, 2, 2, "div", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkDropListData", ctx.all)("cdkDropListEnterPredicate", ctx.noReturnPredicate);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.all);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkDropListData", ctx.even)("cdkDropListEnterPredicate", ctx.evenPredicate);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.even);
    }
  }, dependencies: [CdkDropList, CdkDrag], styles: ["\n.example-container[_ngcontent-%COMP%] {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list[_ngcontent-%COMP%] {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2[_ngcontent-%COMP%] {\n  font-family: sans-serif;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box[_ngcontent-%COMP%]:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .example-box[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropEnterPredicateExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-enter-predicate-example", imports: [CdkDropList, CdkDrag], template: '<div class="example-container">\n  <h2>Available numbers</h2>\n\n  <div\n    id="all"\n    cdkDropList\n    [cdkDropListData]="all"\n    cdkDropListConnectedTo="even"\n    class="example-list"\n    (cdkDropListDropped)="drop($event)"\n    [cdkDropListEnterPredicate]="noReturnPredicate"\n  >\n    @for (number of all; track number) {\n      <div class="example-box" [cdkDragData]="number" cdkDrag>{{ number }}</div>\n    }\n  </div>\n</div>\n\n<div class="example-container">\n  <h2>Even numbers</h2>\n\n  <div\n    id="even"\n    cdkDropList\n    [cdkDropListData]="even"\n    cdkDropListConnectedTo="all"\n    class="example-list"\n    (cdkDropListDropped)="drop($event)"\n    [cdkDropListEnterPredicate]="evenPredicate"\n  >\n    @for (number of even; track number) {\n      <div class="example-box" cdkDrag [cdkDragData]="number">{{ number }}</div>\n    }\n  </div>\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/enter-predicate/app/app.css */\n.example-container {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2 {\n  font-family: sans-serif;\n}\n.example-box {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging .example-box:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropEnterPredicateExample, { className: "CdkDragDropEnterPredicateExample", filePath: "src/content/examples/drag-drop/src/enter-predicate/app/app.ts", lineNumber: 19 });
})();
export {
  CdkDragDropEnterPredicateExample
};
//# debugId=55508e48-a788-50aa-8894-7c9f19c2e2b5
//# sourceMappingURL=chunk-3M7M2QDN.js.map
