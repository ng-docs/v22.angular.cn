import {
  Tree,
  TreeItem,
  TreeItemGroup
} from "./chunk-PEEFXUEC.js";
import "./chunk-5ZEHKLTV.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import {
  NgTemplateOutlet
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.ts
init_core();
init_core();
var _c0 = (a0, a1) => ({ nodes: a0, parent: a1 });
var _forTrack0 = ($index, $item) => $item.value;
function App_ng_template_2_Template(rf, ctx) {
}
function App_ng_template_3_For_1_Conditional_9_ng_template_1_ng_template_0_Template(rf, ctx) {
}
function App_ng_template_3_For_1_Conditional_9_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_3_For_1_Conditional_9_ng_template_1_ng_template_0_Template, 0, 0, "ng-template", 5);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const group_r4 = \u0275\u0275reference(2);
    const node_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const treeNodes_r5 = \u0275\u0275reference(4);
    \u0275\u0275property("ngTemplateOutlet", treeNodes_r5)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c0, node_r3.children, group_r4));
  }
}
function App_ng_template_3_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 10);
    \u0275\u0275template(1, App_ng_template_3_For_1_Conditional_9_ng_template_1_Template, 1, 5, "ng-template", 11, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const treeItem_r6 = \u0275\u0275reference(1);
    \u0275\u0275advance();
    \u0275\u0275property("ownedBy", treeItem_r6);
  }
}
function App_ng_template_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 6, 2);
    \u0275\u0275twoWayListener("expandedChange", function App_ng_template_3_For_1_Template_li_expandedChange_0_listener($event) {
      const node_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(node_r3.expanded, $event) || (node_r3.expanded = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "span", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 8);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 9);
    \u0275\u0275text(8, "check");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, App_ng_template_3_For_1_Conditional_9_Template, 3, 1, "ul", 10);
  }
  if (rf & 2) {
    const node_r3 = ctx.$implicit;
    const parent_r7 = \u0275\u0275nextContext().parent;
    \u0275\u0275property("parent", parent_r7)("value", node_r3.value)("label", node_r3.name)("disabled", node_r3.disabled);
    \u0275\u0275twoWayProperty("expanded", node_r3.expanded);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(node_r3.children ? "chevron_right" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(node_r3.children ? "folder" : "docs");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r3.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(node_r3.children ? 9 : -1);
  }
}
function App_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_ng_template_3_For_1_Template, 10, 9, null, null, _forTrack0);
  }
  if (rf & 2) {
    const nodes_r8 = ctx.nodes;
    \u0275\u0275repeater(nodes_r8);
  }
}
var App = class _App {
  nodes = [
    {
      name: "public",
      value: "public",
      children: [
        { name: "index.html", value: "public/index.html" },
        { name: "favicon.ico", value: "public/favicon.ico" },
        { name: "styles.css", value: "public/styles.css" }
      ],
      expanded: true
    },
    {
      name: "src",
      value: "src",
      children: [
        {
          name: "app",
          value: "src/app",
          children: [
            { name: "app.ts", value: "src/app/app.ts" },
            { name: "app.html", value: "src/app/app.html" },
            { name: "app.css", value: "src/app/app.css" }
          ],
          expanded: false
        },
        {
          name: "assets",
          value: "src/assets",
          children: [{ name: "logo.png", value: "src/assets/logo.png" }],
          expanded: false
        },
        {
          name: "environments",
          value: "src/environments",
          children: [
            {
              name: "environment.prod.ts",
              value: "src/environments/environment.prod.ts",
              expanded: false
            },
            { name: "environment.ts", value: "src/environments/environment.ts" }
          ],
          expanded: false
        },
        { name: "main.ts", value: "src/main.ts" },
        { name: "polyfills.ts", value: "src/polyfills.ts" },
        { name: "styles.css", value: "src/styles.css", disabled: true },
        { name: "test.ts", value: "src/test.ts" }
      ],
      expanded: false
    },
    { name: "angular.json", value: "angular.json" },
    { name: "package.json", value: "package.json" },
    { name: "README.md", value: "README.md" }
  ];
  selected = signal(
    ["angular.json"],
    ...ngDevMode ? [{ debugName: "selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 5, vars: 6, consts: [["tree", "ngTree"], ["treeNodes", ""], ["treeItem", "ngTreeItem"], ["group", "ngTreeItemGroup"], ["ngTree", "", "selectionMode", "follow", 1, "basic-tree", 3, "valueChange", "value"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["ngTreeItem", "", 3, "expandedChange", "parent", "value", "label", "disabled", "expanded"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined", "expand-icon"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined", "selected-icon"], ["role", "group"], ["ngTreeItemGroup", "", 3, "ownedBy"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "ul", 4, 0);
      \u0275\u0275twoWayListener("valueChange", function App_Template_ul_valueChange_0_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selected, $event) || (ctx.selected = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275template(2, App_ng_template_2_Template, 0, 0, "ng-template", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, App_ng_template_3_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const tree_r9 = \u0275\u0275reference(1);
      const treeNodes_r5 = \u0275\u0275reference(4);
      \u0275\u0275twoWayProperty("value", ctx.selected);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", treeNodes_r5)("ngTemplateOutletContext", \u0275\u0275pureFunction2(3, _c0, ctx.nodes, tree_r9));
    }
  }, dependencies: [Tree, TreeItem, TreeItemGroup, NgTemplateOutlet], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  -webkit-user-select: none;\n  user-select: none;\n  font-family: var(--%NS%inter-font);\n}\n[ngTree][_ngcontent-%COMP%] {\n  min-width: 24rem;\n  background-color: var(--%NS%septenary-contrast);\n  border-radius: 0.5rem;\n  padding: 0.5rem;\n}\n[ngTreeItem][_ngcontent-%COMP%] {\n  cursor: pointer;\n  list-style: none;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 0.3rem 1rem;\n}\n[ngTreeItem][aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: default;\n}\n[ngTreeItem][_ngcontent-%COMP%]:focus, \n[ngTreeItem][_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%quinary-contrast);\n}\n[ngTreeItem][_ngcontent-%COMP%]:focus {\n  outline: 1px solid color-mix(in srgb, var(--%NS%hot-pink) 60%, transparent);\n}\n[ngTreeItem][aria-selected=true][_ngcontent-%COMP%], \n[ngTreeItem][aria-selected=true][_ngcontent-%COMP%]   .expand-icon[_ngcontent-%COMP%] {\n  background-image: var(--%NS%pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.material-symbols-outlined[_ngcontent-%COMP%] {\n  margin: 0;\n  width: 24px;\n}\n.expand-icon[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease;\n}\n[ngTreeItem][aria-expanded=true][_ngcontent-%COMP%]   .expand-icon[_ngcontent-%COMP%] {\n  transform: rotate(90deg);\n}\n.selected-icon[_ngcontent-%COMP%] {\n  visibility: hidden;\n  margin-left: auto;\n}\n[ngTreeItem][aria-current][_ngcontent-%COMP%]   .selected-icon[_ngcontent-%COMP%], \n[ngTreeItem][aria-selected=true][_ngcontent-%COMP%]   .selected-icon[_ngcontent-%COMP%] {\n  visibility: visible;\n}\nli[aria-expanded=false][_ngcontent-%COMP%]    + ul[role=group][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Tree, TreeItem, TreeItemGroup, NgTemplateOutlet], template: `<ul ngTree #tree="ngTree" [(value)]="selected" selectionMode="follow" class="basic-tree">
  <ng-template
    [ngTemplateOutlet]="treeNodes"
    [ngTemplateOutletContext]="{nodes: nodes, parent: tree}"
  />
</ul>

<ng-template #treeNodes let-nodes="nodes" let-parent="parent">
  @for (node of nodes; track node.value) {
    <li
      ngTreeItem
      [parent]="parent"
      [value]="node.value"
      [label]="node.name"
      [disabled]="node.disabled"
      [(expanded)]="node.expanded"
      #treeItem="ngTreeItem"
    >
      <span aria-hidden="true" class="material-symbols-outlined expand-icon" translate="no">{{
        node.children ? 'chevron_right' : ''
      }}</span>
      <span aria-hidden="true" class="material-symbols-outlined" translate="no">{{
        node.children ? 'folder' : 'docs'
      }}</span>
      {{ node.name }}
      <span aria-hidden="true" class="material-symbols-outlined selected-icon" translate="no"
        >check</span
      >
    </li>

    @if (node.children) {
      <ul role="group">
        <ng-template ngTreeItemGroup [ownedBy]="treeItem" #group="ngTreeItemGroup">
          <ng-template
            [ngTemplateOutlet]="treeNodes"
            [ngTemplateOutletContext]="{nodes: node.children, parent: group}"
          />
        </ng-template>
      </ul>
    }
  }
</ng-template>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  -webkit-user-select: none;\n  user-select: none;\n  font-family: var(--inter-font);\n}\n[ngTree] {\n  min-width: 24rem;\n  background-color: var(--septenary-contrast);\n  border-radius: 0.5rem;\n  padding: 0.5rem;\n}\n[ngTreeItem] {\n  cursor: pointer;\n  list-style: none;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 0.3rem 1rem;\n}\n[ngTreeItem][aria-disabled=true] {\n  opacity: 0.5;\n  cursor: default;\n}\n[ngTreeItem]:focus,\n[ngTreeItem]:hover {\n  background-color: var(--quinary-contrast);\n}\n[ngTreeItem]:focus {\n  outline: 1px solid color-mix(in srgb, var(--hot-pink) 60%, transparent);\n}\n[ngTreeItem][aria-selected=true],\n[ngTreeItem][aria-selected=true] .expand-icon {\n  background-image: var(--pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.material-symbols-outlined {\n  margin: 0;\n  width: 24px;\n}\n.expand-icon {\n  transition: transform 0.2s ease;\n}\n[ngTreeItem][aria-expanded=true] .expand-icon {\n  transform: rotate(90deg);\n}\n.selected-icon {\n  visibility: hidden;\n  margin-left: auto;\n}\n[ngTreeItem][aria-current] .selected-icon,\n[ngTreeItem][aria-selected=true] .selected-icon {\n  visibility: visible;\n}\nli[aria-expanded=false] + ul[role=group] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.ts", lineNumber: 19 });
})();
export {
  App
};
//# debugId=5790efa4-5782-50c2-b614-3e87c14e1ec7
//# sourceMappingURL=chunk-PWKFXWPG.js.map
