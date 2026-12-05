import {
  injectNodeRuntimeSandbox
} from "./chunk-5VK7CWYR.js";
import "./chunk-YDP3TEJL.js";
import {
  LoadingStep,
  NodeRuntimeState
} from "./chunk-R4K2Y7RO.js";
import {
  EmbeddedTutorialManager
} from "./chunk-XOO7S43G.js";
import "./chunk-XS5GW5JD.js";
import {
  PAGE_PREFIX
} from "./chunk-GQWMTJGU.js";
import "./chunk-D23KQ2I7.js";
import "./chunk-AMDMXI6Q.js";
import "./chunk-GRY3RHA2.js";
import {
  ClickOutside,
  DocViewer,
  IconComponent
} from "./chunk-KO4AI7EC.js";
import {
  takeUntilDestroyed
} from "./chunk-VFPBS7WX.js";
import {
  RouterLink,
  RouterLinkActive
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
import {
  FocusMonitor
} from "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import {
  NgComponentOutlet,
  NgTemplateOutlet,
  isPlatformBrowser
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  EnvironmentInjector,
  Input,
  PLATFORM_ID,
  Service,
  ViewChild,
  afterNextRender,
  combineLatest,
  computed,
  effect,
  filter,
  finalize,
  from,
  fromEvent,
  init_core,
  init_esm,
  inject,
  input,
  map,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineService,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// src/app/features/tutorial/tutorial.component.ts
init_core();
init_esm();

// src/app/features/tutorial/split-resizer-handler.service.ts
init_core();
init_esm();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var MIN_WIDTH_OF_CONTENT_IN_PX = 300;
var MAX_WIDTH_OF_CONTENT_IN_PX = 800;
var SplitResizerHandler = class _SplitResizerHandler {
  destroyRef = inject(DestroyRef);
  document = inject(DOCUMENT);
  focusMonitor = inject(FocusMonitor);
  container;
  content;
  editor;
  resizer;
  resizeData = signal(
    {
      initialContentContainerWidthInPercentage: 0,
      initialDividerPosition: 0,
      initialEditorContainerWidthInPercentage: 0,
      isProgress: false
    },
    ...ngDevMode ? [{ debugName: "resizeData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  init(container, content, resizer, editor) {
    this.container = container;
    this.content = content;
    this.resizer = resizer;
    this.editor = editor;
    this.listenToResizeStart();
    this.listenToResize();
    this.listenToResizeEnd();
    this.resizeContainersUsingKeyArrows();
  }
  listenToResizeStart() {
    fromEvent(this.resizer.nativeElement, "mousedown").pipe(map((event) => ({ editor: this.editor, event })), filter((eventAndEditor) => !!eventAndEditor.editor?.nativeElement), takeUntilDestroyed(this.destroyRef)).subscribe(({ event }) => {
      const contentWidthInPercentage = this.getCurrentContainerWidth(this.content.nativeElement);
      const editorWidthInPercentage = this.getCurrentContainerWidth(this.editor.nativeElement);
      this.content.nativeElement.style.minWidth = `${MIN_WIDTH_OF_CONTENT_IN_PX}px`;
      this.resizeData.update((data) => {
        data.initialDividerPosition = event.pageX;
        data.isProgress = true;
        data.initialContentContainerWidthInPercentage = contentWidthInPercentage;
        data.initialEditorContainerWidthInPercentage = editorWidthInPercentage;
        return __spreadValues({}, data);
      });
    });
  }
  listenToResize() {
    fromEvent(this.document, "mousemove").pipe(map((event) => ({ editor: this.editor, event })), filter((eventAndEditor) => !!eventAndEditor.editor?.nativeElement), takeUntilDestroyed(this.destroyRef)).subscribe(({ event }) => {
      if (this.resizeData().isProgress) {
        const newDividerPosition = event.pageX;
        const containerWidth = this.getParentContainerWidth();
        const shift = (newDividerPosition - this.resizeData().initialDividerPosition) / containerWidth * 100;
        const newContentWidthInPercentage = this.resizeData().initialContentContainerWidthInPercentage + shift;
        const newEditorWidthInPercentage = this.resizeData().initialEditorContainerWidthInPercentage - shift;
        this.setWidthOfTheContainers(newContentWidthInPercentage, newEditorWidthInPercentage);
      }
    });
  }
  listenToResizeEnd() {
    fromEvent(this.document, "mouseup").pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (this.resizeData().isProgress) {
        this.content.nativeElement.style.minWidth = `${MIN_WIDTH_OF_CONTENT_IN_PX}px`;
        this.resizeData.update((data) => {
          data.isProgress = false;
          data.initialDividerPosition = 0;
          data.initialContentContainerWidthInPercentage = 0;
          data.initialEditorContainerWidthInPercentage = 0;
          return __spreadValues({}, data);
        });
      }
    });
  }
  // When resizer bar is focused, resize containers when user presses key arrows.
  resizeContainersUsingKeyArrows() {
    combineLatest([
      this.focusMonitor.monitor(this.resizer),
      fromEvent(this.document, "keydown")
    ]).pipe(filter(([origin, keyEvent]) => !!origin && (keyEvent.key === "ArrowLeft" || keyEvent.key === "ArrowRight")), takeUntilDestroyed(this.destroyRef), finalize(() => this.focusMonitor.stopMonitoring(this.resizer))).subscribe(([_, keyEvent]) => {
      const shift = keyEvent.key === "ArrowLeft" ? -1 : 1;
      const contentWidth = this.getCurrentContainerWidth(this.content.nativeElement);
      const editorWidth = this.getCurrentContainerWidth(this.editor.nativeElement);
      this.setWidthOfTheContainers(contentWidth + shift, editorWidth - shift);
    });
  }
  setWidthOfTheContainers(newContentWidthInPercentage, newEditorWidthInPercentage) {
    const containerWidth = this.container.nativeElement.offsetWidth;
    const newContentWidthInPx = containerWidth * newContentWidthInPercentage / 100;
    if (newContentWidthInPx > MIN_WIDTH_OF_CONTENT_IN_PX && newContentWidthInPx < MAX_WIDTH_OF_CONTENT_IN_PX && this.editor) {
      this.content.nativeElement.style.width = `${newContentWidthInPercentage}%`;
      this.editor.nativeElement.style.width = `${newEditorWidthInPercentage}%`;
    }
  }
  getCurrentContainerWidth(element) {
    const savedWidth = Number(element.style.width.replace("%", ""));
    return savedWidth > 0 ? savedWidth : element.offsetWidth / this.getParentContainerWidth() * 100;
  }
  getParentContainerWidth() {
    return this.resizer.nativeElement.offsetWidth + this.content.nativeElement.offsetWidth + this.editor.nativeElement.offsetWidth;
  }
  static \u0275fac = function SplitResizerHandler_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SplitResizerHandler)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _SplitResizerHandler, factory: _SplitResizerHandler.\u0275fac, autoProvided: false });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SplitResizerHandler, [{
    type: Service,
    args: [{ autoProvided: false }]
  }], null, null);
})();

// src/app/features/tutorial/tutorial-navigation-list.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _c0 = (a0) => ({ $implicit: a0 });
var _c1 = () => ({ exact: true });
var _c2 = (a0, a1) => ({ $implicit: a0, level: a1 });
function TutorialNavigationList_ng_template_0_For_2_Conditional_4_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TutorialNavigationList_ng_template_0_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TutorialNavigationList_ng_template_0_For_2_Conditional_4_ng_container_0_Template, 1, 0, "ng-container", 1);
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const navigationList_r2 = \u0275\u0275reference(1);
    \u0275\u0275property("ngTemplateOutlet", navigationList_r2)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c2, item_r1.children, item_r1.level));
  }
}
function TutorialNavigationList_ng_template_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 3)(1, "a", 4)(2, "span", 5);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, TutorialNavigationList_ng_template_0_For_2_Conditional_4_Template, 1, 5, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", "/" + item_r1.path)("routerLinkActiveOptions", \u0275\u0275pureFunction0(4, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r1.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.children && item_r1.children.length > 0 ? 4 : -1);
  }
}
function TutorialNavigationList_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 2);
    \u0275\u0275repeaterCreate(1, TutorialNavigationList_ng_template_0_For_2_Template, 5, 5, "li", 3, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const navigationItems_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(navigationItems_r3);
  }
}
function TutorialNavigationList_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
var TutorialNavigationList = class _TutorialNavigationList {
  navigationItems = input.required(
    ...ngDevMode ? [{ debugName: "navigationItems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function TutorialNavigationList_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TutorialNavigationList)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TutorialNavigationList, selectors: [["adev-tutorial-navigation-list"]], inputs: { navigationItems: [1, "navigationItems"] }, decls: 3, vars: 4, consts: [["navigationList", ""], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "docs-navigation-list", "docs-faceted-list"], [1, "docs-faceted-list-item"], ["routerLinkActive", "docs-faceted-list-item-active", 3, "routerLink", "routerLinkActiveOptions"], [1, "docs-faceted-list-item-text"]], template: function TutorialNavigationList_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, TutorialNavigationList_ng_template_0_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(2, TutorialNavigationList_ng_container_2_Template, 1, 0, "ng-container", 1);
    }
    if (rf & 2) {
      const navigationList_r2 = \u0275\u0275reference(1);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", navigationList_r2)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, ctx.navigationItems()));
    }
  }, dependencies: [RouterLink, RouterLinkActive, NgTemplateOutlet], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  min-width: var(--%NS%secondary-nav-width);\n  list-style: none;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  height: 100vh;\n  padding: 0;\n  margin: 0;\n  padding-block: 1.5rem;\n  font-size: 0.875rem;\n  box-sizing: border-box;\n  height: max-content;\n  max-height: calc(var(--%NS%fixed-content-height) - var(--%NS%layout-padding) - 67px);\n  padding-block-start: 1rem;\n  padding-block-end: 0;\n}\n@container tutorial-content (max-width: 430px) {\n  [_nghost-%COMP%] {\n    max-height: calc(var(--%NS%fixed-content-height) - var(--%NS%layout-padding) - 105px);\n  }\n}\n@media (max-width: 900px) {\n  [_nghost-%COMP%] {\n    max-height: calc(var(--%NS%fixed-content-height) - var(--%NS%layout-padding) - 167px);\n  }\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb {\n  background-color: var(--%NS%senary-contrast);\n}\n[_nghost-%COMP%]::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n[_nghost-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb {\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n  background-color: var(--%NS%septenary-contrast);\n}\n@media (max-width: 900px) {\n  [_nghost-%COMP%]::-webkit-scrollbar-thumb {\n    background-color: var(--%NS%quinary-contrast);\n  }\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background-color: var(--%NS%quinary-contrast);\n}\n[_nghost-%COMP%]    > .docs-faceted-list[_ngcontent-%COMP%] {\n  border: 0;\n}\n.docs-faceted-list-item-text[_ngcontent-%COMP%] {\n  max-width: calc(100% - 1rem);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\na[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 500;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  padding: 0.5rem;\n  padding-inline-start: 1rem;\n  text-align: left;\n}\n.docs-navigation-list[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.docs-navigation-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-of-type   ul[_ngcontent-%COMP%]:last-of-type   li[_ngcontent-%COMP%]:last-of-type {\n  padding-block-end: 1rem;\n}\n.docs-navigation-list[_ngcontent-%COMP%]:first-child {\n  margin-inline-start: 1rem;\n}\n/*# sourceMappingURL=tutorial-navigation-list.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TutorialNavigationList, [{
    type: Component,
    args: [{ selector: "adev-tutorial-navigation-list", imports: [RouterLink, RouterLinkActive, NgTemplateOutlet], template: `
    <ng-template #navigationList let-navigationItems>
      <ul class="docs-navigation-list docs-faceted-list">
        @for (item of navigationItems; track $index) {
          <li class="docs-faceted-list-item">
            <a
              [routerLink]="'/' + item.path"
              routerLinkActive="docs-faceted-list-item-active"
              [routerLinkActiveOptions]="{exact: true}"
            >
              <span class="docs-faceted-list-item-text"> {{ item.label }} </span>
            </a>

            @if (item.children && item.children.length > 0) {
              <ng-container
                *ngTemplateOutlet="
                  navigationList;
                  context: {$implicit: item.children, level: item.level}
                "
              />
            }
          </li>
        }
      </ul>
    </ng-template>

    <ng-container *ngTemplateOutlet="navigationList; context: {$implicit: navigationItems()}" />
  `, styles: ["/* src/app/features/tutorial/tutorial-navigation-list.scss */\n:host {\n  display: flex;\n  min-width: var(--secondary-nav-width);\n  list-style: none;\n  overflow-y: auto;\n  overflow-x: hidden;\n  overscroll-behavior: contain;\n  height: 100vh;\n  padding: 0;\n  margin: 0;\n  padding-block: 1.5rem;\n  font-size: 0.875rem;\n  box-sizing: border-box;\n  height: max-content;\n  max-height: calc(var(--fixed-content-height) - var(--layout-padding) - 67px);\n  padding-block-start: 1rem;\n  padding-block-end: 0;\n}\n@container tutorial-content (max-width: 430px) {\n  :host {\n    max-height: calc(var(--fixed-content-height) - var(--layout-padding) - 105px);\n  }\n}\n@media (max-width: 900px) {\n  :host {\n    max-height: calc(var(--fixed-content-height) - var(--layout-padding) - 167px);\n  }\n}\n:host::-webkit-scrollbar-thumb {\n  background-color: var(--senary-contrast);\n}\n:host::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n:host::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n:host::-webkit-scrollbar-thumb {\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n  background-color: var(--septenary-contrast);\n}\n@media (max-width: 900px) {\n  :host::-webkit-scrollbar-thumb {\n    background-color: var(--quinary-contrast);\n  }\n}\n:host::-webkit-scrollbar-thumb:hover {\n  background-color: var(--quinary-contrast);\n}\n:host > .docs-faceted-list {\n  border: 0;\n}\n.docs-faceted-list-item-text {\n  max-width: calc(100% - 1rem);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\na {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 500;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  padding: 0.5rem;\n  padding-inline-start: 1rem;\n  text-align: left;\n}\n.docs-navigation-list {\n  width: 100%;\n}\n.docs-navigation-list li:last-of-type ul:last-of-type li:last-of-type {\n  padding-block-end: 1rem;\n}\n.docs-navigation-list:first-child {\n  margin-inline-start: 1rem;\n}\n/*# sourceMappingURL=tutorial-navigation-list.css.map */\n"] }]
  }], null, { navigationItems: [{ type: Input, args: [{ isSignal: true, alias: "navigationItems", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TutorialNavigationList, { className: "TutorialNavigationList", filePath: "src/app/features/tutorial/tutorial-navigation-list.ts", lineNumber: 47 });
})();

// src/app/features/tutorial/tutorial.component.ts
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _c02 = ["content"];
var _c12 = ["editor"];
var _c22 = ["resizer"];
var _c3 = ["revealAnswerButton"];
var _c4 = (a0) => ({ restrictedMode: a0 });
function Tutorial_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Tutorial_Conditional_2_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Tutorial_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "main", 11);
  }
  if (rf & 2) {
    \u0275\u0275property("docContent", ctx);
  }
}
function Tutorial_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10, 2);
    \u0275\u0275template(2, Tutorial_Conditional_2_ng_container_2_Template, 1, 0, "ng-container", 6);
    \u0275\u0275conditionalCreate(3, Tutorial_Conditional_2_Conditional_3_Template, 1, 1, "main", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r0 = \u0275\u0275nextContext();
    const tutorialNav_r2 = \u0275\u0275reference(7);
    \u0275\u0275classProp("adev-nav-open", ctx_r0.showNavigationDropdown());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", tutorialNav_r2);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r0.documentContent()) ? 3 : -1, tmp_6_0);
  }
}
function Tutorial_Conditional_5_Conditional_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Tutorial_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Tutorial_Conditional_5_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngComponentOutlet", ctx_r0.embeddedEditorComponent())("ngComponentOutletInputs", \u0275\u0275pureFunction1(2, _c4, ctx_r0.restrictedMode()));
  }
}
function Tutorial_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12, 3);
    \u0275\u0275conditionalCreate(2, Tutorial_Conditional_5_Conditional_2_Template, 1, 4, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("adev-split-tutorial", ctx_r0.shouldRenderContent());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.embeddedEditorComponent() ? 2 : -1);
  }
}
function Tutorial_ng_template_6_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function Tutorial_ng_template_6_Conditional_10_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleBackToMyCode());
    });
    \u0275\u0275text(1, " \u8FD4\u56DE\u6211\u7684\u4EE3\u7801 ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r0.canRevealAnswer());
    \u0275\u0275attribute("text", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801");
  }
}
function Tutorial_ng_template_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24, 4);
    \u0275\u0275listener("click", function Tutorial_ng_template_6_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.answerRevealed() ? ctx_r0.handleResetAnswer() : ctx_r0.handleRevealAnswer());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Tutorial_ng_template_6_Conditional_10_Conditional_3_Template, 2, 2, "button", 25);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("adev-reset-answer-button", ctx_r0.answerRevealed());
    \u0275\u0275property("disabled", !ctx_r0.canRevealAnswer());
    \u0275\u0275attribute("text", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer")("aria-label", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.answerRevealed() ? 3 : -1);
  }
}
function Tutorial_ng_template_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18)(1, "button", 27)(2, "docs-icon");
    \u0275\u0275text(3, "download");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("download", ctx_r0.stepName() + ".zip")("href", ctx_r0.localTutorialZipUrl(), \u0275\u0275sanitizeUrl);
  }
}
function Tutorial_ng_template_6_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20)(1, "button", 28)(2, "docs-icon");
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r0.previousStepPath);
  }
}
function Tutorial_ng_template_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 21)(1, "docs-icon");
    \u0275\u0275text(2, "chevron_left");
    \u0275\u0275elementEnd()();
  }
}
function Tutorial_ng_template_6_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20)(1, "button", 28)(2, "docs-icon");
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r0.nextStepPath);
  }
}
function Tutorial_ng_template_6_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 21)(1, "docs-icon");
    \u0275\u0275text(2, "chevron_right");
    \u0275\u0275elementEnd()();
  }
}
function Tutorial_ng_template_6_Conditional_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function Tutorial_ng_template_6_Conditional_18_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleBackToMyCode());
    });
    \u0275\u0275text(1, " \u8FD4\u56DE\u6211\u7684\u4EE3\u7801 ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !ctx_r0.canRevealAnswer());
    \u0275\u0275attribute("text", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801");
  }
}
function Tutorial_ng_template_6_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29, 4);
    \u0275\u0275listener("click", function Tutorial_ng_template_6_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.answerRevealed() ? ctx_r0.handleResetAnswer() : ctx_r0.handleRevealAnswer());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Tutorial_ng_template_6_Conditional_18_Conditional_3_Template, 2, 2, "button", 30);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("adev-reset-answer-button", ctx_r0.answerRevealed());
    \u0275\u0275property("disabled", !ctx_r0.canRevealAnswer());
    \u0275\u0275attribute("text", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer")("aria-label", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.answerRevealed() ? "Reset" : "Reveal Answer", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.answerRevealed() ? 3 : -1);
  }
}
function Tutorial_ng_template_6_Conditional_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275text(1, "\u4E0B\u4E00\u4E2A\u6559\u7A0B");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", "/" + ctx_r0.nextTutorialPath());
  }
}
function Tutorial_ng_template_6_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275listener("docsClickOutside", function Tutorial_ng_template_6_Conditional_19_Template_div_docsClickOutside_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.hideNavigationDropdown());
    });
    \u0275\u0275element(1, "adev-tutorial-navigation-list", 33);
    \u0275\u0275conditionalCreate(2, Tutorial_ng_template_6_Conditional_19_Conditional_2_Template, 2, 1, "a", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("navigationItems", ctx_r0.tutorialNavigationItems());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.nextTutorialPath() ? 2 : -1);
  }
}
function Tutorial_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15)(2, "button", 16);
    \u0275\u0275listener("click", function Tutorial_ng_template_6_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleNavigationDropdown($event));
    });
    \u0275\u0275elementStart(3, "docs-icon");
    \u0275\u0275text(4, "unfold_more");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17)(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(10, Tutorial_ng_template_6_Conditional_10_Template, 4, 7);
    \u0275\u0275conditionalCreate(11, Tutorial_ng_template_6_Conditional_11_Template, 4, 2, "a", 18);
    \u0275\u0275elementStart(12, "div", 19);
    \u0275\u0275conditionalCreate(13, Tutorial_ng_template_6_Conditional_13_Template, 4, 1, "a", 20);
    \u0275\u0275conditionalCreate(14, Tutorial_ng_template_6_Conditional_14_Template, 3, 0, "button", 21);
    \u0275\u0275conditionalCreate(15, Tutorial_ng_template_6_Conditional_15_Template, 4, 1, "a", 20);
    \u0275\u0275conditionalCreate(16, Tutorial_ng_template_6_Conditional_16_Template, 3, 0, "button", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 22);
    \u0275\u0275conditionalCreate(18, Tutorial_ng_template_6_Conditional_18_Template, 4, 7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, Tutorial_ng_template_6_Conditional_19_Template, 3, 2, "div", 23);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("adev-nav-open", ctx_r0.showNavigationDropdown());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.tutorialName());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.stepName());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.shouldRenderRevealAnswer() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.localTutorialZipUrl() ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.previousStepPath ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.previousStepPath ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.nextStepPath ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.nextStepPath ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.shouldRenderRevealAnswer() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showNavigationDropdown() ? 19 : -1);
  }
}
var INTRODUCTION_LABEL = "Introduction";
var Tutorial = class _Tutorial {
  content = viewChild(
    "content",
    ...ngDevMode ? [{ debugName: "content" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editor = viewChild(
    "editor",
    ...ngDevMode ? [{ debugName: "editor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  resizer = viewChild.required(
    "resizer",
    ...ngDevMode ? [{ debugName: "resizer" }] : (
      /* istanbul ignore next */
      []
    )
  );
  revealAnswerButton = viewChild(
    "revealAnswerButton",
    ...ngDevMode ? [{ debugName: "revealAnswerButton" }] : (
      /* istanbul ignore next */
      []
    )
  );
  environmentInjector = inject(EnvironmentInjector);
  elementRef = inject(ElementRef);
  embeddedTutorialManager = inject(EmbeddedTutorialManager);
  nodeRuntimeState = inject(NodeRuntimeState);
  splitResizerHandler = inject(SplitResizerHandler);
  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  // Bound from the route data (the tutorial navigation item and its resolved content).
  docContent = input(
    ...ngDevMode ? [void 0, { debugName: "docContent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tutorialData = input(
    ...ngDevMode ? [void 0, { debugName: "tutorialData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  path = input(
    ...ngDevMode ? [void 0, { debugName: "path" }] : (
      /* istanbul ignore next */
      []
    )
  );
  label = input(
    ...ngDevMode ? [void 0, { debugName: "label" }] : (
      /* istanbul ignore next */
      []
    )
  );
  parent = input(
    ...ngDevMode ? [void 0, { debugName: "parent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  documentContent = computed(
    () => this.docContent()?.contents ?? null,
    ...ngDevMode ? [{ debugName: "documentContent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  localTutorialZipUrl = signal(
    void 0,
    ...ngDevMode ? [{ debugName: "localTutorialZipUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nextTutorialPath = signal(
    null,
    ...ngDevMode ? [{ debugName: "nextTutorialPath" }] : (
      /* istanbul ignore next */
      []
    )
  );
  stepName = signal(
    null,
    ...ngDevMode ? [{ debugName: "stepName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tutorialName = signal(
    null,
    ...ngDevMode ? [{ debugName: "tutorialName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tutorialNavigationItems = signal(
    [],
    ...ngDevMode ? [{ debugName: "tutorialNavigationItems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showNavigationDropdown = signal(
    false,
    ...ngDevMode ? [{ debugName: "showNavigationDropdown" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shouldRenderContent = signal(
    false,
    ...ngDevMode ? [{ debugName: "shouldRenderContent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shouldRenderEmbeddedEditor = signal(
    false,
    ...ngDevMode ? [{ debugName: "shouldRenderEmbeddedEditor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shouldRenderRevealAnswer = signal(
    false,
    ...ngDevMode ? [{ debugName: "shouldRenderRevealAnswer" }] : (
      /* istanbul ignore next */
      []
    )
  );
  restrictedMode = signal(
    false,
    ...ngDevMode ? [{ debugName: "restrictedMode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nextStepPath;
  previousStepPath;
  embeddedEditorComponent = signal(
    null,
    ...ngDevMode ? [{ debugName: "embeddedEditorComponent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  canRevealAnswer = signal(
    false,
    ...ngDevMode ? [{ debugName: "canRevealAnswer" }] : (
      /* istanbul ignore next */
      []
    )
  );
  answerRevealed = signal(
    false,
    ...ngDevMode ? [{ debugName: "answerRevealed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    effect(() => {
      const tutorialData = this.tutorialData();
      const path = this.path();
      const label = this.label();
      const parent = this.parent();
      if (!tutorialData || !path || !label) {
        return;
      }
      untracked(() => this.setTutorialData({ path, label, parent, tutorialData }));
    });
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.splitResizerHandler.init(this.elementRef, this.content(), this.resizer(), this.editor());
      from(this.loadEmbeddedEditorComponent()).pipe(takeUntilDestroyed(destroyRef)).subscribe((editorComponent) => {
        this.embeddedEditorComponent.set(editorComponent);
      });
    });
  }
  toggleNavigationDropdown($event) {
    $event.stopPropagation();
    this.showNavigationDropdown.update((state) => !state);
  }
  hideNavigationDropdown() {
    this.showNavigationDropdown.set(false);
  }
  async handleRevealAnswer() {
    if (!this.canRevealAnswer())
      return;
    this.embeddedTutorialManager.revealAnswer();
    try {
      const nodeRuntimeSandbox = await injectNodeRuntimeSandbox(this.environmentInjector);
      await Promise.all(Object.entries(this.embeddedTutorialManager.answerFiles()).map(([path, contents]) => nodeRuntimeSandbox.writeFile(path, contents)));
      this.answerRevealed.set(true);
    } catch (err) {
      console.error("Failed to reveal answer", err);
    }
  }
  async handleResetAnswer() {
    if (!this.canRevealAnswer())
      return;
    this.embeddedTutorialManager.resetRevealAnswer();
    try {
      const nodeRuntimeSandbox = await injectNodeRuntimeSandbox(this.environmentInjector);
      await Promise.all(Object.entries(this.embeddedTutorialManager.tutorialFiles()).map(([path, contents]) => nodeRuntimeSandbox.writeFile(path, contents)));
    } catch (err) {
      console.error("Failed to reset answer", err);
    }
    this.answerRevealed.set(false);
  }
  async handleBackToMyCode() {
    if (!this.canRevealAnswer())
      return;
    this.embeddedTutorialManager.restoreWorkInProgress();
    const nodeRuntimeSandbox = await injectNodeRuntimeSandbox(this.environmentInjector);
    await Promise.all(Object.entries(this.embeddedTutorialManager.tutorialFiles()).map(([path, contents]) => nodeRuntimeSandbox.writeFile(path, contents)));
    this.answerRevealed.set(false);
  }
  /**
   * Set tutorial data based on current tutorial
   */
  async setTutorialData(tutorialNavigationItem) {
    this.showNavigationDropdown.set(false);
    this.answerRevealed.set(false);
    this.restrictedMode.set(tutorialNavigationItem.tutorialData.restrictedMode);
    this.setRouteData(tutorialNavigationItem);
    const { tutorialData: routeData } = tutorialNavigationItem;
    if (routeData.type === "local") {
      this.setLocalTutorialData(routeData);
    } else if ((routeData.type === "editor" || routeData.type === "cli") && this.isBrowser) {
      try {
        await this.setEditorTutorialData(tutorialNavigationItem.path.replace(`${PAGE_PREFIX.TUTORIALS}/`, ""));
      } catch (err) {
        console.error("Failed to load embedded editor tutorial data", err);
      }
    }
  }
  /**
   * Set tutorial data from route data
   */
  setRouteData(tutorialNavigationItem) {
    const { tutorialData: routeData } = tutorialNavigationItem;
    const tutorialName = tutorialNavigationItem.parent ? tutorialNavigationItem.parent.label : tutorialNavigationItem.label;
    const stepName = routeData.title === tutorialName ? INTRODUCTION_LABEL : routeData.title;
    this.tutorialName.set(tutorialName);
    this.stepName.set(stepName);
    this.tutorialNavigationItems.set(tutorialNavigationItem.parent ? [__spreadProps(__spreadValues({}, tutorialNavigationItem.parent), { label: INTRODUCTION_LABEL })] : [__spreadProps(__spreadValues({}, tutorialNavigationItem), { label: INTRODUCTION_LABEL })]);
    this.shouldRenderContent.set(
      routeData.type !== "editor-only"
      /* TutorialType.EDITOR_ONLY */
    );
    this.nextStepPath = routeData.nextStep ? `/${routeData.nextStep}` : void 0;
    this.previousStepPath = routeData.previousStep ? `/${routeData.previousStep}` : void 0;
    this.nextTutorialPath.set(routeData.nextTutorial ? `/${routeData.nextTutorial}` : null);
  }
  /**
   * Set values for tutorials that do not use the embedded editor
   */
  setLocalTutorialData(routeData) {
    this.localTutorialZipUrl.set(routeData.sourceCodeZipPath);
    this.shouldRenderEmbeddedEditor.set(false);
    this.shouldRenderRevealAnswer.set(false);
  }
  /**
   * Set values for tutorials that use the embedded editor
   */
  async setEditorTutorialData(tutorialPath) {
    this.shouldRenderEmbeddedEditor.set(true);
    const currentTutorial = tutorialPath.replace(`${PAGE_PREFIX.TUTORIALS}/`, "");
    await this.embeddedTutorialManager.fetchAndSetTutorialFiles(currentTutorial);
    const hasAnswers = Object.keys(this.embeddedTutorialManager.answerFiles()).length > 0;
    this.shouldRenderRevealAnswer.set(hasAnswers);
    await this.loadEmbeddedEditor();
  }
  async loadEmbeddedEditor() {
    const nodeRuntimeSandbox = await injectNodeRuntimeSandbox(this.environmentInjector);
    this.canRevealAnswer = computed(
      () => this.nodeRuntimeState.loadingStep() > LoadingStep.BOOT,
      ...ngDevMode ? [{ debugName: "canRevealAnswer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    await nodeRuntimeSandbox.init();
  }
  async loadEmbeddedEditorComponent() {
    return await import("./chunk-GWFC22SP.js").then((c) => c.EmbeddedEditor);
  }
  static \u0275fac = function Tutorial_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Tutorial)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Tutorial, selectors: [["adev-tutorial"]], viewQuery: function Tutorial_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.content, _c02, 5)(ctx.editor, _c12, 5)(ctx.resizer, _c22, 5)(ctx.revealAnswerButton, _c3, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(4);
    }
  }, inputs: { docContent: [1, "docContent"], tutorialData: [1, "tutorialData"], path: [1, "path"], label: [1, "label"], parent: [1, "parent"] }, features: [\u0275\u0275ProvidersFeature([SplitResizerHandler])], decls: 8, vars: 7, consts: [["resizer", ""], ["tutorialNav", ""], ["content", ""], ["editor", ""], ["revealAnswerButton", ""], [1, "adev-page-content"], [4, "ngTemplateOutlet"], [1, "docs-tutorial-content", 3, "adev-nav-open"], ["type", "button", "role", "separator", 1, "adev-tutorial-resizer"], [1, "docs-tutorial-editor", 3, "adev-split-tutorial"], [1, "docs-tutorial-content"], ["docsViewer", "", 1, "docs-viewer", "docs-viewer-scroll-margin-large", 3, "docContent"], [1, "docs-tutorial-editor"], [4, "ngComponentOutlet", "ngComponentOutletInputs"], [1, "adev-tutorial-nav-container"], [1, "adev-tutorial-nav"], ["type", "button", 1, "adev-unfold-button", 3, "click"], [1, "adev-current-tutorial"], [3, "download", "href"], [1, "adev-nav-arrows"], [3, "routerLink"], ["type", "button", "disabled", "", 1, "docs-primary-btn"], [1, "adev-reveal-mobile-button-container"], [1, "adev-tutorial-nav-list-dropdown"], ["type", "button", 1, "docs-reveal-answer-button", "adev-reveal-desktop-button", "docs-primary-btn", 3, "click", "disabled"], ["type", "button", "aria-label", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801", 1, "docs-reveal-answer-button", "adev-reveal-desktop-button", "docs-primary-btn", 3, "disabled"], ["type", "button", "aria-label", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801", 1, "docs-reveal-answer-button", "adev-reveal-desktop-button", "docs-primary-btn", 3, "click", "disabled"], ["type", "button", 1, "adev-download-button", "docs-primary-btn"], ["type", "button", 1, "docs-primary-btn"], ["type", "button", 1, "docs-reveal-answer-button", "adev-reveal-mobile-button", "docs-primary-btn", 3, "click", "disabled"], ["type", "button", "aria-label", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801", 1, "docs-reveal-answer-button", "adev-reveal-mobile-button", "docs-primary-btn", 3, "disabled"], ["type", "button", "aria-label", "\u8FD4\u56DE\u6211\u7684\u4EE3\u7801", 1, "docs-reveal-answer-button", "adev-reveal-mobile-button", "docs-primary-btn", 3, "click", "disabled"], [1, "adev-tutorial-nav-list-dropdown", 3, "docsClickOutside"], [1, "adev-nav-list", 3, "navigationItems"]], template: function Tutorial_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 5);
      \u0275\u0275template(1, Tutorial_ng_container_1_Template, 1, 0, "ng-container", 6);
      \u0275\u0275conditionalCreate(2, Tutorial_Conditional_2_Template, 4, 4, "div", 7);
      \u0275\u0275element(3, "button", 8, 0);
      \u0275\u0275conditionalCreate(5, Tutorial_Conditional_5_Template, 3, 3, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, Tutorial_ng_template_6_Template, 20, 12, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const tutorialNav_r2 = \u0275\u0275reference(7);
      \u0275\u0275classProp("adev-nav-open", ctx.showNavigationDropdown());
      \u0275\u0275advance();
      \u0275\u0275property("ngTemplateOutlet", tutorialNav_r2);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.shouldRenderContent() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275classProp("adev-tutorial-resizer-hidden", !ctx.shouldRenderEmbeddedEditor() || !ctx.shouldRenderContent());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.shouldRenderEmbeddedEditor() ? 5 : -1);
    }
  }, dependencies: [
    NgComponentOutlet,
    NgTemplateOutlet,
    DocViewer,
    TutorialNavigationList,
    ClickOutside,
    RouterLink,
    IconComponent
  ], styles: ['\n.adev-page-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: row;\n  position: relative;\n  padding: 0 var(--%NS%layout-padding) var(--%NS%layout-padding);\n  max-width: calc(100vw - var(--%NS%layout-padding) * 2);\n  container: page-content/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-page-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n@media (min-width: 901px) {\n  .adev-page-content[_ngcontent-%COMP%]    > .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.adev-page-content.adev-nav-open[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n}\n.adev-page-content[_ngcontent-%COMP%]:has(.docs-tutorial-editor)   .docs-tutorial-content[_ngcontent-%COMP%] {\n  width: calc(50% - 0.0625rem - var(--%NS%layout-padding));\n}\n@media (max-width: 900px) {\n  .adev-page-content[_ngcontent-%COMP%]:has(.docs-tutorial-editor)   .docs-tutorial-content[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}\n@media (max-width: 900px) {\n  .adev-page-content[_ngcontent-%COMP%]:has(.adev-tutorial-nav-container)   .docs-tutorial-editor[_ngcontent-%COMP%] {\n    height: calc(100vh - 200px);\n  }\n}\n@media (max-width: 700px) {\n  .adev-page-content[_ngcontent-%COMP%]:has(.adev-tutorial-nav-container)   .docs-tutorial-editor[_ngcontent-%COMP%] {\n    height: calc(100vh - 200px);\n  }\n}\n.docs-tutorial-content[_ngcontent-%COMP%] {\n  min-width: 300px;\n  width: 100%;\n  box-sizing: content-box;\n  container: tutorial-content/inline-size;\n  z-index: var(--%NS%z-index-content);\n}\n@media (max-width: 900px) {\n  .docs-tutorial-content[_ngcontent-%COMP%]    > .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.docs-tutorial-content.adev-nav-open[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n}\n@media (min-width: 1431px) {\n  .docs-tutorial-content[_ngcontent-%COMP%]   .docs-viewer[_ngcontent-%COMP%] {\n    margin-left: 0rem;\n    width: unset;\n  }\n}\n.docs-viewer[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.adev-tutorial-resizer[_ngcontent-%COMP%] {\n  position: sticky;\n  top: var(--%NS%layout-padding);\n  width: 0.0625rem;\n  padding-inline: 1.56rem;\n  margin-block-start: var(--%NS%layout-padding);\n  cursor: col-resize;\n  align-self: stretch;\n  height: 100vh;\n}\n.adev-tutorial-resizer[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: calc(50% - 0.5px);\n  top: 0;\n  bottom: 0;\n  background: var(--%NS%senary-contrast);\n  transition: background 0.3s ease;\n  width: 1px;\n}\n.adev-tutorial-resizer-hidden[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-resizer[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.docs-tutorial-editor[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  min-width: 300px;\n  padding-block-start: var(--%NS%layout-padding);\n  height: calc(100vh - var(--%NS%layout-padding));\n  z-index: var(--%NS%z-index-nav);\n}\n.adev-split-tutorial[_ngcontent-%COMP%] {\n  width: 50%;\n}\n@media (min-width: 1801px) {\n  .adev-split-tutorial[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 900px) {\n  .adev-split-tutorial[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}\n/*# sourceMappingURL=tutorial.component.css.map */', '\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%] {\n  background-color: var(--%NS%page-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  z-index: var(--%NS%z-index-nav);\n  margin-top: 1rem;\n  width: 100%;\n  box-shadow: 10px 4px 40px 0 rgba(0, 0, 0, 0.05);\n  display: flex;\n  flex-direction: column;\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%] {\n    margin-top: 0;\n  }\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  padding-block-end: 1rem;\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  position: sticky;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  color: var(--%NS%quaternary-contrast);\n  background-color: var(--%NS%page-background);\n  border-block-start: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0 0 0.25rem 0.25rem;\n  text-align: right;\n  padding: 1rem;\n  font-size: 0.875rem;\n  transition: color 0.3s ease;\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%primary-contrast);\n  background-color: var(--%NS%octonary-contrast);\n}\n.adev-tutorial-nav-list-dropdown[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::after {\n  content: "chevron_right";\n  font-family: var(--%NS%icons);\n  font-size: 1.3rem;\n  margin-inline-start: 0.2rem;\n}\n.adev-tutorial-nav-container[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  background-color: var(--%NS%page-background);\n  padding-block-start: var(--%NS%layout-padding);\n  padding-block-end: calc(1.5rem + 50px);\n  margin-block-end: 1rem;\n  border-block-end: 1px solid var(--%NS%septenary-contrast);\n  z-index: var(--%NS%z-index-nav-tutorial);\n  transition: background-color 0.3s ease;\n  container: nav-container/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    top: 60px;\n  }\n}\n@media (max-width: 700px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%] {\n    top: 55px;\n  }\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%]:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n@container page-content (max-width: 430px) {\n  .adev-tutorial-nav-container[_ngcontent-%COMP%]:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n.adev-tutorial-nav[_ngcontent-%COMP%] {\n  position: absolute;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  flex-wrap: wrap;\n  z-index: var(--%NS%z-index-nav);\n}\n.adev-unfold-button[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  padding-inline: 0;\n  border: none;\n  background-color: transparent;\n  cursor: pointer;\n  flex: 1;\n  z-index: var(--%NS%z-index-nav);\n}\n.adev-unfold-button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  min-width: 1.5rem;\n  color: var(--%NS%quinary-contrast);\n  transition: color 0.2s ease-in-out;\n}\n.adev-current-tutorial[_ngcontent-%COMP%] {\n  text-align: left;\n  letter-spacing: 0.00875rem;\n}\n.adev-current-tutorial[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  margin-block-end: 0.2rem;\n  color: var(--%NS%quaternary-contrast);\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-current-tutorial[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n  font-weight: 500;\n  font-size: 0.875rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-download-button[_ngcontent-%COMP%] {\n  width: 2.875rem;\n  height: 2.875rem;\n  padding: 0;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-desktop-button[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n  display: flex;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: end;\n  }\n}\n@container nav-container (min-width: 430px) {\n  .adev-reveal-mobile-button-container[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.docs-reveal-answer-button[_ngcontent-%COMP%] {\n  height: 2.875rem;\n  width: 120px;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%] {\n  background: var(--%NS%senary-contrast);\n  transition: opacity 0.3s ease, background 0.3s ease;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%quinary-contrast);\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover::after {\n  opacity: 0;\n}\n.adev-reset-answer-button[_ngcontent-%COMP%]:hover::before {\n  background: var(--%NS%octonary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 2.875rem;\n  height: 2.875rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--%NS%quinary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled   docs-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%quinary-contrast);\n}\n.adev-nav-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  z-index: var(--%NS%z-index-icon);\n  color: var(--%NS%primary-contrast);\n}\n/*# sourceMappingURL=tutorial-navigation.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Tutorial, [{
    type: Component,
    args: [{ selector: "adev-tutorial", imports: [
      NgComponentOutlet,
      NgTemplateOutlet,
      DocViewer,
      TutorialNavigationList,
      ClickOutside,
      RouterLink,
      IconComponent
    ], providers: [SplitResizerHandler], template: `<div class="adev-page-content" [class.adev-nav-open]="showNavigationDropdown()">
  <ng-container *ngTemplateOutlet="tutorialNav" />
  @if (shouldRenderContent()) {
    <div #content class="docs-tutorial-content" [class.adev-nav-open]="showNavigationDropdown()">
      <!-- Tutorial Nav: Current Tutorial Title and Nav Buttons -->
      <ng-container *ngTemplateOutlet="tutorialNav" />

      <!-- Tutorial Content -->
      @if (documentContent(); as documentContent) {
        <main
          docsViewer
          [docContent]="documentContent"
          class="docs-viewer docs-viewer-scroll-margin-large"
        ></main>
      }
    </div>
  }

  <!-- Split View Resizer -->
  <button
    type="button"
    role="separator"
    #resizer
    class="adev-tutorial-resizer"
    [class.adev-tutorial-resizer-hidden]="!shouldRenderEmbeddedEditor() || !shouldRenderContent()"
  ></button>

  <!-- Embedded Editor -->
  @if (shouldRenderEmbeddedEditor()) {
    <div #editor class="docs-tutorial-editor" [class.adev-split-tutorial]="shouldRenderContent()">
      @if (embeddedEditorComponent()) {
        <ng-container
          *ngComponentOutlet="embeddedEditorComponent(); inputs: {restrictedMode: restrictedMode()}"
        />
      }
    </div>
  }
</div>

<!-- Tutorial Nav Template -->
<ng-template #tutorialNav>
  <div class="adev-tutorial-nav-container">
    <div class="adev-tutorial-nav" [class.adev-nav-open]="showNavigationDropdown()">
      <!-- Toggle Nav Button -->
      <button type="button" class="adev-unfold-button" (click)="toggleNavigationDropdown($event)">
        <docs-icon>unfold_more</docs-icon>
        <div class="adev-current-tutorial">
          <span>{{ tutorialName() }}</span>
          <span>{{ stepName() }}</span>
        </div>
      </button>

      <!-- Reveal Answer Button -->
      @if (shouldRenderRevealAnswer()) {
        <button
          type="button"
          #revealAnswerButton
          (click)="answerRevealed() ? handleResetAnswer() : handleRevealAnswer()"
          [disabled]="!canRevealAnswer()"
          class="docs-reveal-answer-button adev-reveal-desktop-button docs-primary-btn"
          [attr.text]="answerRevealed() ? 'Reset' : 'Reveal Answer'"
          [attr.aria-label]="answerRevealed() ? 'Reset' : 'Reveal Answer'"
          [class.adev-reset-answer-button]="answerRevealed()"
        >
          {{ answerRevealed() ? 'Reset' : 'Reveal Answer' }}
        </button>
        @if (answerRevealed()) {
          <button
            type="button"
            (click)="handleBackToMyCode()"
            [disabled]="!canRevealAnswer()"
            class="docs-reveal-answer-button adev-reveal-desktop-button docs-primary-btn"
            [attr.text]="'\u8FD4\u56DE\u6211\u7684\u4EE3\u7801'"
            aria-label="\u8FD4\u56DE\u6211\u7684\u4EE3\u7801"
          >
            \u8FD4\u56DE\u6211\u7684\u4EE3\u7801
          </button>
        }
      }

      <!-- Download code -->
      @if (localTutorialZipUrl()) {
        <a [download]="stepName() + '.zip'" [href]="localTutorialZipUrl()">
          <button type="button" class="adev-download-button docs-primary-btn">
            <docs-icon>download</docs-icon>
          </button>
        </a>
      }

      <div class="adev-nav-arrows">
        @if (previousStepPath) {
          <a [routerLink]="previousStepPath">
            <button type="button" class="docs-primary-btn">
              <docs-icon>chevron_left</docs-icon>
            </button>
          </a>
        }
        @if (!previousStepPath) {
          <button type="button" class="docs-primary-btn" disabled>
            <docs-icon>chevron_left</docs-icon>
          </button>
        }

        @if (nextStepPath) {
          <a [routerLink]="nextStepPath">
            <button type="button" class="docs-primary-btn">
              <docs-icon>chevron_right</docs-icon>
            </button>
          </a>
        }
        @if (!nextStepPath) {
          <button type="button" class="docs-primary-btn" disabled>
            <docs-icon>chevron_right</docs-icon>
          </button>
        }
      </div>

      <!-- Reveal Answer Button: for smaller container -->
      <div class="adev-reveal-mobile-button-container">
        @if (shouldRenderRevealAnswer()) {
          <button
            type="button"
            #revealAnswerButton
            (click)="answerRevealed() ? handleResetAnswer() : handleRevealAnswer()"
            [disabled]="!canRevealAnswer()"
            class="docs-reveal-answer-button adev-reveal-mobile-button docs-primary-btn"
            [attr.text]="answerRevealed() ? 'Reset' : 'Reveal Answer'"
            [attr.aria-label]="answerRevealed() ? 'Reset' : 'Reveal Answer'"
            [class.adev-reset-answer-button]="answerRevealed()"
          >
            {{ answerRevealed() ? 'Reset' : 'Reveal Answer' }}
          </button>
          @if (answerRevealed()) {
            <button
              type="button"
              (click)="handleBackToMyCode()"
              [disabled]="!canRevealAnswer()"
              class="docs-reveal-answer-button adev-reveal-mobile-button docs-primary-btn"
              [attr.text]="'\u8FD4\u56DE\u6211\u7684\u4EE3\u7801'"
              aria-label="\u8FD4\u56DE\u6211\u7684\u4EE3\u7801"
            >
              \u8FD4\u56DE\u6211\u7684\u4EE3\u7801
            </button>
          }
        }
      </div>

      <!-- Tutorial Nav: List -->
      @if (showNavigationDropdown()) {
        <div class="adev-tutorial-nav-list-dropdown" (docsClickOutside)="hideNavigationDropdown()">
          <adev-tutorial-navigation-list
            [navigationItems]="tutorialNavigationItems()"
            class="adev-nav-list"
          />
          @if (nextTutorialPath()) {
            <a [routerLink]="'/' + nextTutorialPath()">\u4E0B\u4E00\u4E2A\u6559\u7A0B</a>
          }
        </div>
      }
    </div>
  </div>
</ng-template>
`, styles: ['/* src/app/features/tutorial/tutorial.component.scss */\n.adev-page-content {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: row;\n  position: relative;\n  padding: 0 var(--layout-padding) var(--layout-padding);\n  max-width: calc(100vw - var(--layout-padding) * 2);\n  container: page-content/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-page-content {\n    flex-direction: column;\n  }\n}\n@media (min-width: 901px) {\n  .adev-page-content > .adev-tutorial-nav-container {\n    display: none;\n  }\n}\n.adev-page-content.adev-nav-open::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n}\n.adev-page-content:has(.docs-tutorial-editor) .docs-tutorial-content {\n  width: calc(50% - 0.0625rem - var(--layout-padding));\n}\n@media (max-width: 900px) {\n  .adev-page-content:has(.docs-tutorial-editor) .docs-tutorial-content {\n    width: 100% !important;\n  }\n}\n@media (max-width: 900px) {\n  .adev-page-content:has(.adev-tutorial-nav-container) .docs-tutorial-editor {\n    height: calc(100vh - 200px);\n  }\n}\n@media (max-width: 700px) {\n  .adev-page-content:has(.adev-tutorial-nav-container) .docs-tutorial-editor {\n    height: calc(100vh - 200px);\n  }\n}\n.docs-tutorial-content {\n  min-width: 300px;\n  width: 100%;\n  box-sizing: content-box;\n  container: tutorial-content/inline-size;\n  z-index: var(--z-index-content);\n}\n@media (max-width: 900px) {\n  .docs-tutorial-content > .adev-tutorial-nav-container {\n    display: none;\n  }\n}\n.docs-tutorial-content.adev-nav-open::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n}\n@media (min-width: 1431px) {\n  .docs-tutorial-content .docs-viewer {\n    margin-left: 0rem;\n    width: unset;\n  }\n}\n.docs-viewer {\n  padding: 0;\n}\n.adev-tutorial-resizer {\n  position: sticky;\n  top: var(--layout-padding);\n  width: 0.0625rem;\n  padding-inline: 1.56rem;\n  margin-block-start: var(--layout-padding);\n  cursor: col-resize;\n  align-self: stretch;\n  height: 100vh;\n}\n.adev-tutorial-resizer::before {\n  content: "";\n  position: absolute;\n  left: calc(50% - 0.5px);\n  top: 0;\n  bottom: 0;\n  background: var(--senary-contrast);\n  transition: background 0.3s ease;\n  width: 1px;\n}\n.adev-tutorial-resizer-hidden {\n  display: none;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-resizer {\n    display: none;\n  }\n}\n.docs-tutorial-editor {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  min-width: 300px;\n  padding-block-start: var(--layout-padding);\n  height: calc(100vh - var(--layout-padding));\n  z-index: var(--z-index-nav);\n}\n.adev-split-tutorial {\n  width: 50%;\n}\n@media (min-width: 1801px) {\n  .adev-split-tutorial {\n    width: 100%;\n  }\n}\n@media (max-width: 900px) {\n  .adev-split-tutorial {\n    width: 100% !important;\n  }\n}\n/*# sourceMappingURL=tutorial.component.css.map */\n', '/* src/app/features/tutorial/tutorial-navigation.scss */\n.adev-tutorial-nav-list-dropdown {\n  background-color: var(--page-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  z-index: var(--z-index-nav);\n  margin-top: 1rem;\n  width: 100%;\n  box-shadow: 10px 4px 40px 0 rgba(0, 0, 0, 0.05);\n  display: flex;\n  flex-direction: column;\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-list-dropdown {\n    margin-top: 0;\n  }\n}\n.adev-tutorial-nav-list-dropdown ul {\n  padding-block-end: 1rem;\n}\n.adev-tutorial-nav-list-dropdown a {\n  position: sticky;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  color: var(--quaternary-contrast);\n  background-color: var(--page-background);\n  border-block-start: 1px solid var(--senary-contrast);\n  border-radius: 0 0 0.25rem 0.25rem;\n  text-align: right;\n  padding: 1rem;\n  font-size: 0.875rem;\n  transition: color 0.3s ease;\n}\n.adev-tutorial-nav-list-dropdown a:hover {\n  color: var(--primary-contrast);\n  background-color: var(--octonary-contrast);\n}\n.adev-tutorial-nav-list-dropdown a::after {\n  content: "chevron_right";\n  font-family: var(--icons);\n  font-size: 1.3rem;\n  margin-inline-start: 0.2rem;\n}\n.adev-tutorial-nav-container {\n  position: sticky;\n  top: 0;\n  width: 100%;\n  background-color: var(--page-background);\n  padding-block-start: var(--layout-padding);\n  padding-block-end: calc(1.5rem + 50px);\n  margin-block-end: 1rem;\n  border-block-end: 1px solid var(--septenary-contrast);\n  z-index: var(--z-index-nav-tutorial);\n  transition: background-color 0.3s ease;\n  container: nav-container/inline-size;\n}\n@media (max-width: 900px) {\n  .adev-tutorial-nav-container {\n    top: 60px;\n  }\n}\n@media (max-width: 700px) {\n  .adev-tutorial-nav-container {\n    top: 55px;\n  }\n}\n@container tutorial-content (max-width: 430px) {\n  .adev-tutorial-nav-container:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n@container page-content (max-width: 430px) {\n  .adev-tutorial-nav-container:has(.docs-reveal-answer-button) {\n    padding-block-end: calc(1.5rem + 85px);\n  }\n}\n.adev-tutorial-nav {\n  position: absolute;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  width: 100%;\n  flex-wrap: wrap;\n  z-index: var(--z-index-nav);\n}\n.adev-unfold-button {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  padding-inline: 0;\n  border: none;\n  background-color: transparent;\n  cursor: pointer;\n  flex: 1;\n  z-index: var(--z-index-nav);\n}\n.adev-unfold-button docs-icon {\n  min-width: 1.5rem;\n  color: var(--quinary-contrast);\n  transition: color 0.2s ease-in-out;\n}\n.adev-current-tutorial {\n  text-align: left;\n  letter-spacing: 0.00875rem;\n}\n.adev-current-tutorial span:first-child {\n  margin-block-end: 0.2rem;\n  color: var(--quaternary-contrast);\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-current-tutorial span {\n  color: var(--primary-contrast);\n  font-weight: 500;\n  font-size: 0.875rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.adev-download-button {\n  width: 2.875rem;\n  height: 2.875rem;\n  padding: 0;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-desktop-button {\n    display: none;\n  }\n}\n.adev-reveal-mobile-button-container {\n  display: flex;\n}\n@container nav-container (max-width: 430px) {\n  .adev-reveal-mobile-button-container {\n    width: 100%;\n    justify-content: end;\n  }\n}\n@container nav-container (min-width: 430px) {\n  .adev-reveal-mobile-button-container {\n    display: none;\n  }\n}\n.docs-reveal-answer-button {\n  height: 2.875rem;\n  width: 120px;\n}\n.adev-reset-answer-button {\n  background: var(--senary-contrast);\n  transition: opacity 0.3s ease, background 0.3s ease;\n}\n.adev-reset-answer-button:hover {\n  background: var(--quinary-contrast);\n}\n.adev-reset-answer-button:hover::after {\n  opacity: 0;\n}\n.adev-reset-answer-button:hover::before {\n  background: var(--octonary-contrast);\n}\n.adev-nav-arrows {\n  display: flex;\n  gap: 0.5rem;\n  margin-left: auto;\n}\n.adev-nav-arrows button {\n  width: 2.875rem;\n  height: 2.875rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.adev-nav-arrows button:disabled {\n  background: var(--quinary-contrast);\n}\n.adev-nav-arrows button:disabled docs-icon {\n  color: var(--quinary-contrast);\n}\n.adev-nav-arrows button docs-icon {\n  z-index: var(--z-index-icon);\n  color: var(--primary-contrast);\n}\n/*# sourceMappingURL=tutorial-navigation.css.map */\n'] }]
  }], () => [], { content: [{ type: ViewChild, args: ["content", { isSignal: true }] }], editor: [{ type: ViewChild, args: ["editor", { isSignal: true }] }], resizer: [{ type: ViewChild, args: ["resizer", { isSignal: true }] }], revealAnswerButton: [{ type: ViewChild, args: ["revealAnswerButton", { isSignal: true }] }], docContent: [{ type: Input, args: [{ isSignal: true, alias: "docContent", required: false }] }], tutorialData: [{ type: Input, args: [{ isSignal: true, alias: "tutorialData", required: false }] }], path: [{ type: Input, args: [{ isSignal: true, alias: "path", required: false }] }], label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }], parent: [{ type: Input, args: [{ isSignal: true, alias: "parent", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Tutorial, { className: "Tutorial", filePath: "src/app/features/tutorial/tutorial.component.ts", lineNumber: 69 });
})();
export {
  Tutorial as default
};
//# debugId=779b4080-1208-5258-89ed-38131744cef4
//# sourceMappingURL=chunk-BAQIGHJE.js.map
