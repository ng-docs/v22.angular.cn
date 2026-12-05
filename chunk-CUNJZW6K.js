import {
  Grid,
  GridCell,
  GridCellWidget,
  GridRow
} from "./chunk-HZML5S45.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-3AATPJ6B.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  ViewChild,
  afterRenderEffect,
  computed,
  init_core,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵclassProp,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/grid/src/table/basic/app/app.ts
init_core();
init_core();
var _c0 = ["headerCheckbox"];
var _forTrack0 = ($index, $item) => $item.taskId;
function App_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 4)(1, "td", 5)(2, "input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function App_For_19_Template_input_ngModelChange_2_listener($event) {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      \u0275\u0275twoWayBindingSet(task_r2.selected, $event) || (task_r2.selected = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 5);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 5);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 10)(10, "div", 11, 1);
    \u0275\u0275listener("activated", function App_For_19_Template_div_activated_10_listener($event) {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const assigneeInput_r3 = \u0275\u0275reference(15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.startEdit($event, task_r2, assigneeInput_r3));
    })("deactivated", function App_For_19_Template_div_deactivated_10_listener($event) {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.completeEdit($event, task_r2));
    });
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 12, 2);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function App_For_19_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.tempInput, $event) || (ctx_r3.tempInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 13);
    \u0275\u0275listener("click", function App_For_19_Template_button_click_16_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const widget_r5 = \u0275\u0275reference(11);
      const assigneeInput_r3 = \u0275\u0275reference(15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onClickEdit(widget_r5, task_r2, assigneeInput_r3));
    });
    \u0275\u0275text(17, " edit ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const $index_r6 = ctx.$index;
    const widget_r5 = \u0275\u0275reference(11);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275ariaProperty("aria-label", \u0275\u0275interpolate1("Select row ", $index_r6 + 1));
    \u0275\u0275twoWayProperty("ngModel", task_r2.selected);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.taskId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.summary);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.priority);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("hidden", widget_r5.isActivated());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.assignee);
    \u0275\u0275advance();
    \u0275\u0275classProp("hidden", !widget_r5.isActivated());
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.tempInput);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("hidden", widget_r5.isActivated());
  }
}
var App = class _App {
  _headerCheckbox = viewChild(
    "headerCheckbox",
    ...ngDevMode ? [{ debugName: "_headerCheckbox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  allSelected = computed(
    () => this.data().every((t) => t.selected()),
    ...ngDevMode ? [{ debugName: "allSelected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  partiallySelected = computed(
    () => !this.allSelected() && this.data().some((t) => t.selected()),
    ...ngDevMode ? [{ debugName: "partiallySelected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  data = signal(
    [
      {
        selected: signal(false),
        taskId: 101,
        summary: "Create Grid Aria Pattern",
        priority: "High",
        assignee: "Cyber Cat"
      },
      {
        selected: signal(false),
        taskId: 102,
        summary: "Build a Pill List example",
        priority: "Medium",
        assignee: "Caffeinated Owl"
      },
      {
        selected: signal(false),
        taskId: 103,
        summary: "Build a Calendar example",
        priority: "Medium",
        assignee: "Copybara"
      },
      {
        selected: signal(false),
        taskId: 104,
        summary: "Build a Data Table example",
        priority: "Low",
        assignee: "Rubber Duck"
      },
      {
        selected: signal(false),
        taskId: 105,
        summary: "Explore Grid possibilities",
        priority: "High",
        assignee: "[Your Name Here]"
      }
    ],
    ...ngDevMode ? [{ debugName: "data" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sortAscending = true;
  tempInput = "";
  constructor() {
    afterRenderEffect(() => {
      this._headerCheckbox().nativeElement.indeterminate = this.partiallySelected();
    });
  }
  startEdit(event, task, inputEl) {
    this.tempInput = task.assignee;
    inputEl.focus();
    if (!(event instanceof KeyboardEvent))
      return;
    if (event.key.length === 1) {
      this.tempInput = event.key;
    }
  }
  onClickEdit(widget, task, inputEl) {
    if (widget.isActivated())
      return;
    widget.activate();
    setTimeout(() => this.startEdit(void 0, task, inputEl));
  }
  completeEdit(event, task) {
    if (!(event instanceof KeyboardEvent)) {
      return;
    }
    if (event.key === "Enter") {
      task.assignee = this.tempInput;
    }
  }
  updateSelection(event) {
    const checked = event.target.checked;
    this.data().forEach((t) => t.selected.set(checked));
  }
  sortTaskById() {
    this.sortAscending = !this.sortAscending;
    if (this.sortAscending) {
      this.data.update((tasks) => tasks.sort((a, b) => a.taskId - b.taskId));
    } else {
      this.data.update((tasks) => tasks.sort((a, b) => b.taskId - a.taskId));
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._headerCheckbox, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 20, vars: 2, consts: [["headerCheckbox", ""], ["widget", "ngGridCellWidget"], ["assigneeInput", ""], ["ngGrid", "", 1, "basic-data-table"], ["ngGridRow", ""], ["ngGridCell", ""], ["ngGridCellWidget", "", "aria-label", "Select all rows", "type", "checkbox", 3, "change", "checked"], ["ngGridCellWidget", "", "aria-label", "Sort by ID", 1, "sort-button", 3, "click"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined"], ["ngGridCellWidget", "", "type", "checkbox", 3, "ngModelChange", "aria-label", "ngModel"], ["ngGridCell", "", 1, "assignee-cell"], ["type", "button", "ngGridCellWidget", "", "aria-label", "edit assignee", "widgetType", "editable", 3, "activated", "deactivated"], [1, "assignee-edit-input", 3, "ngModelChange", "ngModel"], ["tabindex", "-1", "aria-label", "edit assignee", "translate", "no", 1, "material-symbols-outlined", "assignee-edit-button", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "table", 3)(1, "thead")(2, "tr", 4)(3, "th", 5)(4, "input", 6, 0);
      \u0275\u0275listener("change", function App_Template_input_change_4_listener($event) {
        return ctx.updateSelection($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "th", 5)(7, "button", 7);
      \u0275\u0275listener("click", function App_Template_button_click_7_listener() {
        return ctx.sortTaskById();
      });
      \u0275\u0275text(8, " ID ");
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "th", 5);
      \u0275\u0275text(12, "Task");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "th", 5);
      \u0275\u0275text(14, "Priority");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "th", 5);
      \u0275\u0275text(16, "Assignee");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "tbody");
      \u0275\u0275repeaterCreate(18, App_For_19_Template, 18, 14, "tr", 4, _forTrack0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("checked", ctx.allSelected());
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ctx.sortAscending ? "arrow_upward" : "arrow_downward", " ");
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.data());
    }
  }, dependencies: [Grid, GridRow, GridCell, GridCellWidget, FormsModule, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgModel], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n}\n.hidden[_ngcontent-%COMP%] {\n  display: none;\n}\nbutton[_ngcontent-%COMP%] {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\ninput[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: var(--%NS%electric-violet);\n  transform: scale(1.3);\n  outline: none;\n  cursor: pointer;\n}\n[ngGrid][_ngcontent-%COMP%] {\n  display: table;\n  background-color: var(--%NS%septenary-contrast);\n  border-spacing: 0;\n}\n[ngGrid][_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n[ngGrid][_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n}\nthead[_ngcontent-%COMP%] {\n  background-image: var(--%NS%pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\ntbody[_ngcontent-%COMP%] {\n  background-color: var(--%NS%octonary-contrast);\n}\ntbody[_ngcontent-%COMP%]   [ngGridRow][_ngcontent-%COMP%]:focus-within, \ntbody[_ngcontent-%COMP%]   [ngGridRow][_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%septenary-contrast);\n}\n[ngGridCell][_ngcontent-%COMP%]:focus-within, \n[ngGridCell][_ngcontent-%COMP%]:hover {\n  outline-offset: -1px;\n  outline: 1px solid color-mix(in srgb, var(--%NS%hot-pink) 60%, transparent);\n}\n.sort-button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.assignee-cell[_ngcontent-%COMP%]   [ngGridCellWidget][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n}\n.assignee-edit-button[_ngcontent-%COMP%] {\n  visibility: hidden;\n  cursor: pointer;\n}\n.assignee-cell[_ngcontent-%COMP%]:focus-within   .assignee-edit-button[_ngcontent-%COMP%], \n.assignee-cell[_ngcontent-%COMP%]:hover   .assignee-edit-button[_ngcontent-%COMP%] {\n  visibility: initial;\n}\n.assignee-edit-input[_ngcontent-%COMP%] {\n  outline: none;\n  border: none;\n  color: var(--%NS%full-contrast);\n  background-color: var(--%NS%page-background);\n  font-size: 1rem;\n  padding: 0.5rem;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Grid, GridRow, GridCell, GridCellWidget, FormsModule], template: `<table ngGrid class="basic-data-table">
  <thead>
    <tr ngGridRow>
      <th ngGridCell>
        <input
          ngGridCellWidget
          aria-label="Select all rows"
          type="checkbox"
          [checked]="allSelected()"
          (change)="updateSelection($event)"
          #headerCheckbox
        />
      </th>
      <th ngGridCell>
        <button
          ngGridCellWidget
          class="sort-button"
          aria-label="Sort by ID"
          (click)="sortTaskById()"
        >
          ID
          <span aria-hidden="true" class="material-symbols-outlined" translate="no">
            {{ sortAscending ? 'arrow_upward' : 'arrow_downward' }}
          </span>
        </button>
      </th>
      <th ngGridCell>Task</th>
      <th ngGridCell>Priority</th>
      <th ngGridCell>Assignee</th>
    </tr>
  </thead>
  <tbody>
    @for (task of data(); track task.taskId) {
      <tr ngGridRow>
        <td ngGridCell>
          <input
            ngGridCellWidget
            aria-label="Select row {{ $index + 1 }}"
            type="checkbox"
            [(ngModel)]="task.selected"
          />
        </td>
        <td ngGridCell>{{ task.taskId }}</td>
        <td ngGridCell>{{ task.summary }}</td>
        <td ngGridCell>{{ task.priority }}</td>
        <td ngGridCell class="assignee-cell">
          <div
            type="button"
            ngGridCellWidget
            aria-label="edit assignee"
            widgetType="editable"
            (activated)="startEdit($event, task, assigneeInput)"
            (deactivated)="completeEdit($event, task)"
            #widget="ngGridCellWidget"
          >
            <span [class.hidden]="widget.isActivated()">{{ task.assignee }}</span>
            <input
              [class.hidden]="!widget.isActivated()"
              class="assignee-edit-input"
              [(ngModel)]="tempInput"
              #assigneeInput
            />
            <button
              tabindex="-1"
              aria-label="edit assignee"
              class="material-symbols-outlined assignee-edit-button"
              (click)="onClickEdit(widget, task, assigneeInput)"
              [class.hidden]="widget.isActivated()"
              translate="no"
            >
              edit
            </button>
          </div>
        </td>
      </tr>
    }
  </tbody>
</table>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/grid/src/table/basic/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n}\n.hidden {\n  display: none;\n}\nbutton {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\ninput[type=checkbox] {\n  accent-color: var(--electric-violet);\n  transform: scale(1.3);\n  outline: none;\n  cursor: pointer;\n}\n[ngGrid] {\n  display: table;\n  background-color: var(--septenary-contrast);\n  border-spacing: 0;\n}\n[ngGrid] th,\n[ngGrid] td {\n  padding: 0.75rem 1rem;\n}\nthead {\n  background-image: var(--pink-to-purple-horizontal-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\ntbody {\n  background-color: var(--octonary-contrast);\n}\ntbody [ngGridRow]:focus-within,\ntbody [ngGridRow]:hover {\n  background-color: var(--septenary-contrast);\n}\n[ngGridCell]:focus-within,\n[ngGridCell]:hover {\n  outline-offset: -1px;\n  outline: 1px solid color-mix(in srgb, var(--hot-pink) 60%, transparent);\n}\n.sort-button {\n  display: flex;\n  align-items: center;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 700;\n}\n.assignee-cell [ngGridCellWidget] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  outline: none;\n}\n.assignee-edit-button {\n  visibility: hidden;\n  cursor: pointer;\n}\n.assignee-cell:focus-within .assignee-edit-button,\n.assignee-cell:hover .assignee-edit-button {\n  visibility: initial;\n}\n.assignee-edit-input {\n  outline: none;\n  border: none;\n  color: var(--full-contrast);\n  background-color: var(--page-background);\n  font-size: 1rem;\n  padding: 0.5rem;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { _headerCheckbox: [{ type: ViewChild, args: ["headerCheckbox", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/grid/src/table/basic/app/app.ts", lineNumber: 28 });
})();
export {
  App
};
//# debugId=d5ccd33e-f877-505a-afc9-4ab44f6a84be
//# sourceMappingURL=chunk-CUNJZW6K.js.map
