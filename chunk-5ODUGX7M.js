import {
  NameEditorComponent
} from "./chunk-TOL7FUJX.js";
import {
  ProfileEditorComponent
} from "./chunk-DHA5ZZD2.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  computed,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/reactive-forms/src/app/app.component.ts
init_core();
init_core();
function AppComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-name-editor");
  }
}
function AppComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-profile-editor");
  }
}
var AppComponent = class _AppComponent {
  editor = signal(
    "name",
    ...ngDevMode ? [{ debugName: "editor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showNameEditor = computed(
    () => this.editor() === "name",
    ...ngDevMode ? [{ debugName: "showNameEditor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showProfileEditor = computed(
    () => this.editor() === "profile",
    ...ngDevMode ? [{ debugName: "showProfileEditor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggleEditor(type) {
    this.editor.set(type);
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 9, vars: 2, consts: [["type", "button", 3, "click"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Reactive Forms");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "nav")(3, "button", 0);
      \u0275\u0275listener("click", function AppComponent_Template_button_click_3_listener() {
        return ctx.toggleEditor("name");
      });
      \u0275\u0275text(4, "Name Editor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 0);
      \u0275\u0275listener("click", function AppComponent_Template_button_click_5_listener() {
        return ctx.toggleEditor("profile");
      });
      \u0275\u0275text(6, "Profile Editor");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, AppComponent_Conditional_7_Template, 1, 0, "app-name-editor");
      \u0275\u0275conditionalCreate(8, AppComponent_Conditional_8_Template, 1, 0, "app-profile-editor");
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.showNameEditor() ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showProfileEditor() ? 8 : -1);
    }
  }, dependencies: [NameEditorComponent, ProfileEditorComponent], styles: ["\nnav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 1rem;\n  font-size: inherit;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [NameEditorComponent, ProfileEditorComponent], template: `<h1>Reactive Forms</h1>

<nav>
  <button type="button" (click)="toggleEditor('name')">Name Editor</button>
  <button type="button" (click)="toggleEditor('profile')">Profile Editor</button>
</nav>

@if (showNameEditor()) {
  <app-name-editor />
}

@if (showProfileEditor()) {
  <app-profile-editor />
}
`, styles: ["/* src/content/examples/reactive-forms/src/app/app.component.css */\nnav button {\n  padding: 1rem;\n  font-size: inherit;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/reactive-forms/src/app/app.component.ts", lineNumber: 13 });
})();
export {
  AppComponent
};
//# debugId=ad8878e8-e191-593a-a9a3-f553ee178084
//# sourceMappingURL=chunk-5ODUGX7M.js.map
