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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.ts
init_core();
init_core();
function App_ng_template_8_Template(rf, ctx) {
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
function App_ng_template_16_Template(rf, ctx) {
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
function App_ng_template_24_Template(rf, ctx) {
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 25, vars: 10, consts: [["trigger1", "ngAccordionTrigger"], ["panel1", "ngAccordionPanel"], ["trigger2", "ngAccordionTrigger"], ["panel2", "ngAccordionPanel"], ["trigger3", "ngAccordionTrigger"], ["panel3", "ngAccordionPanel"], ["ngAccordionGroup", "", 1, "basic-accordion"], ["ngAccordionTrigger", "", 3, "panel", "expanded"], ["aria-hidden", "true", 1, "expand-icon"], ["ngAccordionPanel", ""], ["ngAccordionContent", ""], ["ngAccordionTrigger", "", "disabled", "", 3, "panel"], ["ngAccordionTrigger", "", 3, "panel"], ["ngAccordionPanel", "", "panelId", "q3"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "h3")(2, "span", 7, 0);
      \u0275\u0275text(4, " Which attribute tells assistive tech whether the panel is open or closed? ");
      \u0275\u0275element(5, "span", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 9, 1);
      \u0275\u0275template(8, App_ng_template_8_Template, 5, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h3")(10, "span", 11, 2);
      \u0275\u0275text(12, " How do you link the button to the content it controls? ");
      \u0275\u0275element(13, "span", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 9, 3);
      \u0275\u0275template(16, App_ng_template_16_Template, 5, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "h3")(18, "span", 12, 4);
      \u0275\u0275text(20, " What role should the heading element containing the accordion button have? ");
      \u0275\u0275element(21, "span", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 13, 5);
      \u0275\u0275template(24, App_ng_template_24_Template, 8, 0, "ng-template", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const trigger1_r1 = \u0275\u0275reference(3);
      const panel1_r2 = \u0275\u0275reference(7);
      const trigger2_r3 = \u0275\u0275reference(11);
      const panel2_r4 = \u0275\u0275reference(15);
      const trigger3_r5 = \u0275\u0275reference(19);
      const panel3_r6 = \u0275\u0275reference(23);
      \u0275\u0275advance(2);
      \u0275\u0275property("panel", panel1_r2)("expanded", true);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger1_r1.expanded());
      \u0275\u0275advance(5);
      \u0275\u0275property("panel", panel2_r4);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger2_r3.expanded());
      \u0275\u0275advance(5);
      \u0275\u0275property("panel", panel3_r6);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("expand-icon__expanded", trigger3_r5.expanded());
    }
  }, dependencies: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n}\n[ngAccordionGroup][_ngcontent-%COMP%] {\n  width: 500px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--%NS%secondary-contrast);\n  box-sizing: border-box;\n  position: relative;\n}\nh3[_ngcontent-%COMP%]:focus-within::before, \nh3[_ngcontent-%COMP%]:hover::before {\n  content: "";\n  position: absolute;\n  height: 100%;\n  width: 2px;\n  background-color: var(--%NS%vivid-pink);\n  top: 0;\n  left: 0;\n}\nh3[_ngcontent-%COMP%]:not(:first-of-type) {\n  border-block-start: 1px solid var(--%NS%senary-contrast);\n}\np[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0 1.5rem 1.5rem 1.5rem;\n  color: var(--%NS%tertiary-contrast);\n  font-size: 0.875rem;\n}\n[ngAccordionTrigger][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionTrigger][aria-expanded=true][_ngcontent-%COMP%] {\n  background-image: var(--%NS%pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n[ngAccordionTrigger][aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: default;\n}\n.expand-icon[_ngcontent-%COMP%] {\n  position: relative;\n  width: 1rem;\n  height: 1rem;\n  flex-shrink: 0;\n  margin-left: 1rem;\n}\n.expand-icon[_ngcontent-%COMP%]::before, \n.expand-icon[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: 100%;\n  height: 2px;\n  top: 50%;\n  background-color: var(--%NS%quaternary-contrast);\n  transition: .3s ease-out;\n}\n.expand-icon[_ngcontent-%COMP%]::after {\n  transform: rotate(90deg);\n}\n.expand-icon__expanded[_ngcontent-%COMP%]::before {\n  transform: translateY(-50%) rotate(-90deg);\n  opacity: 0;\n}\n.expand-icon__expanded[_ngcontent-%COMP%]::after {\n  transform: translateY(-50%) rotate(0);\n  background-color: var(--%NS%electric-violet);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], template: '<div ngAccordionGroup class="basic-accordion">\n  <h3>\n    <span ngAccordionTrigger [panel]="panel1" #trigger1="ngAccordionTrigger" [expanded]="true">\n      Which attribute tells assistive tech whether the panel is open or closed?\n      <span\n        aria-hidden="true"\n        class="expand-icon"\n        [class.expand-icon__expanded]="trigger1.expanded()"\n      ></span>\n    </span>\n  </h3>\n  <div ngAccordionPanel #panel1="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        Use <code>aria-expanded</code> on the button element. Set it to "true" when the content\n        panel is visible and "false" when the content is hidden. This is a crucial state indicator\n        for screen reader users.\n      </p>\n    </ng-template>\n  </div>\n\n  <h3>\n    <span ngAccordionTrigger [panel]="panel2" #trigger2="ngAccordionTrigger" disabled>\n      How do you link the button to the content it controls?\n      <span\n        aria-hidden="true"\n        class="expand-icon"\n        [class.expand-icon__expanded]="trigger2.expanded()"\n      ></span>\n    </span>\n  </h3>\n  <div ngAccordionPanel #panel2="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        Use the <code>aria-controls</code> attribute on the button, and set its value to match the\n        id of the related content panel. This establishes a programmatic relationship, allowing\n        assistive technologies to jump directly to the relevant content.\n      </p>\n    </ng-template>\n  </div>\n\n  <h3>\n    <span ngAccordionTrigger [panel]="panel3" #trigger3="ngAccordionTrigger">\n      What role should the heading element containing the accordion button have?\n      <span\n        aria-hidden="true"\n        class="expand-icon"\n        [class.expand-icon__expanded]="trigger3.expanded()"\n      ></span>\n    </span>\n  </h3>\n  <div ngAccordionPanel panelId="q3" #panel3="ngAccordionPanel">\n    <ng-template ngAccordionContent>\n      <p>\n        The element containing the button should typically have <code>role="heading"</code> with an\n        appropriate <code>aria-level</code> to define the structure. This ensures the accordion\n        section is recognized as a section header, making the page structure navigable for users.\n      </p>\n    </ng-template>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n}\n[ngAccordionGroup] {\n  width: 500px;\n}\nh3 {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--secondary-contrast);\n  box-sizing: border-box;\n  position: relative;\n}\nh3:focus-within::before,\nh3:hover::before {\n  content: "";\n  position: absolute;\n  height: 100%;\n  width: 2px;\n  background-color: var(--vivid-pink);\n  top: 0;\n  left: 0;\n}\nh3:not(:first-of-type) {\n  border-block-start: 1px solid var(--senary-contrast);\n}\np {\n  margin: 0;\n  padding: 0 1.5rem 1.5rem 1.5rem;\n  color: var(--tertiary-contrast);\n  font-size: 0.875rem;\n}\n[ngAccordionTrigger] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionTrigger][aria-expanded=true] {\n  background-image: var(--pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n[ngAccordionTrigger][aria-disabled=true] {\n  opacity: 0.5;\n  cursor: default;\n}\n.expand-icon {\n  position: relative;\n  width: 1rem;\n  height: 1rem;\n  flex-shrink: 0;\n  margin-left: 1rem;\n}\n.expand-icon::before,\n.expand-icon::after {\n  content: "";\n  position: absolute;\n  width: 100%;\n  height: 2px;\n  top: 50%;\n  background-color: var(--quaternary-contrast);\n  transition: .3s ease-out;\n}\n.expand-icon::after {\n  transform: rotate(90deg);\n}\n.expand-icon__expanded::before {\n  transform: translateY(-50%) rotate(-90deg);\n  opacity: 0;\n}\n.expand-icon__expanded::after {\n  transform: translateY(-50%) rotate(0);\n  background-color: var(--electric-violet);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.ts", lineNumber: 15 });
})();
export {
  App
};
//# debugId=fa3d0f55-fe90-502a-8bcd-752439517977
//# sourceMappingURL=chunk-U3YKJ33O.js.map
