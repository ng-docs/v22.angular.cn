import {
  DocViewer
} from "./chunk-KO4AI7EC.js";
import "./chunk-VFPBS7WX.js";
import "./chunk-6FB4JJDZ.js";
import "./chunk-PHU3FY4P.js";
import "./chunk-3II5AZHQ.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LZBWC2V3.js";
import "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-4N6MRBFQ.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  Input,
  computed,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵstoreLet
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/app/features/docs/docs.component.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
function DocsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "main", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const docContent_r2 = \u0275\u0275readContextLet(0);
    \u0275\u0275classProp("overview", ctx_r0.isOverview());
    \u0275\u0275property("docContent", docContent_r2.contents)("hasToc", true);
  }
}
var DocsComponent = class _DocsComponent {
  // Based on current route, proper static content for doc page is fetched.
  // In case when exists example-viewer placeholders, then ExampleViewer
  // components are going to be rendered.
  docContent = input(
    ...ngDevMode ? [void 0, { debugName: "docContent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isOverview = computed(
    () => this.docContent()?.id.includes("what-is-angular"),
    ...ngDevMode ? [{ debugName: "isOverview" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function DocsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DocsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocsComponent, selectors: [["docs-docs"]], hostVars: 2, hostBindings: function DocsComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      \u0275\u0275classProp("overview", ctx.isOverview());
    }
  }, inputs: { docContent: [1, "docContent"] }, decls: 2, vars: 2, consts: [["docsViewer", "", 1, "docs-viewer", 3, "overview", "docContent", "hasToc"], ["docsViewer", "", 1, "docs-viewer", 3, "docContent", "hasToc"]], template: function DocsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275declareLet(0);
      \u0275\u0275conditionalCreate(1, DocsComponent_Conditional_1_Template, 1, 4, "main", 0);
    }
    if (rf & 2) {
      const docContent_r3 = \u0275\u0275storeLet(ctx.docContent());
      \u0275\u0275advance();
      \u0275\u0275conditional(docContent_r3 ? 1 : -1);
    }
  }, dependencies: [DocViewer], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  padding-top: var(--%NS%layout-padding);\n  padding-bottom: var(--%NS%layout-padding);\n}\n[_nghost-%COMP%]   .docs-viewer.docs-animate-content[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fade-in 500ms;\n}\n@media (min-width: 1431px) {\n  [_nghost-%COMP%] {\n    display: flex;\n    justify-content: center;\n  }\n}\n.overview[_nghost-%COMP%] {\n  padding-top: 0;\n}\n@keyframes _ngcontent-%COMP%_fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=docs.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocsComponent, [{
    type: Component,
    args: [{ selector: "docs-docs", imports: [DocViewer], host: {
      "[class.overview]": "isOverview()"
    }, template: '@let docContent = this.docContent();\n@if (docContent) {\n  <main\n    docsViewer\n    class="docs-viewer"\n    [class.overview]="isOverview()"\n    [docContent]="docContent.contents"\n    [hasToc]="true"\n  ></main>\n}\n', styles: ["/* src/app/features/docs/docs.component.scss */\n:host {\n  display: block;\n  padding-top: var(--layout-padding);\n  padding-bottom: var(--layout-padding);\n}\n:host .docs-viewer.docs-animate-content {\n  animation: fade-in 500ms;\n}\n@media (min-width: 1431px) {\n  :host {\n    display: flex;\n    justify-content: center;\n  }\n}\n:host.overview {\n  padding-top: 0;\n}\n@keyframes fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=docs.component.css.map */\n"] }]
  }], null, { docContent: [{ type: Input, args: [{ isSignal: true, alias: "docContent", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocsComponent, { className: "DocsComponent", filePath: "src/app/features/docs/docs.component.ts", lineNumber: 21 });
})();
export {
  DocsComponent as default
};
//# debugId=5fbd7ebb-032b-5a61-a7d8-3dac70c3ebb9
//# sourceMappingURL=chunk-GF72RTLT.js.map
