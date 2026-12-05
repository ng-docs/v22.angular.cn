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
  computed,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/app/features/home/components/signals-demo/signals-demo.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
function SignalsDemo_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
var SignalsDemo = class _SignalsDemo {
  tsExample = tsExample;
  htmlExample = htmlExample;
  items = signal(
    [
      "Apple",
      "Apricot",
      "Avocado",
      "Banana",
      "Blueberry",
      "Cherry",
      "Date",
      "Dragonfruit"
    ],
    ...ngDevMode ? [{ debugName: "items" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchTerm = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchTerm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // A computed signal that derives the filtered list.
  // It automatically re-runs when a dependency changes.
  filteredItems = computed(
    () => {
      const lowerCaseSearchTerm = this.searchTerm().toLowerCase();
      return this.items().filter((item) => item.toLowerCase().includes(lowerCaseSearchTerm));
    },
    ...ngDevMode ? [{ debugName: "filteredItems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onSearch(searchTerm) {
    this.searchTerm.set(searchTerm);
  }
  static \u0275fac = function SignalsDemo_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SignalsDemo)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignalsDemo, selectors: [["adev-signals-demo"]], decls: 35, vars: 4, consts: [[1, "two-column-step"], [1, "step-description"], [1, "header"], [1, "description"], [1, "demo-display"], ["placeholder", "\u641C\u7D22\u6C34\u679C\u2026\u2026", 1, "demo-input", 3, "input", "value"], [1, "demo-list"], [1, "demo-item"], ["routerLink", "/guide/signals", 1, "docs-primary-btn"], [1, "step-code"], [1, "code-block"], [1, "code-header"], [1, "copy-icon"], [3, "code"], ["language", "angular-html", 3, "code"]], template: function SignalsDemo_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275text(3, "\u4FE1\u53F7\uFF1A\u7EC6\u7C92\u5EA6\u54CD\u5E94\u5F0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275text(5, "\u5728\u641C\u7D22\u6846\u4E2D\u8F93\u5165\u4EE5\u7B5B\u9009\u5217\u8868\u3002\u4E00\u4E2A");
      \u0275\u0275elementStart(6, "code");
      \u0275\u0275text(7, "computed");
      \u0275\u0275elementEnd();
      \u0275\u0275text(8, "\u4FE1\u53F7\u4F1A\u5728");
      \u0275\u0275elementStart(9, "code");
      \u0275\u0275text(10, "filteredItems");
      \u0275\u0275elementEnd();
      \u0275\u0275text(11, "\u53D8\u5316\u65F6\u81EA\u52A8\u91CD\u65B0\u8BA1\u7B97");
      \u0275\u0275elementStart(12, "code");
      \u0275\u0275text(13, "searchTerm");
      \u0275\u0275elementEnd();
      \u0275\u0275text(14, "\u3002");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 4)(16, "input", 5);
      \u0275\u0275listener("input", function SignalsDemo_Template_input_input_16_listener($event) {
        return ctx.onSearch($event.target.value);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 6);
      \u0275\u0275repeaterCreate(18, SignalsDemo_For_19_Template, 2, 1, "div", 7, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "button", 8);
      \u0275\u0275text(21, "\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u4FE1\u53F7\u7684\u5185\u5BB9");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 9)(23, "div", 10)(24, "div", 11)(25, "span");
      \u0275\u0275text(26, "component.ts");
      \u0275\u0275elementEnd();
      \u0275\u0275element(27, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275element(28, "adev-code-block", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 10)(30, "div", 11)(31, "span");
      \u0275\u0275text(32, "component.html");
      \u0275\u0275elementEnd();
      \u0275\u0275element(33, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275element(34, "adev-code-block", 14);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275property("value", ctx.searchTerm());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filteredItems());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("text", "Learn more about signals");
      \u0275\u0275advance(8);
      \u0275\u0275property("code", ctx.tsExample);
      \u0275\u0275advance(6);
      \u0275\u0275property("code", ctx.htmlExample);
    }
  }, dependencies: [RouterLink, CodeBlock], styles: ["\n.two-column-step[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.step-description[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--%NS%secondary-contrast);\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  height: 250px;\n  margin-bottom: 2rem;\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--%NS%senary-contrast);\n  background: var(--%NS%septenary-contrast);\n  color: var(--%NS%primary-contrast);\n  font-size: 1rem;\n  box-sizing: border-box;\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus {\n  outline: 2px solid var(--%NS%primary-color);\n  border-color: transparent;\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%]   .demo-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-right: 0.5rem;\n  border-radius: 0.5rem;\n  overflow-y: auto;\n  border: 1px solid var(--%NS%senary-contrast);\n  background: var(--%NS%septenary-contrast);\n  color: var(--%NS%primary-contrast);\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%]   .demo-list[_ngcontent-%COMP%]   .demo-item[_ngcontent-%COMP%] {\n  padding: 0.25rem 1rem;\n  color: var(--%NS%secondary-contrast);\n  border-radius: 0.5rem;\n  transition: background 0.2s;\n  margin: 0.2rem;\n}\n.step-description[_ngcontent-%COMP%]   .demo-display[_ngcontent-%COMP%]   .demo-list[_ngcontent-%COMP%]   .demo-item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%senary-contrast);\n}\n.step-code[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%] {\n  background: var(--%NS%card-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n  overflow: auto;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--%NS%subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background-image: var(--%NS%purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n/*# sourceMappingURL=signals-demo.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignalsDemo, [{
    type: Component,
    args: [{ selector: "adev-signals-demo", imports: [RouterLink, CodeBlock], template: `<div class="two-column-step">
  <div class="step-description">
    <div class="header">\u4FE1\u53F7\uFF1A\u7EC6\u7C92\u5EA6\u54CD\u5E94\u5F0F</div>
    <div class="description">\u5728\u641C\u7D22\u6846\u4E2D\u8F93\u5165\u4EE5\u7B5B\u9009\u5217\u8868\u3002\u4E00\u4E2A<code>computed</code>\u4FE1\u53F7\u4F1A\u5728<code>filteredItems</code>\u53D8\u5316\u65F6\u81EA\u52A8\u91CD\u65B0\u8BA1\u7B97<code>searchTerm</code>\u3002</div>

    <div class="demo-display">
      <input
        [value]="searchTerm()"
        (input)="onSearch($event.target.value)"
        placeholder="\u641C\u7D22\u6C34\u679C\u2026\u2026"
        class="demo-input"
      />
      <div class="demo-list">
        @for (item of filteredItems(); track item) {
          <div class="demo-item">{{ item }}</div>
        }
      </div>
    </div>

    <button
      class="docs-primary-btn"
      [attr.text]="'Learn more about signals'"
      routerLink="/guide/signals"
    >\u4E86\u89E3\u66F4\u591A\u5173\u4E8E\u4FE1\u53F7\u7684\u5185\u5BB9</button>
  </div>

  <div class="step-code">
    <div class="code-block">
      <div class="code-header">
        <span>component.ts</span>
        <span class="copy-icon"></span>
      </div>

      <adev-code-block [code]="tsExample" />
    </div>

    <div class="code-block">
      <div class="code-header">
        <span>component.html</span>
        <span class="copy-icon"></span>
      </div>
      <adev-code-block [code]="htmlExample" language="angular-html" />
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/home/components/signals-demo/signals-demo.scss */\n.two-column-step {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 3rem;\n  text-align: left;\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  background-color: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  padding: 2rem;\n}\n@media (max-width: 775px) {\n  .two-column-step {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 700px) {\n  .two-column-step {\n    padding: 1rem;\n  }\n}\n.step-description {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.step-description .header {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n.step-description .description {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--secondary-contrast);\n}\n.step-description .demo-display {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  height: 250px;\n  margin-bottom: 2rem;\n}\n.step-description .demo-display .demo-input {\n  width: 100%;\n  padding: 1rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--senary-contrast);\n  background: var(--septenary-contrast);\n  color: var(--primary-contrast);\n  font-size: 1rem;\n  box-sizing: border-box;\n}\n.step-description .demo-display .demo-input:focus {\n  outline: 2px solid var(--primary-color);\n  border-color: transparent;\n}\n.step-description .demo-display .demo-list {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 0.25rem;\n  padding-right: 0.5rem;\n  border-radius: 0.5rem;\n  overflow-y: auto;\n  border: 1px solid var(--senary-contrast);\n  background: var(--septenary-contrast);\n  color: var(--primary-contrast);\n}\n.step-description .demo-display .demo-list .demo-item {\n  padding: 0.25rem 1rem;\n  color: var(--secondary-contrast);\n  border-radius: 0.5rem;\n  transition: background 0.2s;\n  margin: 0.2rem;\n}\n.step-description .demo-display .demo-list .demo-item:hover {\n  background: var(--senary-contrast);\n}\n.step-code {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  min-width: 0;\n}\n.step-code .code-block {\n  background: var(--card-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.5rem;\n  font-size: 0.9rem;\n  overflow: auto;\n}\n.step-code .code-block .code-header {\n  display: flex;\n  padding: 0.75rem;\n  background: var(--subtle-purple);\n  border-radius: 0.25rem 0.25rem 0 0;\n  transition: background 0.3s ease;\n}\n.step-code .code-block .code-header > span {\n  background-image: var(--purple-to-blue-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n/*# sourceMappingURL=signals-demo.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignalsDemo, { className: "SignalsDemo", filePath: "src/app/features/home/components/signals-demo/signals-demo.ts", lineNumber: 19 });
})();
var tsExample = `
// Source signals for state.
items = signal(['Apple', 'Banana', /*...*/ ]);
searchTerm = signal('');
// A computed signal that derives the filtered list.
// It automatically re-runs when a dependency changes.
filteredItems = computed(() => {
  const lowerCaseSearchTerm = this.searchTerm().toLowerCase();
  return this.items().filter(item =>
    item.toLowerCase().includes(lowerCaseSearchTerm)
  );
});
`.trim();
var htmlExample = `
<input [value]="searchTerm()" (input)="searchTerm.set($event.target.value)" />
<ul>
  @for (item of filteredItems(); track $index) {
    <li>{{ item }}</li>
  }
</ul>
`.trim();
export {
  SignalsDemo
};
//# debugId=a37e8ef5-74d4-50e2-9247-c4879a653d66
//# sourceMappingURL=chunk-IL6IYSQB.js.map
