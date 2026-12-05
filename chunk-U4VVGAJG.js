import {
  CdkDrag,
  CdkDropList,
  copyArrayItem,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/copy-list/app/app.ts
init_core();
init_core();
var _c0 = (a0) => [a0];
function CdkDragDropCopyListExample_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r1 = ctx.$implicit;
    \u0275\u0275property("cdkDragData", product_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r1);
  }
}
function CdkDragDropCopyListExample_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r2);
  }
}
var CdkDragDropCopyListExample = class _CdkDragDropCopyListExample {
  products = ["Bananas", "Oranges", "Bread", "Butter", "Soda", "Eggs"];
  cart = ["Tomatoes"];
  drop(event) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      copyArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }
  static \u0275fac = function CdkDragDropCopyListExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropCopyListExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropCopyListExample, selectors: [["cdk-drag-drop-copy-list-example"]], decls: 13, vars: 5, consts: [["cartList", "cdkDropList"], [1, "example-container"], ["cdkDropList", "", "cdkDropListSortingDisabled", "", "cdkDropListHasAnchor", "", 1, "example-list", 3, "cdkDropListData", "cdkDropListConnectedTo"], ["cdkDrag", "", 1, "example-box", 3, "cdkDragData"], ["cdkDropList", "", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData"], ["cdkDrag", "", 1, "example-box"]], template: function CdkDragDropCopyListExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "h2");
      \u0275\u0275text(2, "Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 2);
      \u0275\u0275repeaterCreate(4, CdkDragDropCopyListExample_For_5_Template, 2, 2, "div", 3, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 1)(7, "h2");
      \u0275\u0275text(8, "Shopping cart");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 4, 0);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropCopyListExample_Template_div_cdkDropListDropped_9_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(11, CdkDragDropCopyListExample_For_12_Template, 2, 1, "div", 5, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const cartList_r3 = \u0275\u0275reference(10);
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkDropListData", ctx.products)("cdkDropListConnectedTo", \u0275\u0275pureFunction1(3, _c0, cartList_r3));
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.products);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkDropListData", ctx.cart);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.cart);
    }
  }, dependencies: [CdkDropList, CdkDrag], styles: ["\n.example-container[_ngcontent-%COMP%] {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n  font-family: sans-serif;\n}\n.example-list[_ngcontent-%COMP%] {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2[_ngcontent-%COMP%] {\n  font-family: sans-serif;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box[_ngcontent-%COMP%]:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .example-box[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropCopyListExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-copy-list-example", imports: [CdkDropList, CdkDrag], template: '<div class="example-container">\n  <h2>Products</h2>\n\n  <div\n    cdkDropList\n    [cdkDropListData]="products"\n    [cdkDropListConnectedTo]="[cartList]"\n    cdkDropListSortingDisabled\n    cdkDropListHasAnchor\n    class="example-list"\n  >\n    @for (product of products; track $index) {\n      <div class="example-box" cdkDrag [cdkDragData]="product">{{ product }}</div>\n    }\n  </div>\n</div>\n\n<div class="example-container">\n  <h2>Shopping cart</h2>\n\n  <div\n    cdkDropList\n    #cartList="cdkDropList"\n    [cdkDropListData]="cart"\n    class="example-list"\n    (cdkDropListDropped)="drop($event)"\n  >\n    @for (product of cart; track $index) {\n      <div class="example-box" cdkDrag>{{ product }}</div>\n    }\n  </div>\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/copy-list/app/app.css */\n.example-container {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n  font-family: sans-serif;\n}\n.example-list {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n}\nh2 {\n  font-family: sans-serif;\n}\n.example-box {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging .example-box:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropCopyListExample, { className: "CdkDragDropCopyListExample", filePath: "src/content/examples/drag-drop/src/copy-list/app/app.ts", lineNumber: 19 });
})();
export {
  CdkDragDropCopyListExample
};
//# debugId=f3fa0f31-c601-5274-b794-496ad55fb072
//# sourceMappingURL=chunk-U4VVGAJG.js.map
