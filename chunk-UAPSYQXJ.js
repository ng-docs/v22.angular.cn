import {
  CodeBlock
} from "./chunk-64QQKXBB.js";
import "./chunk-R67GDFBK.js";
import "./chunk-KO4AI7EC.js";
import "./chunk-VFPBS7WX.js";
import {
  RouterLink
} from "./chunk-6FB4JJDZ.js";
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
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/app/features/home/components/deferrable-views-example/deferrable-views-example.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var DeferrableViewsExample = class _DeferrableViewsExample {
  exampleHtml = exampleHtml;
  exampleTs = exampleTs;
  static \u0275fac = function DeferrableViewsExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeferrableViewsExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeferrableViewsExample, selectors: [["adev-defer-example"]], decls: 24, vars: 3, consts: [[1, "two-column-step"], [1, "step-description"], [1, "header"], [1, "description"], ["routerLink", "/guide/templates/defer", 1, "docs-primary-btn"], [1, "step-code"], [1, "code-block"], [1, "code-header"], [1, "copy-icon"], ["language", "angular-html", 3, "code"], [3, "code"]], template: function DeferrableViewsExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275text(3, "\u53EF\u5EF6\u8FDF\u89C6\u56FE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275text(5, "\u53EF\u5EF6\u8FDF\u89C6\u56FE\uFF08\u4E5F\u79F0\u4E3A");
      \u0275\u0275elementStart(6, "code");
      \u0275\u0275text(7, "@defer");
      \u0275\u0275elementEnd();
      \u0275\u0275text(8, " \u5757\uFF09\u901A\u8FC7\u5EF6\u8FDF\u52A0\u8F7D\u9875\u9762\u521D\u6B21\u6E32\u67D3\u5E76\u975E\u4E25\u683C\u5FC5\u9700\u7684\u4EE3\u7801\u6765\u51CF\u5C0F\u5E94\u7528\u7684\u521D\u59CB\u5305\u4F53\u79EF\u3002 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 4);
      \u0275\u0275text(10, "\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u5EF6\u8FDF\u52A0\u8F7D\u7684\u5185\u5BB9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 5)(12, "div", 6)(13, "div", 7)(14, "span");
      \u0275\u0275text(15, "data-visualization-page.html");
      \u0275\u0275elementEnd();
      \u0275\u0275element(16, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275element(17, "adev-code-block", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 6)(19, "div", 7)(20, "span");
      \u0275\u0275text(21, "data-visualization-page.ts");
      \u0275\u0275elementEnd();
      \u0275\u0275element(22, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275element(23, "adev-code-block", 10);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275attribute("text", "Learn more about deferred loading");
      \u0275\u0275advance(8);
      \u0275\u0275property("code", ctx.exampleHtml);
      \u0275\u0275advance(6);
      \u0275\u0275property("code", ctx.exampleTs);
    }
  }, dependencies: [RouterLink, CodeBlock], styles: ['\n.two-column-step[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.step-description[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--%NS%secondary-contrast);\n}\n.step-code[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%] {\n  background: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n  overflow: auto;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--%NS%subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background-image: var(--%NS%purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  font-family: "JetBrains Mono", monospace;\n  margin: 0;\n  color: #a9b7c6;\n}\n/*# sourceMappingURL=deferrable-views-example.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeferrableViewsExample, [{
    type: Component,
    args: [{ selector: "adev-defer-example", imports: [RouterLink, CodeBlock], template: `<div class="two-column-step">
  <div class="step-description">
    <div class="header">\u53EF\u5EF6\u8FDF\u89C6\u56FE</div>
    <div class="description">\u53EF\u5EF6\u8FDF\u89C6\u56FE\uFF08\u4E5F\u79F0\u4E3A<code>&#64;defer</code> \u5757\uFF09\u901A\u8FC7\u5EF6\u8FDF\u52A0\u8F7D\u9875\u9762\u521D\u6B21\u6E32\u67D3\u5E76\u975E\u4E25\u683C\u5FC5\u9700\u7684\u4EE3\u7801\u6765\u51CF\u5C0F\u5E94\u7528\u7684\u521D\u59CB\u5305\u4F53\u79EF\u3002
    </div>

    <button
      class="docs-primary-btn"
      [attr.text]="'Learn more about deferred loading'"
      routerLink="/guide/templates/defer"
    >\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u5EF6\u8FDF\u52A0\u8F7D\u7684\u5185\u5BB9</button>
  </div>

  <div class="step-code">
    <div class="code-block">
      <div class="code-header">
        <span>data-visualization-page.html</span>
        <span class="copy-icon"></span>
      </div>

      <adev-code-block [code]="exampleHtml" language="angular-html" />
    </div>

    <div class="code-block">
      <div class="code-header">
        <span>data-visualization-page.ts</span>
        <span class="copy-icon"></span>
      </div>

      <adev-code-block [code]="exampleTs" />
    </div>
  </div>
</div>
`, styles: ['/* src/app/features/home/components/deferrable-views-example/deferrable-views-example.scss */\n.two-column-step {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step {\n    padding: 1rem;\n  }\n}\n.step-description {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description .header {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description .description {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--secondary-contrast);\n}\n.step-code {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code .code-block {\n  background: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n  overflow: auto;\n}\n.step-code .code-block .code-header {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code .code-block .code-header > span {\n  background-image: var(--purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.step-code .code-block pre {\n  font-family: "JetBrains Mono", monospace;\n  margin: 0;\n  color: #a9b7c6;\n}\n/*# sourceMappingURL=deferrable-views-example.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeferrableViewsExample, { className: "DeferrableViewsExample", filePath: "src/app/features/home/components/deferrable-views-example/deferrable-views-example.ts", lineNumber: 19 });
})();
var exampleTs = `
@Component({
  // importing the component that will be loaded lazily
  imports: [DataVisualization],
})
export class DataVisualizationPage {
  dataService = inject(DataService);
  dataSet = this.dataService.getData();
}
`.trim();
var exampleHtml = `
<section>
  <h2>Data visualization</h2>
  @defer {
    <!-- lazy loading a heavy component -->
    <app-data-visualization [data]="dataSet">
  }
</section>
`.trim();
export {
  DeferrableViewsExample
};
//# debugId=f20909b2-a7f9-5f45-a7ec-0dba25b354e5
//# sourceMappingURL=chunk-UAPSYQXJ.js.map
