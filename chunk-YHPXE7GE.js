import {
  CdkDrag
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
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/free-drag-position/app/app.ts
init_core();
init_core();
var CdkDragDropFreeDragPositionExample = class _CdkDragDropFreeDragPositionExample {
  dragPosition = { x: 0, y: 0 };
  changePosition() {
    this.dragPosition = { x: this.dragPosition.x + 50, y: this.dragPosition.y + 50 };
  }
  static \u0275fac = function CdkDragDropFreeDragPositionExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropFreeDragPositionExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropFreeDragPositionExample, selectors: [["cdk-drag-drop-free-drag-position-example"]], decls: 5, vars: 1, consts: [["type", "button", 3, "click"], ["cdkDrag", "", 1, "example-box", 3, "cdkDragFreeDragPosition"]], template: function CdkDragDropFreeDragPositionExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p")(1, "button", 0);
      \u0275\u0275listener("click", function CdkDragDropFreeDragPositionExample_Template_button_click_1_listener() {
        return ctx.changePosition();
      });
      \u0275\u0275text(2, "Change element position");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(3, "div", 1);
      \u0275\u0275text(4, "Drag me around");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkDragFreeDragPosition", ctx.dragPosition);
    }
  }, dependencies: [CdkDrag], styles: ["\n.example-box[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  border: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  cursor: move;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  text-align: center;\n  background: #fff;\n  border-radius: 4px;\n  position: relative;\n  z-index: 1;\n  font-family: sans-serif;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.example-box[_ngcontent-%COMP%]:active {\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropFreeDragPositionExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-free-drag-position-example", imports: [CdkDrag], template: '<p>\n  <button type="button" (click)="changePosition()">Change element position</button>\n</p>\n\n<div class="example-box" cdkDrag [cdkDragFreeDragPosition]="dragPosition">Drag me around</div>\n', styles: ["/* src/content/examples/drag-drop/src/free-drag-position/app/app.css */\n.example-box {\n  width: 200px;\n  height: 200px;\n  border: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  cursor: move;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  text-align: center;\n  background: #fff;\n  border-radius: 4px;\n  position: relative;\n  z-index: 1;\n  font-family: sans-serif;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.example-box:active {\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropFreeDragPositionExample, { className: "CdkDragDropFreeDragPositionExample", filePath: "src/content/examples/drag-drop/src/free-drag-position/app/app.ts", lineNumber: 13 });
})();
export {
  CdkDragDropFreeDragPositionExample
};
//# debugId=8218c618-194b-59c1-bf6e-6e8499c509f7
//# sourceMappingURL=chunk-YHPXE7GE.js.map
