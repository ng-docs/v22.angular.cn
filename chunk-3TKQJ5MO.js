import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarAction,
  MatSnackBarRef
} from "./chunk-GRY3RHA2.js";
import {
  Component,
  init_core,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";

// src/app/core/services/errors-handling/error-snack-bar.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var ANGIE_DIR = "assets/images/angie";
var ErrorSnackBar = class _ErrorSnackBar {
  snackBarRef = inject(MatSnackBarRef);
  message;
  actionText;
  poseSrc;
  constructor() {
    const data = inject(MAT_SNACK_BAR_DATA);
    this.message = data.message;
    this.actionText = data.actionText;
    this.poseSrc = `${ANGIE_DIR}/${data.pose}.svg`;
  }
  static \u0275fac = function ErrorSnackBar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ErrorSnackBar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ErrorSnackBar, selectors: [["error-snack-bar"]], decls: 5, vars: 4, consts: [["alt", "", "aria-hidden", "true", 1, "error-snack-bar-angie", 3, "src"], ["type", "button", "matSnackBarAction", "", 1, "docs-primary-btn", 3, "click"]], template: function ErrorSnackBar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "img", 0);
      \u0275\u0275elementStart(1, "p");
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "button", 1);
      \u0275\u0275listener("click", function ErrorSnackBar_Template_button_click_3_listener() {
        return ctx.snackBarRef.dismissWithAction();
      });
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("src", ctx.poseSrc);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.message);
      \u0275\u0275advance();
      \u0275\u0275attribute("text", ctx.actionText);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.actionText, " ");
    }
  }, dependencies: [MatSnackBarAction], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n[_nghost-%COMP%]   .error-snack-bar-angie[_ngcontent-%COMP%] {\n  width: 40px;\n  height: auto;\n  margin-right: 16px;\n  flex-shrink: 0;\n  transform: scale(1.53);\n  transform-origin: center;\n}\n[_nghost-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  flex: 1;\n  font: inherit;\n}\n[_nghost-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-left: 16px;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=error-snack-bar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErrorSnackBar, [{
    type: Component,
    args: [{ selector: "error-snack-bar", template: `
    <img class="error-snack-bar-angie" [src]="poseSrc" alt="" aria-hidden="true" />
    <p>{{ message }}</p>
    <button
      class="docs-primary-btn"
      type="button"
      matSnackBarAction
      [attr.text]="actionText"
      (click)="snackBarRef.dismissWithAction()"
    >
      {{ actionText }}
    </button>
  `, imports: [MatSnackBarAction], styles: ["/* angular:styles/component:scss;aca3e7b4512913b1;/tmp/bazel_v22_new/sandbox/processwrapper-sandbox/11390/execroot/_main/bazel-out/k8-fastbuild/bin/adev/src/app/core/services/errors-handling/error-snack-bar.ts */\n:host {\n  display: flex;\n  align-items: center;\n}\n:host .error-snack-bar-angie {\n  width: 40px;\n  height: auto;\n  margin-right: 16px;\n  flex-shrink: 0;\n  transform: scale(1.53);\n  transform-origin: center;\n}\n:host p {\n  margin: 0;\n  flex: 1;\n  font: inherit;\n}\n:host button {\n  margin-left: 16px;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=error-snack-bar.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ErrorSnackBar, { className: "ErrorSnackBar", filePath: "src/app/core/services/errors-handling/error-snack-bar.ts", lineNumber: 62 });
})();

export {
  ErrorSnackBar
};
//# debugId=e6b0726a-7768-5439-85b0-f6486b0a513b
//# sourceMappingURL=chunk-3TKQJ5MO.js.map
