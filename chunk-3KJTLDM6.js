import {
  Tree,
  TreeItem,
  TreeItemGroup
} from "./chunk-L2YLGL3L.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-5ZEHKLTV.js";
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
  computed,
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
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.ts
init_core();
init_core();
var _c0 = (a0, a1) => ({ nodes: a0, parent: a1 });
var _forTrack0 = ($index, $item) => $item.value;
function App_ng_template_51_Template(rf, ctx) {
}
function App_ng_template_57_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const treeItem_r4 = \u0275\u0275reference(1);
    \u0275\u0275textInterpolate1(" ", treeItem_r4.expanded() ? "\u{1F4C2}" : "\u{1F4C1}", " ");
  }
}
function App_ng_template_57_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u{1F4C4} ");
  }
}
function App_ng_template_57_For_1_Conditional_8_ng_template_1_ng_template_0_Template(rf, ctx) {
}
function App_ng_template_57_For_1_Conditional_8_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_57_For_1_Conditional_8_ng_template_1_ng_template_0_Template, 0, 0, "ng-template", 18);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const group_r5 = \u0275\u0275reference(2);
    const node_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const treeNodes_r6 = \u0275\u0275reference(58);
    \u0275\u0275property("ngTemplateOutlet", treeNodes_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c0, node_r3.children, group_r5));
  }
}
function App_ng_template_57_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 25);
    \u0275\u0275template(1, App_ng_template_57_For_1_Conditional_8_ng_template_1_Template, 1, 5, "ng-template", 26, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const treeItem_r4 = \u0275\u0275reference(1);
    \u0275\u0275advance();
    \u0275\u0275property("ownedBy", treeItem_r4);
  }
}
function App_ng_template_57_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 22, 2);
    \u0275\u0275twoWayListener("expandedChange", function App_ng_template_57_For_1_Template_li_expandedChange_0_listener($event) {
      const node_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(node_r3.expanded, $event) || (node_r3.expanded = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "span", 23);
    \u0275\u0275conditionalCreate(3, App_ng_template_57_For_1_Conditional_3_Template, 1, 1)(4, App_ng_template_57_For_1_Conditional_4_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7, "check");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, App_ng_template_57_For_1_Conditional_8_Template, 3, 1, "ul", 25);
  }
  if (rf & 2) {
    const node_r3 = ctx.$implicit;
    const parent_r7 = \u0275\u0275nextContext().parent;
    \u0275\u0275property("parent", parent_r7)("value", node_r3.value)("label", node_r3.name);
    \u0275\u0275twoWayProperty("expanded", node_r3.expanded);
    \u0275\u0275property("disabled", node_r3.disabled);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(node_r3.children ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r3.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(node_r3.children ? 8 : -1);
  }
}
function App_ng_template_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_ng_template_57_For_1_Template, 9, 8, null, null, _forTrack0);
  }
  if (rf & 2) {
    const nodes_r8 = ctx.nodes;
    \u0275\u0275repeater(nodes_r8);
  }
}
var App = class _App {
  nodes = [
    {
      name: "C:",
      value: "C:",
      expanded: true,
      children: [
        {
          name: "Program Files/",
          value: "C:/Program Files",
          children: [
            { name: "Common Files", value: "C:/Program Files/Common Files" },
            { name: "Internet Explorer", value: "C:/Program Files/Internet Explorer" }
          ],
          expanded: false
        },
        {
          name: "Users/",
          value: "C:/Users",
          children: [
            { name: "Default", value: "C:/Users/Default" },
            { name: "Public", value: "C:/Users/Public" }
          ],
          expanded: false
        },
        {
          name: "Windows/",
          value: "C:/Windows",
          children: [
            { name: "System32", value: "C:/Windows/System32" },
            { name: "Web", value: "C:/Windows/Web" }
          ],
          expanded: false
        },
        { name: "pagefile.sys", value: "C:/pagefile.sys" },
        { name: "swapfile.sys", value: "C:/swapfile.sys", disabled: true }
      ]
    }
  ];
  selected = signal(
    [],
    ...ngDevMode ? [{ debugName: "selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedCount = computed(
    () => this.selected().length,
    ...ngDevMode ? [{ debugName: "selectedCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 59, vars: 7, consts: [["tree", "ngTree"], ["treeNodes", ""], ["treeItem", "ngTreeItem"], ["group", "ngTreeItemGroup"], [1, "win95-file-explorer"], [1, "title-bar"], [1, "title-bar-text"], [1, "title-bar-controls"], ["tabindex", "-1", "aria-label", "Minimize"], ["tabindex", "-1", "aria-label", "Maximize"], ["tabindex", "-1", "aria-label", "Close"], [1, "menu-bar"], [1, "menu-item"], [1, "toolbar"], ["tabindex", "-1", 1, "win95-btn"], [1, "icon"], [1, "tree-view"], ["ngTree", "", "selectionMode", "follow", 1, "retro-tree", 3, "valueChange", "value"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "status-bar"], [1, "status-panel", "status-panel-grow"], [1, "status-panel", "status-panel-right"], ["ngTreeItem", "", 3, "expandedChange", "parent", "value", "label", "expanded", "disabled"], ["aria-hidden", "true"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined", "selected-icon"], ["role", "group"], ["ngTreeItemGroup", "", 3, "ownedBy"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
      \u0275\u0275text(3, "Exploring - (C:)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 7)(5, "button", 8)(6, "span");
      \u0275\u0275text(7, "-");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 9)(9, "span");
      \u0275\u0275text(10, "\u25A1");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "button", 10)(12, "span");
      \u0275\u0275text(13, "\xD7");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "u");
      \u0275\u0275text(17, "F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(18, "ile");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 12)(20, "u");
      \u0275\u0275text(21, "E");
      \u0275\u0275elementEnd();
      \u0275\u0275text(22, "dit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 12)(24, "u");
      \u0275\u0275text(25, "V");
      \u0275\u0275elementEnd();
      \u0275\u0275text(26, "iew");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 12)(28, "u");
      \u0275\u0275text(29, "T");
      \u0275\u0275elementEnd();
      \u0275\u0275text(30, "ools");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 12)(32, "u");
      \u0275\u0275text(33, "H");
      \u0275\u0275elementEnd();
      \u0275\u0275text(34, "elp");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 13)(36, "button", 14)(37, "span", 15);
      \u0275\u0275text(38, "\u2190");
      \u0275\u0275elementEnd();
      \u0275\u0275text(39, " Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "button", 14)(41, "span", 15);
      \u0275\u0275text(42, "\u2192");
      \u0275\u0275elementEnd();
      \u0275\u0275text(43, " Forward");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "button", 14)(45, "span", 15);
      \u0275\u0275text(46, "\u2191");
      \u0275\u0275elementEnd();
      \u0275\u0275text(47, " Up");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 16)(49, "ul", 17, 0);
      \u0275\u0275twoWayListener("valueChange", function App_Template_ul_valueChange_49_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selected, $event) || (ctx.selected = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275template(51, App_ng_template_51_Template, 0, 0, "ng-template", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "div", 19)(53, "div", 20);
      \u0275\u0275text(54);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 21);
      \u0275\u0275text(56, "4.5MB");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(57, App_ng_template_57_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const tree_r9 = \u0275\u0275reference(50);
      const treeNodes_r6 = \u0275\u0275reference(58);
      \u0275\u0275advance(49);
      \u0275\u0275twoWayProperty("value", ctx.selected);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", treeNodes_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction2(4, _c0, ctx.nodes, tree_r9));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", ctx.selectedCount(), " object(s) selected");
    }
  }, dependencies: [Tree, TreeItem, TreeItemGroup, NgTemplateOutlet], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Jersey+20&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  -webkit-user-select: none;\n  user-select: none;\n  --%NS%win95-gray: #c0c0c0;\n  --%NS%win95-dark-gray: #808080;\n  --%NS%win95-light: #ffffff;\n  --%NS%win95-shadow: #000000;\n  --%NS%win95-blue: #000080;\n  --%NS%win95-active-blue:\n    linear-gradient(\n      to right,\n      #000080,\n      #1084d0);\n  --%NS%win95-font: "Jersey 20", sans-serif;\n  font-family: var(--%NS%win95-font);\n  font-size: 1.1rem;\n}\n.win95-file-explorer[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--%NS%win95-light) var(--%NS%win95-dark-gray) var(--%NS%win95-dark-gray) var(--%NS%win95-light);\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow);\n  background-color: var(--%NS%win95-gray);\n  min-width: 350px;\n}\n.win95-btn[_ngcontent-%COMP%] {\n  background-color: var(--%NS%win95-gray);\n  padding: 3px 8px;\n  cursor: pointer;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--%NS%win95-light) var(--%NS%win95-dark-gray) var(--%NS%win95-dark-gray) var(--%NS%win95-light);\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow);\n}\n.win95-btn[_ngcontent-%COMP%]:active {\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow) inset;\n  padding: 4px 7px 2px 9px;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--%NS%win95-dark-gray) var(--%NS%win95-light) var(--%NS%win95-light) var(--%NS%win95-dark-gray);\n}\n.title-bar[_ngcontent-%COMP%] {\n  background: var(--%NS%win95-active-blue);\n  color: var(--%NS%win95-light);\n  padding: 3px 6px;\n  height: 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.title-bar-text[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n.title-bar-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--%NS%win95-gray);\n  border: 1px solid var(--%NS%win95-light);\n  color: var(--%NS%win95-shadow);\n  width: 16px;\n  height: 14px;\n  line-height: 8px;\n  font-size: 14px;\n  padding: 0;\n  margin-left: 1px;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--%NS%win95-light) var(--%NS%win95-dark-gray) var(--%NS%win95-dark-gray) var(--%NS%win95-light);\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow);\n}\n.title-bar-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: -3px;\n}\n.menu-bar[_ngcontent-%COMP%] {\n  display: flex;\n  background-color: var(--%NS%win95-gray);\n  border-bottom: 1px solid var(--%NS%win95-dark-gray);\n  padding: 1px 2px;\n}\n.menu-item[_ngcontent-%COMP%] {\n  padding: 0 6px;\n  cursor: default;\n  margin-right: 4px;\n}\n.menu-item[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%win95-blue);\n  color: var(--%NS%win95-light);\n}\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 4px;\n  border-top: 1px solid var(--%NS%win95-light);\n  border-bottom: 1px solid var(--%NS%win95-dark-gray);\n}\n.toolbar[_ngcontent-%COMP%]   .win95-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-right: 8px;\n}\n.toolbar[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  line-height: 1;\n  margin-right: 4px;\n}\n.tree-view[_ngcontent-%COMP%] {\n  background-color: var(--%NS%win95-light);\n  min-height: 300px;\n  padding: 4px;\n  border-width: 1px;\n  border-style: solid;\n  border-color: var(--%NS%win95-dark-gray) var(--%NS%win95-light) var(--%NS%win95-light) var(--%NS%win95-dark-gray);\n  color: var(--%NS%win95-shadow);\n}\n.status-bar[_ngcontent-%COMP%] {\n  margin-top: 2px;\n}\n.status-panel-grow[_ngcontent-%COMP%] {\n  flex-grow: 1;\n}\n.status-panel-right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.status-bar[_ngcontent-%COMP%] {\n  height: 18px;\n  background-color: var(--%NS%win95-gray);\n  border-top: 1px solid var(--%NS%win95-light);\n  border-left: 1px solid var(--%NS%win95-light);\n  border-right: 1px solid var(--%NS%win95-dark-gray);\n  border-bottom: 1px solid var(--%NS%win95-dark-gray);\n  display: flex;\n  font-size: 14px;\n}\n.status-panel[_ngcontent-%COMP%] {\n  padding: 0 4px;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  margin-right: 1px;\n  border-style: solid;\n  border-color: var(--%NS%win95-dark-gray) var(--%NS%win95-light) var(--%NS%win95-light) var(--%NS%win95-dark-gray);\n  border-width: 1px;\n  flex-grow: 1;\n}\n.status-panel[_ngcontent-%COMP%]:last-child {\n  flex-grow: 0;\n  width: 120px;\n}\n[ngTree][_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n}\n[ngTreeItem][_ngcontent-%COMP%] {\n  cursor: pointer;\n  list-style: none;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.25rem 0.75rem;\n}\n[ngTreeItem][aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: default;\n}\n[ngTreeItem][_ngcontent-%COMP%]:focus, \n[ngTreeItem][_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%senary-contrast);\n  color: var(--%NS%primary-contrast);\n  outline: none;\n}\n[ngTreeItem][aria-selected=true][_ngcontent-%COMP%] {\n  background-color: var(--%NS%win95-blue);\n  color: var(--%NS%win95-light);\n}\n.selected-icon[_ngcontent-%COMP%] {\n  visibility: hidden;\n  margin-left: auto;\n}\n[ngTreeItem][aria-current][_ngcontent-%COMP%]   .selected-icon[_ngcontent-%COMP%], \n[ngTreeItem][aria-selected=true][_ngcontent-%COMP%]   .selected-icon[_ngcontent-%COMP%] {\n  visibility: visible;\n}\nli[aria-expanded=false][_ngcontent-%COMP%]    + ul[role=group][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Tree, TreeItem, TreeItemGroup, NgTemplateOutlet], template: `<div class="win95-file-explorer">
  <div class="title-bar">
    <div class="title-bar-text">Exploring - (C:)</div>
    <div class="title-bar-controls">
      <button tabindex="-1" aria-label="Minimize"><span>-</span></button>
      <button tabindex="-1" aria-label="Maximize"><span>&#x25A1;</span></button>
      <button tabindex="-1" aria-label="Close"><span>&#xd7;</span></button>
    </div>
  </div>

  <div class="menu-bar">
    <div class="menu-item"><u>F</u>ile</div>
    <div class="menu-item"><u>E</u>dit</div>
    <div class="menu-item"><u>V</u>iew</div>
    <div class="menu-item"><u>T</u>ools</div>
    <div class="menu-item"><u>H</u>elp</div>
  </div>

  <div class="toolbar">
    <button tabindex="-1" class="win95-btn"><span class="icon">&#x2190;</span> Back</button>
    <button tabindex="-1" class="win95-btn"><span class="icon">&#x2192;</span> Forward</button>
    <button tabindex="-1" class="win95-btn"><span class="icon">&#x2191;</span> Up</button>
  </div>

  <div class="tree-view">
    <ul ngTree #tree="ngTree" class="retro-tree" selectionMode="follow" [(value)]="selected">
      <ng-template
        [ngTemplateOutlet]="treeNodes"
        [ngTemplateOutletContext]="{nodes: nodes, parent: tree}"
      />
    </ul>
  </div>

  <div class="status-bar">
    <div class="status-panel status-panel-grow">{{ selectedCount() }} object(s) selected</div>
    <div class="status-panel status-panel-right">4.5MB</div>
  </div>
</div>

<ng-template #treeNodes let-nodes="nodes" let-parent="parent">
  @for (node of nodes; track node.value) {
    <li
      ngTreeItem
      [parent]="parent"
      [value]="node.value"
      [label]="node.name"
      [(expanded)]="node.expanded"
      [disabled]="node.disabled"
      #treeItem="ngTreeItem"
    >
      <span aria-hidden="true">
        @if (node.children) {
          {{ treeItem.expanded() ? '\u{1F4C2}' : '\u{1F4C1}' }}
        } @else {
          \u{1F4C4}
        }
      </span>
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
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Jersey+20&display=swap";\n\n/* src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  -webkit-user-select: none;\n  user-select: none;\n  --win95-gray: #c0c0c0;\n  --win95-dark-gray: #808080;\n  --win95-light: #ffffff;\n  --win95-shadow: #000000;\n  --win95-blue: #000080;\n  --win95-active-blue:\n    linear-gradient(\n      to right,\n      #000080,\n      #1084d0);\n  --win95-font: "Jersey 20", sans-serif;\n  font-family: var(--win95-font);\n  font-size: 1.1rem;\n}\n.win95-file-explorer {\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--win95-light) var(--win95-dark-gray) var(--win95-dark-gray) var(--win95-light);\n  box-shadow: 1px 1px 0 var(--win95-shadow);\n  background-color: var(--win95-gray);\n  min-width: 350px;\n}\n.win95-btn {\n  background-color: var(--win95-gray);\n  padding: 3px 8px;\n  cursor: pointer;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--win95-light) var(--win95-dark-gray) var(--win95-dark-gray) var(--win95-light);\n  box-shadow: 1px 1px 0 var(--win95-shadow);\n}\n.win95-btn:active {\n  box-shadow: 1px 1px 0 var(--win95-shadow) inset;\n  padding: 4px 7px 2px 9px;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--win95-dark-gray) var(--win95-light) var(--win95-light) var(--win95-dark-gray);\n}\n.title-bar {\n  background: var(--win95-active-blue);\n  color: var(--win95-light);\n  padding: 3px 6px;\n  height: 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.title-bar-text {\n  font-weight: bold;\n}\n.title-bar-controls button {\n  background: var(--win95-gray);\n  border: 1px solid var(--win95-light);\n  color: var(--win95-shadow);\n  width: 16px;\n  height: 14px;\n  line-height: 8px;\n  font-size: 14px;\n  padding: 0;\n  margin-left: 1px;\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--win95-light) var(--win95-dark-gray) var(--win95-dark-gray) var(--win95-light);\n  box-shadow: 1px 1px 0 var(--win95-shadow);\n}\n.title-bar-controls button span {\n  display: block;\n  margin-top: -3px;\n}\n.menu-bar {\n  display: flex;\n  background-color: var(--win95-gray);\n  border-bottom: 1px solid var(--win95-dark-gray);\n  padding: 1px 2px;\n}\n.menu-item {\n  padding: 0 6px;\n  cursor: default;\n  margin-right: 4px;\n}\n.menu-item:hover {\n  background-color: var(--win95-blue);\n  color: var(--win95-light);\n}\n.toolbar {\n  display: flex;\n  align-items: center;\n  padding: 4px;\n  border-top: 1px solid var(--win95-light);\n  border-bottom: 1px solid var(--win95-dark-gray);\n}\n.toolbar .win95-btn {\n  display: flex;\n  align-items: center;\n  margin-right: 8px;\n}\n.toolbar .icon {\n  font-size: 1.25rem;\n  line-height: 1;\n  margin-right: 4px;\n}\n.tree-view {\n  background-color: var(--win95-light);\n  min-height: 300px;\n  padding: 4px;\n  border-width: 1px;\n  border-style: solid;\n  border-color: var(--win95-dark-gray) var(--win95-light) var(--win95-light) var(--win95-dark-gray);\n  color: var(--win95-shadow);\n}\n.status-bar {\n  margin-top: 2px;\n}\n.status-panel-grow {\n  flex-grow: 1;\n}\n.status-panel-right {\n  text-align: right;\n}\n.status-bar {\n  height: 18px;\n  background-color: var(--win95-gray);\n  border-top: 1px solid var(--win95-light);\n  border-left: 1px solid var(--win95-light);\n  border-right: 1px solid var(--win95-dark-gray);\n  border-bottom: 1px solid var(--win95-dark-gray);\n  display: flex;\n  font-size: 14px;\n}\n.status-panel {\n  padding: 0 4px;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  margin-right: 1px;\n  border-style: solid;\n  border-color: var(--win95-dark-gray) var(--win95-light) var(--win95-light) var(--win95-dark-gray);\n  border-width: 1px;\n  flex-grow: 1;\n}\n.status-panel:last-child {\n  flex-grow: 0;\n  width: 120px;\n}\n[ngTree] {\n  padding: 0;\n  margin: 0;\n}\n[ngTreeItem] {\n  cursor: pointer;\n  list-style: none;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.25rem 0.75rem;\n}\n[ngTreeItem][aria-disabled=true] {\n  opacity: 0.5;\n  cursor: default;\n}\n[ngTreeItem]:focus,\n[ngTreeItem]:hover {\n  background-color: var(--senary-contrast);\n  color: var(--primary-contrast);\n  outline: none;\n}\n[ngTreeItem][aria-selected=true] {\n  background-color: var(--win95-blue);\n  color: var(--win95-light);\n}\n.selected-icon {\n  visibility: hidden;\n  margin-left: auto;\n}\n[ngTreeItem][aria-current] .selected-icon,\n[ngTreeItem][aria-selected=true] .selected-icon {\n  visibility: visible;\n}\nli[aria-expanded=false] + ul[role=group] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.ts", lineNumber: 19 });
})();
export {
  App
};
//# debugId=0ab64828-a703-5829-9c4d-1ae2d7ea0a2d
//# sourceMappingURL=chunk-3KJTLDM6.js.map
