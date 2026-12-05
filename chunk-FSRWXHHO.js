import {
  CdkDrag
} from "./chunk-2C5X5FS6.js";
import {
  Overlay,
  TemplatePortal
} from "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  forwardRef,
  init_core,
  inject,
  setClassMetadata,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵqueryAdvance,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/drag-drop/src/root-element/app/app.ts
init_core();
init_core();
function CdkDragDropRootElementExample_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1, " Drag the dialog around! ");
    \u0275\u0275elementEnd();
  }
}
var CdkDragDropRootElementExample = class _CdkDragDropRootElementExample {
  _overlay = inject(Overlay);
  _viewContainerRef = inject(ViewContainerRef);
  _dialogTemplate = viewChild.required(
    TemplateRef,
    ...ngDevMode ? [{ debugName: "_dialogTemplate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _overlayRef;
  _portal;
  ngAfterViewInit() {
    this._portal = new TemplatePortal(this._dialogTemplate(), this._viewContainerRef);
    this._overlayRef = this._overlay.create({
      positionStrategy: this._overlay.position().global().centerHorizontally().centerVertically(),
      hasBackdrop: true
    });
    this._overlayRef.backdropClick().subscribe(() => this._overlayRef.detach());
  }
  ngOnDestroy() {
    this._overlayRef.dispose();
  }
  openDialog() {
    this._overlayRef.attach(this._portal);
  }
  static \u0275fac = function CdkDragDropRootElementExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragDropRootElementExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CdkDragDropRootElementExample, selectors: [["cdk-drag-drop-root-element-example"]], viewQuery: function CdkDragDropRootElementExample_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._dialogTemplate, TemplateRef, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 3, vars: 0, consts: [["type", "button", 3, "click"], ["cdkDrag", "", "cdkDragRootElement", ".cdk-overlay-pane", 1, "example-dialog-content"]], template: function CdkDragDropRootElementExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "button", 0);
      \u0275\u0275listener("click", function CdkDragDropRootElementExample_Template_button_click_0_listener() {
        return ctx.openDialog();
      });
      \u0275\u0275text(1, "Open a draggable dialog");
      \u0275\u0275elementEnd();
      \u0275\u0275template(2, CdkDragDropRootElementExample_ng_template_2_Template, 2, 0, "ng-template");
    }
  }, dependencies: [CdkDrag], styles: ["\n.example-dialog-content[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  border: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  cursor: move;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #fff;\n  border-radius: 4px;\n  font-family: sans-serif;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.example-dialog-content[_ngcontent-%COMP%]:active {\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragDropRootElementExample, [{
    type: Component,
    args: [{ selector: "cdk-drag-drop-root-element-example", imports: [CdkDrag], template: '<button type="button" (click)="openDialog()">Open a draggable dialog</button>\n\n<ng-template>\n  <div class="example-dialog-content" cdkDrag cdkDragRootElement=".cdk-overlay-pane">\n    Drag the dialog around!\n  </div>\n</ng-template>\n', styles: ["/* src/content/examples/drag-drop/src/root-element/app/app.css */\n.example-dialog-content {\n  width: 200px;\n  height: 200px;\n  border: solid 1px #ccc;\n  color: rgba(0, 0, 0, 0.87);\n  cursor: move;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #fff;\n  border-radius: 4px;\n  font-family: sans-serif;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.example-dialog-content:active {\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, { _dialogTemplate: [{ type: ViewChild, args: [forwardRef(() => TemplateRef), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CdkDragDropRootElementExample, { className: "CdkDragDropRootElementExample", filePath: "src/content/examples/drag-drop/src/root-element/app/app.ts", lineNumber: 23 });
})();
export {
  CdkDragDropRootElementExample
};
//# debugId=81dac505-7ec5-5ae9-aa76-a284a3477af4
//# sourceMappingURL=chunk-FSRWXHHO.js.map
