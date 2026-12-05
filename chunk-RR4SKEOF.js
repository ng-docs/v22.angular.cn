import {
  CodeBlock
} from "./chunk-GGURMKTL.js";
import "./chunk-5IENGQLT.js";
import "./chunk-PKFBNYK3.js";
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

// src/app/features/home/components/control-flow/control-flow-example.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var ControlFlowExample = class _ControlFlowExample {
  Example = example;
  static \u0275fac = function ControlFlowExample_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ControlFlowExample)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ControlFlowExample, selectors: [["adev-control-flow-example"]], decls: 15, vars: 2, consts: [[1, "two-column-step"], [1, "step-description"], [1, "header"], [1, "description"], ["routerLink", "/guide/templates/control-flow", 1, "docs-primary-btn"], [1, "step-code"], [1, "code-block"], [1, "code-header"], [1, "copy-icon"], ["language", "angular-html", 3, "code"]], template: function ControlFlowExample_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275text(3, "\u63A7\u5236\u6D41");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275text(5, "Angular \u7684\u65B0\u63A7\u5236\u6D41\u8BED\u6CD5\u8BA9\u6A21\u677F\u66F4\u6613\u4E8E\u7F16\u5199\u548C\u7406\u89E3\u3002");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "button", 4);
      \u0275\u0275text(7, "\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u63A7\u5236\u6D41\u7684\u5185\u5BB9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6)(10, "div", 7)(11, "span");
      \u0275\u0275text(12, "my-template.html");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275element(14, "adev-code-block", 9);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275attribute("text", "Learn more about Control Flow");
      \u0275\u0275advance(8);
      \u0275\u0275property("code", ctx.Example);
    }
  }, dependencies: [RouterLink, CodeBlock], styles: ['\n.two-column-step[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.step-description[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--%NS%secondary-contrast);\n}\n.step-code[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%] {\n  background: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--%NS%subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background-image: var(--%NS%purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  font-family: "JetBrains Mono", monospace;\n  margin: 0;\n  color: #a9b7c6;\n}\n/*# sourceMappingURL=control-flow-example.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ControlFlowExample, [{
    type: Component,
    args: [{ selector: "adev-control-flow-example", imports: [RouterLink, CodeBlock], template: `<div class="two-column-step">
  <div class="step-description">
    <div class="header">\u63A7\u5236\u6D41</div>
    <div class="description">Angular \u7684\u65B0\u63A7\u5236\u6D41\u8BED\u6CD5\u8BA9\u6A21\u677F\u66F4\u6613\u4E8E\u7F16\u5199\u548C\u7406\u89E3\u3002</div>

    <button
      class="docs-primary-btn"
      [attr.text]="'Learn more about Control Flow'"
      routerLink="/guide/templates/control-flow"
    >\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u63A7\u5236\u6D41\u7684\u5185\u5BB9</button>
  </div>

  <div class="step-code">
    <div class="code-block">
      <div class="code-header">
        <span>my-template.html</span>
        <span class="copy-icon"></span>
      </div>

      <adev-code-block [code]="Example" language="angular-html" />
    </div>
  </div>
</div>
`, styles: ['/* src/app/features/home/components/control-flow/control-flow-example.scss */\n.two-column-step {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step {\n    padding: 1rem;\n  }\n}\n.step-description {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description .header {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description .description {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--secondary-contrast);\n}\n.step-code {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code .code-block {\n  background: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n}\n.step-code .code-block .code-header {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code .code-block .code-header > span {\n  background-image: var(--purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.step-code .code-block pre {\n  font-family: "JetBrains Mono", monospace;\n  margin: 0;\n  color: #a9b7c6;\n}\n/*# sourceMappingURL=control-flow-example.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ControlFlowExample, { className: "ControlFlowExample", filePath: "src/app/features/home/components/control-flow/control-flow-example.ts", lineNumber: 19 });
})();
var example = `
@if(meal() === 'burger') {
  <p>You selected a burger!</p>
} @else if(lang meal === 'pizza') {
  <p>You selected a pizza!</p>
} @else {
  <p>Please select a meal.</p>
}

@for(item of ShoppingList; track $index) {
  <p>{{ item }}</p>
}

@switch(user.role) {
  @case('user') {
    <p>Welcome, {{user.name}}</p>
  }
  @case('moderator')
  @case('admin') {
    <p>Welcome</p>
  }

  @default {
    <p>Welcome, guest!</p>
  }
}
`.trim();
export {
  ControlFlowExample
};
//# debugId=709259c0-b5d3-5637-b89c-f712651b8a94
//# sourceMappingURL=chunk-RR4SKEOF.js.map
