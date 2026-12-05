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
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/connected-sorting/app/app.ts
init_core();
init_core();
var _c0 = (a0) => [a0];
function CdkDragDropConnectedSortingExample_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
function CdkDragDropConnectedSortingExample_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2);
  }
}
var CdkDragDropConnectedSortingExample = class _CdkDragDropConnectedSortingExample {
  todo = ["Get to work", "Pick up groceries", "Go home", "Fall asleep"];
  done = ["Get up", "Brush teeth", "Take a shower", "Check e-mail", "Walk dog"];
  drop(event) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }
  static \u0275fac = function CdkDragDropConnectedSortingExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropConnectedSortingExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropConnectedSortingExample, selectors: [["cdk-drag-drop-connected-sorting-example"]], decls: 14, vars: 8, consts: [["todoList", "cdkDropList"], ["doneList", "cdkDropList"], [1, "example-container"], ["cdkDropList", "", 1, "example-list", 3, "cdkDropListDropped", "cdkDropListData", "cdkDropListConnectedTo"], ["cdkDrag", "", 1, "example-box"]], template: function CdkDragDropConnectedSortingExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "h2");
      \u0275\u0275text(2, "To do");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3, 0);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropConnectedSortingExample_Template_div_cdkDropListDropped_3_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(5, CdkDragDropConnectedSortingExample_For_6_Template, 2, 1, "div", 4, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 2)(8, "h2");
      \u0275\u0275text(9, "Done");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 3, 1);
      \u0275\u0275listener("cdkDropListDropped", function CdkDragDropConnectedSortingExample_Template_div_cdkDropListDropped_10_listener($event) {
        return ctx.drop($event);
      });
      \u0275\u0275repeaterCreate(12, CdkDragDropConnectedSortingExample_For_13_Template, 2, 1, "div", 4, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const todoList_r3 = \u0275\u0275reference(4);
      const doneList_r4 = \u0275\u0275reference(11);
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkDropListData", ctx.todo)("cdkDropListConnectedTo", \u0275\u0275pureFunction1(4, _c0, doneList_r4));
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.todo);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkDropListData", ctx.done)("cdkDropListConnectedTo", \u0275\u0275pureFunction1(6, _c0, todoList_r3));
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.done);
    }
  }, dependencies: [CdkDropList, CdkDrag], styles: ["\n.example-container[_ngcontent-%COMP%] {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list[_ngcontent-%COMP%] {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n  font-family: sans-serif;\n}\nh2[_ngcontent-%COMP%] {\n  font-family: sans-serif;\n}\n.example-box[_ngcontent-%COMP%] {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box[_ngcontent-%COMP%]:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .example-box[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropConnectedSortingExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-connected-sorting-example", imports: [CdkDropList, CdkDrag], template: '<div class="example-container">\n  <h2>To do</h2>\n\n  <div\n    cdkDropList\n    #todoList="cdkDropList"\n    [cdkDropListData]="todo"\n    [cdkDropListConnectedTo]="[doneList]"\n    class="example-list"\n    (cdkDropListDropped)="drop($event)"\n  >\n    @for (item of todo; track item) {\n      <div class="example-box" cdkDrag>{{ item }}</div>\n    }\n  </div>\n</div>\n\n<div class="example-container">\n  <h2>Done</h2>\n\n  <div\n    cdkDropList\n    #doneList="cdkDropList"\n    [cdkDropListData]="done"\n    [cdkDropListConnectedTo]="[todoList]"\n    class="example-list"\n    (cdkDropListDropped)="drop($event)"\n  >\n    @for (item of done; track item) {\n      <div class="example-box" cdkDrag>{{ item }}</div>\n    }\n  </div>\n</div>\n', styles: ["/* src/content/examples/drag-drop/src/connected-sorting/app/app.css */\n.example-container {\n  width: 400px;\n  max-width: 100%;\n  margin: 0 25px 25px 0;\n  display: inline-block;\n  vertical-align: top;\n}\n.example-list {\n  border: solid 1px #ccc;\n  min-height: 60px;\n  background: white;\n  border-radius: 4px;\n  overflow: hidden;\n  display: block;\n  font-family: sans-serif;\n}\nh2 {\n  font-family: sans-serif;\n}\n.example-box {\n  padding: 20px 10px;\n  border-bottom: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  box-sizing: border-box;\n  cursor: move;\n  background: white;\n  font-size: 14px;\n  font-family: sans-serif;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.example-box:last-child {\n  border: none;\n}\n.example-list.cdk-drop-list-dragging .example-box:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropConnectedSortingExample, { className: "CdkDragDropConnectedSortingExample", filePath: "src/content/examples/drag-drop/src/connected-sorting/app/app.ts", lineNumber: 19 });
})();
export {
  CdkDragDropConnectedSortingExample
};
//# debugId=0571db7a-b004-5bfe-903b-eb6f91afe829
//# sourceMappingURL=chunk-M6U4KPDO.js.map
