import {
  Grid,
  GridCell,
  GridCellWidget,
  GridRow
} from "./chunk-HZML5S45.js";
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
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/grid/src/overview/basic/app/app.ts
init_core();
init_core();
var _c0 = () => ({ value: false });
function App_For_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "td", 3)(2, "button", 4);
    \u0275\u0275listener("click", function App_For_3_For_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const flipped_r2 = \u0275\u0275readContextLet(0);
      return \u0275\u0275resetView(flipped_r2.value = true);
    });
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 6);
    \u0275\u0275element(5, "path", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "div", 8)(7, "div");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const cell_r3 = ctx.$implicit;
    const flipped_r4 = \u0275\u0275storeLet(\u0275\u0275pureFunction0(8, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("rowSpan", cell_r3.rowSpan)("colSpan", cell_r3.colSpan);
    \u0275\u0275advance();
    \u0275\u0275classProp("flipped", flipped_r4.value);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("explode", flipped_r4.value && cell_r3.explode);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r3.emoji);
  }
}
function App_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 2);
    \u0275\u0275repeaterCreate(1, App_For_3_For_2_Template, 9, 9, "td", 3, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r5);
  }
}
var bomb = "\u{1F4A3}";
var emojis = ["\u{1F973}", "\u{1F929}", "\u{1F389}", "\u{1F680}", "\u{1F525}", "\u{1F4AF}", "\u{1F984}", "\u{1F92F}", "\u{1F496}", "\u2728", bomb];
function randomSpan() {
  const spanChanceTable = [...Array(10).fill(1), ...Array(4).fill(2), ...Array(1).fill(3)];
  const randomIndex = Math.floor(Math.random() * spanChanceTable.length);
  return spanChanceTable[randomIndex];
}
function generateValidGrid(rowCount, colCount) {
  const grid = [];
  const visitedCoords = /* @__PURE__ */ new Set();
  for (let r = 0; r < rowCount; r++) {
    const row = [];
    for (let c = 0; c < colCount; c++) {
      if (visitedCoords.has(`${r},${c}`)) {
        continue;
      }
      const rowSpan = Math.min(randomSpan(), rowCount - r);
      const maxColSpan = Math.min(randomSpan(), colCount - c);
      let colSpan = 1;
      while (colSpan < maxColSpan) {
        if (visitedCoords.has(`${r},${c + colSpan}`))
          break;
        colSpan += 1;
      }
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      row.push({
        rowSpan,
        colSpan,
        emoji,
        explode: emoji === bomb
      });
      for (let rs = 0; rs < rowSpan; rs++) {
        for (let cs = 0; cs < colSpan; cs++) {
          visitedCoords.add(`${r + rs},${c + cs}`);
        }
      }
    }
    grid.push(row);
  }
  return grid;
}
var App = class _App {
  gridData = generateValidGrid(6, 6);
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 4, vars: 0, consts: [["grid", "ngGrid"], ["ngGrid", ""], ["ngGridRow", ""], ["ngGridCell", "", 3, "rowSpan", "colSpan"], ["ngGridCellWidget", "", 1, "card", 3, "click"], [1, "card-face", "card-front"], ["viewBox", "0 0 222 245", "xmlns", "http://www.w3.org/2000/svg", 1, "angular-logo"], [1, "shield-shape"], [1, "card-face", "card-back"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "table", 1, 0);
      \u0275\u0275repeaterCreate(2, App_For_3_Template, 3, 0, "tr", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gridData);
    }
  }, dependencies: [Grid, GridRow, GridCell, GridCellWidget], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font);\n  --%NS%card-shadow: 2px 4px 6px rgba(0, 0, 0, 0.5);\n}\nbutton[_ngcontent-%COMP%] {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\n[ngGrid][_ngcontent-%COMP%] {\n  display: table;\n  border-spacing: 0.75rem;\n}\n[ngGridCell][_ngcontent-%COMP%] {\n  height: 4rem;\n  width: 4rem;\n  perspective: 1000px;\n}\n.card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform 0.3s ease-in-out;\n  cursor: pointer;\n  border-radius: 0.5rem;\n  border: 0.25rem solid #f0f0f0;\n  box-shadow: var(--%NS%card-shadow);\n}\n.card.flipped[_ngcontent-%COMP%] {\n  transform: rotateY(180deg);\n  cursor: default;\n}\n.card[_ngcontent-%COMP%]:not(.flipped):hover, \n.card[_ngcontent-%COMP%]:not(.flipped):focus {\n  transform: scale(1.05) translate(-2px, -2px);\n}\n.card[_ngcontent-%COMP%]:hover, \n.card[_ngcontent-%COMP%]:focus {\n  outline-offset: 2px;\n  outline: 4px dashed color-mix(in srgb, var(--%NS%hot-pink) 90%, transparent);\n}\n.card-face[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  backface-visibility: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2rem;\n  border-radius: 0.25rem;\n}\n.card-front[_ngcontent-%COMP%] {\n  background-image: var(--%NS%hot-pink-to-electric-violet-radial-gradient);\n  color: rgba(0, 0, 0, 0.6);\n  overflow: hidden;\n}\n.card-back[_ngcontent-%COMP%] {\n  background: #f0f0f0;\n  transform: rotateY(180deg);\n}\n.explode[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_shake 0.25s 20 linear;\n}\n@keyframes _ngcontent-%COMP%_shake {\n  0%, 100% {\n    transform: translate(0, 0) rotate(0deg);\n  }\n  20% {\n    transform: translate(-3px, -1px) rotate(-1deg);\n  }\n  40% {\n    transform: translate(3px, 1px) rotate(1deg);\n  }\n  60% {\n    transform: translate(-3px, 1px) rotate(-1deg);\n  }\n  80% {\n    transform: translate(3px, -1px) rotate(1deg);\n  }\n}\n.angular-logo[_ngcontent-%COMP%] {\n  transform: rotate(-25deg) scale(1.1) translateY(5%);\n}\n.shield-shape[_ngcontent-%COMP%] {\n  d: path("m 222.077 39.192 l -8.019 125.923 L 137.387 0 l 84.69 39.192 Z m -53.105 162.825 l -57.933 33.056 l -57.934 -33.056 l 11.783 -28.556 h 92.301 l 11.783 28.556 Z M 111.039 62.675 l 30.357 73.803 H 80.681 l 30.358 -73.803 Z M 7.937 165.115 L 0 39.192 L 84.69 0 L 7.937 165.115 Z");\n  fill: currentColor;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Grid, GridRow, GridCell, GridCellWidget], template: '<table ngGrid #grid="ngGrid">\n  @for (row of gridData; track row) {\n    <tr ngGridRow>\n      @for (cell of row; track cell) {\n        @let flipped = {value: false};\n        <td ngGridCell [rowSpan]="cell.rowSpan" [colSpan]="cell.colSpan">\n          <button\n            ngGridCellWidget\n            class="card"\n            [class.flipped]="flipped.value"\n            (click)="flipped.value = true"\n          >\n            <div class="card-face card-front">\n              <svg viewBox="0 0 222 245" xmlns="http://www.w3.org/2000/svg" class="angular-logo">\n                <path class="shield-shape" />\n              </svg>\n            </div>\n\n            <div class="card-face card-back">\n              <div [class.explode]="flipped.value && cell.explode">{{ cell.emoji }}</div>\n            </div>\n          </button>\n        </td>\n      }\n    </tr>\n  }\n</table>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/grid/src/overview/basic/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font);\n  --card-shadow: 2px 4px 6px rgba(0, 0, 0, 0.5);\n}\nbutton {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  outline: none;\n}\n[ngGrid] {\n  display: table;\n  border-spacing: 0.75rem;\n}\n[ngGridCell] {\n  height: 4rem;\n  width: 4rem;\n  perspective: 1000px;\n}\n.card {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform 0.3s ease-in-out;\n  cursor: pointer;\n  border-radius: 0.5rem;\n  border: 0.25rem solid #f0f0f0;\n  box-shadow: var(--card-shadow);\n}\n.card.flipped {\n  transform: rotateY(180deg);\n  cursor: default;\n}\n.card:not(.flipped):hover,\n.card:not(.flipped):focus {\n  transform: scale(1.05) translate(-2px, -2px);\n}\n.card:hover,\n.card:focus {\n  outline-offset: 2px;\n  outline: 4px dashed color-mix(in srgb, var(--hot-pink) 90%, transparent);\n}\n.card-face {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  backface-visibility: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2rem;\n  border-radius: 0.25rem;\n}\n.card-front {\n  background-image: var(--hot-pink-to-electric-violet-radial-gradient);\n  color: rgba(0, 0, 0, 0.6);\n  overflow: hidden;\n}\n.card-back {\n  background: #f0f0f0;\n  transform: rotateY(180deg);\n}\n.explode {\n  animation: shake 0.25s 20 linear;\n}\n@keyframes shake {\n  0%, 100% {\n    transform: translate(0, 0) rotate(0deg);\n  }\n  20% {\n    transform: translate(-3px, -1px) rotate(-1deg);\n  }\n  40% {\n    transform: translate(3px, 1px) rotate(1deg);\n  }\n  60% {\n    transform: translate(-3px, 1px) rotate(-1deg);\n  }\n  80% {\n    transform: translate(3px, -1px) rotate(1deg);\n  }\n}\n.angular-logo {\n  transform: rotate(-25deg) scale(1.1) translateY(5%);\n}\n.shield-shape {\n  d: path("m 222.077 39.192 l -8.019 125.923 L 137.387 0 l 84.69 39.192 Z m -53.105 162.825 l -57.933 33.056 l -57.934 -33.056 l 11.783 -28.556 h 92.301 l 11.783 28.556 Z M 111.039 62.675 l 30.357 73.803 H 80.681 l 30.358 -73.803 Z M 7.937 165.115 L 0 39.192 L 84.69 0 L 7.937 165.115 Z");\n  fill: currentColor;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/grid/src/overview/basic/app/app.ts", lineNumber: 64 });
})();
export {
  App
};
//# debugId=578b1c7f-72e5-5ce1-98a0-dec8ba696aa9
//# sourceMappingURL=chunk-VDUYFMNV.js.map
