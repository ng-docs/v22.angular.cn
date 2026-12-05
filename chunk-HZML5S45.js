import {
  tabIndexTransform
} from "./chunk-LJFG5M5Y.js";
import {
  ClickEventManager
} from "./chunk-BGW5QBMJ.js";
import {
  KeyboardEventManager,
  Modifier,
  SortedCollection,
  computed as computed2,
  linkedSignal,
  reportViolations,
  signal
} from "./chunk-VPCJHXHL.js";
import {
  Directionality,
  _IdGenerator,
  _getEventTarget
} from "./chunk-OQQAJVND.js";
import {
  ContentChild,
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  Output,
  Renderer2,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  forwardRef,
  init_core,
  init_primitives_signals,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  untracked,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵcontentQuerySignal,
  ɵɵdefineDirective,
  ɵɵdomProperty,
  ɵɵlistener,
  ɵɵqueryAdvance
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/grid.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_widget-chunk.mjs
init_primitives_signals();
init_core();
var GridData = class {
  inputs;
  cells;
  maxRowCount = computed2(() => Math.max(...this._rowCountByCol().values(), 0));
  maxColCount = computed2(() => Math.max(...this._colCountsByRow().values(), 0));
  _coordsMap = computed2(() => {
    const coordsMap = /* @__PURE__ */ new Map();
    const visitedCoords = /* @__PURE__ */ new Set();
    for (let rowIndex = 0; rowIndex < this.cells().length; rowIndex++) {
      let colIndex = 0;
      const row = this.cells()[rowIndex];
      for (const cell of row) {
        while (visitedCoords.has(`${rowIndex}:${colIndex}`)) {
          colIndex++;
        }
        const rowspan = cell.rowSpan();
        const colspan = cell.colSpan();
        const spanCoords = [];
        for (let rowOffset = 0; rowOffset < rowspan; rowOffset++) {
          const row2 = rowIndex + rowOffset;
          for (let colOffset = 0; colOffset < colspan; colOffset++) {
            const col = colIndex + colOffset;
            visitedCoords.add(`${row2}:${col}`);
            spanCoords.push({
              row: row2,
              col
            });
          }
        }
        coordsMap.set(cell, {
          coords: spanCoords[0],
          spanCoords
        });
        colIndex += colspan;
      }
    }
    return coordsMap;
  });
  _cellMap = computed2(() => {
    const cellMap = /* @__PURE__ */ new Map();
    for (const [cell, {
      spanCoords
    }] of this._coordsMap().entries()) {
      for (const {
        row,
        col
      } of spanCoords) {
        cellMap.set(`${row}:${col}`, cell);
      }
    }
    return cellMap;
  });
  _colCountsByRow = computed2(() => {
    const colCountByRow = /* @__PURE__ */ new Map();
    for (const [_, {
      spanCoords
    }] of this._coordsMap().entries()) {
      for (const {
        row,
        col
      } of spanCoords) {
        const colCount = colCountByRow.get(row);
        const newColCount = col + 1;
        if (colCount === void 0 || colCount < newColCount) {
          colCountByRow.set(row, newColCount);
        }
      }
    }
    return colCountByRow;
  });
  _rowCountByCol = computed2(() => {
    const rowCountByCol = /* @__PURE__ */ new Map();
    for (const [_, {
      spanCoords
    }] of this._coordsMap().entries()) {
      for (const {
        row,
        col
      } of spanCoords) {
        const rowCount = rowCountByCol.get(col);
        const newRowCount = row + 1;
        if (rowCount === void 0 || rowCount < newRowCount) {
          rowCountByCol.set(col, newRowCount);
        }
      }
    }
    return rowCountByCol;
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.cells = this.inputs.cells;
  }
  hasCell(cell) {
    return this._coordsMap().has(cell);
  }
  getCell(rowCol) {
    return this._cellMap().get(`${rowCol.row}:${rowCol.col}`);
  }
  getCoords(cell) {
    return this._coordsMap().get(cell)?.coords;
  }
  getAllCoords(cell) {
    return this._coordsMap().get(cell)?.spanCoords;
  }
  getRowCount(col) {
    return this._rowCountByCol().get(col);
  }
  getColCount(row) {
    return this._colCountsByRow().get(row);
  }
};
var GridFocus = class {
  inputs;
  activeCell = signal(void 0);
  activeCoords = signal({
    row: -1,
    col: -1
  });
  stateEmpty = computed2(() => this.activeCell() === void 0 || this.activeCoords().row === -1 && this.activeCoords().col === -1);
  stateStale = computed2(() => {
    if (this.stateEmpty()) {
      return true;
    }
    const activeCell = this.activeCell();
    const activeCellCoords = this.inputs.grid.getCoords(activeCell);
    const activeCoords = this.activeCoords();
    const activeCoordsCell = this.inputs.grid.getCell(activeCoords);
    const activeCellNotValid = activeCellCoords === void 0;
    const activeCellMismatch = activeCell !== activeCoordsCell;
    const activeCellNotFocusable = !this.isFocusable(activeCell);
    return activeCellNotValid || activeCellMismatch || activeCellNotFocusable;
  });
  activeDescendant = computed2(() => {
    if (this.gridDisabled() || this.inputs.focusMode() === "roving") {
      return void 0;
    }
    const currentActiveCell = this.activeCell();
    return currentActiveCell ? currentActiveCell.id() : void 0;
  });
  gridDisabled = computed2(() => {
    if (this.inputs.disabled()) {
      return true;
    }
    const gridCells = this.inputs.grid.cells();
    return gridCells.length === 0 || gridCells.every((row) => row.every((cell) => cell.disabled()));
  });
  gridTabIndex = computed2(() => {
    if (this.gridDisabled()) {
      return 0;
    }
    return this.inputs.focusMode() === "activedescendant" ? 0 : -1;
  });
  constructor(inputs) {
    this.inputs = inputs;
  }
  getCellTabIndex(cell) {
    if (this.gridDisabled()) {
      return -1;
    }
    if (this.inputs.focusMode() === "activedescendant") {
      return -1;
    }
    return this.activeCell() === cell ? 0 : -1;
  }
  isFocusable(cell) {
    return this.inputs.grid.hasCell(cell) && (!cell.disabled() || this.inputs.softDisabled());
  }
  focusCell(cell) {
    if (this.gridDisabled()) {
      return false;
    }
    if (!this.isFocusable(cell)) {
      return false;
    }
    if (this.inputs.grid.getCoords(cell) === void 0) {
      return false;
    }
    this.activeCoords.set(this.inputs.grid.getCoords(cell));
    this.activeCell.set(cell);
    return true;
  }
  focusCoordinates(coords) {
    if (this.gridDisabled()) {
      return false;
    }
    const cell = this.inputs.grid.getCell(coords);
    if (!cell || !this.isFocusable(cell)) {
      return false;
    }
    if (this.inputs.grid.getCell(coords) === void 0) {
      return false;
    }
    this.activeCoords.set(coords);
    this.activeCell.set(this.inputs.grid.getCell(coords));
    return true;
  }
};
var direction = {
  Up: {
    row: -1
  },
  Down: {
    row: 1
  },
  Left: {
    col: -1
  },
  Right: {
    col: 1
  }
};
var GridNavigation = class {
  inputs;
  _maxSteps = computed2(() => this.inputs.grid.maxRowCount() * this.inputs.grid.maxColCount());
  constructor(inputs) {
    this.inputs = inputs;
  }
  gotoCell(cell) {
    return this.inputs.gridFocus.focusCell(cell);
  }
  gotoCoords(coords) {
    return this.inputs.gridFocus.focusCoordinates(coords);
  }
  peek(direction2, fromCoords, wrap, allowDisabled) {
    wrap = wrap ?? (direction2.row !== void 0 ? this.inputs.rowWrap() : this.inputs.colWrap());
    return this._peekDirectional(direction2, fromCoords, wrap, allowDisabled);
  }
  advance(direction2) {
    const nextCoords = this.peek(direction2, this.inputs.gridFocus.activeCoords());
    return !!nextCoords && this.gotoCoords(nextCoords);
  }
  peekFirst(row, allowDisabled) {
    const fromCoords = {
      row: row ?? 0,
      col: -1
    };
    return row === void 0 ? this._peekDirectional(direction.Right, fromCoords, "continuous", allowDisabled) : this._peekDirectional(direction.Right, fromCoords, "nowrap", allowDisabled);
  }
  first(row) {
    const nextCoords = this.peekFirst(row);
    return !!nextCoords && this.gotoCoords(nextCoords);
  }
  peekLast(row, allowDisabled) {
    const fromCoords = {
      row: row ?? this.inputs.grid.maxRowCount() - 1,
      col: this.inputs.grid.maxColCount()
    };
    return row === void 0 ? this._peekDirectional(direction.Left, fromCoords, "continuous", allowDisabled) : this._peekDirectional(direction.Left, fromCoords, "nowrap", allowDisabled);
  }
  last(row) {
    const nextCoords = this.peekLast(row);
    return !!nextCoords && this.gotoCoords(nextCoords);
  }
  _peekDirectional(delta, fromCoords, wrap, allowDisabled = false) {
    if (this.inputs.gridFocus.gridDisabled()) return void 0;
    const fromCell = this.inputs.grid.getCell(fromCoords);
    const maxRowCount = this.inputs.grid.maxRowCount();
    const maxColCount = this.inputs.grid.maxColCount();
    const rowDelta = delta.row ?? 0;
    const colDelta = delta.col ?? 0;
    let nextCoords = __spreadValues({}, fromCoords);
    for (let step = 0; step < this._maxSteps(); step++) {
      const isWrapping = nextCoords.col + colDelta < 0 || nextCoords.col + colDelta >= maxColCount || nextCoords.row + rowDelta < 0 || nextCoords.row + rowDelta >= maxRowCount;
      if (wrap === "nowrap" && isWrapping) return void 0;
      if (wrap === "continuous") {
        const generalDelta = delta.row ?? delta.col;
        const rowStep = isWrapping ? generalDelta : rowDelta;
        const colStep = isWrapping ? generalDelta : colDelta;
        const bothWrapping = nextCoords.row + rowStep >= maxRowCount && nextCoords.col + colStep >= maxColCount || nextCoords.row + rowStep < 0 && nextCoords.col + colStep < 0;
        if (bothWrapping) return void 0;
        nextCoords = {
          row: (nextCoords.row + rowStep + maxRowCount) % maxRowCount,
          col: (nextCoords.col + colStep + maxColCount) % maxColCount
        };
      }
      if (wrap === "loop") {
        nextCoords = {
          row: (nextCoords.row + rowDelta + maxRowCount) % maxRowCount,
          col: (nextCoords.col + colDelta + maxColCount) % maxColCount
        };
      }
      if (wrap === "nowrap") {
        nextCoords = {
          row: nextCoords.row + rowDelta,
          col: nextCoords.col + colDelta
        };
      }
      if (nextCoords.row === fromCoords.row && nextCoords.col === fromCoords.col) {
        return void 0;
      }
      const nextCell = this.inputs.grid.getCell(nextCoords);
      if (nextCell !== void 0 && nextCell !== fromCell && (allowDisabled || this.inputs.gridFocus.isFocusable(nextCell))) {
        return nextCoords;
      }
    }
    return void 0;
  }
};
var GridSelection = class {
  inputs;
  _undoList = signal([]);
  constructor(inputs) {
    this.inputs = inputs;
  }
  undo() {
    for (const [cell, oldState] of this._undoList()) {
      cell.selected.set(oldState);
    }
    this._undoList.set([]);
  }
  select(fromCoords, toCoords) {
    this._updateState(fromCoords, toCoords ?? fromCoords, () => true);
  }
  deselect(fromCoords, toCoords) {
    this._updateState(fromCoords, toCoords ?? fromCoords, () => false);
  }
  toggle(fromCoords, toCoords) {
    this._updateState(fromCoords, toCoords ?? fromCoords, (oldState) => !oldState);
  }
  selectAll() {
    this._updateState({
      row: 0,
      col: 0
    }, {
      row: this.inputs.grid.maxRowCount(),
      col: this.inputs.grid.maxColCount()
    }, () => true);
  }
  deselectAll() {
    this._updateState({
      row: 0,
      col: 0
    }, {
      row: this.inputs.grid.maxRowCount(),
      col: this.inputs.grid.maxColCount()
    }, () => false);
  }
  isSelectable(cell) {
    return cell.selectable() && !cell.disabled();
  }
  *_validCells(fromCoords, toCoords) {
    const startRow = Math.min(fromCoords.row, toCoords.row);
    const startCol = Math.min(fromCoords.col, toCoords.col);
    const endRow = Math.max(fromCoords.row, toCoords.row);
    const endCol = Math.max(fromCoords.col, toCoords.col);
    const visited = /* @__PURE__ */ new Set();
    for (let row = startRow; row < endRow + 1; row++) {
      for (let col = startCol; col < endCol + 1; col++) {
        const cell = this.inputs.grid.getCell({
          row,
          col
        });
        if (cell === void 0) continue;
        if (!this.isSelectable(cell)) continue;
        if (visited.has(cell)) continue;
        visited.add(cell);
        yield cell;
      }
    }
  }
  _updateState(fromCoords, toCoords, stateFn) {
    const undoList = [];
    for (const cell of this._validCells(fromCoords, toCoords)) {
      const oldState = cell.selected();
      undoList.push([cell, oldState]);
      cell.selected.set(stateFn(oldState));
    }
    this._undoList.set(undoList);
  }
};
var Grid = class {
  inputs;
  data;
  focusBehavior;
  navigationBehavior;
  selectionBehavior;
  selectionAnchor = linkedSignal(() => this.focusBehavior.activeCoords());
  selectionAnchorCell = computed2(() => this.data.getCell(this.selectionAnchor()));
  selectionStabled = signal(true);
  allSelected = computed2(() => this.data.cells().flat().filter((c) => this.selectionBehavior.isSelectable(c)).every((c) => c.selected()));
  gridTabIndex = () => this.focusBehavior.gridTabIndex();
  gridDisabled = () => this.focusBehavior.gridDisabled();
  activeDescendant = () => this.focusBehavior.activeDescendant();
  constructor(inputs) {
    this.inputs = inputs;
    this.data = new GridData(inputs);
    this.focusBehavior = new GridFocus(__spreadProps(__spreadValues({}, inputs), {
      grid: this.data
    }));
    this.navigationBehavior = new GridNavigation(__spreadProps(__spreadValues({}, inputs), {
      grid: this.data,
      gridFocus: this.focusBehavior
    }));
    this.selectionBehavior = new GridSelection(__spreadProps(__spreadValues({}, inputs), {
      grid: this.data,
      gridFocus: this.focusBehavior
    }));
  }
  rowIndex(cell) {
    const index = this.data.getCoords(cell)?.row;
    return index !== void 0 ? index + 1 : void 0;
  }
  colIndex(cell) {
    const index = this.data.getCoords(cell)?.col;
    return index !== void 0 ? index + 1 : void 0;
  }
  cellTabIndex(cell) {
    return this.focusBehavior.getCellTabIndex(cell);
  }
  up(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peek(direction.Up, this.selectionAnchor(), "nowrap", true)) : this.navigationBehavior.advance(direction.Up), opts);
  }
  down(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peek(direction.Down, this.selectionAnchor(), "nowrap", true)) : this.navigationBehavior.advance(direction.Down), opts);
  }
  left(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peek(direction.Left, this.selectionAnchor(), "nowrap", true)) : this.navigationBehavior.advance(direction.Left), opts);
  }
  right(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peek(direction.Right, this.selectionAnchor(), "nowrap", true)) : this.navigationBehavior.advance(direction.Right), opts);
  }
  first(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peekFirst(void 0, true)) : this.navigationBehavior.first(), opts);
  }
  firstInRow(opts = {}) {
    const row = this.focusBehavior.activeCoords().row;
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peekFirst(row, true)) : this.navigationBehavior.first(row), opts);
  }
  last(opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peekLast(void 0, true)) : this.navigationBehavior.last(), opts);
  }
  lastInRow(opts = {}) {
    const row = this.focusBehavior.activeCoords().row;
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.navigationBehavior.peekLast(row, true)) : this.navigationBehavior.last(row), opts);
  }
  selectRow() {
    const row = this.focusBehavior.activeCoords().row;
    this.selectionBehavior.deselectAll();
    this.selectionBehavior.select({
      row,
      col: 0
    }, {
      row,
      col: this.data.maxColCount()
    });
  }
  selectCol() {
    const col = this.focusBehavior.activeCoords().col;
    this.selectionBehavior.deselectAll();
    this.selectionBehavior.select({
      row: 0,
      col
    }, {
      row: this.data.maxRowCount(),
      col
    });
  }
  select() {
    this.selectionBehavior.select(this.focusBehavior.activeCoords());
  }
  deselect() {
    this.selectionBehavior.deselect(this.focusBehavior.activeCoords());
  }
  toggle() {
    this.selectionBehavior.toggle(this.focusBehavior.activeCoords());
  }
  toggleOne() {
    const selected = !!this.focusBehavior.activeCell()?.selected();
    if (selected) {
      this.deselect();
      return;
    }
    this.deselectAll();
    this.select();
  }
  selectAll() {
    this.selectionBehavior.selectAll();
  }
  deselectAll() {
    this.selectionBehavior.deselectAll();
  }
  gotoCell(cell, opts = {}) {
    return this._navigateWithSelection(() => opts.anchor ? this._updateSelectionAnchor(() => this.data.getCoords(cell)) : this.navigationBehavior.gotoCell(cell), opts);
  }
  setDefaultState() {
    const focusableSelectedCell = this.data.cells().flat().filter((c) => this.focusBehavior.isFocusable(c)).find((c) => c.selected());
    if (focusableSelectedCell !== void 0) {
      this.focusBehavior.focusCell(focusableSelectedCell);
      return true;
    }
    const firstFocusableCoords = this.navigationBehavior.peekFirst();
    if (firstFocusableCoords !== void 0) {
      return this.focusBehavior.focusCoordinates(firstFocusableCoords);
    }
    return false;
  }
  resetState() {
    if (this.focusBehavior.stateEmpty()) {
      return this.setDefaultState();
    }
    if (this.focusBehavior.stateStale()) {
      const activeCell = this.focusBehavior.activeCell();
      const activeCoords = this.focusBehavior.activeCoords();
      if (activeCell && this.focusBehavior.focusCell(activeCell)) {
        return true;
      }
      if (this.focusBehavior.focusCoordinates(activeCoords)) {
        return true;
      }
      const maxRow = this.data.maxRowCount() - 1;
      const targetRow = Math.min(activeCoords.row, maxRow);
      if (targetRow >= 0) {
        if (this.focusBehavior.focusCoordinates({
          row: targetRow,
          col: activeCoords.col
        })) {
          return true;
        }
        const colCount = this.data.getColCount(targetRow);
        if (colCount !== void 0) {
          const targetCol = Math.min(activeCoords.col, colCount - 1);
          if (targetCol >= 0 && this.focusBehavior.focusCoordinates({
            row: targetRow,
            col: targetCol
          })) {
            return true;
          }
        }
        const firstInRow = this.navigationBehavior.peekFirst(targetRow);
        if (firstInRow !== void 0 && this.focusBehavior.focusCoordinates(firstInRow)) {
          return true;
        }
      }
      const firstAvailable = this.navigationBehavior.peekFirst();
      if (firstAvailable !== void 0 && this.focusBehavior.focusCoordinates(firstAvailable)) {
        return true;
      }
      this.focusBehavior.activeCell.set(void 0);
      this.focusBehavior.activeCoords.set({
        row: -1,
        col: -1
      });
    }
    return false;
  }
  _updateSelectionAnchor(peekFn) {
    const coords = peekFn();
    const success = coords !== void 0;
    if (!success) return false;
    this.selectionAnchor.set(coords);
    return success;
  }
  _updateRangeSelection() {
    if (!this.selectionStabled()) {
      this.selectionBehavior.undo();
    }
    this.selectionBehavior.select(...this._getSelectionCoords(this.focusBehavior.activeCoords(), this.selectionAnchor()));
  }
  _getSelectionCoords(startCoords, endCoords) {
    const startCell = this.data.getCell(startCoords);
    const endCell = this.data.getCell(endCoords);
    const allCoords = [...this.data.getAllCoords(startCell), ...this.data.getAllCoords(endCell)];
    const allRows = allCoords.map((c) => c.row);
    const allCols = allCoords.map((c) => c.col);
    const fromCoords = {
      row: Math.min(...allRows),
      col: Math.min(...allCols)
    };
    const toCoords = {
      row: Math.max(...allRows),
      col: Math.max(...allCols)
    };
    return [fromCoords, toCoords];
  }
  _navigateWithSelection(op, opts = {}) {
    const success = op();
    if (!success) return false;
    if (opts.anchor) {
      this._updateRangeSelection();
      this.selectionStabled.set(false);
      return success;
    }
    this.selectionStabled.set(true);
    if (opts.select) {
      this.select();
      return success;
    }
    if (opts.selectOne) {
      this.deselectAll();
      this.select();
      return success;
    }
    if (opts.toggle) {
      this.toggle();
      return success;
    }
    if (opts.toggleOne) {
      const selected = !!this.focusBehavior.activeCell()?.selected();
      this.deselectAll();
      if (!selected) {
        this.select();
      }
      return success;
    }
    return success;
  }
};
var GridPattern = class {
  inputs;
  gridBehavior;
  cells = computed2(() => this.gridBehavior.data.cells());
  tabIndex = computed2(() => this.gridBehavior.gridTabIndex());
  disabled = computed2(() => this.gridBehavior.gridDisabled());
  multiSelectable = computed2(() => this.inputs.enableSelection() ? this.inputs.multi() : void 0);
  activeDescendant = computed2(() => this.gridBehavior.activeDescendant());
  activeCell = computed2(() => this.gridBehavior.focusBehavior.activeCell());
  anchorCell = computed2(() => this.multiSelectable() ? this.gridBehavior.selectionAnchorCell() : void 0);
  pauseNavigation = computed2(() => this.gridBehavior.data.cells().flat().reduce((res, c) => res || c.isActivated(), false));
  isFocused = signal(false);
  hasBeenInteracted = signal(false);
  dragging = signal(false);
  prevColKey = computed2(() => this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft");
  nextColKey = computed2(() => this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight");
  keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    if (this.pauseNavigation()) {
      return manager;
    }
    const opts = {
      selectOne: this.inputs.enableSelection() && this.inputs.selectionMode() === "follow"
    };
    manager.on("ArrowUp", () => this.gridBehavior.up(opts), {
      ignoreRepeat: false
    }).on("ArrowDown", () => this.gridBehavior.down(opts), {
      ignoreRepeat: false
    }).on(this.prevColKey(), () => this.gridBehavior.left(opts), {
      ignoreRepeat: false
    }).on(this.nextColKey(), () => this.gridBehavior.right(opts), {
      ignoreRepeat: false
    }).on("Home", () => this.gridBehavior.firstInRow(opts)).on("End", () => this.gridBehavior.lastInRow(opts)).on([Modifier.Ctrl], "Home", () => this.gridBehavior.first(opts)).on([Modifier.Ctrl], "End", () => this.gridBehavior.last(opts));
    if (this.inputs.enableSelection() && this.inputs.selectionMode() === "explicit") {
      manager.on(/Enter| /, () => this.inputs.multi() ? this.gridBehavior.toggle() : this.gridBehavior.toggleOne());
    }
    if (this.inputs.enableSelection() && this.inputs.multi()) {
      manager.on([Modifier.Ctrl, Modifier.Meta], "A", () => {
        if (this.gridBehavior.allSelected()) {
          this.gridBehavior.deselectAll();
        } else {
          this.gridBehavior.selectAll();
        }
      }).on([Modifier.Shift], " ", () => this.gridBehavior.selectRow()).on([Modifier.Ctrl, Modifier.Meta], " ", () => this.gridBehavior.selectCol());
    }
    return manager;
  });
  clickManager = computed2(() => {
    const manager = new ClickEventManager();
    if (!this.inputs.enableSelection()) {
      manager.on((e) => {
        const cell = this.inputs.getCell(_getEventTarget(e));
        if (!cell || !this.gridBehavior.focusBehavior.isFocusable(cell)) return;
        this.gridBehavior.gotoCell(cell);
      });
    }
    if (this.inputs.enableSelection()) {
      manager.on((e) => {
        const cell = this.inputs.getCell(_getEventTarget(e));
        if (!cell || !this.gridBehavior.focusBehavior.isFocusable(cell)) return;
        this.gridBehavior.gotoCell(cell, {
          selectOne: this.inputs.selectionMode() === "follow",
          toggleOne: this.inputs.selectionMode() === "explicit" && !this.inputs.multi(),
          toggle: this.inputs.selectionMode() === "explicit" && this.inputs.multi()
        });
      });
      if (this.inputs.multi()) {
        manager.on([Modifier.Ctrl, Modifier.Meta], (e) => {
          const cell = this.inputs.getCell(_getEventTarget(e));
          if (!cell || !this.gridBehavior.focusBehavior.isFocusable(cell)) return;
          this.gridBehavior.gotoCell(cell, {
            toggle: true
          });
        });
      }
    }
    return manager;
  });
  _maybeDeletion = signal(false);
  _deletion = signal(false);
  _stateStale = signal(false);
  constructor(inputs) {
    this.inputs = inputs;
    this.gridBehavior = new Grid(__spreadProps(__spreadValues({}, inputs), {
      cells: computed2(() => this.inputs.rows().map((row) => row.inputs.cells()))
    }));
  }
  validate() {
    const violations = [];
    const rows = this.inputs.rows();
    for (const row of rows) {
      if (row.inputs.cells().length === 0) {
        violations.push("ngGridRow must contain at least one ngGridCell.");
      }
    }
    return violations;
  }
  onKeydown(event) {
    if (this.disabled()) return;
    this.hasBeenInteracted.set(true);
    this.activeCell()?.onKeydown(event);
    this.keydown().handle(event);
  }
  onClick(event) {
    if (this.disabled()) return;
    this.hasBeenInteracted.set(true);
    this.clickManager().handle(event);
  }
  onFocusIn(event) {
    this.isFocused.set(true);
    this.hasBeenInteracted.set(true);
    const cell = this.inputs.getCell(_getEventTarget(event));
    if (!cell || !this.gridBehavior.focusBehavior.isFocusable(cell)) return;
    cell.onFocusIn(event);
    if (cell !== this.activeCell()) {
      this.gridBehavior.gotoCell(cell);
    }
  }
  onFocusOut(event) {
    const blurTarget = _getEventTarget(event);
    const cell = this.inputs.getCell(blurTarget);
    cell?.onFocusOut(event);
    const focusTarget = event.relatedTarget;
    if (this.inputs.element().contains(focusTarget)) return;
    if (focusTarget === null) {
      this._maybeDeletion.set(true);
    }
    this.isFocused.set(false);
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted()) return;
    this.gridBehavior.setDefaultState();
  }
  resetStateEffect() {
    const hasReset = this.gridBehavior.resetState();
    if (hasReset) {
      if (this._maybeDeletion()) {
        this._deletion.set(true);
      } else {
        this._stateStale.set(true);
      }
    }
    this._maybeDeletion.set(false);
  }
  resetFocusEffect() {
    const stateStale = this._stateStale();
    if (!stateStale) return;
    const isFocused = untracked(() => this.isFocused());
    const isRoving = untracked(() => this.inputs.focusMode() === "roving");
    const activeCell = untracked(() => this.activeCell());
    if (isRoving && activeCell !== void 0 && isFocused) {
      if (!activeCell.isFocused()) {
        activeCell.focus();
      }
    }
    this._stateStale.set(false);
  }
  restoreFocusEffect() {
    const deletion = this._deletion();
    if (!deletion) return;
    const isRoving = untracked(() => this.inputs.focusMode() === "roving");
    const activeCell = untracked(() => this.activeCell());
    if (isRoving && activeCell !== void 0) {
      if (!activeCell.isFocused()) {
        activeCell.focus();
      }
    }
    this._deletion.set(false);
  }
  focusEffect() {
    const activeCell = this.activeCell();
    const gridFocused = untracked(() => this.isFocused());
    if (activeCell === void 0 || !gridFocused) return;
    const isRoving = untracked(() => this.inputs.focusMode() === "roving");
    const cellFocused = untracked(() => activeCell.isFocused());
    if (isRoving && !cellFocused) {
      activeCell.focus();
    }
  }
};
var GridRowPattern = class {
  inputs;
  rowIndex;
  constructor(inputs) {
    this.inputs = inputs;
    this.rowIndex = inputs.rowIndex;
  }
};
var GridCellPattern = class {
  inputs;
  id = () => this.inputs.id();
  element = () => this.inputs.element();
  isFocused = signal(false);
  selected;
  selectable = () => this.inputs.selectable();
  disabled = computed2(() => this.inputs.disabled() || (this.inputs.widget()?.inputs.disabled() ?? false));
  rowSpan = () => this.inputs.rowSpan();
  colSpan = () => this.inputs.colSpan();
  active = computed2(() => this.inputs.grid().activeCell() === this);
  anchor = computed2(() => this.inputs.grid().anchorCell() === this ? true : void 0);
  ariaSelected = computed2(() => this.inputs.grid().inputs.enableSelection() && this.selectable() ? this.selected() : void 0);
  ariaRowIndex = computed2(() => this.inputs.row().rowIndex() ?? this.inputs.rowIndex() ?? this.inputs.grid().gridBehavior.rowIndex(this));
  ariaColIndex = computed2(() => this.inputs.colIndex() ?? this.inputs.grid().gridBehavior.colIndex(this));
  _tabIndex = computed2(() => this.inputs.grid().gridBehavior.cellTabIndex(this));
  tabIndex = computed2(() => {
    if (this.inputs.widget()) {
      return -1;
    }
    return this._tabIndex();
  });
  widget = () => this.inputs.widget();
  isActivated = computed2(() => this.widget()?.isActivated() ?? false);
  constructor(inputs) {
    this.inputs = inputs;
    this.selected = inputs.selected;
  }
  onKeydown(event) {
    if (this.disabled()) return;
    this.widget()?.onKeydown(event);
  }
  onFocusIn(event) {
    this.isFocused.set(true);
    const focusTarget = _getEventTarget(event);
    const widget = this.inputs.getWidget(focusTarget);
    if (!widget) return;
    widget.onFocusIn(event);
  }
  onFocusOut(event) {
    const blurTarget = _getEventTarget(event);
    const widget = this.inputs.getWidget(blurTarget);
    widget?.onFocusOut(event);
    const focusTarget = event.relatedTarget;
    if (this.element().contains(focusTarget)) return;
    this.isFocused.set(false);
  }
  focus() {
    const widget = this.widget();
    if (widget) {
      widget.focus();
    } else {
      this.element().focus();
    }
  }
  widgetTabIndex() {
    return this._tabIndex();
  }
};
function resolveElement(resolver, context) {
  if (typeof resolver === "function") {
    return resolver(context) ?? void 0;
  }
  return (resolver instanceof ElementRef ? resolver.nativeElement : resolver) ?? void 0;
}
var GridCellWidgetPattern = class {
  inputs;
  element = () => this.inputs.element();
  widgetHost = () => resolveElement(this.inputs.focusTarget(), this.element()) ?? this.element();
  disabled = computed2(() => this.inputs.disabled() || this.inputs.cell().disabled());
  tabIndex = computed2(() => {
    if (this.inputs.focusTarget()) {
      return -1;
    }
    return this.inputs.cell().widgetTabIndex();
  });
  active = computed2(() => this.inputs.cell().active() && this.inputs.cell().widget() === this);
  isActivated = signal(false);
  lastActivateEvent = signal(void 0);
  lastDeactivateEvent = signal(void 0);
  keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    if (this.inputs.widgetType() === "simple") {
      return manager.on("Enter", (e) => this.inputs.onActivate?.(e), {
        preventDefault: false,
        stopPropagation: false
      }).on(" ", (e) => this.inputs.onActivate?.(e), {
        preventDefault: false,
        stopPropagation: false
      });
    }
    if (this.isActivated()) {
      manager.on("Escape", (e) => this.deactivate(e));
      if (this.inputs.widgetType() === "editable") {
        manager.on("Enter", (e) => this.deactivate(e));
      }
      return manager;
    }
    manager.on("Enter", (e) => this.activate(e));
    if (this.inputs.widgetType() === "editable") {
      manager.on([Modifier.Shift, Modifier.None], /^[a-zA-Z0-9]$/, (e) => this.activate(e), {
        preventDefault: false
      });
    }
    return manager;
  });
  constructor(inputs) {
    this.inputs = inputs;
  }
  onKeydown(event) {
    if (this.disabled()) return;
    this.keydown().handle(event);
  }
  onFocusIn(event) {
    if (this.inputs.widgetType() === "simple") return;
    const focusTarget = _getEventTarget(event);
    if (this.widgetHost().contains(focusTarget) && this.widgetHost() !== focusTarget) {
      this.activate(event);
    }
  }
  onFocusOut(event) {
    const focusTarget = event.relatedTarget;
    if (this.widgetHost().contains(focusTarget)) return;
    this.deactivate(event);
  }
  focus() {
    this.widgetHost().focus();
  }
  activationEffect() {
    if (this.isActivated()) {
      const event = this.lastActivateEvent();
      this.inputs.onActivate?.(event);
      if (this.inputs.focusTarget()) {
        this.focus();
      }
    }
  }
  deactivationEffect() {
    const event = this.lastDeactivateEvent();
    if (event) {
      this.inputs.onDeactivate?.(event);
      if (event instanceof KeyboardEvent) {
        this.focus();
      }
    }
  }
  activate(event) {
    if (this.isActivated()) return;
    if (this.inputs.widgetType() === "simple") return;
    this.isActivated.set(true);
    this.lastActivateEvent.set(event);
  }
  deactivate(event) {
    if (!this.isActivated()) return;
    this.isActivated.set(false);
    this.lastDeactivateEvent.set(event);
  }
};

// node_modules/@angular/aria/fesm2022/grid.mjs
var GRID_CELL = new InjectionToken("GRID_CELL");
var GRID_ROW = new InjectionToken("GRID_ROW");
var GRID = new InjectionToken("GRID");
var Grid2 = class _Grid {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  _rowPatterns = computed(() => this._collection.orderedItems().map((r) => r._pattern), ...ngDevMode ? [{
    debugName: "_rowPatterns"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  enableSelection = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "enableSelection"
  } : {}), {
    transform: booleanAttribute
  }));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  focusMode = input("roving", ...ngDevMode ? [{
    debugName: "focusMode"
  }] : []);
  rowWrap = input("loop", ...ngDevMode ? [{
    debugName: "rowWrap"
  }] : []);
  colWrap = input("loop", ...ngDevMode ? [{
    debugName: "colWrap"
  }] : []);
  multi = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multi"
  } : {}), {
    transform: booleanAttribute
  }));
  selectionMode = input("follow", ...ngDevMode ? [{
    debugName: "selectionMode"
  }] : []);
  tabIndex = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "tabIndex"
  } : {}), {
    alias: "tabindex",
    transform: tabIndexTransform
  }));
  _pattern = new GridPattern(__spreadProps(__spreadValues({}, this), {
    rows: this._rowPatterns,
    getCell: (e) => this._getCell(e),
    element: () => this.element
  }));
  activeDescendant = computed(() => this._pattern.activeDescendant(), ...ngDevMode ? [{
    debugName: "activeDescendant"
  }] : []);
  constructor() {
    afterRenderEffect({
      write: () => this._pattern.setDefaultStateEffect()
    });
    afterRenderEffect({
      write: () => this._pattern.resetStateEffect()
    });
    afterRenderEffect({
      write: () => this._pattern.resetFocusEffect()
    });
    afterRenderEffect({
      write: () => this._pattern.restoreFocusEffect()
    });
    afterRenderEffect({
      write: () => this._pattern.focusEffect()
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          reportViolations(this._pattern.validate(), this.element);
        }
      });
    }
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  scrollActiveCellIntoView(options = {
    block: "nearest"
  }) {
    this._pattern.activeCell()?.element().scrollIntoView(options);
  }
  _getCell(element) {
    let target = element;
    while (target) {
      for (const row of this._rowPatterns()) {
        for (const cell of row.inputs.cells()) {
          if (cell.element() === target) {
            return cell;
          }
        }
      }
      target = target.parentElement?.closest("[ngGridCell]");
    }
    return void 0;
  }
  static \u0275fac = function Grid_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Grid)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Grid,
    selectors: [["", "ngGrid", ""]],
    hostAttrs: ["role", "grid"],
    hostVars: 4,
    hostBindings: function Grid_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Grid_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function Grid_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focusin", function Grid_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        })("focusout", function Grid_focusout_HostBindingHandler($event) {
          return ctx._pattern.onFocusOut($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("tabIndex", ctx.tabIndex() !== void 0 ? ctx.tabIndex() : ctx._pattern.tabIndex());
        \u0275\u0275attribute("aria-disabled", ctx._pattern.disabled())("aria-multiselectable", ctx._pattern.multiSelectable())("aria-activedescendant", ctx._pattern.activeDescendant());
      }
    },
    inputs: {
      enableSelection: [1, "enableSelection"],
      disabled: [1, "disabled"],
      softDisabled: [1, "softDisabled"],
      focusMode: [1, "focusMode"],
      rowWrap: [1, "rowWrap"],
      colWrap: [1, "colWrap"],
      multi: [1, "multi"],
      selectionMode: [1, "selectionMode"],
      tabIndex: [1, "tabindex", "tabIndex"]
    },
    exportAs: ["ngGrid"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: GRID,
      useExisting: _Grid
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Grid2, [{
    type: Directive,
    args: [{
      selector: "[ngGrid]",
      exportAs: "ngGrid",
      host: {
        "role": "grid",
        "[tabindex]": "tabIndex() !== undefined ? tabIndex() : _pattern.tabIndex()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-multiselectable]": "_pattern.multiSelectable()",
        "[attr.aria-activedescendant]": "_pattern.activeDescendant()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(focusin)": "_pattern.onFocusIn($event)",
        "(focusout)": "_pattern.onFocusOut($event)"
      },
      providers: [{
        provide: GRID,
        useExisting: Grid2
      }]
    }]
  }], () => [], {
    enableSelection: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enableSelection",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
        required: false
      }]
    }],
    focusMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusMode",
        required: false
      }]
    }],
    rowWrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowWrap",
        required: false
      }]
    }],
    colWrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "colWrap",
        required: false
      }]
    }],
    multi: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multi",
        required: false
      }]
    }],
    selectionMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionMode",
        required: false
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabindex",
        required: false
      }]
    }]
  });
})();
var GridCellWidget = class _GridCellWidget {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  _cell = inject(GRID_CELL);
  id = input(inject(_IdGenerator).getId("ng-grid-cell-widget-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  widgetType = input("simple", ...ngDevMode ? [{
    debugName: "widgetType"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  focusTarget = input(...ngDevMode ? [void 0, {
    debugName: "focusTarget"
  }] : []);
  activated = output();
  deactivated = output();
  tabindex = input(...ngDevMode ? [void 0, {
    debugName: "tabindex"
  }] : []);
  _tabIndex = computed(() => this.tabindex() ?? this._pattern.tabIndex(), ...ngDevMode ? [{
    debugName: "_tabIndex"
  }] : []);
  _pattern = new GridCellWidgetPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this.element,
    cell: () => this._cell._pattern,
    onActivate: (e) => this.activated.emit(e),
    onDeactivate: (e) => this.deactivated.emit(e)
  }));
  get isActivated() {
    return computed(() => this._pattern.isActivated());
  }
  constructor() {
    afterRenderEffect({
      write: () => this._pattern.activationEffect()
    });
    afterRenderEffect({
      write: () => this._pattern.deactivationEffect()
    });
  }
  activate() {
    this._pattern.activate();
  }
  deactivate() {
    this._pattern.deactivate();
  }
  static \u0275fac = function GridCellWidget_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GridCellWidget)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _GridCellWidget,
    selectors: [["", "ngGridCellWidget", ""]],
    hostAttrs: ["ngGridCellWidget", ""],
    hostVars: 4,
    hostBindings: function GridCellWidget_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("tabIndex", ctx._tabIndex());
        \u0275\u0275attribute("data-active", ctx.active())("data-active-control", ctx.isActivated() ? "widget" : "cell")("id", ctx.id());
      }
    },
    inputs: {
      id: [1, "id"],
      widgetType: [1, "widgetType"],
      disabled: [1, "disabled"],
      focusTarget: [1, "focusTarget"],
      tabindex: [1, "tabindex"]
    },
    outputs: {
      activated: "activated",
      deactivated: "deactivated"
    },
    exportAs: ["ngGridCellWidget"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GridCellWidget, [{
    type: Directive,
    args: [{
      selector: "[ngGridCellWidget]",
      exportAs: "ngGridCellWidget",
      host: {
        "ngGridCellWidget": "",
        "[attr.data-active]": "active()",
        "[attr.data-active-control]": 'isActivated() ? "widget" : "cell"',
        "[tabindex]": "_tabIndex()",
        "[attr.id]": "id()"
      }
    }]
  }], () => [], {
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }],
    widgetType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "widgetType",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    focusTarget: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusTarget",
        required: false
      }]
    }],
    activated: [{
      type: Output,
      args: ["activated"]
    }],
    deactivated: [{
      type: Output,
      args: ["deactivated"]
    }],
    tabindex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabindex",
        required: false
      }]
    }]
  });
})();
var GridCell = class _GridCell {
  _elementRef = inject(ElementRef);
  _renderer = inject(Renderer2);
  element = this._elementRef.nativeElement;
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  _widget = contentChild(GridCellWidget, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "_widget"
  } : {}), {
    descendants: true
  }));
  _widgetPattern = computed(() => this._widget()?._pattern, ...ngDevMode ? [{
    debugName: "_widgetPattern"
  }] : []);
  _row = inject(GRID_ROW);
  textDirection = inject(Directionality).valueSignal;
  id = input(inject(_IdGenerator).getId("ng-grid-cell-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  role = input("gridcell", ...ngDevMode ? [{
    debugName: "role"
  }] : []);
  rowSpan = input(1, ...ngDevMode ? [{
    debugName: "rowSpan"
  }] : []);
  colSpan = input(1, ...ngDevMode ? [{
    debugName: "colSpan"
  }] : []);
  rowIndex = input(...ngDevMode ? [void 0, {
    debugName: "rowIndex"
  }] : []);
  colIndex = input(...ngDevMode ? [void 0, {
    debugName: "colIndex"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  selected = model(false, ...ngDevMode ? [{
    debugName: "selected"
  }] : []);
  selectable = input(true, ...ngDevMode ? [{
    debugName: "selectable"
  }] : []);
  tabindex = input(...ngDevMode ? [void 0, {
    debugName: "tabindex"
  }] : []);
  _tabIndex = computed(() => this.tabindex() ?? this._pattern.tabIndex(), ...ngDevMode ? [{
    debugName: "_tabIndex"
  }] : []);
  _pattern = new GridCellPattern(__spreadProps(__spreadValues({}, this), {
    grid: this._row._gridPattern,
    row: () => this._row._pattern,
    widget: this._widgetPattern,
    getWidget: (e) => this._getWidget(e),
    element: () => this.element
  }));
  constructor() {
    afterRenderEffect({
      write: () => {
        const {
          _pattern: pattern,
          _toggleAttribute: toggle
        } = this;
        const rowSpan = pattern.rowSpan();
        const colSpan = pattern.colSpan();
        toggle("role", this.role());
        toggle("id", pattern.id());
        toggle("rowspan", rowSpan);
        toggle("colspan", colSpan);
        toggle("aria-rowspan", rowSpan);
        toggle("aria-colspan", colSpan);
        toggle("data-active", this.active());
        toggle("data-anchor", pattern.anchor());
        toggle("aria-disabled", pattern.disabled());
        toggle("aria-rowindex", pattern.ariaRowIndex());
        toggle("aria-colindex", pattern.ariaColIndex());
        toggle("aria-selected", pattern.ariaSelected());
        toggle("tabindex", this._tabIndex());
      }
    });
  }
  ngOnInit() {
    this._row._collection.register(this);
  }
  ngOnDestroy() {
    this._row._collection.unregister(this);
  }
  _toggleAttribute = (name, value) => {
    if (value == null) {
      this._renderer.removeAttribute(this.element, name);
    } else {
      this._renderer.setAttribute(this.element, name, value);
    }
  };
  _getWidget(element) {
    let target = element;
    const widget = this._widgetPattern();
    if (!widget) return void 0;
    while (target) {
      if (widget.element() === target) {
        return widget;
      }
      target = target.parentElement?.closest("[ngGridCellWidget]");
    }
    return void 0;
  }
  static \u0275fac = function GridCell_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GridCell)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _GridCell,
    selectors: [["", "ngGridCell", ""]],
    contentQueries: function GridCell_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._widget, GridCellWidget, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    inputs: {
      id: [1, "id"],
      role: [1, "role"],
      rowSpan: [1, "rowSpan"],
      colSpan: [1, "colSpan"],
      rowIndex: [1, "rowIndex"],
      colIndex: [1, "colIndex"],
      disabled: [1, "disabled"],
      selected: [1, "selected"],
      selectable: [1, "selectable"],
      tabindex: [1, "tabindex"]
    },
    outputs: {
      selected: "selectedChange"
    },
    exportAs: ["ngGridCell"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: GRID_CELL,
      useExisting: _GridCell
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GridCell, [{
    type: Directive,
    args: [{
      selector: "[ngGridCell]",
      exportAs: "ngGridCell",
      providers: [{
        provide: GRID_CELL,
        useExisting: GridCell
      }]
    }]
  }], () => [], {
    _widget: [{
      type: ContentChild,
      args: [forwardRef(() => GridCellWidget), __spreadProps(__spreadValues({}, {
        descendants: true
      }), {
        isSignal: true
      })]
    }],
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }],
    role: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "role",
        required: false
      }]
    }],
    rowSpan: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowSpan",
        required: false
      }]
    }],
    colSpan: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "colSpan",
        required: false
      }]
    }],
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: false
      }]
    }],
    colIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "colIndex",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    selected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selected",
        required: false
      }]
    }, {
      type: Output,
      args: ["selectedChange"]
    }],
    selectable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectable",
        required: false
      }]
    }],
    tabindex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabindex",
        required: false
      }]
    }]
  });
})();
var GridRow = class _GridRow {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  _cellPatterns = computed(() => this._collection.orderedItems().map((c) => c._pattern), ...ngDevMode ? [{
    debugName: "_cellPatterns"
  }] : []);
  _grid = inject(GRID);
  _gridPattern = computed(() => this._grid._pattern, ...ngDevMode ? [{
    debugName: "_gridPattern"
  }] : []);
  rowIndex = input(...ngDevMode ? [void 0, {
    debugName: "rowIndex"
  }] : []);
  _pattern = new GridRowPattern(__spreadProps(__spreadValues({}, this), {
    cells: this._cellPatterns,
    grid: this._gridPattern
  }));
  constructor() {
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
  }
  ngOnInit() {
    this._grid._collection.register(this);
  }
  ngOnDestroy() {
    this._grid._collection.unregister(this);
    this._collection.stopObserving();
  }
  static \u0275fac = function GridRow_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GridRow)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _GridRow,
    selectors: [["", "ngGridRow", ""]],
    hostAttrs: ["role", "row"],
    hostVars: 1,
    hostBindings: function GridRow_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-rowindex", ctx._pattern.rowIndex());
      }
    },
    inputs: {
      rowIndex: [1, "rowIndex"]
    },
    exportAs: ["ngGridRow"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: GRID_ROW,
      useExisting: _GridRow
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GridRow, [{
    type: Directive,
    args: [{
      selector: "[ngGridRow]",
      exportAs: "ngGridRow",
      host: {
        "role": "row",
        "[attr.aria-rowindex]": "_pattern.rowIndex()"
      },
      providers: [{
        provide: GRID_ROW,
        useExisting: GridRow
      }]
    }]
  }], () => [], {
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: false
      }]
    }]
  });
})();

export {
  Grid2 as Grid,
  GridCellWidget,
  GridCell,
  GridRow
};
//# debugId=18c54d43-d5f9-509a-a39a-eebb38ff4024
//# sourceMappingURL=chunk-HZML5S45.js.map
