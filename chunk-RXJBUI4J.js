import {
  AccordionContent,
  AccordionGroup,
  AccordionPanel,
  AccordionTrigger
} from "./chunk-EEOFVX7X.js";
import "./chunk-5ZEHKLTV.js";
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
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/accordion/src/single-expansion/material/app/app.ts
init_core();
init_core();
function App_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Use ");
    \u0275\u0275elementStart(2, "code");
    \u0275\u0275text(3, "aria-expanded");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ' on the button element. Set it to "true" when the content panel is visible and "false" when the content is hidden. This is a crucial state indicator for screen reader users. ');
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Use the ");
    \u0275\u0275elementStart(2, "code");
    \u0275\u0275text(3, "aria-controls");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " attribute on the button, and set its value to match the id of the related content panel. This establishes a programmatic relationship, allowing assistive technologies to jump directly to the relevant content. ");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " The element containing the button should typically have ");
    \u0275\u0275elementStart(2, "code");
    \u0275\u0275text(3, 'role="heading"');
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " with an appropriate ");
    \u0275\u0275elementStart(5, "code");
    \u0275\u0275text(6, "aria-level");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " to define the structure. This ensures the accordion section is recognized as a section header, making the page structure navigable for users. ");
    \u0275\u0275elementEnd();
  }
}
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 28, vars: 11, consts: [["trigger1", "ngAccordionTrigger"], ["panel1", "ngAccordionPanel"], ["trigger2", "ngAccordionTrigger"], ["panel2", "ngAccordionPanel"], ["trigger3", "ngAccordionTrigger"], ["panel3", "ngAccordionPanel"], ["ngAccordionGroup", "", 1, "material-accordion", 3, "multiExpandable"], ["ngAccordionTrigger", "", 3, "panel"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined", "expand-icon"], ["ngAccordionPanel", ""], ["ngAccordionContent", ""], ["ngAccordionTrigger", "", 3, "panel", "expanded"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "h3")(2, "span", 7, 0);
      \u0275\u0275text(4, " Which attribute tells assistive tech whether the panel is open or closed? ");
      \u0275\u0275elementStart(5, "span", 8);
      \u0275\u0275text(6, "keyboard_arrow_up");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "div", 9, 1);
      \u0275\u0275template(9, App_ng_template_9_Template, 5, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "h3")(11, "span", 11, 2);
      \u0275\u0275text(13, " How do you link the button to the content it controls? ");
      \u0275\u0275elementStart(14, "span", 8);
      \u0275\u0275text(15, "keyboard_arrow_up");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 9, 3);
      \u0275\u0275template(18, App_ng_template_18_Template, 5, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "h3")(20, "span", 7, 4);
      \u0275\u0275text(22, " What role should the heading element containing the accordion button have? ");
      \u0275\u0275elementStart(23, "span", 8);
      \u0275\u0275text(24, "keyboard_arrow_up");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 9, 5);
      \u0275\u0275template(27, App_ng_template_27_Template, 8, 0, "ng-template", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const trigger1_r1 = \u0275\u0275reference(3);
      const panel1_r2 = \u0275\u0275reference(8);
      const trigger2_r3 = \u0275\u0275reference(12);
      const panel2_r4 = \u0275\u0275reference(17);
      const trigger3_r5 = \u0275\u0275reference(21);
      const panel3_r6 = \u0275\u0275reference(26);
      \u0275\u0275property("multiExpandable", false);
      \u0275\u0275advance(2);
      \u0275\u0275property("panel", panel1_r2);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger1_r1.expanded());
      \u0275\u0275advance(6);
      \u0275\u0275property("panel", panel2_r4)("expanded", true);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger2_r3.expanded());
      \u0275\u0275advance(6);
      \u0275\u0275property("panel", panel3_r6);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger3_r5.expanded());
    }
  }, dependencies: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n}\n[ngAccordionGroup][_ngcontent-%COMP%] {\n  width: 500px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--%NS%secondary-contrast);\n  box-sizing: border-box;\n  border-block-start: 1px solid var(--%NS%quinary-contrast);\n  border-inline: 1px solid var(--%NS%quinary-contrast);\n}\nh3[_ngcontent-%COMP%]:focus-within, \nh3[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%septenary-contrast);\n}\nh3[_ngcontent-%COMP%]:first-of-type {\n  border-radius: 1rem 1rem 0 0;\n}\nh3[_ngcontent-%COMP%]:last-of-type {\n  border-block-end: 1px solid var(--%NS%quinary-contrast);\n  border-radius: 0 0 1rem 1rem;\n}\nh3[_ngcontent-%COMP%]:last-of-type:has([aria-expanded=true]) {\n  border-block-end: 0;\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\np[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0 1.5rem 1.5rem 1.5rem;\n  color: var(--%NS%tertiary-contrast);\n  font-size: 0.875rem;\n  border-inline: 1px solid var(--%NS%quinary-contrast);\n  border-radius: 0 0 1rem 1rem;\n  border-block-end: 1px solid var(--%NS%quinary-contrast);\n  margin-block-end: 1rem;\n}\n[ngAccordionTrigger][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionTrigger][aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: default;\n}\n.expand-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: var(--%NS%quaternary-contrast);\n  transition: transform .3s ease-out;\n}\n.expand-icon__expanded[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], template: '<div ngAccordionGroup class="material-accordion" [multiExpandable]="false">\n  <h3>\n    <span ngAccordionTrigger [panel]="panel1" #trigger1="ngAccordionTrigger">\n      Which attribute tells assistive tech whether the panel is open or closed?\n      <span\n        aria-hidden="true"\n        class="material-symbols-outlined expand-icon"\n        [class.expand-icon__expanded]="trigger1.expanded()"\n        translate="no"\n        >keyboard_arrow_up</span\n      >\n    </span>\n  </h3>\n  <div ngAccordionPanel #panel1="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        Use <code>aria-expanded</code> on the button element. Set it to "true" when the content\n        panel is visible and "false" when the content is hidden. This is a crucial state indicator\n        for screen reader users.\n      </p>\n    </ng-template>\n  </div>\n\n  <h3>\n    <span ngAccordionTrigger [panel]="panel2" #trigger2="ngAccordionTrigger" [expanded]="true">\n      How do you link the button to the content it controls?\n      <span\n        aria-hidden="true"\n        class="material-symbols-outlined expand-icon"\n        [class.expand-icon__expanded]="trigger2.expanded()"\n        translate="no"\n        >keyboard_arrow_up</span\n      >\n    </span>\n  </h3>\n  <div ngAccordionPanel #panel2="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        Use the <code>aria-controls</code> attribute on the button, and set its value to match the\n        id of the related content panel. This establishes a programmatic relationship, allowing\n        assistive technologies to jump directly to the relevant content.\n      </p>\n    </ng-template>\n  </div>\n\n  <h3>\n    <span ngAccordionTrigger [panel]="panel3" #trigger3="ngAccordionTrigger">\n      What role should the heading element containing the accordion button have?\n      <span\n        aria-hidden="true"\n        class="material-symbols-outlined expand-icon"\n        [class.expand-icon__expanded]="trigger3.expanded()"\n        translate="no"\n        >keyboard_arrow_up</span\n      >\n    </span>\n  </h3>\n  <div ngAccordionPanel #panel3="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        The element containing the button should typically have <code>role="heading"</code> with an\n        appropriate <code>aria-level</code> to define the structure. This ensures the accordion\n        section is recognized as a section header, making the page structure navigable for users.\n      </p>\n    </ng-template>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/accordion/src/single-expansion/material/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n}\n[ngAccordionGroup] {\n  width: 500px;\n}\nh3 {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--secondary-contrast);\n  box-sizing: border-box;\n  border-block-start: 1px solid var(--quinary-contrast);\n  border-inline: 1px solid var(--quinary-contrast);\n}\nh3:focus-within,\nh3:hover {\n  background-color: var(--septenary-contrast);\n}\nh3:first-of-type {\n  border-radius: 1rem 1rem 0 0;\n}\nh3:last-of-type {\n  border-block-end: 1px solid var(--quinary-contrast);\n  border-radius: 0 0 1rem 1rem;\n}\nh3:last-of-type:has([aria-expanded=true]) {\n  border-block-end: 0;\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\np {\n  margin: 0;\n  padding: 0 1.5rem 1.5rem 1.5rem;\n  color: var(--tertiary-contrast);\n  font-size: 0.875rem;\n  border-inline: 1px solid var(--quinary-contrast);\n  border-radius: 0 0 1rem 1rem;\n  border-block-end: 1px solid var(--quinary-contrast);\n  margin-block-end: 1rem;\n}\n[ngAccordionTrigger] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionTrigger][aria-disabled=true] {\n  opacity: 0.5;\n  cursor: default;\n}\n.expand-icon {\n  font-size: 1.5rem;\n  color: var(--quaternary-contrast);\n  transition: transform .3s ease-out;\n}\n.expand-icon__expanded {\n  transform: rotate(180deg);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/accordion/src/single-expansion/material/app/app.ts", lineNumber: 15 });
})();
export {
  App
};
//# debugId=65fc2128-6084-5479-8230-9da66d0f86d9
//# sourceMappingURL=chunk-RXJBUI4J.js.map
