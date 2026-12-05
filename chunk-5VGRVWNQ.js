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
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/menu/src/menu-context/app/app.ts
init_core();
init_core();
var _c0 = ["trigger"];
var _c1 = ["contextMenu"];
var _c2 = (a0) => ({ origin: a0, usePopover: "inline", hasBackdrop: true, backdropClass: "cdk-overlay-transparent-backdrop" });
function App_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3)(1, "span", 6);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Action performed: ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.lastAction());
  }
}
function App_ng_template_6_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "span", 10);
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 11);
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 12)(6, "span", 10);
    \u0275\u0275text(7, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 11);
    \u0275\u0275text(9, "Copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "div", 13);
    \u0275\u0275elementStart(11, "div", 14)(12, "span", 10);
    \u0275\u0275text(13, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 11);
    \u0275\u0275text(15, "Delete");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7, 1);
    \u0275\u0275listener("itemSelected", function App_ng_template_6_Template_div_itemSelected_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onItemSelected($event));
    });
    \u0275\u0275template(2, App_ng_template_6_ng_template_2_Template, 16, 0, "ng-template", 8);
    \u0275\u0275elementEnd();
  }
}
var App = class _App {
  trigger = viewChild.required(
    "trigger",
    ...ngDevMode ? [{ debugName: "trigger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  contextMenu = viewChild(
    "contextMenu",
    ...ngDevMode ? [{ debugName: "contextMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Position of the context menu
  menuPosition = signal(
    { x: 0, y: 0 },
    ...ngDevMode ? [{ debugName: "menuPosition" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onContextMenu(event) {
    event.preventDefault();
    this.menuPosition.set({ x: event.clientX, y: event.clientY });
    this.trigger().open();
  }
  lastAction = signal(
    null,
    ...ngDevMode ? [{ debugName: "lastAction" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onItemSelected(value) {
    this.lastAction.set(value);
  }
  onOverlayKeydown(event) {
    if (event.key === "Escape") {
      this.closeContextMenu();
    }
  }
  closeContextMenu() {
    if (this.trigger().expanded()) {
      this.trigger().close();
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.trigger, _c0, 5)(ctx.contextMenu, _c1, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, decls: 7, vars: 10, consts: [["triggerEl", "", "trigger", "ngMenuTrigger"], ["contextMenu", "ngMenu"], [1, "context-zone", 3, "contextmenu"], [1, "last-action"], ["ngMenuTrigger", "", 2, "position", "fixed", "visibility", "hidden", 3, "menu"], ["cdkAttachPopoverAsChild", "", 3, "backdropClick", "overlayKeydown", "cdkConnectedOverlayOpen", "cdkConnectedOverlay"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined"], ["ngMenu", "", 3, "itemSelected"], ["ngMenuContent", ""], ["ngMenuItem", "", "value", "Edit"], ["translate", "no", "aria-hidden", "true", 1, "icon", "material-symbols-outlined"], [1, "label"], ["ngMenuItem", "", "value", "Copy"], ["role", "separator", 1, "separator"], ["ngMenuItem", "", "value", "Delete", 2, "color", "var(--vivid-pink)"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275listener("contextmenu", function App_Template_div_contextmenu_0_listener($event) {
        return ctx.onContextMenu($event);
      });
      \u0275\u0275text(1, " Right-click inside this area to open the context menu.\n");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(2, App_Conditional_2_Template, 6, 1, "p", 3);
      \u0275\u0275element(3, "div", 4, 0);
      \u0275\u0275template(6, App_ng_template_6_Template, 3, 0, "ng-template", 5);
      \u0275\u0275listener("backdropClick", function App_Template_ng_template_backdropClick_6_listener() {
        return ctx.closeContextMenu();
      })("overlayKeydown", function App_Template_ng_template_overlayKeydown_6_listener($event) {
        return ctx.onOverlayKeydown($event);
      });
    }
    if (rf & 2) {
      const triggerEl_r3 = \u0275\u0275reference(4);
      const trigger_r4 = \u0275\u0275reference(5);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.lastAction() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleProp("left", ctx.menuPosition().x, "px")("top", ctx.menuPosition().y, "px");
      \u0275\u0275property("menu", ctx.contextMenu());
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkConnectedOverlayOpen", trigger_r4.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(8, _c2, triggerEl_r3));
    }
  }, dependencies: [Menu, MenuContent, MenuItem, MenuTrigger, OverlayModule, CdkConnectedOverlay], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  width: 100%;\n  max-width: 40rem;\n  margin: 0 auto;\n  font-family: var(--%NS%inter-font);\n  --%NS%border-color: color-mix(in srgb, var(--%NS%full-contrast) 20%, var(--%NS%page-background));\n}\n.context-zone[_ngcontent-%COMP%] {\n  border: 2px dashed var(--%NS%border-color);\n  padding: 6rem 2rem;\n  text-align: center;\n  border-radius: 0.75rem;\n  background-color: color-mix(in srgb, var(--%NS%full-contrast) 2%, transparent);\n  cursor: context-menu;\n  -webkit-user-select: none;\n  user-select: none;\n  font-size: 1rem;\n  opacity: 0.8;\n  transition: background-color 0.2s;\n}\n.context-zone[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%full-contrast) 4%, transparent);\n}\n[ngMenu][_ngcontent-%COMP%] {\n  margin: 0;\n  width: 12rem;\n  padding: 0.25rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--%NS%border-color);\n  background-color: var(--%NS%page-background);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n[ngMenu][data-visible=false][_ngcontent-%COMP%] {\n  display: none;\n}\n[ngMenuItem][_ngcontent-%COMP%] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem;\n  font-size: 0.875rem;\n  border-radius: 0.25rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):hover, \n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):focus, \n[ngMenuItem][aria-expanded=true][_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%border-color) 10%, transparent);\n}\n[ngMenuItem][_ngcontent-%COMP%]:focus {\n  outline: 2px solid var(--%NS%vivid-pink);\n  outline-offset: -2px;\n}\n[ngMenuItem][_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n.last-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin: 0;\n  padding: 0.75rem 1rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--%NS%border-color);\n  font-size: 0.875rem;\n  animation: _ngcontent-%COMP%_fade-in 0.2s ease;\n}\n.last-action[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--%NS%vivid-pink);\n}\n@keyframes _ngcontent-%COMP%_fade-in {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n[ngMenu][_ngcontent-%COMP%]   .separator[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%border-color);\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Menu, MenuContent, MenuItem, MenuTrigger, OverlayModule], template: `<!-- Target area for right-click -->
<div (contextmenu)="onContextMenu($event)" class="context-zone">
  Right-click inside this area to open the context menu.
</div>

@if (lastAction()) {
  <p class="last-action">
    <span class="material-symbols-outlined" translate="no" aria-hidden="true">check_circle</span>
    Action performed: <strong>{{ lastAction() }}</strong>
  </p>
}

<!-- Hidden trigger positioned dynamically at cursor coordinates -->
<div
  #triggerEl
  ngMenuTrigger
  #trigger="ngMenuTrigger"
  [menu]="contextMenu()"
  style="position: fixed; visibility: hidden"
  [style.left.px]="menuPosition().x"
  [style.top.px]="menuPosition().y"
></div>

<!-- Overlay container for the menu -->
<ng-template
  [cdkConnectedOverlayOpen]="trigger.expanded()"
  [cdkConnectedOverlay]="{
    origin: triggerEl,
    usePopover: 'inline',
    hasBackdrop: true,
    backdropClass: 'cdk-overlay-transparent-backdrop',
  }"
  (backdropClick)="closeContextMenu()"
  (overlayKeydown)="onOverlayKeydown($event)"
  cdkAttachPopoverAsChild
>
  <div ngMenu #contextMenu="ngMenu" (itemSelected)="onItemSelected($event)">
    <ng-template ngMenuContent>
      <div ngMenuItem value="Edit">
        <span class="icon material-symbols-outlined" translate="no" aria-hidden="true">edit</span>
        <span class="label">Edit</span>
      </div>

      <div ngMenuItem value="Copy">
        <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
          >content_copy</span
        >
        <span class="label">Copy</span>
      </div>

      <div role="separator" class="separator"></div>

      <div ngMenuItem value="Delete" style="color: var(--vivid-pink)">
        <span class="icon material-symbols-outlined" translate="no" aria-hidden="true">delete</span>
        <span class="label">Delete</span>
      </div>
    </ng-template>
  </div>
</ng-template>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/menu/src/menu-context/app/app.css */\n:host {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  width: 100%;\n  max-width: 40rem;\n  margin: 0 auto;\n  font-family: var(--inter-font);\n  --border-color: color-mix(in srgb, var(--full-contrast) 20%, var(--page-background));\n}\n.context-zone {\n  border: 2px dashed var(--border-color);\n  padding: 6rem 2rem;\n  text-align: center;\n  border-radius: 0.75rem;\n  background-color: color-mix(in srgb, var(--full-contrast) 2%, transparent);\n  cursor: context-menu;\n  -webkit-user-select: none;\n  user-select: none;\n  font-size: 1rem;\n  opacity: 0.8;\n  transition: background-color 0.2s;\n}\n.context-zone:hover {\n  background-color: color-mix(in srgb, var(--full-contrast) 4%, transparent);\n}\n[ngMenu] {\n  margin: 0;\n  width: 12rem;\n  padding: 0.25rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--border-color);\n  background-color: var(--page-background);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n[ngMenu][data-visible=false] {\n  display: none;\n}\n[ngMenuItem] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem;\n  font-size: 0.875rem;\n  border-radius: 0.25rem;\n}\n[ngMenuItem]:not([aria-disabled=true]):hover,\n[ngMenuItem]:not([aria-disabled=true]):focus,\n[ngMenuItem][aria-expanded=true] {\n  background: color-mix(in srgb, var(--border-color) 10%, transparent);\n}\n[ngMenuItem]:focus {\n  outline: 2px solid var(--vivid-pink);\n  outline-offset: -2px;\n}\n[ngMenuItem] .icon {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem] .label {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n.last-action {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin: 0;\n  padding: 0.75rem 1rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--border-color);\n  font-size: 0.875rem;\n  animation: fade-in 0.2s ease;\n}\n.last-action .material-symbols-outlined {\n  font-size: 1.1rem;\n  color: var(--vivid-pink);\n}\n@keyframes fade-in {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n[ngMenu] .separator {\n  border-top: 1px solid var(--border-color);\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, { trigger: [{ type: ViewChild, args: ["trigger", { isSignal: true }] }], contextMenu: [{ type: ViewChild, args: ["contextMenu", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/menu/src/menu-context/app/app.ts", lineNumber: 11 });
})();
export {
  App
};
//# debugId=987a95af-a683-5fb2-b62c-89e46716ecad
//# sourceMappingURL=chunk-5VGRVWNQ.js.map
