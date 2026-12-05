import {
  Menu,
  MenuBar,
  MenuContent,
  MenuItem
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
import {
  Dir
} from "./chunk-OQQAJVND.js";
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
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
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

// src/content/examples/aria/menubar/src/rtl/retro/app/app.ts
init_core();
init_core();
var _c0 = ["fileMenu"];
var _c1 = ["shareMenu"];
var _c2 = ["editMenu"];
var _c3 = ["viewMenu"];
var _c4 = ["insertMenu"];
var _c5 = ["imageMenu"];
var _c6 = ["chartMenu"];
var _c7 = ["formatMenu"];
var _c8 = ["textMenu"];
var _c9 = ["sizeMenu"];
var _c10 = ["paragraphMenu"];
var _c11 = ["alignMenu"];
var _c12 = (a0) => ({ origin: a0, usePopover: "inline" });
var _c13 = () => ({ originX: "start", originY: "bottom", overlayX: "start", overlayY: "top", offsetY: 4 });
var _c14 = (a0) => [a0];
var _c15 = (a0) => ({ originX: "end", originY: "top", overlayY: "top", overlayX: "start", offsetX: a0 });
function App_ng_template_5_ng_template_2_ng_template_28_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 34);
    \u0275\u0275text(2, "person_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Share with others");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 47)(6, "span", 34);
    \u0275\u0275text(7, "public");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 35);
    \u0275\u0275text(9, "Publish to web");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_5_ng_template_2_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 7);
    \u0275\u0275template(2, App_ng_template_5_ng_template_2_ng_template_28_ng_template_2_Template, 10, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_5_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "span", 34);
    \u0275\u0275text(2, "article");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "New");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 36);
    \u0275\u0275text(6, "\u2318N");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 37)(8, "span", 34);
    \u0275\u0275text(9, "folder");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 35);
    \u0275\u0275text(11, "Open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 36);
    \u0275\u0275text(13, "\u2318O");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 38)(15, "span", 34);
    \u0275\u0275text(16, "file_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 35);
    \u0275\u0275text(18, "Make a copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(19, "div", 39);
    \u0275\u0275elementStart(20, "div", 40, 6)(22, "span", 34);
    \u0275\u0275text(23, "person_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 35);
    \u0275\u0275text(25, "Share");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 41);
    \u0275\u0275text(27, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(28, App_ng_template_5_ng_template_2_ng_template_28_Template, 3, 0, "ng-template", 26);
    \u0275\u0275elementStart(29, "div", 42)(30, "span", 34);
    \u0275\u0275text(31, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 35);
    \u0275\u0275text(33, "Download");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 43)(35, "span", 34);
    \u0275\u0275text(36, "print");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 35);
    \u0275\u0275text(38, "Print");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(39, "div", 39);
    \u0275\u0275elementStart(40, "div", 44)(41, "span", 34);
    \u0275\u0275text(42, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 35);
    \u0275\u0275text(44, "Rename");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 45)(46, "span", 34);
    \u0275\u0275text(47, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 35);
    \u0275\u0275text(49, "Move to trash");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const shareEl_r1 = \u0275\u0275reference(21);
    const ctx_r1 = \u0275\u0275nextContext(2);
    const fileItem_r3 = \u0275\u0275reference(3);
    \u0275\u0275advance(20);
    \u0275\u0275property("submenu", ctx_r1.shareMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!fileItem_r3.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(5, _c12, shareEl_r1))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(9, _c14, \u0275\u0275pureFunction1(7, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
  }
}
function App_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 5);
    \u0275\u0275template(2, App_ng_template_5_ng_template_2_Template, 50, 11, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_10_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "span", 34);
    \u0275\u0275text(2, "undo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Undo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 36);
    \u0275\u0275text(6, "\u2318Z");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 49)(8, "span", 34);
    \u0275\u0275text(9, "redo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 35);
    \u0275\u0275text(11, "Redo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 36);
    \u0275\u0275text(13, "\u2318Y");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(14, "div", 39);
    \u0275\u0275elementStart(15, "div", 50)(16, "span", 34);
    \u0275\u0275text(17, "content_cut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 35);
    \u0275\u0275text(19, "Cut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 36);
    \u0275\u0275text(21, "\u2318X");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 51)(23, "span", 34);
    \u0275\u0275text(24, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 35);
    \u0275\u0275text(26, "Copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 36);
    \u0275\u0275text(28, "\u2318C");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 52)(30, "span", 34);
    \u0275\u0275text(31, "content_paste");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 35);
    \u0275\u0275text(33, "Paste");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 36);
    \u0275\u0275text(35, "\u2318V");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(36, "div", 39);
    \u0275\u0275elementStart(37, "div", 53)(38, "span", 34);
    \u0275\u0275text(39, "find_replace");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 35);
    \u0275\u0275text(41, "Find and replace");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 36);
    \u0275\u0275text(43, "\u21E7\u2318H");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 8);
    \u0275\u0275template(2, App_ng_template_10_ng_template_2_Template, 44, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_15_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "span", 34);
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Show print layout");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 55)(6, "span", 34);
    \u0275\u0275text(7, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 35);
    \u0275\u0275text(9, "Show ruler");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "div", 39);
    \u0275\u0275elementStart(11, "div", 56)(12, "span", 35);
    \u0275\u0275text(13, "Zoom in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 36);
    \u0275\u0275text(15, "\u2318+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 57)(17, "span", 35);
    \u0275\u0275text(18, "Zoom out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 36);
    \u0275\u0275text(20, "\u2318-");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(21, "div", 39);
    \u0275\u0275elementStart(22, "div", 58)(23, "span", 35);
    \u0275\u0275text(24, "Full screen");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", true);
  }
}
function App_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 9);
    \u0275\u0275template(2, App_ng_template_15_ng_template_2_Template, 25, 2, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_20_ng_template_2_ng_template_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "span", 34);
    \u0275\u0275text(2, "upload");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Upload from computer");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 64)(6, "span", 34);
    \u0275\u0275text(7, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 35);
    \u0275\u0275text(9, "Search the web");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 65)(11, "span", 34);
    \u0275\u0275text(12, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 35);
    \u0275\u0275text(14, "By URL");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_20_ng_template_2_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 13);
    \u0275\u0275template(2, App_ng_template_20_ng_template_2_ng_template_8_ng_template_2_Template, 15, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_20_ng_template_2_ng_template_22_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 34);
    \u0275\u0275text(2, "bar_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Bar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 67)(6, "span", 34);
    \u0275\u0275text(7, "insert_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 35);
    \u0275\u0275text(9, "Column");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 68)(11, "span", 34);
    \u0275\u0275text(12, "show_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 35);
    \u0275\u0275text(14, "Line");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 69)(16, "span", 34);
    \u0275\u0275text(17, "pie_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 35);
    \u0275\u0275text(19, "Pie");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_20_ng_template_2_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 14);
    \u0275\u0275template(2, App_ng_template_20_ng_template_2_ng_template_22_ng_template_2_Template, 20, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_20_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59, 11)(2, "span", 34);
    \u0275\u0275text(3, "image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 35);
    \u0275\u0275text(5, "Image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 41);
    \u0275\u0275text(7, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, App_ng_template_20_ng_template_2_ng_template_8_Template, 3, 0, "ng-template", 26);
    \u0275\u0275elementStart(9, "div", 60)(10, "span", 34);
    \u0275\u0275text(11, "table_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 35);
    \u0275\u0275text(13, "Table");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 61, 12)(16, "span", 34);
    \u0275\u0275text(17, "insert_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 35);
    \u0275\u0275text(19, "Chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 41);
    \u0275\u0275text(21, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, App_ng_template_20_ng_template_2_ng_template_22_Template, 3, 0, "ng-template", 26);
    \u0275\u0275elementStart(23, "div", 62)(24, "span", 34);
    \u0275\u0275text(25, "horizontal_rule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 35);
    \u0275\u0275text(27, "Horizontal line");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const imageEl_r4 = \u0275\u0275reference(1);
    const chartEl_r5 = \u0275\u0275reference(15);
    const ctx_r1 = \u0275\u0275nextContext(2);
    const insertItem_r6 = \u0275\u0275reference(18);
    \u0275\u0275property("submenu", ctx_r1.imageMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!insertItem_r6.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(10, _c12, imageEl_r4))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(14, _c14, \u0275\u0275pureFunction1(12, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("submenu", ctx_r1.chartMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!insertItem_r6.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(16, _c12, chartEl_r5))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(20, _c14, \u0275\u0275pureFunction1(18, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
  }
}
function App_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 10);
    \u0275\u0275template(2, App_ng_template_20_ng_template_2_Template, 28, 22, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_ng_template_35_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "span", 35);
    \u0275\u0275text(2, "Increase font size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 36);
    \u0275\u0275text(4, "\u21E7\u2318.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 79)(6, "span", 35);
    \u0275\u0275text(7, "Decrease font size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 36);
    \u0275\u0275text(9, "\u21E7\u2318,");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 21);
    \u0275\u0275template(2, App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_ng_template_35_ng_template_2_Template, 10, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "span", 34);
    \u0275\u0275text(2, "format_bold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Bold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 36);
    \u0275\u0275text(6, "\u2318B");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 74)(8, "span", 34);
    \u0275\u0275text(9, "format_italic");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 35);
    \u0275\u0275text(11, "Italic");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 36);
    \u0275\u0275text(13, "\u2318I");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 75)(15, "span", 34);
    \u0275\u0275text(16, "format_underlined");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 35);
    \u0275\u0275text(18, "Underline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 36);
    \u0275\u0275text(20, "\u2318U");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 76)(22, "span", 34);
    \u0275\u0275text(23, "strikethrough_s");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 35);
    \u0275\u0275text(25, "Strikethrough");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 36);
    \u0275\u0275text(27, "\u21E7\u2318X");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(28, "div", 39);
    \u0275\u0275elementStart(29, "div", 77, 20)(31, "span", 35);
    \u0275\u0275text(32, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 41);
    \u0275\u0275text(34, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(35, App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_ng_template_35_Template, 3, 0, "ng-template", 26);
  }
  if (rf & 2) {
    const sizeEl_r7 = \u0275\u0275reference(30);
    \u0275\u0275nextContext(2);
    const textItem_r8 = \u0275\u0275reference(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(29);
    \u0275\u0275property("submenu", ctx_r1.sizeMenu());
    \u0275\u0275advance(6);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!textItem_r8.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(5, _c12, sizeEl_r7))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(9, _c14, \u0275\u0275pureFunction1(7, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
  }
}
function App_ng_template_25_ng_template_2_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 19);
    \u0275\u0275template(2, App_ng_template_25_ng_template_2_ng_template_9_ng_template_2_Template, 36, 11, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_ng_template_18_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275text(1, "Normal text");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 81);
    \u0275\u0275text(3, "Heading 1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 82);
    \u0275\u0275text(5, "Heading 2");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 22);
    \u0275\u0275template(2, App_ng_template_25_ng_template_2_ng_template_18_ng_template_2_Template, 6, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_ng_template_27_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83)(1, "span", 34);
    \u0275\u0275text(2, "format_align_left");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4, "Align left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 84)(6, "span", 34);
    \u0275\u0275text(7, "format_align_center");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 35);
    \u0275\u0275text(9, "Align center");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 85)(11, "span", 34);
    \u0275\u0275text(12, "format_align_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 35);
    \u0275\u0275text(14, "Align right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 86)(16, "span", 34);
    \u0275\u0275text(17, "format_align_justify");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 35);
    \u0275\u0275text(19, "Justify");
    \u0275\u0275elementEnd()();
  }
}
function App_ng_template_25_ng_template_2_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 23);
    \u0275\u0275template(2, App_ng_template_25_ng_template_2_ng_template_27_ng_template_2_Template, 20, 0, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_25_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70, 16)(3, "span", 34);
    \u0275\u0275text(4, "format_bold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 35);
    \u0275\u0275text(6, "Text");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 41);
    \u0275\u0275text(8, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, App_ng_template_25_ng_template_2_ng_template_9_Template, 3, 0, "ng-template", 26);
    \u0275\u0275elementStart(10, "div", 71, 17)(12, "span", 34);
    \u0275\u0275text(13, "format_align_justify");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 35);
    \u0275\u0275text(15, "Paragraph styles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 41);
    \u0275\u0275text(17, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, App_ng_template_25_ng_template_2_ng_template_18_Template, 3, 0, "ng-template", 26);
    \u0275\u0275elementStart(19, "div", 72, 18)(21, "span", 34);
    \u0275\u0275text(22, "format_indent_increase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 35);
    \u0275\u0275text(24, "Align & indent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 41);
    \u0275\u0275text(26, "arrow_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(27, App_ng_template_25_ng_template_2_ng_template_27_Template, 3, 0, "ng-template", 26);
  }
  if (rf & 2) {
    const textEl_r9 = \u0275\u0275reference(1);
    const paragraphEl_r10 = \u0275\u0275reference(11);
    const alignEl_r11 = \u0275\u0275reference(20);
    const ctx_r1 = \u0275\u0275nextContext(2);
    const formatItem_r12 = \u0275\u0275reference(23);
    \u0275\u0275property("submenu", ctx_r1.textMenu());
    \u0275\u0275advance(9);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!formatItem_r12.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(15, _c12, textEl_r9))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(19, _c14, \u0275\u0275pureFunction1(17, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
    \u0275\u0275advance();
    \u0275\u0275property("submenu", ctx_r1.paragraphMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!formatItem_r12.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(21, _c12, paragraphEl_r10))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(25, _c14, \u0275\u0275pureFunction1(23, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
    \u0275\u0275advance();
    \u0275\u0275property("submenu", ctx_r1.alignMenu());
    \u0275\u0275advance(8);
    \u0275\u0275property("cdkConnectedOverlayOpen", !!formatItem_r12.expanded())("cdkConnectedOverlay", \u0275\u0275pureFunction1(27, _c12, alignEl_r11))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(31, _c14, \u0275\u0275pureFunction1(29, _c15, -12)))("cdkConnectedOverlayDisableClose", true);
  }
}
function App_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31, 15);
    \u0275\u0275template(2, App_ng_template_25_ng_template_2_Template, 28, 33, "ng-template", 32);
    \u0275\u0275elementEnd();
  }
}
var App = class _App {
  fileMenu = viewChild(
    "fileMenu",
    ...ngDevMode ? [{ debugName: "fileMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shareMenu = viewChild(
    "shareMenu",
    ...ngDevMode ? [{ debugName: "shareMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editMenu = viewChild(
    "editMenu",
    ...ngDevMode ? [{ debugName: "editMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  viewMenu = viewChild(
    "viewMenu",
    ...ngDevMode ? [{ debugName: "viewMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  insertMenu = viewChild(
    "insertMenu",
    ...ngDevMode ? [{ debugName: "insertMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  imageMenu = viewChild(
    "imageMenu",
    ...ngDevMode ? [{ debugName: "imageMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  chartMenu = viewChild(
    "chartMenu",
    ...ngDevMode ? [{ debugName: "chartMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formatMenu = viewChild(
    "formatMenu",
    ...ngDevMode ? [{ debugName: "formatMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  textMenu = viewChild(
    "textMenu",
    ...ngDevMode ? [{ debugName: "textMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sizeMenu = viewChild(
    "sizeMenu",
    ...ngDevMode ? [{ debugName: "sizeMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paragraphMenu = viewChild(
    "paragraphMenu",
    ...ngDevMode ? [{ debugName: "paragraphMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  alignMenu = viewChild(
    "alignMenu",
    ...ngDevMode ? [{ debugName: "alignMenu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  rendered = signal(
    false,
    ...ngDevMode ? [{ debugName: "rendered" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onFocusIn() {
    this.rendered.set(true);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.fileMenu, _c0, 5)(ctx.shareMenu, _c1, 5)(ctx.editMenu, _c2, 5)(ctx.viewMenu, _c3, 5)(ctx.insertMenu, _c4, 5)(ctx.imageMenu, _c5, 5)(ctx.chartMenu, _c6, 5)(ctx.formatMenu, _c7, 5)(ctx.textMenu, _c8, 5)(ctx.sizeMenu, _c9, 5)(ctx.paragraphMenu, _c10, 5)(ctx.alignMenu, _c11, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(12);
    }
  }, decls: 26, vars: 50, consts: [["fileEl", "", "fileItem", "ngMenuItem"], ["editEl", "", "editItem", "ngMenuItem"], ["viewEl", "", "viewItem", "ngMenuItem"], ["insertEl", "", "insertItem", "ngMenuItem"], ["formatEl", "", "formatItem", "ngMenuItem"], ["fileMenu", "ngMenu"], ["shareEl", ""], ["shareMenu", "ngMenu"], ["editMenu", "ngMenu"], ["viewMenu", "ngMenu"], ["insertMenu", "ngMenu"], ["imageEl", ""], ["chartEl", ""], ["imageMenu", "ngMenu"], ["chartMenu", "ngMenu"], ["formatMenu", "ngMenu"], ["textEl", "", "textItem", "ngMenuItem"], ["paragraphEl", ""], ["alignEl", ""], ["textMenu", "ngMenu"], ["sizeEl", ""], ["sizeMenu", "ngMenu"], ["paragraphMenu", "ngMenu"], ["alignMenu", "ngMenu"], ["ngMenuBar", "", "dir", "rtl", 1, "retro-menubar", 3, "focusin"], ["ngMenuItem", "", "value", "File", 1, "menu-bar-item", 3, "submenu"], ["cdkAttachPopoverAsChild", "", 3, "cdkConnectedOverlayOpen", "cdkConnectedOverlay", "cdkConnectedOverlayPositions", "cdkConnectedOverlayDisableClose"], ["ngMenuItem", "", "value", "Edit", 1, "menu-bar-item", 3, "submenu"], ["ngMenuItem", "", "value", "View", 1, "menu-bar-item", 3, "submenu"], ["ngMenuItem", "", "value", "Insert", 1, "menu-bar-item", 3, "submenu"], ["ngMenuItem", "", "value", "Format", 1, "menu-bar-item", 3, "submenu"], ["ngMenu", ""], ["ngMenuContent", ""], ["ngMenuItem", "", "value", "New"], ["translate", "no", "aria-hidden", "true", 1, "icon", "material-symbols-outlined"], [1, "label"], [1, "shortcut"], ["ngMenuItem", "", "value", "Open"], ["ngMenuItem", "", "value", "Make a copy"], ["role", "separator", 1, "example-menu-item-separator"], ["ngMenuItem", "", "value", "Share", 3, "submenu"], ["translate", "no", "aria-hidden", "true", 1, "icon", "arrow", "material-symbols-outlined"], ["ngMenuItem", "", "value", "Download"], ["ngMenuItem", "", "value", "Print"], ["ngMenuItem", "", "value", "Rename"], ["ngMenuItem", "", "value", "Delete"], ["ngMenuItem", "", "value", "Share with others"], ["ngMenuItem", "", "value", "Publish to web"], ["ngMenuItem", "", "value", "Undo"], ["ngMenuItem", "", "value", "Redo"], ["ngMenuItem", "", "value", "Cut"], ["ngMenuItem", "", "value", "Copy"], ["ngMenuItem", "", "value", "Paste"], ["ngMenuItem", "", "value", "Find and replace"], ["ngMenuItem", "", "value", "Show print layout", 3, "disabled"], ["ngMenuItem", "", "value", "Show ruler", 3, "disabled"], ["ngMenuItem", "", "value", "Zoom in"], ["ngMenuItem", "", "value", "Zoom out"], ["ngMenuItem", "", "value", "Full screen"], ["ngMenuItem", "", "value", "Image", 3, "submenu"], ["ngMenuItem", "", "value", "Table"], ["ngMenuItem", "", "value", "Chart", 3, "submenu"], ["ngMenuItem", "", "value", "Horizontal line"], ["ngMenuItem", "", "value", "Upload from computer"], ["ngMenuItem", "", "value", "Search the web"], ["ngMenuItem", "", "value", "By URL"], ["ngMenuItem", "", "value", "Bar"], ["ngMenuItem", "", "value", "Column"], ["ngMenuItem", "", "value", "Line"], ["ngMenuItem", "", "value", "Pie"], ["ngMenuItem", "", "value", "Text", 3, "submenu"], ["ngMenuItem", "", "value", "Paragraph styles", 3, "submenu"], ["ngMenuItem", "", "value", "Align & indent", 3, "submenu"], ["ngMenuItem", "", "value", "Bold"], ["ngMenuItem", "", "value", "Italic"], ["ngMenuItem", "", "value", "Underline"], ["ngMenuItem", "", "value", "Strikethrough"], ["ngMenuItem", "", "value", "Size", 3, "submenu"], ["ngMenuItem", "", "value", "Increase font size"], ["ngMenuItem", "", "value", "Decrease font size"], ["ngMenuItem", "", "value", "Normal text"], ["ngMenuItem", "", "value", "Heading 1"], ["ngMenuItem", "", "value", "Heading 2"], ["ngMenuItem", "", "value", "Align left"], ["ngMenuItem", "", "value", "Align center"], ["ngMenuItem", "", "value", "Align right"], ["ngMenuItem", "", "value", "Justify"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 24);
      \u0275\u0275listener("focusin", function App_Template_div_focusin_0_listener() {
        return ctx.onFocusIn();
      });
      \u0275\u0275elementStart(1, "div", 25, 0);
      \u0275\u0275text(4, " File ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, App_ng_template_5_Template, 3, 0, "ng-template", 26);
      \u0275\u0275elementStart(6, "div", 27, 1);
      \u0275\u0275text(9, " Edit ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(10, App_ng_template_10_Template, 3, 0, "ng-template", 26);
      \u0275\u0275elementStart(11, "div", 28, 2);
      \u0275\u0275text(14, " View ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, App_ng_template_15_Template, 3, 0, "ng-template", 26);
      \u0275\u0275elementStart(16, "div", 29, 3);
      \u0275\u0275text(19, " Insert ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, App_ng_template_20_Template, 3, 0, "ng-template", 26);
      \u0275\u0275elementStart(21, "div", 30, 4);
      \u0275\u0275text(24, " Format ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(25, App_ng_template_25_Template, 3, 0, "ng-template", 26);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const fileEl_r13 = \u0275\u0275reference(2);
      const editEl_r14 = \u0275\u0275reference(7);
      const viewEl_r15 = \u0275\u0275reference(12);
      const insertEl_r16 = \u0275\u0275reference(17);
      const formatEl_r17 = \u0275\u0275reference(22);
      \u0275\u0275advance();
      \u0275\u0275property("submenu", ctx.fileMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", ctx.rendered())("cdkConnectedOverlay", \u0275\u0275pureFunction1(25, _c12, fileEl_r13))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(28, _c14, \u0275\u0275pureFunction0(27, _c13)))("cdkConnectedOverlayDisableClose", true);
      \u0275\u0275advance();
      \u0275\u0275property("submenu", ctx.editMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", ctx.rendered())("cdkConnectedOverlay", \u0275\u0275pureFunction1(30, _c12, editEl_r14))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(33, _c14, \u0275\u0275pureFunction0(32, _c13)))("cdkConnectedOverlayDisableClose", true);
      \u0275\u0275advance();
      \u0275\u0275property("submenu", ctx.viewMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", ctx.rendered())("cdkConnectedOverlay", \u0275\u0275pureFunction1(35, _c12, viewEl_r15))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(38, _c14, \u0275\u0275pureFunction0(37, _c13)))("cdkConnectedOverlayDisableClose", true);
      \u0275\u0275advance();
      \u0275\u0275property("submenu", ctx.insertMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", ctx.rendered())("cdkConnectedOverlay", \u0275\u0275pureFunction1(40, _c12, insertEl_r16))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(43, _c14, \u0275\u0275pureFunction0(42, _c13)))("cdkConnectedOverlayDisableClose", true);
      \u0275\u0275advance();
      \u0275\u0275property("submenu", ctx.formatMenu());
      \u0275\u0275advance(4);
      \u0275\u0275property("cdkConnectedOverlayOpen", ctx.rendered())("cdkConnectedOverlay", \u0275\u0275pureFunction1(45, _c12, formatEl_r17))("cdkConnectedOverlayPositions", \u0275\u0275pureFunction1(48, _c14, \u0275\u0275pureFunction0(47, _c13)))("cdkConnectedOverlayDisableClose", true);
    }
  }, dependencies: [Dir, MenuBar, Menu, MenuContent, MenuItem, OverlayModule, CdkConnectedOverlay], styles: ['@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  --%NS%border-color: color-mix(in srgb, var(--%NS%full-contrast) 20%, var(--%NS%page-background));\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: var(--%NS%vivid-pink);\n  --%NS%retro-shadow-light: color-mix(in srgb, #fff 20%, transparent);\n  --%NS%retro-shadow-dark: color-mix(in srgb, #000 20%, transparent);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n[ngMenuBar][_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n  padding: 0.25rem;\n  background-color: var(--%NS%page-background);\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n[ngMenu][_ngcontent-%COMP%] {\n  margin-top: 8px;\n  width: 15rem;\n  padding: 0.25rem;\n  background-color: var(--%NS%page-background);\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n[ngMenu][data-visible=false][_ngcontent-%COMP%] {\n  display: none;\n}\n[ngMenuItem][_ngcontent-%COMP%] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem;\n  font-size: 0.875rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):hover, \n[ngMenuItem][_ngcontent-%COMP%]:not([aria-disabled=true]):focus, \n[ngMenuItem][aria-expanded=true][_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%border-color) 10%, transparent);\n}\n[ngMenuItem][_ngcontent-%COMP%]:focus {\n  outline: 4px dashed var(--%NS%vivid-pink);\n  outline-offset: -4px;\n}\n[ngMenuItem][_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n[ngMenuItem][_ngcontent-%COMP%]:not([aria-expanded=true])   .arrow[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n[ngMenu][_ngcontent-%COMP%]   .separator[_ngcontent-%COMP%] {\n  border-top: 4px solid #000;\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Dir, MenuBar, Menu, MenuContent, MenuItem, OverlayModule], template: `<div ngMenuBar class="retro-menubar" dir="rtl" (focusin)="onFocusIn()">
  <div
    ngMenuItem
    #fileEl
    #fileItem="ngMenuItem"
    class="menu-bar-item"
    value="File"
    [submenu]="fileMenu()"
  >
    File
  </div>

  <ng-template
    [cdkConnectedOverlayOpen]="rendered()"
    [cdkConnectedOverlay]="{origin: fileEl, usePopover: 'inline'}"
    [cdkConnectedOverlayPositions]="[
      {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    ]"
    [cdkConnectedOverlayDisableClose]="true"
    cdkAttachPopoverAsChild
  >
    <div ngMenu #fileMenu="ngMenu">
      <ng-template ngMenuContent>
        <div ngMenuItem value="New">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >article</span
          >
          <span class="label">New</span>
          <span class="shortcut">\u2318N</span>
        </div>

        <div ngMenuItem value="Open">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >folder</span
          >
          <span class="label">Open</span>
          <span class="shortcut">\u2318O</span>
        </div>

        <div ngMenuItem value="Make a copy">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >file_copy</span
          >
          <span class="label">Make a copy</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem #shareEl value="Share" [submenu]="shareMenu()">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >person_add</span
          >
          <span class="label">Share</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!fileItem.expanded()"
          [cdkConnectedOverlay]="{origin: shareEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #shareMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Share with others">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >person_add</span
                >
                <span class="label">Share with others</span>
              </div>

              <div ngMenuItem value="Publish to web">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >public</span
                >
                <span class="label">Publish to web</span>
              </div>
            </ng-template>
          </div>
        </ng-template>

        <div ngMenuItem value="Download">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >download</span
          >
          <span class="label">Download</span>
        </div>

        <div ngMenuItem value="Print">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >print</span
          >
          <span class="label">Print</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem value="Rename">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true">edit</span>
          <span class="label">Rename</span>
        </div>

        <div ngMenuItem value="Delete">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >delete</span
          >
          <span class="label">Move to trash</span>
        </div>
      </ng-template>
    </div>
  </ng-template>

  <div
    ngMenuItem
    #editEl
    #editItem="ngMenuItem"
    class="menu-bar-item"
    value="Edit"
    [submenu]="editMenu()"
  >
    Edit
  </div>

  <ng-template
    [cdkConnectedOverlayOpen]="rendered()"
    [cdkConnectedOverlay]="{origin: editEl, usePopover: 'inline'}"
    [cdkConnectedOverlayPositions]="[
      {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    ]"
    [cdkConnectedOverlayDisableClose]="true"
    cdkAttachPopoverAsChild
  >
    <div ngMenu #editMenu="ngMenu">
      <ng-template ngMenuContent>
        <div ngMenuItem value="Undo">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true">undo</span>
          <span class="label">Undo</span>
          <span class="shortcut">\u2318Z</span>
        </div>

        <div ngMenuItem value="Redo">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true">redo</span>
          <span class="label">Redo</span>
          <span class="shortcut">\u2318Y</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem value="Cut">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >content_cut</span
          >
          <span class="label">Cut</span>
          <span class="shortcut">\u2318X</span>
        </div>

        <div ngMenuItem value="Copy">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >content_copy</span
          >
          <span class="label">Copy</span>
          <span class="shortcut">\u2318C</span>
        </div>

        <div ngMenuItem value="Paste">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >content_paste</span
          >
          <span class="label">Paste</span>
          <span class="shortcut">\u2318V</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem value="Find and replace">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >find_replace</span
          >
          <span class="label">Find and replace</span>
          <span class="shortcut">\u21E7\u2318H</span>
        </div>
      </ng-template>
    </div>
  </ng-template>

  <div
    ngMenuItem
    #viewEl
    #viewItem="ngMenuItem"
    class="menu-bar-item"
    value="View"
    [submenu]="viewMenu()"
  >
    View
  </div>

  <ng-template
    [cdkConnectedOverlayOpen]="rendered()"
    [cdkConnectedOverlay]="{origin: viewEl, usePopover: 'inline'}"
    [cdkConnectedOverlayPositions]="[
      {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    ]"
    [cdkConnectedOverlayDisableClose]="true"
    cdkAttachPopoverAsChild
  >
    <div ngMenu #viewMenu="ngMenu">
      <ng-template ngMenuContent>
        <div ngMenuItem value="Show print layout" [disabled]="true">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >check</span
          >
          <span class="label">Show print layout</span>
        </div>

        <div ngMenuItem value="Show ruler" [disabled]="true">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >check</span
          >
          <span class="label">Show ruler</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem value="Zoom in">
          <span class="label">Zoom in</span>
          <span class="shortcut">\u2318+</span>
        </div>

        <div ngMenuItem value="Zoom out">
          <span class="label">Zoom out</span>
          <span class="shortcut">\u2318-</span>
        </div>

        <div role="separator" class="example-menu-item-separator"></div>

        <div ngMenuItem value="Full screen">
          <span class="label">Full screen</span>
        </div>
      </ng-template>
    </div>
  </ng-template>

  <div
    ngMenuItem
    #insertEl
    #insertItem="ngMenuItem"
    class="menu-bar-item"
    value="Insert"
    [submenu]="insertMenu()"
  >
    Insert
  </div>

  <ng-template
    [cdkConnectedOverlayOpen]="rendered()"
    [cdkConnectedOverlay]="{origin: insertEl, usePopover: 'inline'}"
    [cdkConnectedOverlayPositions]="[
      {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    ]"
    [cdkConnectedOverlayDisableClose]="true"
    cdkAttachPopoverAsChild
  >
    <div ngMenu #insertMenu="ngMenu">
      <ng-template ngMenuContent>
        <div ngMenuItem #imageEl value="Image" [submenu]="imageMenu()">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >image</span
          >
          <span class="label">Image</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!insertItem.expanded()"
          [cdkConnectedOverlay]="{origin: imageEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #imageMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Upload from computer">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >upload</span
                >
                <span class="label">Upload from computer</span>
              </div>

              <div ngMenuItem value="Search the web">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >search</span
                >
                <span class="label">Search the web</span>
              </div>

              <div ngMenuItem value="By URL">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >link</span
                >
                <span class="label">By URL</span>
              </div>
            </ng-template>
          </div>
        </ng-template>

        <div ngMenuItem value="Table">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >table_chart</span
          >
          <span class="label">Table</span>
        </div>

        <div ngMenuItem #chartEl value="Chart" [submenu]="chartMenu()">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >insert_chart</span
          >
          <span class="label">Chart</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!insertItem.expanded()"
          [cdkConnectedOverlay]="{origin: chartEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #chartMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Bar">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >bar_chart</span
                >
                <span class="label">Bar</span>
              </div>

              <div ngMenuItem value="Column">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >insert_chart</span
                >
                <span class="label">Column</span>
              </div>

              <div ngMenuItem value="Line">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >show_chart</span
                >
                <span class="label">Line</span>
              </div>

              <div ngMenuItem value="Pie">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >pie_chart</span
                >
                <span class="label">Pie</span>
              </div>
            </ng-template>
          </div>
        </ng-template>

        <div ngMenuItem value="Horizontal line">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >horizontal_rule</span
          >
          <span class="label">Horizontal line</span>
        </div>
      </ng-template>
    </div>
  </ng-template>

  <div
    ngMenuItem
    #formatEl
    #formatItem="ngMenuItem"
    class="menu-bar-item"
    value="Format"
    [submenu]="formatMenu()"
  >
    Format
  </div>

  <ng-template
    [cdkConnectedOverlayOpen]="rendered()"
    [cdkConnectedOverlay]="{origin: formatEl, usePopover: 'inline'}"
    [cdkConnectedOverlayPositions]="[
      {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    ]"
    [cdkConnectedOverlayDisableClose]="true"
    cdkAttachPopoverAsChild
  >
    <div ngMenu #formatMenu="ngMenu">
      <ng-template ngMenuContent>
        <div ngMenuItem #textEl #textItem="ngMenuItem" value="Text" [submenu]="textMenu()">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >format_bold</span
          >
          <span class="label">Text</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!formatItem.expanded()"
          [cdkConnectedOverlay]="{origin: textEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #textMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Bold">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_bold</span
                >
                <span class="label">Bold</span>
                <span class="shortcut">\u2318B</span>
              </div>

              <div ngMenuItem value="Italic">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_italic</span
                >
                <span class="label">Italic</span>
                <span class="shortcut">\u2318I</span>
              </div>

              <div ngMenuItem value="Underline">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_underlined</span
                >
                <span class="label">Underline</span>
                <span class="shortcut">\u2318U</span>
              </div>

              <div ngMenuItem value="Strikethrough">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >strikethrough_s</span
                >
                <span class="label">Strikethrough</span>
                <span class="shortcut">\u21E7\u2318X</span>
              </div>

              <div role="separator" class="example-menu-item-separator"></div>

              <div ngMenuItem #sizeEl value="Size" [submenu]="sizeMenu()">
                <span class="label">Size</span>
                <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
                  >arrow_left</span
                >
              </div>

              <ng-template
                [cdkConnectedOverlayOpen]="!!textItem.expanded()"
                [cdkConnectedOverlay]="{origin: sizeEl, usePopover: 'inline'}"
                [cdkConnectedOverlayPositions]="[
                  {
                    originX: 'end',
                    originY: 'top',
                    overlayY: 'top',
                    overlayX: 'start',
                    offsetX: -12,
                  },
                ]"
                [cdkConnectedOverlayDisableClose]="true"
                cdkAttachPopoverAsChild
              >
                <div ngMenu #sizeMenu="ngMenu">
                  <ng-template ngMenuContent>
                    <div ngMenuItem value="Increase font size">
                      <span class="label">Increase font size</span>
                      <span class="shortcut">\u21E7\u2318.</span>
                    </div>

                    <div ngMenuItem value="Decrease font size">
                      <span class="label">Decrease font size</span>
                      <span class="shortcut">\u21E7\u2318,</span>
                    </div>
                  </ng-template>
                </div>
              </ng-template>
            </ng-template>
          </div>
        </ng-template>

        <div ngMenuItem #paragraphEl value="Paragraph styles" [submenu]="paragraphMenu()">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >format_align_justify</span
          >
          <span class="label">Paragraph styles</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!formatItem.expanded()"
          [cdkConnectedOverlay]="{origin: paragraphEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #paragraphMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Normal text">Normal text</div>
              <div ngMenuItem value="Heading 1">Heading 1</div>
              <div ngMenuItem value="Heading 2">Heading 2</div>
            </ng-template>
          </div>
        </ng-template>

        <div ngMenuItem #alignEl [submenu]="alignMenu()" value="Align & indent">
          <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
            >format_indent_increase</span
          >
          <span class="label">Align & indent</span>
          <span class="icon arrow material-symbols-outlined" translate="no" aria-hidden="true"
            >arrow_left</span
          >
        </div>

        <ng-template
          [cdkConnectedOverlayOpen]="!!formatItem.expanded()"
          [cdkConnectedOverlay]="{origin: alignEl, usePopover: 'inline'}"
          [cdkConnectedOverlayPositions]="[
            {originX: 'end', originY: 'top', overlayY: 'top', overlayX: 'start', offsetX: -12},
          ]"
          [cdkConnectedOverlayDisableClose]="true"
          cdkAttachPopoverAsChild
        >
          <div ngMenu #alignMenu="ngMenu">
            <ng-template ngMenuContent>
              <div ngMenuItem value="Align left">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_align_left</span
                >
                <span class="label">Align left</span>
              </div>

              <div ngMenuItem value="Align center">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_align_center</span
                >
                <span class="label">Align center</span>
              </div>

              <div ngMenuItem value="Align right">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_align_right</span
                >
                <span class="label">Align right</span>
              </div>

              <div ngMenuItem value="Justify">
                <span class="icon material-symbols-outlined" translate="no" aria-hidden="true"
                  >format_align_justify</span
                >
                <span class="label">Justify</span>
              </div>
            </ng-template>
          </div>
        </ng-template>
      </ng-template>
    </div>
  </ng-template>
</div>
`, styles: ['@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/menubar/src/rtl/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  --border-color: color-mix(in srgb, var(--full-contrast) 20%, var(--page-background));\n  font-family: "Press Start 2P";\n  --retro-button-color: var(--vivid-pink);\n  --retro-shadow-light: color-mix(in srgb, #fff 20%, transparent);\n  --retro-shadow-dark: color-mix(in srgb, #000 20%, transparent);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n[ngMenuBar] {\n  display: flex;\n  gap: 0.25rem;\n  padding: 0.25rem;\n  background-color: var(--page-background);\n  box-shadow: var(--retro-flat-shadow);\n}\n[ngMenu] {\n  margin-top: 8px;\n  width: 15rem;\n  padding: 0.25rem;\n  background-color: var(--page-background);\n  box-shadow: var(--retro-flat-shadow);\n}\n[ngMenu][data-visible=false] {\n  display: none;\n}\n[ngMenuItem] {\n  outline: none;\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem;\n  font-size: 0.875rem;\n}\n[ngMenuItem]:not([aria-disabled=true]):hover,\n[ngMenuItem]:not([aria-disabled=true]):focus,\n[ngMenuItem][aria-expanded=true] {\n  background: color-mix(in srgb, var(--border-color) 10%, transparent);\n}\n[ngMenuItem]:focus {\n  outline: 4px dashed var(--vivid-pink);\n  outline-offset: -4px;\n}\n[ngMenuItem] .icon {\n  opacity: 0.875;\n  font-size: 1.25rem;\n}\n[ngMenuItem] .label {\n  flex: 1;\n  opacity: 0.875;\n  font-size: 0.875rem;\n}\n[ngMenuItem]:not([aria-expanded=true]) .arrow {\n  opacity: 0.5;\n}\n[ngMenu] .separator {\n  border-top: 4px solid #000;\n  margin: 0.25rem 0;\n  opacity: 0.25;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, { fileMenu: [{ type: ViewChild, args: ["fileMenu", { isSignal: true }] }], shareMenu: [{ type: ViewChild, args: ["shareMenu", { isSignal: true }] }], editMenu: [{ type: ViewChild, args: ["editMenu", { isSignal: true }] }], viewMenu: [{ type: ViewChild, args: ["viewMenu", { isSignal: true }] }], insertMenu: [{ type: ViewChild, args: ["insertMenu", { isSignal: true }] }], imageMenu: [{ type: ViewChild, args: ["imageMenu", { isSignal: true }] }], chartMenu: [{ type: ViewChild, args: ["chartMenu", { isSignal: true }] }], formatMenu: [{ type: ViewChild, args: ["formatMenu", { isSignal: true }] }], textMenu: [{ type: ViewChild, args: ["textMenu", { isSignal: true }] }], sizeMenu: [{ type: ViewChild, args: ["sizeMenu", { isSignal: true }] }], paragraphMenu: [{ type: ViewChild, args: ["paragraphMenu", { isSignal: true }] }], alignMenu: [{ type: ViewChild, args: ["alignMenu", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/menubar/src/rtl/retro/app/app.ts", lineNumber: 12 });
})();
export {
  App
};
//# debugId=cabee5c8-9a34-5f0b-807e-ad22fcecacba
//# sourceMappingURL=chunk-YL4QPSIO.js.map
