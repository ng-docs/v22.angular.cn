import {
  injectNodeRuntimeSandbox
} from "./chunk-5VK7CWYR.js";
import "./chunk-YDP3TEJL.js";
import "./chunk-R4K2Y7RO.js";
import "./chunk-XOO7S43G.js";
import "./chunk-XS5GW5JD.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-D23KQ2I7.js";
import "./chunk-AMDMXI6Q.js";
import "./chunk-GRY3RHA2.js";
import {
  IconComponent
} from "./chunk-KO4AI7EC.js";
import {
  takeUntilDestroyed
} from "./chunk-VFPBS7WX.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-6FB4JJDZ.js";
import "./chunk-JLHCZXJH.js";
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
import {
  NgComponentOutlet,
  isPlatformServer
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  DestroyRef,
  EnvironmentInjector,
  Input,
  PLATFORM_ID,
  effect,
  forkJoin,
  init_core,
  init_esm,
  inject,
  injectAsync,
  input,
  setClassMetadata,
  signal,
  switchMap,
  tap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/app/features/playground/playground.component.ts
init_core();
init_esm();

// src/assets/tutorials/playground/routes.json
var routes_default = { templates: [{ path: "playground/0-hello-world", label: '"Hello, World!" template', id: "0-hello-world" }, { path: "playground/1-signals", label: "Signals template", id: "1-signals" }, { path: "playground/2-control-flow", label: "Control flow template", id: "2-control-flow" }, { path: "playground/3-minigame", label: "Minigame template", id: "3-minigame" }, { path: "playground/4-signal-forms", label: "Signals forms template", id: "4-signal-forms" }, { path: "playground/5-aria-accordion", label: "Angular Aria Template", id: "5-aria-accordion" }], defaultTemplate: { path: "playground/0-hello-world", label: '"Hello, World!" template', id: "0-hello-world" }, starterTemplate: { path: "playground/5-aria-accordion", label: "Angular Aria Template", id: "5-aria-accordion" } };

// src/app/features/playground/playground.component.ts
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _forTrack0 = ($index, $item) => $item.path;
function PlaygroundComponent_Conditional_10_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function PlaygroundComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275template(1, PlaygroundComponent_Conditional_10_ng_container_1_Template, 1, 0, "ng-container", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngComponentOutlet", ctx_r0.embeddedEditorComponent());
  }
}
function PlaygroundComponent_ng_template_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 8);
    \u0275\u0275listener("click", function PlaygroundComponent_ng_template_11_For_2_Template_button_click_1_listener() {
      const template_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changeTemplate(template_r3));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const template_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(template_r3.label);
  }
}
function PlaygroundComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 7);
    \u0275\u0275repeaterCreate(1, PlaygroundComponent_ng_template_11_For_2_Template, 4, 1, "li", null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.templates);
  }
}
var PlaygroundComponent = class _PlaygroundComponent {
  templateId = input(
    ...ngDevMode ? [void 0, { debugName: "templateId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  environmentInjector = inject(EnvironmentInjector);
  destroyRef = inject(DestroyRef);
  isServer = isPlatformServer(inject(PLATFORM_ID));
  router = inject(Router);
  route = inject(ActivatedRoute);
  editorTutorialManager = injectAsync(() => import("./chunk-GWFC22SP.js").then((c) => c.EmbeddedTutorialManager));
  templates = routes_default.templates;
  defaultTemplate = routes_default.defaultTemplate;
  starterTemplate = routes_default.starterTemplate;
  nodeRuntimeSandbox;
  embeddedEditorComponent = signal(
    null,
    ...ngDevMode ? [{ debugName: "embeddedEditorComponent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedTemplate = this.defaultTemplate;
  isSandboxReady = signal(
    false,
    ...ngDevMode ? [{ debugName: "isSandboxReady" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    if (this.isServer) {
      return;
    }
    effect(() => {
      const foundTemplate = this.templates.find((t) => t.id === this.templateId());
      this.changeTemplate(foundTemplate ?? this.defaultTemplate);
    });
    forkJoin({
      nodeRuntimeSandbox: injectNodeRuntimeSandbox(this.environmentInjector),
      embeddedEditorComponent: import("./chunk-GWFC22SP.js").then((c) => c.EmbeddedEditor)
    }).pipe(tap(({ nodeRuntimeSandbox, embeddedEditorComponent }) => {
      this.nodeRuntimeSandbox = nodeRuntimeSandbox;
      this.embeddedEditorComponent.set(embeddedEditorComponent);
    }), switchMap(() => this.loadTemplate(this.selectedTemplate.path)), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.nodeRuntimeSandbox?.init();
      this.isSandboxReady.set(true);
    });
  }
  async newProject() {
    await this.loadTemplate(this.starterTemplate.path);
  }
  async changeTemplate(template) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { templateId: template.id },
      replaceUrl: true
    });
    this.selectedTemplate = template;
    await this.loadTemplate(template.path);
    if (this.isSandboxReady()) {
      await this.nodeRuntimeSandbox?.reset();
    }
  }
  async loadTemplate(tutorialPath) {
    try {
      const embeddedTutorialManager = await this.editorTutorialManager();
      await embeddedTutorialManager.fetchAndSetTutorialFiles(tutorialPath);
    } catch (err) {
      console.error("Failed to load tutorial files", err);
    }
  }
  static \u0275fac = function PlaygroundComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlaygroundComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaygroundComponent, selectors: [["adev-playground"]], inputs: { templateId: [1, "templateId"] }, decls: 13, vars: 3, consts: [["templatesMenu", ""], [1, "adev-playground-header"], ["tabindex", "-1"], [1, "adev-template-select"], ["type", "button", 3, "cdkMenuTriggerFor"], [1, "adev-embedded-editor-wrapper"], [4, "ngComponentOutlet"], ["cdkMenu", "", 1, "adev-template-dropdown"], ["cdkMenuItem", "", "type", "button", 3, "click"]], template: function PlaygroundComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "header")(2, "h1", 2);
      \u0275\u0275text(3, "Angular \u6E38\u4E50\u573A");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 3)(5, "button", 4)(6, "span");
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "docs-icon");
      \u0275\u0275text(9, "expand_more");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(10, PlaygroundComponent_Conditional_10_Template, 2, 1, "div", 5);
      \u0275\u0275template(11, PlaygroundComponent_ng_template_11_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const templatesMenu_r4 = \u0275\u0275reference(12);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkMenuTriggerFor", templatesMenu_r4);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.selectedTemplate.label);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.embeddedEditorComponent() ? 10 : -1);
    }
  }, dependencies: [NgComponentOutlet, IconComponent, CdkMenu, CdkMenuItem, CdkMenuTrigger], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: var(--%NS%layout-padding);\n  width: 100%;\n  height: 100vh;\n  box-sizing: border-box;\n}\n[_nghost-%COMP%]   header[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n}\n[_nghost-%COMP%]   header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin-block: 0;\n}\n.adev-playground-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.adev-embedded-editor-wrapper[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.adev-template-select[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: var(--%NS%quaternary-contrast);\n  font-size: 0.875rem;\n  margin-block-end: 0.3rem;\n  margin-inline-start: 0.45rem;\n  display: block;\n}\n.adev-template-select[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  width: 200px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-block: 0.5rem;\n  font-weight: 400;\n  transition: border 0.3s ease;\n}\n.adev-template-select[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n  transition: color 0.3s ease;\n  margin-inline-start: 0.1rem;\n}\n.adev-template-select[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: var(--%NS%quaternary-contrast);\n  transition: color 0.3s ease;\n}\n.adev-template-dropdown[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  padding: 0;\n  transform: translateY(-0.7rem);\n  background: var(--%NS%page-background);\n}\n.adev-template-dropdown[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  list-style: none;\n  width: 198px;\n  box-sizing: border-box;\n}\n.adev-template-dropdown[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--%NS%page-background);\n  font-size: 0.875rem;\n  width: 100%;\n  text-align: left;\n  padding-block: 0.5rem;\n  color: var(--%NS%quaternary-contrast);\n  transition: color 0.3s ease, background 0.3s ease;\n  font-weight: 400;\n}\n.adev-template-dropdown[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%senary-contrast);\n  color: var(--%NS%primary-contrast);\n}\n/*# sourceMappingURL=playground.component.css.map */", '\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%] {\n  background-color: var(--%NS%page-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  z-index: var(--%NS%z-index-nav);\n  margin-top: 1rem;\n  width: 100%;\n  box-shadow: 10px 4px 40px 0 rgba(0, 0, 0, 0.05);\n  display: flex;\n  flex-direction: column;\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%] {\n    margin-top: 0;\n  }\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  padding-block-end: 1rem;\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  position: sticky;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  color: var(--%NS%quaternary-contrast);\n  background-color: var(--%NS%page-background);\n  border-block-start: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0 0 0.25rem 0.25rem;\n  text-align: right;\n  padding: 1rem;\n  font-size: 0.875rem;\n  transition: color 0.3s ease;\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%primary-contrast);\n  background-color: var(--%NS%octonary-contrast);\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::after {\n  content: "chevron_right";\n  font-family: var(--%NS%icons);\n  font-size: 1.3rem;\n  margin-inline-start: 0.2rem;\n}\n.adev-tutorial-nav-container[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  background-color: var(--%NS%page-background);\n  padding-block-start: var(--%NS%layout-padding);\n  padding-block-end: calc(1.5rem + 50px);\n  margin-block-end: 1rem;\n  border-block-end: 1px solid var(--%NS%septenary-contrast);\n  z-index: var(--%NS%z-index-nav-tutorial);\n  transition: background-color 0.3s ease;\n  container: nav-container/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    top: 60px;\n  }\n}\n@media (max-width: 700px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    top: 55px;\n  }\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%]:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n@container page-content (max-width: 430px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%]:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n.adev-tutorial-nav[_ngcontent-%COMP%] {\n  position: absolute;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  flex-wrap: wrap;\n  z-index: var(--%NS%z-index-nav);\n}\n.adev-unfold-button[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  padding-inline: 0;\n  border: none;\n  background-color: transparent;\n  cursor: pointer;\n  flex: 1;\n  z-index: var(--%NS%z-index-nav);\n}\n.adev-unfold-button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  min-width: 1.5rem;\n  color: var(--%NS%quinary-contrast);\n  transition: color 0.2s ease-in-out;\n}\n.adev-current-tutorial[_ngcontent-%COMP%] {\n  text-align: left;\n  letter-spacing: 0.00875rem;\n}\n.adev-current-tutorial[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  margin-block-end: 0.2rem;\n  color: var(--%NS%quaternary-contrast);\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-current-tutorial[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n  font-weight: 500;\n  font-size: 0.875rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-download-button[_ngcontent-%COMP%] {\n  width: 2.875rem;\n  height: 2.875rem;\n  padding: 0;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-desktop-button[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n  display: flex;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: end;\n  }\n}\n@container nav-container (min-width: 430px) {\n  .adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.docs-reveal-answer-button[_ngcontent-%COMP%] {\n  height: 2.875rem;\n  width: 120px;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%] {\n  background: var(--%NS%senary-contrast);\n  transition: opacity 0.3s ease, background 0.3s ease;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%quinary-contrast);\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover::after {\n  opacity: 0;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover::before {\n  background: var(--%NS%octonary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 2.875rem;\n  height: 2.875rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--%NS%quinary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled   docs-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%quinary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  z-index: var(--%NS%z-index-icon);\n  color: var(--%NS%primary-contrast);\n}\n/*# sourceMappingURL=tutorial-navigation.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaygroundComponent, [{
    type: Component,
    args: [{ selector: "adev-playground", imports: [NgComponentOutlet, IconComponent, CdkMenu, CdkMenuItem, CdkMenuTrigger], template: '<div class="adev-playground-header">\n  <header>\n    <h1 tabindex="-1">Angular \u6E38\u4E50\u573A</h1>\n  </header>\n  <div class="adev-template-select">\n    <button type="button" [cdkMenuTriggerFor]="templatesMenu">\n      <span>{{ selectedTemplate.label }}</span>\n      <docs-icon>expand_more</docs-icon>\n    </button>\n  </div>\n</div>\n\n@if (embeddedEditorComponent()) {\n  <div class="adev-embedded-editor-wrapper">\n    <ng-container *ngComponentOutlet="embeddedEditorComponent()" />\n  </div>\n}\n\n<ng-template #templatesMenu>\n  <ul class="adev-template-dropdown" cdkMenu>\n    @for (template of templates; track template.path) {\n      <li>\n        <button cdkMenuItem type="button" (click)="changeTemplate(template)">\n          <span>{{ template.label }}</span>\n        </button>\n      </li>\n    }\n  </ul>\n</ng-template>\n', styles: ["/* src/app/features/playground/playground.component.scss */\n:host {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: var(--layout-padding);\n  width: 100%;\n  height: 100vh;\n  box-sizing: border-box;\n}\n:host header {\n  display: flex;\n  gap: 1rem;\n}\n:host header h1 {\n  margin-block: 0;\n}\n.adev-playground-header {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.adev-embedded-editor-wrapper {\n  flex: 1;\n}\n.adev-template-select label {\n  color: var(--quaternary-contrast);\n  font-size: 0.875rem;\n  margin-block-end: 0.3rem;\n  margin-inline-start: 0.45rem;\n  display: block;\n}\n.adev-template-select button {\n  font-size: 0.875rem;\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  width: 200px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-block: 0.5rem;\n  font-weight: 400;\n  transition: border 0.3s ease;\n}\n.adev-template-select button span {\n  color: var(--primary-contrast);\n  transition: color 0.3s ease;\n  margin-inline-start: 0.1rem;\n}\n.adev-template-select button docs-icon {\n  font-size: 1.3rem;\n  color: var(--quaternary-contrast);\n  transition: color 0.3s ease;\n}\n.adev-template-dropdown {\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  padding: 0;\n  transform: translateY(-0.7rem);\n  background: var(--page-background);\n}\n.adev-template-dropdown li {\n  list-style: none;\n  width: 198px;\n  box-sizing: border-box;\n}\n.adev-template-dropdown li button {\n  background: var(--page-background);\n  font-size: 0.875rem;\n  width: 100%;\n  text-align: left;\n  padding-block: 0.5rem;\n  color: var(--quaternary-contrast);\n  transition: color 0.3s ease, background 0.3s ease;\n  font-weight: 400;\n}\n.adev-template-dropdown li button:hover {\n  background: var(--senary-contrast);\n  color: var(--primary-contrast);\n}\n/*# sourceMappingURL=playground.component.css.map */\n", '/* src/app/features/tutorial/tutorial-navigation.scss */\n.adev-tutorial-nav-list-dropdown {\n  background-color: var(--page-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  z-index: var(--z-index-nav);\n  margin-top: 1rem;\n  width: 100%;\n  box-shadow: 10px 4px 40px 0 rgba(0, 0, 0, 0.05);\n  display: flex;\n  flex-direction: column;\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-list-dropdown {\n    margin-top: 0;\n  }\n}\n.adev-tutorial-nav-list-dropdown ul {\n  padding-block-end: 1rem;\n}\n.adev-tutorial-nav-list-dropdown a {\n  position: sticky;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  color: var(--quaternary-contrast);\n  background-color: var(--page-background);\n  border-block-start: 1px solid var(--senary-contrast);\n  border-radius: 0 0 0.25rem 0.25rem;\n  text-align: right;\n  padding: 1rem;\n  font-size: 0.875rem;\n  transition: color 0.3s ease;\n}\n.adev-tutorial-nav-list-dropdown a:hover {\n  color: var(--primary-contrast);\n  background-color: var(--octonary-contrast);\n}\n.adev-tutorial-nav-list-dropdown a::after {\n  content: "chevron_right";\n  font-family: var(--icons);\n  font-size: 1.3rem;\n  margin-inline-start: 0.2rem;\n}\n.adev-tutorial-nav-container {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  background-color: var(--page-background);\n  padding-block-start: var(--layout-padding);\n  padding-block-end: calc(1.5rem + 50px);\n  margin-block-end: 1rem;\n  border-block-end: 1px solid var(--septenary-contrast);\n  z-index: var(--z-index-nav-tutorial);\n  transition: background-color 0.3s ease;\n  container: nav-container/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-nav-container {\n    top: 60px;\n  }\n}\n@media (max-width: 700px) {\n  .adev-tutorial-nav-container {\n    top: 55px;\n  }\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-container:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n@container page-content (max-width: 430px) {\n  .adev-tutorial-nav-container:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n.adev-tutorial-nav {\n  position: absolute;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  flex-wrap: wrap;\n  z-index: var(--z-index-nav);\n}\n.adev-unfold-button {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  padding-inline: 0;\n  border: none;\n  background-color: transparent;\n  cursor: pointer;\n  flex: 1;\n  z-index: var(--z-index-nav);\n}\n.adev-unfold-button docs-icon {\n  min-width: 1.5rem;\n  color: var(--quinary-contrast);\n  transition: color 0.2s ease-in-out;\n}\n.adev-current-tutorial {\n  text-align: left;\n  letter-spacing: 0.00875rem;\n}\n.adev-current-tutorial span:first-child {\n  margin-block-end: 0.2rem;\n  color: var(--quaternary-contrast);\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-current-tutorial span {\n  color: var(--primary-contrast);\n  font-weight: 500;\n  font-size: 0.875rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-download-button {\n  width: 2.875rem;\n  height: 2.875rem;\n  padding: 0;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-desktop-button {\n    display: none;\n  }\n}\n.adev-reveal-mobile-button-container {\n  display: flex;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-mobile-button-container {\n    width: 100%;\n    justify-content: end;\n  }\n}\n@container nav-container (min-width: 430px) {\n  .adev-reveal-mobile-button-container {\n    display: none;\n  }\n}\n.docs-reveal-answer-button {\n  height: 2.875rem;\n  width: 120px;\n}\n.adev-reset-answer-button {\n  background: var(--senary-contrast);\n  transition: opacity 0.3s ease, background 0.3s ease;\n}\n.adev-reset-answer-button:hover {\n  background: var(--quinary-contrast);\n}\n.adev-reset-answer-button:hover::after {\n  opacity: 0;\n}\n.adev-reset-answer-button:hover::before {\n  background: var(--octonary-contrast);\n}\n.adev-nav-arrows {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.adev-nav-arrows button {\n  width: 2.875rem;\n  height: 2.875rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.adev-nav-arrows button:disabled {\n  background: var(--quinary-contrast);\n}\n.adev-nav-arrows button:disabled docs-icon {\n  color: var(--quinary-contrast);\n}\n.adev-nav-arrows button docs-icon {\n  z-index: var(--z-index-icon);\n  color: var(--primary-contrast);\n}\n/*# sourceMappingURL=tutorial-navigation.css.map */\n'] }]
  }], () => [], { templateId: [{ type: Input, args: [{ isSignal: true, alias: "templateId", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaygroundComponent, { className: "PlaygroundComponent", filePath: "src/app/features/playground/playground.component.ts", lineNumber: 39 });
})();
export {
  PlaygroundComponent as default
};
//# debugId=638efc98-dc41-527a-87a2-3cc12b5bf035
//# sourceMappingURL=chunk-IOQ3WCGD.js.map
