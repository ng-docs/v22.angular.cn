import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  NgControlStatus,
  ReactiveFormsModule
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";

// src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts
init_core();
init_core();
var NameEditorComponent = class _NameEditorComponent {
  // #enddocregion imports
  name = new FormControl("");
  // #enddocregion create-control
  // #docregion update-value
  updateName() {
    this.name.setValue("Nancy");
  }
  static \u0275fac = function NameEditorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NameEditorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NameEditorComponent, selectors: [["app-name-editor"]], decls: 7, vars: 2, consts: [["for", "name"], ["id", "name", "type", "text", 3, "formControl"], ["type", "button", 3, "click"]], template: function NameEditorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "label", 0);
      \u0275\u0275text(1, "Name: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "input", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 2);
      \u0275\u0275listener("click", function NameEditorComponent_Template_button_click_5_listener() {
        return ctx.updateName();
      });
      \u0275\u0275text(6, "Update Name");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("formControl", ctx.name);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Value: ", ctx.name.value);
    }
  }, dependencies: [ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, FormControlDirective], styles: ["\nlabel[_ngcontent-%COMP%] {\n  font-weight: bold;\n  padding-bottom: .5rem;\n  padding-top: 1rem;\n  display: inline-block;\n}\nbutton[_ngcontent-%COMP%] {\n  max-width: 300px;\n}\n/*# sourceMappingURL=name-editor.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NameEditorComponent, [{
    type: Component,
    args: [{ selector: "app-name-editor", imports: [ReactiveFormsModule], template: '<!-- #docregion control-binding -->\n<label for="name">Name: </label>\n<input id="name" type="text" [formControl]="name" />\n<!-- #enddocregion control-binding -->\n\n<!-- #docregion display-value -->\n<p>Value: {{ name.value }}</p>\n<!-- #enddocregion display-value -->\n\n<!-- #docregion update-value -->\n<button type="button" (click)="updateName()">Update Name</button>\n<!-- #enddocregion update-value -->\n', styles: ["/* src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.css */\nlabel {\n  font-weight: bold;\n  padding-bottom: .5rem;\n  padding-top: 1rem;\n  display: inline-block;\n}\nbutton {\n  max-width: 300px;\n}\n/*# sourceMappingURL=name-editor.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NameEditorComponent, { className: "NameEditorComponent", filePath: "src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts", lineNumber: 14 });
})();

export {
  NameEditorComponent
};
//# debugId=6968e1ad-8bc3-509f-a364-f0ee8f9b877c
//# sourceMappingURL=chunk-TOL7FUJX.js.map
