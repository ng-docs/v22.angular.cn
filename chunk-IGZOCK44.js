import {
  CdkDrag,
  CdkDropList,
  CdkDropListGroup,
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

// src/content/examples/drag-drop/src/disable-sorting/app/app.ts
init_core();
init_core();
function CdkDragDropDisabledSortingExample_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
function CdkDragDropDisabledSortingExample_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2);
  }
}
var CdkDragDropDisabledSortingExample = class _CdkDragDropDisabledSortingExample {
  items = ["Carrots", "Tomatoes", "Onions", "Apples", "Avocados"];
  basket = ["Oranges", "Bananas", "Cucumbers"];
  drop(event) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }
  static \u0275fac = function CdkDragDropDisabledSortingExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropDisabledSortingExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropDisabledSortingExample, selectors: [["cdk-drag-drop-disabled-sorting-example"]], decls: 13, vars: 2, consts: [["cdkDropListGroup", ""], [1, "example-container"], ["cdkDropList", "", "cdkDropListSortingDisabled", "", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData"], ["cdkDrag", "", 1, "example-box"], ["cdkDropList", "", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData"]], template: function CdkDragDropDisabledSortingExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Available items");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropDisabledSortingExample_Template_div_cdkDropListDropped_4_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(5, CdkDragDropDisabledSortingExample_For_6_Template, 2, 1, "div", 3, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 1)(8, "h2");
      \u0275\u0275text(9, "Shopping basket");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 4);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropDisabledSortingExample_Template_div_cdkDropListDropped_10_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(11, CdkDragDropDisabledSortingExample_For_12_Template, 2, 1, "div", 3, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkDropListData", ctx.items);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.items);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkDropListData", ctx.basket);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.basket);
    }
  }, dependencies: [CdkDropListGroup, CdkDropList, CdkDrag], styles: ["\n.example-container[_ngcontent-%COMP%] {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list[_ngcontent-%COMP%] {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2[_ngcontent-%COMP%] {\n  font-family: sans-serif;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box[_ngcontent-%COMP%]:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .example-box[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropDisabledSortingExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-disabled-sorting-example", imports: [CdkDropListGroup, CdkDropList, CdkDrag], template: '<div cdkDropListGroup>\n  <div class="example-container">\n    <h2>Available items</h2>\n\n    <div\n      cdkDropList\n      [cdkDropListData]="items"\n      class="example-list"\n      cdkDropListSortingDisabled\n      (cdkDropListDropped)="drop($event)"\n    >\n      @for (item of items; track item) {\n        <div class="example-box" cdkDrag>{{ item }}</div>\n      }\n    </div>\n  </div>\n\n  <div class="example-container">\n    <h2>Shopping basket</h2>\n\n    <div\n      cdkDropList\n      [cdkDropListData]="basket"\n      class="example-list"\n      (cdkDropListDropped)="drop($event)"\n    >\n      @for (item of basket; track item) {\n        <div class="example-box" cdkDrag>{{ item }}</div>\n      }\n    </div>\n  </div>\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/disable-sorting/app/app.css */\n.example-container {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2 {\n  font-family: sans-serif;\n}\n.example-box {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging .example-box:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropDisabledSortingExample, { className: "CdkDragDropDisabledSortingExample", filePath: "src/content/examples/drag-drop/src/disable-sorting/app/app.ts", lineNumber: 20 });
})();
export {
  CdkDragDropDisabledSortingExample
};
//# debugId=7c571324-cfd8-52c8-a079-2f36e505366e
//# sourceMappingURL=chunk-IGZOCK44.js.map
