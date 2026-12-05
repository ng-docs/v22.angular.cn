import {
  DateAdapter,
  MAT_DATE_FORMATS,
  provideNativeDateAdapter
} from "./chunk-SUAFFEGL.js";
import "./chunk-TDJBSL25.js";
import "./chunk-XSCB3ZIC.js";
import {
  Grid,
  GridCell,
  GridCellWidget,
  GridRow
} from "./chunk-HZML5S45.js";
import "./chunk-JLHCZXJH.js";
import "./chunk-PHU3FY4P.js";
import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget
} from "./chunk-LZBWC2V3.js";
import {
  CdkConnectedOverlay,
  OverlayModule
} from "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import {
  A11yModule,
  CdkTrapFocus
} from "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  ViewChild,
  ViewChildren,
  computed,
  effect,
  forwardRef,
  init_core,
  inject,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/combobox/src/datepicker/retro/app/app.ts
init_core();
init_core();
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _c0 = ["gridTable"];
var _c1 = ["comboboxInput"];
var _c2 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: false });
var _forTrack0 = ($index, $item) => $item.long;
function App_ng_template_9_ng_template_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    \u0275\u0275attribute("abbr", day_r5.long);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r5.narrow, " ");
  }
}
function App_ng_template_9_ng_template_0_For_22_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r6 = ctx.$implicit;
    \u0275\u0275property("disabled", true)("tabindex", -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r6, " ");
  }
}
function App_ng_template_9_ng_template_0_For_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_ng_template_9_ng_template_0_For_22_Conditional_1_For_1_Template, 2, 3, "td", 22, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275repeater(ctx_r3.daysFromPrevMonth());
  }
}
function App_ng_template_9_ng_template_0_For_22_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 21)(1, "button", 23);
    \u0275\u0275listener("click", function App_ng_template_9_ng_template_0_For_22_For_3_Template_button_click_1_listener($event) {
      const day_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.selectDate(day_r8, $event));
    })("keydown.enter", function App_ng_template_9_ng_template_0_For_22_For_3_Template_button_keydown_enter_1_listener($event) {
      const day_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.selectDate(day_r8, $event));
    })("keydown.space", function App_ng_template_9_ng_template_0_For_22_For_3_Template_button_keydown_space_1_listener($event) {
      const day_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.selectDate(day_r8, $event));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275property("selected", day_r8.selected);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-day", day_r8.displayName)("data-focus-target", ctx_r3.isFocusTarget(day_r8.date))("aria-label", day_r8.ariaLabel + (day_r8.selected ? ", Selected" : ""));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r8.displayName, " ");
  }
}
function App_ng_template_9_ng_template_0_For_22_Conditional_4_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r9 = ctx.$implicit;
    \u0275\u0275property("disabled", true)("tabindex", -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r9, " ");
  }
}
function App_ng_template_9_ng_template_0_For_22_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_ng_template_9_ng_template_0_For_22_Conditional_4_For_1_Template, 2, 3, "td", 22, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275repeater(ctx_r3.daysInNextMonth());
  }
}
function App_ng_template_9_ng_template_0_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 20);
    \u0275\u0275conditionalCreate(1, App_ng_template_9_ng_template_0_For_22_Conditional_1_Template, 2, 0);
    \u0275\u0275repeaterCreate(2, App_ng_template_9_ng_template_0_For_22_For_3_Template, 3, 5, "td", 21, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(4, App_ng_template_9_ng_template_0_For_22_Conditional_4_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const week_r10 = ctx.$implicit;
    const \u0275$index_50_r11 = ctx.$index;
    const \u0275$count_50_r12 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_50_r11 === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(week_r10);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_50_r11 === \u0275$count_50_r12 - 1 && week_r10.length < 7 ? 4 : -1);
  }
}
function App_ng_template_9_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275listener("keydown", function App_ng_template_9_ng_template_0_Template_div_keydown_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.handleWidgetKeydown($event));
    });
    \u0275\u0275elementStart(2, "div", 12);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "button", 14);
    \u0275\u0275listener("click", function App_ng_template_9_ng_template_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.prevMonth());
    });
    \u0275\u0275elementStart(6, "span", 15);
    \u0275\u0275text(7, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 16);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 17);
    \u0275\u0275listener("click", function App_ng_template_9_ng_template_0_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.nextMonth());
    });
    \u0275\u0275elementStart(11, "span", 15);
    \u0275\u0275text(12, "chevron_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "table", 18, 2);
    \u0275\u0275listener("keydown", function App_ng_template_9_ng_template_0_Template_table_keydown_13_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onGridKeydown($event));
    });
    \u0275\u0275elementStart(16, "thead")(17, "tr");
    \u0275\u0275repeaterCreate(18, App_ng_template_9_ng_template_0_For_19_Template, 2, 2, "th", 19, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275repeaterCreate(21, App_ng_template_9_ng_template_0_For_22_Template, 5, 2, "tr", 20, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("cdkTrapFocusAutoCapture", false);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.activeMonthAnnouncement(), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.monthYearLabel());
    \u0275\u0275advance(4);
    \u0275\u0275property("enableSelection", true);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r3.weekdays());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.weeks());
  }
}
function App_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_9_ng_template_0_Template, 23, 4, "ng-template", 9);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const combobox_r13 = \u0275\u0275reference(8);
    \u0275\u0275property("combobox", combobox_r13);
  }
}
var DAYS_PER_WEEK = 7;
var App = class _App {
  _dateAdapter = inject(DateAdapter, { optional: true });
  _dateFormats = inject(MAT_DATE_FORMATS, { optional: true });
  _dayButtons = viewChildren(
    GridCellWidget,
    ...ngDevMode ? [{ debugName: "_dayButtons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Dynamic capture of grid cell button widgets
  grid = viewChild(
    Grid,
    ...ngDevMode ? [{ debugName: "grid" }] : (
      /* istanbul ignore next */
      []
    )
  );
  gridTable = viewChild(
    "gridTable",
    ...ngDevMode ? [{ debugName: "gridTable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  comboboxInput = viewChild(
    "comboboxInput",
    ...ngDevMode ? [{ debugName: "comboboxInput" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selection = signal(
    "",
    ...ngDevMode ? [{ debugName: "selection" }] : (
      /* istanbul ignore next */
      []
    )
  );
  popupExpanded = signal(
    false,
    ...ngDevMode ? [{ debugName: "popupExpanded" }] : (
      /* istanbul ignore next */
      []
    )
  );
  viewMonth = signal(
    this._dateAdapter.today(),
    ...ngDevMode ? [{ debugName: "viewMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _activeDate = signal(
    this._dateAdapter.today(),
    ...ngDevMode ? [{ debugName: "_activeDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Track the target date that must receive focus post-render
  focusTargetDate = signal(
    null,
    ...ngDevMode ? [{ debugName: "focusTargetDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Helper to identify the current focus target in templates
  isFocusTarget(date) {
    const target = this.focusTargetDate();
    return target ? this._dateAdapter.compareDate(date, target) === 0 : false;
  }
  constructor() {
    effect(() => {
      const target = this.focusTargetDate();
      if (!target)
        return;
      const buttons = this._dayButtons();
      const targetBtn = buttons.find((btn) => btn.element.getAttribute("data-focus-target") === "true");
      if (targetBtn) {
        targetBtn.element.focus();
        Promise.resolve().then(() => {
          untracked(() => this.focusTargetDate.set(null));
        });
      }
    });
  }
  monthYearLabel = computed(
    () => this._dateAdapter.format(this.viewMonth(), this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),
    ...ngDevMode ? [{ debugName: "monthYearLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeMonthAnnouncement = computed(
    () => `Showing ${this._dateAdapter.format(this.viewMonth(), this._dateFormats.display.monthYearLabel)}`,
    ...ngDevMode ? [{ debugName: "activeMonthAnnouncement" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _firstWeekOffset = computed(
    () => {
      const firstOfMonth = this._dateAdapter.createDate(this._dateAdapter.getYear(this.viewMonth()), this._dateAdapter.getMonth(this.viewMonth()), 1);
      return (DAYS_PER_WEEK + this._dateAdapter.getDayOfWeek(firstOfMonth) - this._dateAdapter.getFirstDayOfWeek()) % DAYS_PER_WEEK;
    },
    ...ngDevMode ? [{ debugName: "_firstWeekOffset" }] : (
      /* istanbul ignore next */
      []
    )
  );
  prevMonthNumDays = computed(
    () => this._dateAdapter.getNumDaysInMonth(this._dateAdapter.addCalendarMonths(this.viewMonth(), -1)),
    ...ngDevMode ? [{ debugName: "prevMonthNumDays" }] : (
      /* istanbul ignore next */
      []
    )
  );
  daysFromPrevMonth = computed(
    () => {
      const days = [];
      for (let i = this._firstWeekOffset() - 1; i >= 0; i--) {
        days.push(this.prevMonthNumDays() - i);
      }
      return days;
    },
    ...ngDevMode ? [{ debugName: "daysFromPrevMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Calculate the trailing empty days from the next month reactively to complete the final calendar grid week row.
  daysInNextMonth = computed(
    () => {
      const activeWeeks = this.weeks();
      const lastWeekLength = activeWeeks[activeWeeks.length - 1]?.length || 0;
      const trailingCount = lastWeekLength > 0 ? 7 - lastWeekLength : 0;
      const days = [];
      for (let i = 1; i <= trailingCount; i++) {
        days.push(i);
      }
      return days;
    },
    ...ngDevMode ? [{ debugName: "daysInNextMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Shift the weekday names array reactively to align with the localized starting day of the week.
  weekdays = computed(
    () => {
      const firstDayOfWeek = this._dateAdapter.getFirstDayOfWeek();
      const narrowWeekdays = this._dateAdapter.getDayOfWeekNames("narrow");
      const longWeekdays = this._dateAdapter.getDayOfWeekNames("long");
      const weekdays = longWeekdays.map((long, i) => {
        return { long, narrow: narrowWeekdays[i] };
      });
      return weekdays.slice(firstDayOfWeek).concat(weekdays.slice(0, firstDayOfWeek));
    },
    ...ngDevMode ? [{ debugName: "weekdays" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Reconstruct the two-dimensional week-by-week calendar grid whenever the month or selection changes.
  weeks = computed(
    () => {
      this._activeDate();
      const viewMonth = this.viewMonth();
      const daysInMonth = this._dateAdapter.getNumDaysInMonth(viewMonth);
      const dateNames = this._dateAdapter.getDateNames();
      const weeks = [[]];
      for (let i = 0, cell = this._firstWeekOffset(); i < daysInMonth; i++, cell++) {
        if (cell == DAYS_PER_WEEK) {
          weeks.push([]);
          cell = 0;
        }
        const date = this._dateAdapter.createDate(this._dateAdapter.getYear(viewMonth), this._dateAdapter.getMonth(viewMonth), i + 1);
        const ariaLabel = this._dateAdapter.format(date, this._dateFormats.display.dateA11yLabel);
        weeks[weeks.length - 1].push({
          displayName: dateNames[i],
          ariaLabel,
          date,
          selected: this._dateAdapter.compareDate(date, this._activeDate()) === 0
        });
      }
      return weeks;
    },
    ...ngDevMode ? [{ debugName: "weeks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nextMonth() {
    this.viewMonth.set(this._dateAdapter.addCalendarMonths(this.viewMonth(), 1));
  }
  prevMonth() {
    this.viewMonth.set(this._dateAdapter.addCalendarMonths(this.viewMonth(), -1));
  }
  selectDate(cell, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const formatted = this._dateAdapter.format(cell.date, this._dateFormats.display.dateInput);
    this.selection.set(formatted);
    this._activeDate.set(cell.date);
    this.comboboxInput()?.nativeElement.focus();
    this.popupExpanded.set(false);
  }
  // Parse and reconcile dynamic input typing to calendar state
  onInputInput(value) {
    const parsedDate = this._dateAdapter.parse(value, this._dateFormats.display.dateInput);
    if (parsedDate && this._dateAdapter.isValid(parsedDate)) {
      this._activeDate.set(parsedDate);
      this.viewMonth.set(parsedDate);
    }
  }
  // Handle keyboard inputs on the trigger input field.
  onInputKeydown(event) {
    if (event.key === "Enter") {
      const value = this.selection();
      const parsedDate = this._dateAdapter.parse(value, this._dateFormats.display.dateInput);
      if (parsedDate && this._dateAdapter.isValid(parsedDate)) {
        this._activeDate.set(parsedDate);
        this.viewMonth.set(parsedDate);
        this.popupExpanded.set(false);
      }
    } else if (event.key === "ArrowDown" && this.popupExpanded()) {
      setTimeout(() => {
        const tableEl = this.gridTable()?.nativeElement;
        if (tableEl) {
          const tabbable = tableEl.querySelector('[tabindex="0"]');
          (tabbable || tableEl).focus();
        }
      });
    }
  }
  // Safe W3C calendar grid boundaries keys navigation checks
  onGridKeydown(event) {
    const arrowUp = event.key === "ArrowUp";
    const arrowDown = event.key === "ArrowDown";
    const arrowLeft = event.key === "ArrowLeft";
    const arrowRight = event.key === "ArrowRight";
    const pageUp = event.key === "PageUp";
    const pageDown = event.key === "PageDown";
    const homeKey = event.key === "Home";
    const endKey = event.key === "End";
    if (!arrowUp && !arrowDown && !arrowLeft && !arrowRight && !pageUp && !pageDown && !homeKey && !endKey) {
      return;
    }
    const targetEl = event.target;
    const dayAttr = targetEl.getAttribute("data-day");
    if (!dayAttr)
      return;
    const day = Number(dayAttr);
    const year = this._dateAdapter.getYear(this.viewMonth());
    const month = this._dateAdapter.getMonth(this.viewMonth());
    const viewMonthNumDays = this._dateAdapter.getNumDaysInMonth(this.viewMonth());
    const currentFocusedDate = this._dateAdapter.createDate(year, month, day);
    let targetDate = null;
    switch (event.key) {
      case "ArrowLeft":
        if (day === 1) {
          targetDate = this._dateAdapter.addCalendarDays(currentFocusedDate, -1);
        }
        break;
      case "ArrowRight":
        if (day === viewMonthNumDays) {
          targetDate = this._dateAdapter.addCalendarDays(currentFocusedDate, 1);
        }
        break;
      case "ArrowUp":
        if (day <= 7) {
          targetDate = this._dateAdapter.addCalendarDays(currentFocusedDate, -7);
        }
        break;
      case "ArrowDown":
        if (day > viewMonthNumDays - 7) {
          targetDate = this._dateAdapter.addCalendarDays(currentFocusedDate, 7);
        }
        break;
      case "PageUp":
        targetDate = this._dateAdapter.addCalendarMonths(currentFocusedDate, event.ctrlKey ? -12 : -1);
        break;
      case "PageDown":
        targetDate = this._dateAdapter.addCalendarMonths(currentFocusedDate, event.ctrlKey ? 12 : 1);
        break;
      case "Home":
        targetDate = this._dateAdapter.createDate(year, month, 1);
        break;
      case "End":
        targetDate = this._dateAdapter.createDate(year, month, viewMonthNumDays);
        break;
    }
    if (targetDate) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.navigateToDate(targetDate);
    }
  }
  navigateToDate(targetDate) {
    const currentMonth = this._dateAdapter.getMonth(this.viewMonth());
    const currentYear = this._dateAdapter.getYear(this.viewMonth());
    const targetMonth = this._dateAdapter.getMonth(targetDate);
    const targetYear = this._dateAdapter.getYear(targetDate);
    const monthShift = currentMonth !== targetMonth || currentYear !== targetYear;
    if (monthShift) {
      this.gridTable()?.nativeElement.focus();
      const gridBehavior = this.grid()?._pattern.gridBehavior;
      if (gridBehavior) {
        gridBehavior.focusBehavior.activeCell.set(void 0);
        gridBehavior.focusBehavior.activeCoords.set({ row: -1, col: -1 });
      }
      this.focusTargetDate.set(targetDate);
      this.viewMonth.set(targetDate);
    } else {
      this.focusTargetDate.set(targetDate);
    }
  }
  handleWidgetKeydown(event) {
    if (event.key === "Escape") {
      this.comboboxInput()?.nativeElement.focus();
      this.popupExpanded.set(false);
      event.preventDefault();
      event.stopPropagation();
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root", 3, "theme", "basic-retro"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._dayButtons, GridCellWidget, 5)(ctx.grid, Grid, 5)(ctx.gridTable, _c0, 5)(ctx.comboboxInput, _c1, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(4);
    }
  }, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()])], decls: 12, vars: 6, consts: [["origin", ""], ["comboboxInput", "", "combobox", "ngCombobox"], ["gridTable", "", "grid", "ngGrid"], [1, "example-combobox-container", "no-active-outline"], [1, "example-combobox-input-container"], [1, "material-symbols-outlined", "example-icon", "example-search-icon"], ["ngCombobox", "", "placeholder", "Pick a date...", "aria-describedby", "date-format-hint", 1, "example-combobox-input", 3, "valueChange", "input", "expandedChange", "keydown", "click", "value", "expanded"], [3, "overlayOutsideClick", "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], ["id", "date-format-hint", 1, "example-combobox-hint"], ["ngComboboxPopup", "", "popupType", "dialog", 3, "combobox"], [1, "example-popover"], ["ngComboboxWidget", "", "cdkTrapFocus", "", 1, "example-datepicker-popup", 3, "keydown", "cdkTrapFocusAutoCapture"], ["aria-live", "polite", 1, "cdk-visually-hidden"], [1, "example-datepicker-header"], ["type", "button", "aria-label", "Previous Month", 1, "example-datepicker-nav-button", 3, "click"], [1, "material-symbols-outlined"], [1, "example-datepicker-title"], ["type", "button", "aria-label", "Next Month", 1, "example-datepicker-nav-button", 3, "click"], ["tabindex", "-1", "ngGrid", "", "colWrap", "continuous", "rowWrap", "nowrap", "selectionMode", "explicit", 1, "example-datepicker-grid", 3, "keydown", "enableSelection"], ["role", "columnheader", "scope", "col", 1, "example-datepicker-cell", "example-datepicker-weekday"], ["ngGridRow", ""], ["ngGridCell", "", 1, "example-datepicker-cell", 3, "selected"], ["ngGridCell", "", "aria-hidden", "true", 1, "example-datepicker-cell", "example-datepicker-empty", 3, "disabled", "tabindex"], ["ngGridCellWidget", "", "type", "button", 1, "example-datepicker-day-button", 3, "click", "keydown.enter", "keydown.space"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div")(1, "div", 3)(2, "div", 4, 0)(4, "span", 5);
      \u0275\u0275text(5, "calendar_month");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "input", 6, 1);
      \u0275\u0275twoWayListener("valueChange", function App_Template_input_valueChange_6_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selection, $event) || (ctx.selection = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("input", function App_Template_input_input_6_listener() {
        \u0275\u0275restoreView(_r1);
        const comboboxInput_r2 = \u0275\u0275reference(7);
        return \u0275\u0275resetView(ctx.onInputInput(comboboxInput_r2.value));
      });
      \u0275\u0275twoWayListener("expandedChange", function App_Template_input_expandedChange_6_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("keydown", function App_Template_input_keydown_6_listener($event) {
        return ctx.onInputKeydown($event);
      })("click", function App_Template_input_click_6_listener() {
        return ctx.popupExpanded.set(true);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, App_ng_template_9_Template, 1, 1, "ng-template", 7);
      \u0275\u0275listener("overlayOutsideClick", function App_Template_ng_template_overlayOutsideClick_9_listener() {
        return ctx.popupExpanded.set(false);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 8);
      \u0275\u0275text(11, "Format: MM/DD/YYYY");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const origin_r14 = \u0275\u0275reference(3);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("value", ctx.selection)("expanded", ctx.popupExpanded);
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(4, _c2, origin_r14))("cdkConnectedOverlayOpen", ctx.popupExpanded());
    }
  }, dependencies: [
    Grid,
    GridRow,
    GridCell,
    GridCellWidget,
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    OverlayModule,
    CdkConnectedOverlay,
    A11yModule,
    CdkTrapFocus
  ], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  font-size: 0.6rem;\n  --%NS%border-color: var(--%NS%tertiary-contrast, #000000);\n  --%NS%retro-button-color: var(--%NS%septenary-contrast, #ffffff);\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #ffffff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%border-color),\n    0px 4px 0px 0px var(--%NS%border-color),\n    -4px 0px 0px 0px var(--%NS%border-color),\n    0px -4px 0px 0px var(--%NS%border-color);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%border-color),\n    0px 4px 0px 0px var(--%NS%border-color),\n    -4px 0px 0px 0px var(--%NS%border-color),\n    0px -4px 0px 0px var(--%NS%border-color);\n}\n.example-combobox-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 16rem;\n  display: flex;\n  flex-direction: column;\n  border: 4px solid var(--%NS%border-color);\n  border-radius: 0;\n  background-color: var(--%NS%retro-button-color);\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n.example-combobox-input-container[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.example-icon[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 24px;\n  color: var(--%NS%border-color);\n  -webkit-user-select: none;\n  -moz-user-select: none;\n  user-select: none;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.example-search-icon[_ngcontent-%COMP%] {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.example-combobox-input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.6rem;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  word-spacing: -4px;\n  padding: 0.75rem 1rem 0.75rem 2.5rem;\n  background-color: transparent;\n  color: var(--%NS%primary-contrast, #000000);\n}\n.example-combobox-container[_ngcontent-%COMP%]:focus-within {\n  outline: 3px solid var(--%NS%vivid-pink, #ff007f);\n}\n.example-popover[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  border: 4px solid var(--%NS%border-color);\n  background-color: var(--%NS%septenary-contrast, #ffffff);\n  box-shadow: 8px 8px 0px var(--%NS%border-color);\n}\n.example-datepicker-popup[_ngcontent-%COMP%] {\n  padding: 12px;\n  width: 320px;\n  max-height: none;\n  overflow: visible;\n  background-color: transparent;\n  border: none;\n  box-shadow: none;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n}\n.example-datepicker-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 8px;\n  border-bottom: 3px double var(--%NS%border-color);\n  margin-bottom: 12px;\n}\n.example-datepicker-title[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 0.6rem;\n  color: var(--%NS%border-color);\n}\n.example-datepicker-nav-button[_ngcontent-%COMP%] {\n  background-color: var(--%NS%retro-button-color);\n  border: 2px solid var(--%NS%border-color);\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--%NS%border-color);\n  font-weight: bold;\n  box-shadow: 2px 2px 0px var(--%NS%border-color);\n}\n.example-datepicker-nav-button[_ngcontent-%COMP%]:active {\n  transform: translate(2px, 2px);\n  box-shadow: none;\n}\n.example-datepicker-nav-button[_ngcontent-%COMP%]:focus {\n  outline: 2px dashed var(--%NS%vivid-pink, #ff007f);\n  outline-offset: 2px;\n}\n.example-datepicker-grid[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.example-datepicker-cell[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  text-align: center;\n  vertical-align: middle;\n  padding: 0;\n}\n.example-datepicker-weekday[_ngcontent-%COMP%] {\n  font-size: 0.5rem;\n  font-weight: bold;\n  color: var(--%NS%border-color);\n  padding-bottom: 8px;\n}\n.example-datepicker-empty[_ngcontent-%COMP%] {\n  color: var(--%NS%senary-contrast, #aaaaaa);\n  font-size: 0.5rem;\n}\n.example-datepicker-day-button[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 2px solid transparent;\n  border-radius: 0;\n  background-color: transparent;\n  cursor: pointer;\n  font-size: 0.6rem;\n  font-weight: bold;\n  color: var(--%NS%border-color);\n}\n.example-datepicker-cell[_ngcontent-%COMP%]:hover   .example-datepicker-day-button[_ngcontent-%COMP%] {\n  background-color: var(--%NS%senary-contrast, #dddddd);\n  border-color: var(--%NS%border-color);\n}\n.example-datepicker-cell[_ngcontent-%COMP%]:focus-within {\n  outline: 3px solid var(--%NS%border-color);\n  outline-offset: -3px;\n}\n@media (forced-colors: active) {\n  .example-datepicker-cell[_ngcontent-%COMP%]:focus-within {\n    outline: 3px solid CanvasText;\n  }\n}\n.example-datepicker-day-button[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\nthead[_ngcontent-%COMP%] {\n  background-image: var( --%NS%orange-to-pink-vertical-gradient, linear-gradient(to bottom, #ffaa00, #ff007f) );\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.example-datepicker-cell[aria-selected=true][_ngcontent-%COMP%]   .example-datepicker-day-button[_ngcontent-%COMP%] {\n  background-color: var(--%NS%vivid-pink, #ff007f);\n  color: var(--%NS%page-background, #ffffff);\n}\n.example-combobox-hint[_ngcontent-%COMP%] {\n  font-size: 0.5rem;\n  font-weight: bold;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  color: var(--%NS%border-color);\n  margin-top: 6px;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: 'app-root:not([theme="basic-retro"])', providers: [provideNativeDateAdapter()], imports: [
      Grid,
      GridRow,
      GridCell,
      GridCellWidget,
      Combobox,
      ComboboxPopup,
      ComboboxWidget,
      OverlayModule,
      A11yModule
    ], template: `<!--
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 -->

<div>
  <div class="example-combobox-container no-active-outline">
    <div #origin class="example-combobox-input-container">
      <span class="material-symbols-outlined example-icon example-search-icon">calendar_month</span>
      <!-- Synchronize typing changes reactively with onInputInput -->
      <input
        #comboboxInput
        ngCombobox
        #combobox="ngCombobox"
        class="example-combobox-input"
        placeholder="Pick a date..."
        [(value)]="selection"
        (input)="onInputInput(comboboxInput.value)"
        [(expanded)]="popupExpanded"
        aria-describedby="date-format-hint"
        (keydown)="onInputKeydown($event)"
        (click)="popupExpanded.set(true)"
      />
    </div>

    <ng-template
      [cdkConnectedOverlay]="{origin, usePopover: 'inline', matchWidth: false}"
      [cdkConnectedOverlayOpen]="popupExpanded()"
      (overlayOutsideClick)="popupExpanded.set(false)"
    >
      <ng-template ngComboboxPopup [combobox]="combobox" popupType="dialog">
        <div class="example-popover">
          <!-- Silence CDK focus yanking to protect keyboard typing with [cdkTrapFocusAutoCapture]="false" -->
          <div
            ngComboboxWidget
            class="example-datepicker-popup"
            cdkTrapFocus
            [cdkTrapFocusAutoCapture]="false"
            (keydown)="handleWidgetKeydown($event)"
          >
            <!-- Visually hidden live region for screen reader announcements -->
            <div aria-live="polite" class="cdk-visually-hidden">
              {{ activeMonthAnnouncement() }}
            </div>

            <div class="example-datepicker-header">
              <button
                type="button"
                class="example-datepicker-nav-button"
                (click)="prevMonth()"
                aria-label="Previous Month"
              >
                <span class="material-symbols-outlined">chevron_left</span>
              </button>
              <div class="example-datepicker-title">{{ monthYearLabel() }}</div>
              <button
                type="button"
                class="example-datepicker-nav-button"
                (click)="nextMonth()"
                aria-label="Next Month"
              >
                <span class="material-symbols-outlined">chevron_right</span>
              </button>
            </div>

            <!-- Bind Arrow boundary checks to grid table -->
            <table
              #gridTable
              tabindex="-1"
              ngGrid
              #grid="ngGrid"
              class="example-datepicker-grid"
              colWrap="continuous"
              rowWrap="nowrap"
              [enableSelection]="true"
              selectionMode="explicit"
              (keydown)="onGridKeydown($event)"
            >
              <thead>
                <tr>
                  <!-- Dynamic weekday loop to prevent localization first-day-of-week shifting bug -->
                  @for (day of weekdays(); track day.long) {
                    <th
                      role="columnheader"
                      scope="col"
                      class="example-datepicker-cell example-datepicker-weekday"
                      [attr.abbr]="day.long"
                    >
                      {{ day.narrow }}
                    </th>
                  }
                </tr>
              </thead>

              <tbody>
                @for (week of weeks(); track $index) {
                  <tr ngGridRow>
                    @if ($first) {
                      @for (day of daysFromPrevMonth(); track $index) {
                        <td
                          class="example-datepicker-cell example-datepicker-empty"
                          ngGridCell
                          [disabled]="true"
                          aria-hidden="true"
                          [tabindex]="-1"
                        >
                          {{ day }}
                        </td>
                      }
                    }

                    @for (day of week; track $index) {
                      <td class="example-datepicker-cell" ngGridCell [selected]="day.selected">
                        <!-- Duplicate selected state inside day button to allow clear NVDA/VoiceOver announcements -->
                        <button
                          ngGridCellWidget
                          type="button"
                          class="example-datepicker-day-button"
                          [attr.data-day]="day.displayName"
                          [attr.data-focus-target]="isFocusTarget(day.date)"
                          [attr.aria-label]="day.ariaLabel + (day.selected ? ', Selected' : '')"
                          (click)="selectDate(day, $event)"
                          (keydown.enter)="selectDate(day, $event)"
                          (keydown.space)="selectDate(day, $event)"
                        >
                          {{ day.displayName }}
                        </button>
                      </td>
                    }

                    @if ($last && week.length < 7) {
                      @for (day of daysInNextMonth(); track $index) {
                        <td
                          class="example-datepicker-cell example-datepicker-empty"
                          ngGridCell
                          [disabled]="true"
                          aria-hidden="true"
                          [tabindex]="-1"
                        >
                          {{ day }}
                        </td>
                      }
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </ng-template>
    </ng-template>
  </div>
  <div id="date-format-hint" class="example-combobox-hint">Format: MM/DD/YYYY</div>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/combobox/src/datepicker/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  font-size: 0.6rem;\n  --border-color: var(--tertiary-contrast, #000000);\n  --retro-button-color: var(--septenary-contrast, #ffffff);\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #ffffff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--border-color),\n    0px 4px 0px 0px var(--border-color),\n    -4px 0px 0px 0px var(--border-color),\n    0px -4px 0px 0px var(--border-color);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--border-color),\n    0px 4px 0px 0px var(--border-color),\n    -4px 0px 0px 0px var(--border-color),\n    0px -4px 0px 0px var(--border-color);\n}\n.example-combobox-container {\n  position: relative;\n  width: 16rem;\n  display: flex;\n  flex-direction: column;\n  border: 4px solid var(--border-color);\n  border-radius: 0;\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-flat-shadow);\n}\n.example-combobox-input-container {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.example-icon {\n  width: 24px;\n  height: 24px;\n  font-size: 24px;\n  color: var(--border-color);\n  -webkit-user-select: none;\n  -moz-user-select: none;\n  user-select: none;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.example-search-icon {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.example-combobox-input {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.6rem;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  word-spacing: -4px;\n  padding: 0.75rem 1rem 0.75rem 2.5rem;\n  background-color: transparent;\n  color: var(--primary-contrast, #000000);\n}\n.example-combobox-container:focus-within {\n  outline: 3px solid var(--vivid-pink, #ff007f);\n}\n.example-popover {\n  margin: 0;\n  padding: 0;\n  border: 4px solid var(--border-color);\n  background-color: var(--septenary-contrast, #ffffff);\n  box-shadow: 8px 8px 0px var(--border-color);\n}\n.example-datepicker-popup {\n  padding: 12px;\n  width: 320px;\n  max-height: none;\n  overflow: visible;\n  background-color: transparent;\n  border: none;\n  box-shadow: none;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n}\n.example-datepicker-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 8px;\n  border-bottom: 3px double var(--border-color);\n  margin-bottom: 12px;\n}\n.example-datepicker-title {\n  font-weight: bold;\n  font-size: 0.6rem;\n  color: var(--border-color);\n}\n.example-datepicker-nav-button {\n  background-color: var(--retro-button-color);\n  border: 2px solid var(--border-color);\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--border-color);\n  font-weight: bold;\n  box-shadow: 2px 2px 0px var(--border-color);\n}\n.example-datepicker-nav-button:active {\n  transform: translate(2px, 2px);\n  box-shadow: none;\n}\n.example-datepicker-nav-button:focus {\n  outline: 2px dashed var(--vivid-pink, #ff007f);\n  outline-offset: 2px;\n}\n.example-datepicker-grid {\n  width: 100%;\n  border-collapse: collapse;\n}\n.example-datepicker-cell {\n  width: 40px;\n  height: 40px;\n  text-align: center;\n  vertical-align: middle;\n  padding: 0;\n}\n.example-datepicker-weekday {\n  font-size: 0.5rem;\n  font-weight: bold;\n  color: var(--border-color);\n  padding-bottom: 8px;\n}\n.example-datepicker-empty {\n  color: var(--senary-contrast, #aaaaaa);\n  font-size: 0.5rem;\n}\n.example-datepicker-day-button {\n  width: 32px;\n  height: 32px;\n  border: 2px solid transparent;\n  border-radius: 0;\n  background-color: transparent;\n  cursor: pointer;\n  font-size: 0.6rem;\n  font-weight: bold;\n  color: var(--border-color);\n}\n.example-datepicker-cell:hover .example-datepicker-day-button {\n  background-color: var(--senary-contrast, #dddddd);\n  border-color: var(--border-color);\n}\n.example-datepicker-cell:focus-within {\n  outline: 3px solid var(--border-color);\n  outline-offset: -3px;\n}\n@media (forced-colors: active) {\n  .example-datepicker-cell:focus-within {\n    outline: 3px solid CanvasText;\n  }\n}\n.example-datepicker-day-button:focus {\n  outline: none;\n}\nthead {\n  background-image: var( --orange-to-pink-vertical-gradient, linear-gradient(to bottom, #ffaa00, #ff007f) );\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.example-datepicker-cell[aria-selected=true] .example-datepicker-day-button {\n  background-color: var(--vivid-pink, #ff007f);\n  color: var(--page-background, #ffffff);\n}\n.example-combobox-hint {\n  font-size: 0.5rem;\n  font-weight: bold;\n  font-family:\n    "Press Start 2P",\n    Courier,\n    monospace;\n  color: var(--border-color);\n  margin-top: 6px;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { _dayButtons: [{ type: ViewChildren, args: [forwardRef(() => GridCellWidget), { isSignal: true }] }], grid: [{ type: ViewChild, args: [forwardRef(() => Grid), { isSignal: true }] }], gridTable: [{ type: ViewChild, args: ["gridTable", { isSignal: true }] }], comboboxInput: [{ type: ViewChild, args: ["comboboxInput", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/combobox/src/datepicker/retro/app/app.ts", lineNumber: 60 });
})();
export {
  App
};
//# debugId=ff5fab42-f71b-5360-bd61-05197fbe67c0
//# sourceMappingURL=chunk-ROYSQ5FD.js.map
