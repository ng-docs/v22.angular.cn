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
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.ts
init_core();
init_core();
function App_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "\u{1F47B}");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "\u{1F48E}\u{1F48E}\u{1F48E}");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "\u{1F438} ribbit...ribbit...");
    \u0275\u0275elementEnd();
  }
}
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 28, vars: 7, consts: [["trigger1", "ngAccordionTrigger"], ["panel1", "ngAccordionPanel"], ["trigger2", "ngAccordionTrigger"], ["panel2", "ngAccordionPanel"], ["trigger3", "ngAccordionTrigger"], ["panel3", "ngAccordionPanel"], ["ngAccordionGroup", "", 1, "retro-accordion"], ["ngAccordionTrigger", "", 3, "panel"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined"], ["ngAccordionPanel", ""], ["ngAccordionContent", ""], ["ngAccordionTrigger", "", "disabled", "", 3, "panel"], ["ngAccordionTrigger", "", 3, "panel", "expanded"], [1, "treasure-box"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "h3")(2, "span", 7, 0);
      \u0275\u0275text(4, " Unlock Treasure Box ");
      \u0275\u0275elementStart(5, "span", 8);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "div", 9, 1);
      \u0275\u0275template(9, App_ng_template_9_Template, 2, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "h3")(11, "span", 11, 2);
      \u0275\u0275text(13, " Unlock Treasure Box ");
      \u0275\u0275elementStart(14, "span", 8);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 9, 3);
      \u0275\u0275template(18, App_ng_template_18_Template, 2, 0, "ng-template", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "h3")(20, "span", 12, 4);
      \u0275\u0275text(22, " Unlock Treasure Box ");
      \u0275\u0275elementStart(23, "span", 8);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 9, 5);
      \u0275\u0275template(27, App_ng_template_27_Template, 2, 0, "ng-template", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const trigger1_r1 = \u0275\u0275reference(3);
      const panel1_r2 = \u0275\u0275reference(8);
      const trigger2_r3 = \u0275\u0275reference(12);
      const panel2_r4 = \u0275\u0275reference(17);
      const trigger3_r5 = \u0275\u0275reference(21);
      const panel3_r6 = \u0275\u0275reference(26);
      \u0275\u0275advance(2);
      \u0275\u0275property("panel", panel1_r2);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(trigger1_r1.expanded() ? "lock_open_right" : "lock");
      \u0275\u0275advance(5);
      \u0275\u0275property("panel", panel2_r4);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(trigger2_r3.expanded() ? "lock_open_right" : "lock");
      \u0275\u0275advance(5);
      \u0275\u0275property("panel", panel3_r6)("expanded", true);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(trigger3_r5.expanded() ? "lock_open_right" : "lock");
    }
  }, dependencies: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: color-mix(in srgb, var(--%NS%symbolic-yellow) 90%, var(--%NS%page-background));\n  --%NS%retro-button-text-color: color-mix(in srgb, var(--%NS%symbolic-yellow) 10%, white);\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px 4px 0px 0px var(--%NS%quaternary-contrast),\n    -4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px -4px 0px 0px var(--%NS%quaternary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px 4px 0px 0px var(--%NS%quaternary-contrast),\n    -4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px -4px 0px 0px var(--%NS%quaternary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px 4px 0px 0px var(--%NS%quaternary-contrast),\n    -4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px -4px 0px 0px var(--%NS%quaternary-contrast),\n    8px 8px 0px 0px var(--%NS%quaternary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px 4px 0px 0px var(--%NS%quaternary-contrast),\n    -4px 0px 0px 0px var(--%NS%quaternary-contrast),\n    0px -4px 0px 0px var(--%NS%quaternary-contrast),\n    0px 0px 0px 0px var(--%NS%quaternary-contrast);\n}\n[ngAccordionGroup][_ngcontent-%COMP%] {\n  width: 500px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--%NS%retro-button-text-color);\n  background-color: var(--%NS%retro-button-color);\n  box-shadow: var(--%NS%retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\nh3[_ngcontent-%COMP%]:focus-within, \nh3[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--%NS%retro-pressed-shadow);\n  transform: translate(1px, 1px);\n  outline-offset: 6px;\n  outline: 4px dashed color-mix(in srgb, var(--%NS%hot-pink) 60%, transparent);\n}\nh3[_ngcontent-%COMP%]:has([aria-disabled=true]) {\n  opacity: 0.5;\n  cursor: default;\n}\n.treasure-box[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 5rem;\n  background-color: var(--%NS%septenary-contrast);\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n[ngAccordionTrigger][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionPanel][_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent], template: `<div ngAccordionGroup class="retro-accordion">
  <h3>
    <span ngAccordionTrigger [panel]="panel1" #trigger1="ngAccordionTrigger">
      Unlock Treasure Box
      <span aria-hidden="true" class="material-symbols-outlined" translate="no">{{
        trigger1.expanded() ? 'lock_open_right' : 'lock'
      }}</span>
    </span>
  </h3>
  <div ngAccordionPanel #panel1="ngAccordionPanel">
    <ng-template ngAccordionContent>
      <div class="treasure-box">\u{1F47B}</div>
    </ng-template>
  </div>

  <h3>
    <span ngAccordionTrigger [panel]="panel2" #trigger2="ngAccordionTrigger" disabled>
      Unlock Treasure Box
      <span aria-hidden="true" class="material-symbols-outlined" translate="no">{{
        trigger2.expanded() ? 'lock_open_right' : 'lock'
      }}</span>
    </span>
  </h3>
  <div ngAccordionPanel #panel2="ngAccordionPanel">
    <ng-template ngAccordionContent>
      <div class="treasure-box">\u{1F48E}\u{1F48E}\u{1F48E}</div>
    </ng-template>
  </div>

  <h3>
    <span ngAccordionTrigger [panel]="panel3" #trigger3="ngAccordionTrigger" [expanded]="true">
      Unlock Treasure Box
      <span aria-hidden="true" class="material-symbols-outlined" translate="no">{{
        trigger3.expanded() ? 'lock_open_right' : 'lock'
      }}</span>
    </span>
  </h3>
  <div ngAccordionPanel #panel3="ngAccordionPanel">
    <ng-template ngAccordionContent>
      <div class="treasure-box">\u{1F438} ribbit...ribbit...</div>
    </ng-template>
  </div>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--symbolic-yellow) 90%, var(--page-background));\n  --retro-button-text-color: color-mix(in srgb, var(--symbolic-yellow) 10%, white);\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--quaternary-contrast),\n    0px 4px 0px 0px var(--quaternary-contrast),\n    -4px 0px 0px 0px var(--quaternary-contrast),\n    0px -4px 0px 0px var(--quaternary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--quaternary-contrast),\n    0px 4px 0px 0px var(--quaternary-contrast),\n    -4px 0px 0px 0px var(--quaternary-contrast),\n    0px -4px 0px 0px var(--quaternary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--quaternary-contrast),\n    0px 4px 0px 0px var(--quaternary-contrast),\n    -4px 0px 0px 0px var(--quaternary-contrast),\n    0px -4px 0px 0px var(--quaternary-contrast),\n    8px 8px 0px 0px var(--quaternary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--quaternary-contrast),\n    0px 4px 0px 0px var(--quaternary-contrast),\n    -4px 0px 0px 0px var(--quaternary-contrast),\n    0px -4px 0px 0px var(--quaternary-contrast),\n    0px 0px 0px 0px var(--quaternary-contrast);\n}\n[ngAccordionGroup] {\n  width: 500px;\n}\nh3 {\n  font-size: 1rem;\n  margin: 0;\n  color: var(--retro-button-text-color);\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\nh3:focus-within,\nh3:hover {\n  box-shadow: var(--retro-pressed-shadow);\n  transform: translate(1px, 1px);\n  outline-offset: 6px;\n  outline: 4px dashed color-mix(in srgb, var(--hot-pink) 60%, transparent);\n}\nh3:has([aria-disabled=true]) {\n  opacity: 0.5;\n  cursor: default;\n}\n.treasure-box {\n  margin: 0;\n  padding: 1rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 5rem;\n  background-color: var(--septenary-contrast);\n  box-shadow: var(--retro-flat-shadow);\n}\n[ngAccordionTrigger] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n  cursor: pointer;\n  padding: 1.5rem;\n}\n[ngAccordionPanel] {\n  padding: 1rem;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.ts", lineNumber: 15 });
})();
export {
  App
};
//# debugId=fe1876a7-fe6c-509c-a439-be8f6589f227
//# sourceMappingURL=chunk-MOR4456R.js.map
