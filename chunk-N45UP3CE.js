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
import "./chunk-PS3SJ3WD.js";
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
  ViewChildren,
  computed,
  forwardRef,
  init_core,
  inject,
  setClassMetadata,
  signal,
  untracked2 as untracked,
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
  ɵɵpureFunction0,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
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

// src/content/examples/aria/grid/src/calendar/retro/app/app.ts
init_core();
init_core();
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item.long;
function App_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 6)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r1.long);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r1.narrow);
  }
}
function App_For_16_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r2);
  }
}
function App_For_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_For_16_Conditional_1_For_1_Template, 2, 1, "td", 11, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.daysFromPrevMonth());
  }
}
function App_For_16_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 12);
    \u0275\u0275twoWayListener("selectedChange", function App_For_16_For_3_Template_td_selectedChange_0_listener($event) {
      const day_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(day_r5.selected, $event) || (day_r5.selected = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(1, "button", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    \u0275\u0275twoWayProperty("selected", day_r5.selected);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", day_r5.ariaLabel)("data-day", day_r5.day);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r5.displayName, " ");
  }
}
function App_For_16_Conditional_4_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const $index_r6 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate($index_r6 + 1);
  }
}
function App_For_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, App_For_16_Conditional_4_For_1_Template, 2, 1, "td", 11, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const week_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0).constructor(7 - week_r7.length));
  }
}
function App_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 7);
    \u0275\u0275conditionalCreate(1, App_For_16_Conditional_1_Template, 2, 0);
    \u0275\u0275repeaterCreate(2, App_For_16_For_3_Template, 3, 4, "td", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(4, App_For_16_Conditional_4_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const week_r7 = ctx.$implicit;
    const \u0275$index_33_r8 = ctx.$index;
    const \u0275$count_33_r9 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_33_r8 === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(week_r7);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_33_r8 === \u0275$count_33_r9 - 1 && week_r7.length < 7 ? 4 : -1);
  }
}
var DAYS_PER_WEEK = 7;
var App = class _App {
  _dayButtons = viewChildren(
    GridCellWidget,
    ...ngDevMode ? [{ debugName: "_dayButtons" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _dateAdapter = inject(DateAdapter, { optional: true });
  _dateFormats = inject(MAT_DATE_FORMATS, { optional: true });
  _firstWeekOffset = computed(
    () => {
      const firstDayOfMonth = this._dateAdapter.createDate(this._dateAdapter.getYear(this.viewMonth()), this._dateAdapter.getMonth(this.viewMonth()), 1);
      return (DAYS_PER_WEEK + this._dateAdapter.getDayOfWeek(firstDayOfMonth) - this._dateAdapter.getFirstDayOfWeek()) % DAYS_PER_WEEK;
    },
    ...ngDevMode ? [{ debugName: "_firstWeekOffset" }] : (
      /* istanbul ignore next */
      []
    )
  );
  monthYearLabel = computed(
    () => this._dateAdapter.format(this.viewMonth(), this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),
    ...ngDevMode ? [{ debugName: "monthYearLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  daysFromPrevMonth = computed(
    () => {
      const prevMonthNumDays = this._dateAdapter.getNumDaysInMonth(this._dateAdapter.addCalendarMonths(this.viewMonth(), -1));
      const days = [];
      for (let i = this._firstWeekOffset() - 1; i >= 0; i--) {
        days.push(prevMonthNumDays - i);
      }
      return days;
    },
    ...ngDevMode ? [{ debugName: "daysFromPrevMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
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
  /** The current selected date. */
  selectedDate = signal(
    this._dateAdapter.today(),
    ...ngDevMode ? [{ debugName: "selectedDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The current display month. */
  viewMonth = signal(
    this.selectedDate(),
    ...ngDevMode ? [{ debugName: "viewMonth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Calendar day cells. */
  calendar = computed(
    () => {
      const month = this.viewMonth();
      const daysInMonth = this._dateAdapter.getNumDaysInMonth(month);
      const dateNames = this._dateAdapter.getDateNames();
      const calendar = [[]];
      for (let i = 0, cell = this._firstWeekOffset(); i < daysInMonth; i++, cell++) {
        if (cell == DAYS_PER_WEEK) {
          calendar.push([]);
          cell = 0;
        }
        const date = this._dateAdapter.createDate(this._dateAdapter.getYear(month), this._dateAdapter.getMonth(month), i + 1);
        const ariaLabel = this._dateAdapter.format(date, this._dateFormats.display.dateA11yLabel);
        calendar[calendar.length - 1].push({
          displayName: dateNames[i],
          ariaLabel,
          date,
          selected: signal(this._dateAdapter.compareDate(date, untracked(() => this.selectedDate())) === 0),
          day: i + 1
        });
      }
      return calendar;
    },
    ...ngDevMode ? [{ debugName: "calendar" }] : (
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
  scrollDown() {
    this.nextMonth();
    setTimeout(() => this._dayButtons()[0]?.element.focus());
  }
  scrollUp() {
    this.prevMonth();
    setTimeout(() => this._dayButtons()[this._dayButtons().length - 1]?.element.focus());
  }
  onKeyDown(event) {
    const day = Number(event.target.getAttribute("data-day"));
    if (!day)
      return;
    const viewMonthNumDays = this._dateAdapter.getNumDaysInMonth(this.viewMonth());
    if (day > 7 && day <= viewMonthNumDays - 7)
      return;
    const arrowLeft = event.key === "ArrowLeft";
    const arrowRight = event.key === "ArrowRight";
    const arrowUp = event.key === "ArrowUp";
    const arrowDown = event.key === "ArrowDown";
    if (day === 1 && arrowLeft || day <= 7 && arrowUp) {
      this.scrollUp();
    }
    if (day === viewMonthNumDays && arrowRight || day > viewMonthNumDays - 7 && arrowDown) {
      this.scrollDown();
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._dayButtons, GridCellWidget, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, features: [\u0275\u0275ProvidersFeature([provideNativeDateAdapter()])], decls: 17, vars: 3, consts: [[1, "calendar", "retro-calendar"], [1, "calendar-header"], ["aria-label", "previous month", 1, "month-control", 3, "click"], ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined"], ["aria-label", "next month", 1, "month-control", 3, "click"], ["ngGrid", "", "colWrap", "continuous", "rowWrap", "nowrap", "selectionMode", "explicit", 3, "keydown", "enableSelection", "softDisabled"], ["scope", "col"], ["ngGridRow", ""], [1, "visually-hidden"], ["aria-hidden", "true"], ["ngGridCell", "", 3, "selected"], ["ngGridCell", "", "disabled", ""], ["ngGridCell", "", 3, "selectedChange", "selected"], ["ngGridCellWidget", ""]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function App_Template_button_click_2_listener() {
        return ctx.prevMonth();
      });
      \u0275\u0275elementStart(3, "span", 3);
      \u0275\u0275text(4, "chevron_left");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "h3");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275listener("click", function App_Template_button_click_7_listener() {
        return ctx.nextMonth();
      });
      \u0275\u0275elementStart(8, "span", 3);
      \u0275\u0275text(9, "chevron_right");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "table", 5);
      \u0275\u0275listener("keydown", function App_Template_table_keydown_10_listener($event) {
        return ctx.onKeyDown($event);
      });
      \u0275\u0275elementStart(11, "thead")(12, "tr");
      \u0275\u0275repeaterCreate(13, App_For_14_Template, 5, 2, "th", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275repeaterCreate(15, App_For_16_Template, 5, 2, "tr", 7, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.monthYearLabel());
      \u0275\u0275advance(4);
      \u0275\u0275property("enableSelection", true)("softDisabled", false);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.weekdays());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.calendar());
    }
  }, dependencies: [Grid, GridRow, GridCell, GridCellWidget], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: color-mix(in srgb, var(--%NS%always-pink) 90%, var(--%NS%page-background));\n  --%NS%retro-button-text-color: color-mix(in srgb, var(--%NS%always-pink) 10%, white);\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n.calendar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  background-color: var(--%NS%septenary-contrast);\n  padding: 0.5rem;\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n.calendar-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-block-end: 0.5rem;\n}\n.calendar-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n}\nbutton[_ngcontent-%COMP%] {\n  font-family: "Press Start 2P";\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\nbutton[_ngcontent-%COMP%]:hover, \nbutton[_ngcontent-%COMP%]:focus {\n  background-color: var(--%NS%senary-contrast);\n}\nbutton[_ngcontent-%COMP%]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed color-mix(in srgb, var(--%NS%hot-pink) 90%, transparent);\n}\n.visually-hidden[_ngcontent-%COMP%] {\n  clip: rect(1px, 1px, 1px, 1px);\n  height: 1px;\n  width: 1px;\n  overflow: hidden;\n  position: absolute;\n  white-space: nowrap;\n}\n.month-control[_ngcontent-%COMP%] {\n  width: 45px;\n  height: 45px;\n  cursor: pointer;\n}\n[ngGrid][_ngcontent-%COMP%] {\n  display: table;\n  border-spacing: 0;\n}\n[ngGridCell][_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  text-align: center;\n  vertical-align: middle;\n}\n[ngGridCell][aria-selected=true][_ngcontent-%COMP%]    > button[ngGridCellWidget][_ngcontent-%COMP%] {\n  background-color: var(--%NS%retro-button-color);\n  color: var(--%NS%retro-button-text-color);\n  box-shadow: var(--%NS%retro-clickable-shadow);\n}\n[ngGridCell][aria-disabled=true][_ngcontent-%COMP%] {\n  color: var(--%NS%senary-contrast);\n}\nthead[_ngcontent-%COMP%] {\n  background-image: var(--%NS%orange-to-pink-vertical-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\nbutton[ngGridCellWidget][_ngcontent-%COMP%] {\n  width: 45px;\n  height: 45px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", providers: [provideNativeDateAdapter()], imports: [Grid, GridRow, GridCell, GridCellWidget], template: '<div class="calendar retro-calendar">\n  <div class="calendar-header">\n    <button class="month-control" aria-label="previous month" (click)="prevMonth()">\n      <span aria-hidden="true" class="material-symbols-outlined" translate="no">chevron_left</span>\n    </button>\n    <h3>{{ monthYearLabel() }}</h3>\n    <button class="month-control" aria-label="next month" (click)="nextMonth()">\n      <span aria-hidden="true" class="material-symbols-outlined" translate="no">chevron_right</span>\n    </button>\n  </div>\n\n  <table\n    ngGrid\n    colWrap="continuous"\n    rowWrap="nowrap"\n    [enableSelection]="true"\n    [softDisabled]="false"\n    selectionMode="explicit"\n    (keydown)="onKeyDown($event)"\n  >\n    <thead>\n      <tr>\n        @for (day of weekdays(); track day.long) {\n          <th scope="col">\n            <span class="visually-hidden">{{ day.long }}</span>\n            <span aria-hidden="true">{{ day.narrow }}</span>\n          </th>\n        }\n      </tr>\n    </thead>\n\n    @for (week of calendar(); track week) {\n      <tr ngGridRow>\n        @if ($first) {\n          @for (day of daysFromPrevMonth(); track day) {\n            <td ngGridCell disabled>{{ day }}</td>\n          }\n        }\n\n        @for (day of week; track day) {\n          <td ngGridCell [(selected)]="day.selected">\n            <button ngGridCellWidget [attr.aria-label]="day.ariaLabel" [attr.data-day]="day.day">\n              {{ day.displayName }}\n            </button>\n          </td>\n        }\n\n        @if ($last && week.length < 7) {\n          @for (day of [].constructor(7 - week.length); track $index) {\n            <td ngGridCell disabled>{{ $index + 1 }}</td>\n          }\n        }\n      </tr>\n    }\n  </table>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/grid/src/calendar/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--always-pink) 90%, var(--page-background));\n  --retro-button-text-color: color-mix(in srgb, var(--always-pink) 10%, white);\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.calendar {\n  display: flex;\n  flex-direction: column;\n  background-color: var(--septenary-contrast);\n  padding: 0.5rem;\n  box-shadow: var(--retro-flat-shadow);\n}\n.calendar-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-block-end: 0.5rem;\n}\n.calendar-header h3 {\n  margin: 0;\n  font-size: 1.2rem;\n}\nbutton {\n  font-family: "Press Start 2P";\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\nbutton:hover,\nbutton:focus {\n  background-color: var(--senary-contrast);\n}\nbutton:focus {\n  outline-offset: 4px;\n  outline: 4px dashed color-mix(in srgb, var(--hot-pink) 90%, transparent);\n}\n.visually-hidden {\n  clip: rect(1px, 1px, 1px, 1px);\n  height: 1px;\n  width: 1px;\n  overflow: hidden;\n  position: absolute;\n  white-space: nowrap;\n}\n.month-control {\n  width: 45px;\n  height: 45px;\n  cursor: pointer;\n}\n[ngGrid] {\n  display: table;\n  border-spacing: 0;\n}\n[ngGridCell] {\n  width: 50px;\n  height: 50px;\n  text-align: center;\n  vertical-align: middle;\n}\n[ngGridCell][aria-selected=true] > button[ngGridCellWidget] {\n  background-color: var(--retro-button-color);\n  color: var(--retro-button-text-color);\n  box-shadow: var(--retro-clickable-shadow);\n}\n[ngGridCell][aria-disabled=true] {\n  color: var(--senary-contrast);\n}\nthead {\n  background-image: var(--orange-to-pink-vertical-gradient);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\nbutton[ngGridCellWidget] {\n  width: 45px;\n  height: 45px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, { _dayButtons: [{ type: ViewChildren, args: [forwardRef(() => GridCellWidget), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/grid/src/calendar/retro/app/app.ts", lineNumber: 36 });
})();
export {
  App
};
//# debugId=f8089fa5-b0c9-5e9e-b6cc-da4aafabb217
//# sourceMappingURL=chunk-N45UP3CE.js.map
