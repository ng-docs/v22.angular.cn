import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger
} from "./chunk-YEEEM7TD.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import {
  CdkConnectedOverlay,
  OverlayModule
} from "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  ViewChild,
  init_core,
  setClassMetadata,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/menu/src/menu-trigger-disabled/material/app/app.ts
init_core();
init_core();
var _c0 = ["formatMenu"];
var _c1 = ["categorizeMenu"];
var _c2 = (a0) => ({ origin: a0, usePopover: "inline" });
var _c3 = () => ({ originX: "start", originY: "bottom", overlayX: "start", overlayY: "top", offsetY: 4 });
var _c4 = (a0) => [a0];
var _c5 = () => ({ originX: "end", originY: "top", overlayY: "top", overlayX: "start", offsetX: 6 });
function App_ng_template_4_ng_template_2_ng_template_25_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 16)(2, "span", 10);
    \u0275\u0275text(3, "label_important");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5, "Mark as important");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17)(7, "span", 10);
    \u0275\u0275text(8, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 11);
    \u0275\u0275text(10, "Star");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 18)(12, "span", 10);
    \u0275\u0275text(13, "label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15, "Label");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(11);
    \u0275\u0275property("disabled", true);
  }
}
function App_ng_template_4_ng_template_2_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6, 3);
    \u0275\u0275template(2, App_ng_template_4_ng_template_2_ng_template_25_ng_template_2_Template, 16, 1, "ng-template", 7);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_4_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3, "mark_email_read");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5, "Mark as read");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 12)(7, "span", 10);
    \u0275\u0275text(8, "snooze");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 11);
    \u0275\u0275text(10, "Snooze");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 13)(12, "span", 10);
    \u0275\u0275text(13, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15, "Delete");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 8)(17, "div", 14, 2)(19, "span", 10);
    \u0275\u0275text(20, "category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 11);
    \u0275\u0275text(22, "Categorize");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 15);
    \u0275\u0275text(24, "arrow_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(25, App_ng_template_4_ng_template_2_ng_template_25_Template, 3, 0, "ng-template", 5);
  }
  if (rf & 2) {
    const categorizeItem_r1 = \u0275\u0275reference(18);
    \u0275\u0275nextContext();
    const formatMenu_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("submenu", ctx_r2.categorizeMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", formatMenu_r2.visible())("cdkConnectedOverlay", \u0275\u0275pureFunction1(5, _c2, categorizeItem_r1))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(8, _c4, \u0275\u0275pureFunction0(7, _c5)));
  }
}
function App_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6, 1);
    \u0275\u0275template(2, App_ng_template_4_ng_template_2_Template, 26, 10, "ng-template", 7);
    \u0275\u0275elementEnd();
  }
}
var App = class _App {
  formatMenu = viewChild(
    "formatMenu",
    ...ngDevMode ? [{ debugName: "formatMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  categorizeMenu = viewChild(
    "categorizeMenu",
    ...ngDevMode ? [{ debugName: "categorizeMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.formatMenu, _c0, 5)(ctx.categorizeMenu, _c1, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, decls: 5, vars: 9, consts: [["origin", "", "trigger", "ngMenuTrigger"], ["formatMenu", "ngMenu"], ["categorizeItem", ""], ["categorizeMenu", "ngMenu"], ["ngMenuTrigger", "", 3, "menu"], ["cdkAttachPopoverAsChild", "", 3, "cdkConnectedOverlayOpen", "cdkConnectedOverlay", "cdkConnectedOverlayPositions"], ["ngMenu", "", 1, "menu"], ["ngMenuContent", ""], [1, "group"], ["ngMenuItem", "", "value", "Mark as read"], ["translate", "no", "aria-hidden", "true", 1, "icon", "material-symbols-outlined"], [1, "label"], ["ngMenuItem", "", "value", "Snooze"], ["ngMenuItem", "", "value", "Delete", 3, "disabled"], ["ngMenuItem", "", "value", "Categorize", 1, "menu-item", 3, "submenu"], ["translate", "no", "aria-hidden", "true", 1, "icon", "material-symbols-outlined", "arrow"], ["ngMenuItem", "", "value", "Mark as important"], ["ngMenuItem", "", "value", "Star"], ["ngMenuItem", "", "value", "Label", 3, "disabled"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "button", 4, 0);
      \u0275\u0275text(3, "Open Menu");
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, App_ng_template_4_Template, 3, 0, "ng-template", 5);
    }
    if (rf & 2) {
      const origin_r4 = \u0275\u0275reference(1);
      const trigger_r5 = \u0275\u0275reference(2);
      \u0275\u0275property("menu", ctx.formatMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", trigger_r5.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(4, _c2, origin_r4))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(7, _c4, \u0275\u0275pureFunction0(6, _c3)));
    }
  }, dependencies: [Menu, MenuContent, MenuItem, MenuTrigger, OverlayModule, CdkConnectedOverlay], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n}\n[ngMenuTrigger][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0.6rem 2rem;\n  border-radius: 0.5rem;\n  border: 1px solid transparent;\n  background-color: color-mix(in srgb, var(--%NS%vivid-pink) 5%, transparent);\n  color: color-mix(in srgb, var(--%NS%vivid-pink) 70%, var(--%NS%primary-contrast));\n}\n[ngMenuTrigger][_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  opacity: 0.875;\n}\n[ngMenu][_ngcontent-%COMP%] {\n  gap: 3px;\n  width: 15rem;\n  display: flex;\n  flex-direction: column;\n}\n[ngMenu][_ngcontent-%COMP%]   .group[_ngcontent-%COMP%] {\n  padding: 0.25rem;\n  border-radius: 0.25rem;\n  background-color: var(--%NS%page-background);\n  box-shadow: 0 1px 2px 1px color-mix(in srgb, var(--%NS%primary-contrast) 25%, transparent);\n}\n[ngMenu][_ngcontent-%COMP%]   .group[_ngcontent-%COMP%]:first-of-type {\n  border-top-left-radius: 1rem;\n  border-top-right-radius: 1rem;\n}\n[ngMenu][_ngcontent-%COMP%]   .group[_ngcontent-%COMP%]:last-of-type {\n  border-bottom-left-radius: 1rem;\n  border-bottom-right-radius: 1rem;\n}\n[ngMenu][data-visible=false][_ngcontent-%COMP%] {\n  display: none;\n}\n[ngMenuItem][_ngcontent-%COMP%] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  font-size: 0.875rem;\n  border-radius: 0.75rem;\n}\n[ngMenuTrigger][_ngcontent-%COMP%]:hover, \n[ngMenuTrigger][aria-expanded=true][_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%vivid-pink) 10%, transparent);\n}\n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):hover, \n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):focus, \n[ngMenuItem][aria-expanded=true][_ngcontent-%COMP%] {\n  color: color-mix(in srgb, var(--%NS%vivid-pink) 70%, var(--%NS%primary-contrast));\n  background: color-mix(in srgb, var(--%NS%vivid-pink) 5%, transparent);\n}\n[ngMenuItem][_ngcontent-%COMP%]:focus, \n[ngMenuTrigger][_ngcontent-%COMP%]:focus {\n  outline: 2px solid var(--%NS%vivid-pink);\n}\n[ngMenuItem][_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]:not([aria-expanded=true])   .arrow[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n[ngMenu][_ngcontent-%COMP%]   .separator[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%quaternary-contrast);\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n[ngMenuItem][aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: default;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Menu, MenuContent, MenuItem, MenuTrigger, OverlayModule], template: `<button ngMenuTrigger #origin #trigger="ngMenuTrigger" [menu]="formatMenu()">Open Menu</button>

<ng-template
  [cdkConnectedOverlayOpen]="trigger.expanded()"
  [cdkConnectedOverlay]="{origin, usePopover: 'inline'}"
  [cdkConnectedOverlayPositions]="[
    {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
  ]"
  cdkAttachPopoverAsChild
>
  <div ngMenu class="menu" #formatMenu="ngMenu">
    <ng-template ngMenuContent>
      <div class="group">
        <div ngMenuItem value="Mark as read">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >mark_email_read</span
          >
          <span class="label">Mark as read</span>
        </div>

        <div ngMenuItem value="Snooze">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >snooze</span
          >
          <span class="label">Snooze</span>
        </div>

        <div ngMenuItem value="Delete" [disabled]="true">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >delete</span
          >
          <span class="label">Delete</span>
        </div>
      </div>

      <div class="group">
        <div
          ngMenuItem
          class="menu-item"
          value="Categorize"
          #categorizeItem
          [submenu]="categorizeMenu()"
        >
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >category</span
          >
          <span class="label">Categorize</span>
          <span class="icon material-symbols-outlined arrow" translate="no" aria-hidden="true"
            >arrow_right</span
          >
        </div>
      </div>

      <ng-template
        [cdkConnectedOverlayOpen]="formatMenu.visible()"
        [cdkConnectedOverlay]="{origin: categorizeItem, usePopover: 'inline'}"
        [cdkConnectedOverlayPositions]="[
          {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: 6},
        ]"
        cdkAttachPopoverAsChild
      >
        <div ngMenu class="menu" #categorizeMenu="ngMenu">
          <ng-template ngMenuContent>
            <div class="group">
              <div ngMenuItem value="Mark as important">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >label_important</span
                >
                <span class="label">Mark as important</span>
              </div>

              <div ngMenuItem value="Star">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >star</span
                >
                <span class="label">Star</span>
              </div>

              <div ngMenuItem value="Label" [disabled]="true">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >label</span
                >
                <span class="label">Label</span>
              </div>
            </div>
          </ng-template>
        </div>
      </ng-template>
    </ng-template>
  </div>
</ng-template>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/menu/src/menu-trigger-disabled/material/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n}\n[ngMenuTrigger] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0.6rem 2rem;\n  border-radius: 0.5rem;\n  border: 1px solid transparent;\n  background-color: color-mix(in srgb, var(--vivid-pink) 5%, transparent);\n  color: color-mix(in srgb, var(--vivid-pink) 70%, var(--primary-contrast));\n}\n[ngMenuTrigger] .icon {\n  font-size: 1.5rem;\n  opacity: 0.875;\n}\n[ngMenu] {\n  gap: 3px;\n  width: 15rem;\n  display: flex;\n  flex-direction: column;\n}\n[ngMenu] .group {\n  padding: 0.25rem;\n  border-radius: 0.25rem;\n  background-color: var(--page-background);\n  box-shadow: 0 1px 2px 1px color-mix(in srgb, var(--primary-contrast) 25%, transparent);\n}\n[ngMenu] .group:first-of-type {\n  border-top-left-radius: 1rem;\n  border-top-right-radius: 1rem;\n}\n[ngMenu] .group:last-of-type {\n  border-bottom-left-radius: 1rem;\n  border-bottom-right-radius: 1rem;\n}\n[ngMenu][data-visible=false] {\n  display: none;\n}\n[ngMenuItem] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  font-size: 0.875rem;\n  border-radius: 0.75rem;\n}\n[ngMenuTrigger]:hover,\n[ngMenuTrigger][aria-expanded=true] {\n  background: color-mix(in srgb, var(--vivid-pink) 10%, transparent);\n}\n[ngMenuItem]:not([aria-disabled=true]):hover,\n[ngMenuItem]:not([aria-disabled=true]):focus,\n[ngMenuItem][aria-expanded=true] {\n  color: color-mix(in srgb, var(--vivid-pink) 70%, var(--primary-contrast));\n  background: color-mix(in srgb, var(--vivid-pink) 5%, transparent);\n}\n[ngMenuItem]:focus,\n[ngMenuTrigger]:focus {\n  outline: 2px solid var(--vivid-pink);\n}\n[ngMenuItem] .icon {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem] .label {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n[ngMenuItem]:not([aria-expanded=true]) .arrow {\n  opacity: 0.5;\n}\n[ngMenu] .separator {\n  border-top: 1px solid var(--quaternary-contrast);\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n[ngMenuItem][aria-disabled=true] {\n  opacity: 0.5;\n  cursor: default;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, { formatMenu: [{ type: ViewChild, args: ["formatMenu", { isSignal: true }] }], categorizeMenu: [{ type: ViewChild, args: ["categorizeMenu", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/menu/src/menu-trigger-disabled/material/app/app.ts", lineNumber: 11 });
})();
export {
  App
};
//# debugId=7f68a50a-9d17-54fd-9e1e-0fe0af092d90
//# sourceMappingURL=chunk-DV546R6S.js.map
