import {
  DomSanitizer
} from "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  computed,
  effect,
  init_core,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import {
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// src/content/examples/v21-game-world/src/app/app.ts
init_core();
init_core();
var _forTrack0 = ($index, $item) => $item.id;
function App_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "img", 2);
    \u0275\u0275animateEnter("key-enter-animation");
    \u0275\u0275domElementEnd();
  }
}
function App_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "img", 3);
    \u0275\u0275animateEnter("key-enter-animation");
    \u0275\u0275domElementEnd();
  }
}
function App_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "div", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", ctx_r0.characterXPercent(), "%")("top", ctx_r0.characterYPercent(), "%")("background-image", "url(" + ctx_r0.characterImageUrl() + ")");
  }
}
function App_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "div", 15);
  }
  if (rf & 2) {
    const dest_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", dest_r2.position.x * 100, "%")("top", dest_r2.position.y * 100, "%");
    \u0275\u0275classProp("glowing", ctx_r0.activeDestination()?.id === dest_r2.id);
  }
}
function App_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "img", 11);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("src", ctx_r0.infoSignImageUrl());
  }
}
function App_Conditional_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "iframe", 19);
  }
  if (rf & 2) {
    \u0275\u0275domProperty("src", ctx, \u0275\u0275sanitizeResourceUrl);
  }
}
function App_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 16);
    \u0275\u0275domListener("click", function App_Conditional_18_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDialog());
    });
    \u0275\u0275domElementStart(1, "div", 17);
    \u0275\u0275domListener("click", function App_Conditional_18_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275domElementStart(2, "button", 18);
    \u0275\u0275domListener("click", function App_Conditional_18_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDialog());
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(6, App_Conditional_18_Conditional_6_Template, 1, 1, "iframe", 19);
    \u0275\u0275domElementStart(7, "button", 20);
    \u0275\u0275domListener("click", function App_Conditional_18_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDialog());
    });
    \u0275\u0275text(8, "Close");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.activeDestination()?.display);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r0.safeVideoUrl()) ? 6 : -1, tmp_2_0);
  }
}
function App_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 21);
    \u0275\u0275domListener("click", function App_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isDialogOpen.set(true));
    });
    \u0275\u0275text(1, "Enter");
    \u0275\u0275domElementEnd();
  }
}
var STAND = "assets/images/v21-event/mascot.png";
var WALK_LEFT_1 = "assets/images/v21-event/mascot-left-1.png";
var WALK_LEFT_2 = "assets/images/v21-event/mascot-left-2.png";
var WALK_RIGHT_1 = "assets/images/v21-event/mascot-right-1.png";
var WALK_RIGHT_2 = "assets/images/v21-event/mascot-right-2.png";
var WALK_UP_1 = "assets/images/v21-event/mascot-up-1.png";
var WALK_UP_2 = "assets/images/v21-event/mascot-up-2.png";
var WALK_DOWN_1 = "assets/images/v21-event/mascot-down-1.png";
var WALK_DOWN_2 = "assets/images/v21-event/mascot-down-2.png";
var START_X = 0.45;
var LEFT_X = 0.19;
var RIGHT_X = 0.85;
var PALM_TREE_X = LEFT_X;
var RED_DOOR_X = LEFT_X;
var VOLCANO_X = RIGHT_X;
var CASTLE_X = RIGHT_X;
var BOTTOM_Y = 0.6;
var TOP_Y = 0.2;
var RED_DOOR_Y = TOP_Y;
var VOLCANO_Y = TOP_Y;
var PALM_TREE_Y = BOTTOM_Y;
var START_Y = BOTTOM_Y;
var CASTLE_Y = 0.7;
var STARTING_POINT = { x: START_X, y: START_Y };
var DESTINATIONS = [
  {
    id: "d1",
    name: "Palm Tree",
    position: { x: PALM_TREE_X, y: PALM_TREE_Y },
    videoUrl: "https://www.youtube.com/embed/FteCOhQb4Ow",
    display: "What's new in Angular AI"
  },
  {
    id: "d2",
    name: "Red Door",
    position: { x: RED_DOOR_X, y: RED_DOOR_Y },
    videoUrl: "https://www.youtube.com/embed/Cegc5JtWbrI",
    display: "Meet Angular Aria"
  },
  {
    id: "d3",
    name: "Volcano",
    position: { x: VOLCANO_X, y: VOLCANO_Y },
    videoUrl: "https://www.youtube.com/embed/7v8mIW9_NXw",
    display: "Introducing Signal Forms"
  },
  {
    id: "d4",
    name: "Castle",
    position: { x: CASTLE_X, y: CASTLE_Y },
    videoUrl: "https://www.youtube.com/embed/wiWUpCsJ9Os",
    display: "Say hello to Angular's new Mascot!"
  }
];
var ALL_ROAD_SEGMENTS = [
  // Road 1 (Dest 1 <-> Start)
  {
    id: "r1",
    orientation: "horizontal",
    fixedCoordinate: PALM_TREE_Y,
    start: PALM_TREE_X,
    end: START_X
  },
  // Road 2 (Palm Tree <-> Red Door)
  {
    id: "r2",
    orientation: "vertical",
    fixedCoordinate: PALM_TREE_X,
    start: RED_DOOR_Y,
    end: PALM_TREE_Y
  },
  // Road 3 (Dest 2 <-> Dest 3)
  {
    id: "r3",
    orientation: "horizontal",
    fixedCoordinate: RED_DOOR_Y,
    start: RED_DOOR_X,
    end: VOLCANO_X
  },
  // Road 4 (Dest 3 <-> Dest 4)
  { id: "r4", orientation: "vertical", fixedCoordinate: VOLCANO_X, start: VOLCANO_Y, end: CASTLE_Y }
];
var MOVE_STEP = 25e-4;
var ANIMATION_SPEED = 28;
var MOVE_TOLERANCE = 2e-3;
var DESTINATION_TOLERANCE = 5e-3;
var App = class _App {
  characterPosition = signal(
    STARTING_POINT,
    ...ngDevMode ? [{ debugName: "characterPosition" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isDialogOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "isDialogOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  visitedKeyDestinations = signal(
    /* @__PURE__ */ new Set(),
    ...ngDevMode ? [{ debugName: "visitedKeyDestinations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  keysToShow = computed(
    () => Array.from(this.visitedKeyDestinations()),
    ...ngDevMode ? [{ debugName: "keysToShow" }] : (
      /* istanbul ignore next */
      []
    )
  );
  allKeysCollected = computed(
    () => this.keysToShow().length === 3,
    ...ngDevMode ? [{ debugName: "allKeysCollected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showMascot = signal(
    false,
    ...ngDevMode ? [{ debugName: "showMascot" }] : (
      /* istanbul ignore next */
      []
    )
  );
  destinations = signal(
    DESTINATIONS,
    ...ngDevMode ? [{ debugName: "destinations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  walkingDirection = signal(
    null,
    ...ngDevMode ? [{ debugName: "walkingDirection" }] : (
      /* istanbul ignore next */
      []
    )
  );
  walkFrame = signal(
    0,
    ...ngDevMode ? [{ debugName: "walkFrame" }] : (
      /* istanbul ignore next */
      []
    )
  );
  characterImageUrl = computed(
    () => {
      if (this.activeDestination()) {
        return STAND;
      }
      const direction = this.walkingDirection();
      const frame = this.walkFrame();
      const animationFrame = Math.floor(frame / ANIMATION_SPEED) % 2;
      switch (direction) {
        case "left":
          return animationFrame === 0 ? WALK_LEFT_1 : WALK_LEFT_2;
        case "right":
          return animationFrame === 0 ? WALK_RIGHT_1 : WALK_RIGHT_2;
        case "up":
          return animationFrame === 0 ? WALK_UP_1 : WALK_UP_2;
        case "down":
          return animationFrame === 0 ? WALK_DOWN_1 : WALK_DOWN_2;
        default:
          return STAND;
      }
    },
    ...ngDevMode ? [{ debugName: "characterImageUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  safeVideoUrl = signal(
    null,
    ...ngDevMode ? [{ debugName: "safeVideoUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pressedKeys = signal(
    /* @__PURE__ */ new Set(),
    ...ngDevMode ? [{ debugName: "pressedKeys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  infoSignImageUrl = computed(
    () => {
      const activeDest = this.activeDestination();
      if (this.allKeysCollected() && this.showMascot()) {
        return "assets/images/v21-event/congrats-sign.png";
      } else if (!activeDest) {
        return "assets/images/v21-event/welcome-sign.png";
      } else if (activeDest.name === "Castle") {
        return this.allKeysCollected() ? "assets/images/v21-event/castle-sign.png" : "assets/images/v21-event/entry-denied-sign.png";
      } else {
        return "assets/images/v21-event/enter-sign.png";
      }
    },
    ...ngDevMode ? [{ debugName: "infoSignImageUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sanitizer = inject(DomSanitizer);
  constructor() {
    effect(() => {
      const destination = this.activeDestination();
      if (destination?.videoUrl) {
        this.safeVideoUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(destination.videoUrl));
      } else {
        this.safeVideoUrl.set(null);
      }
    });
    this.gameLoop();
  }
  gameLoop() {
    const keys = this.pressedKeys();
    if (!this.isDialogOpen()) {
      const currentPos = this.characterPosition();
      let newPos = __spreadValues({}, currentPos);
      let moveDirection = null;
      if (keys.has("ArrowUp")) {
        newPos.y -= MOVE_STEP;
        moveDirection = "vertical";
        this.walkingDirection.set("up");
      } else if (keys.has("ArrowDown")) {
        newPos.y += MOVE_STEP;
        moveDirection = "vertical";
        this.walkingDirection.set("down");
      } else if (keys.has("ArrowLeft")) {
        newPos.x -= MOVE_STEP;
        moveDirection = "horizontal";
        this.walkingDirection.set("left");
      } else if (keys.has("ArrowRight")) {
        newPos.x += MOVE_STEP;
        moveDirection = "horizontal";
        this.walkingDirection.set("right");
      } else {
        this.walkingDirection.set(null);
      }
      if (moveDirection && this.isMoveAllowed(currentPos, newPos, moveDirection)) {
        this.characterPosition.set(newPos);
        this.walkFrame.update((frame) => frame + 1);
      }
    }
    requestAnimationFrame(() => this.gameLoop());
  }
  // 5. COMPUTED SIGNALS (DERIVED STATE)
  characterXPercent = computed(
    () => this.characterPosition().x * 100,
    ...ngDevMode ? [{ debugName: "characterXPercent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  characterYPercent = computed(
    () => this.characterPosition().y * 100,
    ...ngDevMode ? [{ debugName: "characterYPercent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeDestination = computed(
    () => {
      const pos = this.characterPosition();
      for (const dest of this.destinations()) {
        const distance = Math.sqrt(Math.pow(pos.x - dest.position.x, 2) + Math.pow(pos.y - dest.position.y, 2));
        if (distance < DESTINATION_TOLERANCE) {
          return dest;
        }
      }
      return null;
    },
    ...ngDevMode ? [{ debugName: "activeDestination" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // 6. EVENT HANDLERS & METHODS
  handleKeydown(event) {
    if (this.isDialogOpen() && event.key !== "Escape") {
      return;
    }
    this.preventArrowDefault(event);
    this.pressedKeys.update((keys) => keys.add(event.key));
    if (event.key === "Enter" && this.activeDestination() && (this.activeDestination()?.id !== "d4" || this.allKeysCollected())) {
      this.isDialogOpen.set(true);
    }
    if (event.key === "Escape" && this.isDialogOpen()) {
      this.closeDialog();
    }
  }
  handleKeyup(event) {
    this.preventArrowDefault(event);
    this.pressedKeys.update((keys) => {
      keys.delete(event.key);
      return keys;
    });
  }
  preventArrowDefault(event) {
    const arrowKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (arrowKeys.includes(event.key)) {
      event.preventDefault();
    }
  }
  handleButtonPress(key) {
    this.pressedKeys.update((keys) => keys.add(key));
  }
  handleButtonRelease(key) {
    this.pressedKeys.update((keys) => {
      keys.delete(key);
      return keys;
    });
  }
  closeDialog() {
    const activeDest = this.activeDestination();
    if (activeDest && ["d1", "d2", "d3"].includes(activeDest.id)) {
      this.visitedKeyDestinations.update((visited) => {
        if (!visited.has(activeDest.id)) {
          visited.add(activeDest.id);
          return new Set(visited);
        }
        return visited;
      });
    }
    if (activeDest?.id === "d4" && this.allKeysCollected()) {
      this.showMascot.set(true);
    }
    this.isDialogOpen.set(false);
  }
  isMoveAllowed(currentPos, newPos, direction) {
    let currentRoad = null;
    let minDistance = Infinity;
    for (const road of ALL_ROAD_SEGMENTS) {
      if (direction === "horizontal" && road.orientation === "horizontal") {
        const distance = Math.abs(currentPos.y - road.fixedCoordinate);
        if (distance < minDistance) {
          minDistance = distance;
          currentRoad = road;
        }
      } else if (direction === "vertical" && road.orientation === "vertical") {
        const distance = Math.abs(currentPos.x - road.fixedCoordinate);
        if (distance < minDistance) {
          minDistance = distance;
          currentRoad = road;
        }
      }
    }
    if (!currentRoad || minDistance > MOVE_TOLERANCE) {
      return false;
    }
    if (currentRoad.orientation === "horizontal") {
      return newPos.x >= Math.min(currentRoad.start, currentRoad.end) - MOVE_TOLERANCE && newPos.x <= Math.max(currentRoad.start, currentRoad.end) + MOVE_TOLERANCE;
    } else {
      return newPos.y >= Math.min(currentRoad.start, currentRoad.end) - MOVE_TOLERANCE && newPos.y <= Math.max(currentRoad.start, currentRoad.end) + MOVE_TOLERANCE;
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], hostBindings: function App_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown", function App_keydown_HostBindingHandler($event) {
        return ctx.handleKeydown($event);
      }, \u0275\u0275resolveWindow)("keyup", function App_keyup_HostBindingHandler($event) {
        return ctx.handleKeyup($event);
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 20, vars: 7, consts: [[1, "game-container"], [1, "keys-container"], ["src", "assets/images/v21-event/key.png", 1, "key-icon"], ["src", "assets/images/v21-event/mascot.png", 1, "mascot-icon"], [1, "character", 3, "left", "top", "background-image"], [1, "destination-hotspot", 3, "left", "top", "glowing"], [1, "d-pad"], [1, "d-pad-button", "up", 3, "mousedown", "mouseup", "mouseleave", "touchstart", "touchend"], [1, "d-pad-button", "left", 3, "mousedown", "mouseup", "mouseleave", "touchstart", "touchend"], [1, "d-pad-button", "right", 3, "mousedown", "mouseup", "mouseleave", "touchstart", "touchend"], [1, "d-pad-button", "down", 3, "mousedown", "mouseup", "mouseleave", "touchstart", "touchend"], ["alt", "Info Sign", 1, "info-sign", 3, "src"], [1, "dialog-overlay"], [1, "explore-button"], [1, "character"], [1, "destination-hotspot"], [1, "dialog-overlay", 3, "click"], [1, "dialog-content", 3, "click"], [1, "close-icon", 3, "click"], ["credentialless", "", "frameborder", "0", "allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure", "allowfullscreen", "", 3, "src"], [1, "close-button", 3, "click"], [1, "explore-button", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275repeaterCreate(2, App_For_3_Template, 1, 0, "img", 2, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275conditionalCreate(4, App_Conditional_4_Template, 1, 0, "img", 3);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(5, App_Conditional_5_Template, 1, 6, "div", 4);
      \u0275\u0275repeaterCreate(6, App_For_7_Template, 1, 6, "div", 5, _forTrack0);
      \u0275\u0275domElementStart(8, "div", 6)(9, "button", 7);
      \u0275\u0275domListener("mousedown", function App_Template_button_mousedown_9_listener() {
        return ctx.handleButtonPress("ArrowUp");
      })("mouseup", function App_Template_button_mouseup_9_listener() {
        return ctx.handleButtonRelease("ArrowUp");
      })("mouseleave", function App_Template_button_mouseleave_9_listener() {
        return ctx.handleButtonRelease("ArrowUp");
      })("touchstart", function App_Template_button_touchstart_9_listener() {
        return ctx.handleButtonPress("ArrowUp");
      })("touchend", function App_Template_button_touchend_9_listener() {
        return ctx.handleButtonRelease("ArrowUp");
      });
      \u0275\u0275text(10, " \u25B2 ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(11, "button", 8);
      \u0275\u0275domListener("mousedown", function App_Template_button_mousedown_11_listener() {
        return ctx.handleButtonPress("ArrowLeft");
      })("mouseup", function App_Template_button_mouseup_11_listener() {
        return ctx.handleButtonRelease("ArrowLeft");
      })("mouseleave", function App_Template_button_mouseleave_11_listener() {
        return ctx.handleButtonRelease("ArrowLeft");
      })("touchstart", function App_Template_button_touchstart_11_listener() {
        return ctx.handleButtonPress("ArrowLeft");
      })("touchend", function App_Template_button_touchend_11_listener() {
        return ctx.handleButtonRelease("ArrowLeft");
      });
      \u0275\u0275text(12, " \u25C0 ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(13, "button", 9);
      \u0275\u0275domListener("mousedown", function App_Template_button_mousedown_13_listener() {
        return ctx.handleButtonPress("ArrowRight");
      })("mouseup", function App_Template_button_mouseup_13_listener() {
        return ctx.handleButtonRelease("ArrowRight");
      })("mouseleave", function App_Template_button_mouseleave_13_listener() {
        return ctx.handleButtonRelease("ArrowRight");
      })("touchstart", function App_Template_button_touchstart_13_listener() {
        return ctx.handleButtonPress("ArrowRight");
      })("touchend", function App_Template_button_touchend_13_listener() {
        return ctx.handleButtonRelease("ArrowRight");
      });
      \u0275\u0275text(14, " \u25B6 ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "button", 10);
      \u0275\u0275domListener("mousedown", function App_Template_button_mousedown_15_listener() {
        return ctx.handleButtonPress("ArrowDown");
      })("mouseup", function App_Template_button_mouseup_15_listener() {
        return ctx.handleButtonRelease("ArrowDown");
      })("mouseleave", function App_Template_button_mouseleave_15_listener() {
        return ctx.handleButtonRelease("ArrowDown");
      })("touchstart", function App_Template_button_touchstart_15_listener() {
        return ctx.handleButtonPress("ArrowDown");
      })("touchend", function App_Template_button_touchend_15_listener() {
        return ctx.handleButtonRelease("ArrowDown");
      });
      \u0275\u0275text(16, " \u25BC ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(17, App_Conditional_17_Template, 1, 1, "img", 11);
      \u0275\u0275conditionalCreate(18, App_Conditional_18_Template, 9, 2, "div", 12);
      \u0275\u0275conditionalCreate(19, App_Conditional_19_Template, 2, 0, "button", 13);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275styleProp("background-image", "url(assets/images/v21-event/world-map.png)");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.keysToShow());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.showMascot() ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isDialogOpen() ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.destinations());
      \u0275\u0275advance(11);
      \u0275\u0275conditional(!ctx.isDialogOpen() ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isDialogOpen() ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeDestination() && (ctx.activeDestination()?.id !== "d4" || ctx.allKeysCollected()) ? 19 : -1);
    }
  }, styles: ['\n.keys-container[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1cqw;\n  left: 1cqw;\n  display: flex;\n  z-index: 20;\n}\n.key-icon[_ngcontent-%COMP%] {\n  width: 4cqw;\n  height: 5cqw;\n}\n.mascot-icon[_ngcontent-%COMP%] {\n  width: 4cqw;\n  height: 5cqw;\n  margin-left: 1cqw;\n}\n.key-enter-animation[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_growIn 0.5s ease-in-out;\n}\n@keyframes _ngcontent-%COMP%_growIn {\n  from {\n    transform: scale(0.1);\n  }\n  to {\n    transform: scale(1);\n  }\n}\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.game-container[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 16/9;\n  position: relative;\n  overflow: hidden;\n  background-size: 100% 100%;\n  background-repeat: no-repeat;\n  background-color: #3a3a3a;\n  container-type: inline-size;\n  container-name: game-container;\n}\n.character[_ngcontent-%COMP%] {\n  z-index: 10;\n  position: absolute;\n  width: 9cqw;\n  height: 9cqw;\n  background-size: contain;\n  background-repeat: no-repeat;\n  background-position: center;\n  transform: translate(-50%, -60%);\n}\n.destination-hotspot[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 4cqw;\n  height: 4cqw;\n  border-radius: 50%;\n  transform: translate(-50%, -10%);\n  transition: all 0.3s ease;\n}\n.destination-hotspot.glowing[_ngcontent-%COMP%] {\n  background-color: rgba(255, 0, 242, 0.5);\n  box-shadow: 0 0 5px 15px rgba(255, 0, 242, 0.7);\n}\n.d-pad[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 2cqw;\n  left: 2cqw;\n  width: 12cqw;\n  height: 12cqw;\n  display: grid;\n  grid-template-areas: ". up ." "left . right" ". down .";\n  grid-template-rows: 1fr 1fr 1fr;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0.5cqw;\n  z-index: 20;\n}\n.d-pad-button[_ngcontent-%COMP%] {\n  background-color: rgba(0, 0, 0, 0.5);\n  border: none;\n  border-radius: 0.5cqw;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background-color 0.2s;\n  touch-action: manipulation;\n  color: white;\n  font-size: 2.5cqw;\n  font-weight: bold;\n}\n.d-pad-button[_ngcontent-%COMP%]:hover, \n.d-pad-button[_ngcontent-%COMP%]:active {\n  background-color: rgba(0, 0, 0, 0.8);\n}\n.d-pad-button.up[_ngcontent-%COMP%] {\n  grid-area: up;\n}\n.d-pad-button.down[_ngcontent-%COMP%] {\n  grid-area: down;\n}\n.d-pad-button.left[_ngcontent-%COMP%] {\n  grid-area: left;\n}\n.d-pad-button.right[_ngcontent-%COMP%] {\n  grid-area: right;\n}\n.info-sign[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 69%;\n  left: 50%;\n  transform: translate(-50%, 0%);\n  width: 50cqw;\n  height: 18cqw;\n  object-fit: contain;\n}\n.dialog-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.dialog-content[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 70%;\n  left: 50%;\n  transform: translate(-50%, -80%);\n  background: white;\n  border-radius: 5px;\n  color: black;\n  text-align: center;\n  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);\n  width: 60%;\n  height: 76%;\n  padding: 1rem;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.dialog-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 1rem;\n  font-family: "Jersey 10", sans-serif;\n}\n.dialog-content[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n  width: 100%;\n  flex-grow: 1;\n  border: none;\n  border-radius: 8px;\n}\n.close-button[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  padding: 10px 20px;\n  border: none;\n  background-color: #5c44e4;\n  color: white;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background-color 0.3s ease;\n}\n.close-button[_ngcontent-%COMP%]:hover {\n  background-color: #8514f5;\n}\n.close-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: transparent;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #888;\n  padding: 5px;\n  line-height: 1;\n}\n.close-icon[_ngcontent-%COMP%]:hover {\n  color: #000;\n}\n.explore-button[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 2cqw;\n  right: 2cqw;\n  padding: 1.5cqw 3cqw;\n  background-color: #e90464;\n  color: white;\n  border: 2px solid white;\n  border-radius: 1cqw;\n  font-size: 2cqw;\n  font-weight: bold;\n  cursor: pointer;\n  transition:\n    background-color 0.2s,\n    opacity 0.3s ease-in-out,\n    visibility 0.3s ease-in-out;\n  z-index: 20;\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);\n}\n.explore-button[_ngcontent-%COMP%]:hover {\n  background-color: #c20354;\n}\n.explore-button[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", template: `
    <div
      class="game-container"
      [style.background-image]="'url(assets/images/v21-event/world-map.png)'"
    >
      <!-- Keys -->
      <div class="keys-container">
        @for (key of keysToShow(); track key) {
          <img
            src="assets/images/v21-event/key.png"
            class="key-icon"
            animate.enter="key-enter-animation"
          />
        }
        @if (showMascot()) {
          <img
            src="assets/images/v21-event/mascot.png"
            class="mascot-icon"
            animate.enter="key-enter-animation"
          />
        }
      </div>

      <!-- Character -->
      @if (!isDialogOpen()) {
        <div
          class="character"
          [style.left.%]="characterXPercent()"
          [style.top.%]="characterYPercent()"
          [style.background-image]="'url(' + characterImageUrl() + ')'"
        ></div>
      }

      <!-- Destinations -->
      @for (dest of destinations(); track dest.id) {
        <div
          class="destination-hotspot"
          [style.left.%]="dest.position.x * 100"
          [style.top.%]="dest.position.y * 100"
          [class.glowing]="activeDestination()?.id === dest.id"
        ></div>
      }

      <!-- D-Pad Controls -->
      <div class="d-pad">
        <button
          class="d-pad-button up"
          (mousedown)="handleButtonPress('ArrowUp')"
          (mouseup)="handleButtonRelease('ArrowUp')"
          (mouseleave)="handleButtonRelease('ArrowUp')"
          (touchstart)="handleButtonPress('ArrowUp')"
          (touchend)="handleButtonRelease('ArrowUp')"
        >
          &#x25B2;
        </button>
        <button
          class="d-pad-button left"
          (mousedown)="handleButtonPress('ArrowLeft')"
          (mouseup)="handleButtonRelease('ArrowLeft')"
          (mouseleave)="handleButtonRelease('ArrowLeft')"
          (touchstart)="handleButtonPress('ArrowLeft')"
          (touchend)="handleButtonRelease('ArrowLeft')"
        >
          &#x25C0;
        </button>
        <button
          class="d-pad-button right"
          (mousedown)="handleButtonPress('ArrowRight')"
          (mouseup)="handleButtonRelease('ArrowRight')"
          (mouseleave)="handleButtonRelease('ArrowRight')"
          (touchstart)="handleButtonPress('ArrowRight')"
          (touchend)="handleButtonRelease('ArrowRight')"
        >
          &#x25B6;
        </button>
        <button
          class="d-pad-button down"
          (mousedown)="handleButtonPress('ArrowDown')"
          (mouseup)="handleButtonRelease('ArrowDown')"
          (mouseleave)="handleButtonRelease('ArrowDown')"
          (touchstart)="handleButtonPress('ArrowDown')"
          (touchend)="handleButtonRelease('ArrowDown')"
        >
          &#x25BC;
        </button>
      </div>

      <!-- Info Sign -->
      @if (!isDialogOpen()) {
        <img [src]="infoSignImageUrl()" alt="Info Sign" class="info-sign" />
      }

      <!-- Dialog Box -->
      @if (isDialogOpen()) {
        <div class="dialog-overlay" (click)="closeDialog()">
          <div class="dialog-content" (click)="$event.stopPropagation()">
            <button class="close-icon" (click)="closeDialog()">&times;</button>
            <h2>{{ activeDestination()?.display }}</h2>
            @if (safeVideoUrl(); as url) {
              <iframe
                credentialless
                [src]="url"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                allowfullscreen
              ></iframe>
            }
            <button class="close-button" (click)="closeDialog()">Close</button>
          </div>
        </div>
      }
      <!-- Explore Button -->
      @if (activeDestination() && (activeDestination()?.id !== 'd4' || allKeysCollected())) {
        <button class="explore-button" (click)="isDialogOpen.set(true)">Enter</button>
      }
    </div>
  `, host: {
      "(window:keydown)": "handleKeydown($event)",
      "(window:keyup)": "handleKeyup($event)"
    }, styles: ['/* angular:styles/component:scss;c746a46eb219dd9f;/tmp/bazel_v22_new/sandbox/processwrapper-sandbox/11448/execroot/_main/bazel-out/k8-fastbuild/bin/adev/src/content/examples/v21-game-world/src/app/app.ts */\n.keys-container {\n  position: absolute;\n  top: 1cqw;\n  left: 1cqw;\n  display: flex;\n  z-index: 20;\n}\n.key-icon {\n  width: 4cqw;\n  height: 5cqw;\n}\n.mascot-icon {\n  width: 4cqw;\n  height: 5cqw;\n  margin-left: 1cqw;\n}\n.key-enter-animation {\n  animation: growIn 0.5s ease-in-out;\n}\n@keyframes growIn {\n  from {\n    transform: scale(0.1);\n  }\n  to {\n    transform: scale(1);\n  }\n}\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.game-container {\n  width: 100%;\n  aspect-ratio: 16/9;\n  position: relative;\n  overflow: hidden;\n  background-size: 100% 100%;\n  background-repeat: no-repeat;\n  background-color: #3a3a3a;\n  container-type: inline-size;\n  container-name: game-container;\n}\n.character {\n  z-index: 10;\n  position: absolute;\n  width: 9cqw;\n  height: 9cqw;\n  background-size: contain;\n  background-repeat: no-repeat;\n  background-position: center;\n  transform: translate(-50%, -60%);\n}\n.destination-hotspot {\n  position: absolute;\n  width: 4cqw;\n  height: 4cqw;\n  border-radius: 50%;\n  transform: translate(-50%, -10%);\n  transition: all 0.3s ease;\n}\n.destination-hotspot.glowing {\n  background-color: rgba(255, 0, 242, 0.5);\n  box-shadow: 0 0 5px 15px rgba(255, 0, 242, 0.7);\n}\n.d-pad {\n  position: absolute;\n  bottom: 2cqw;\n  left: 2cqw;\n  width: 12cqw;\n  height: 12cqw;\n  display: grid;\n  grid-template-areas: ". up ." "left . right" ". down .";\n  grid-template-rows: 1fr 1fr 1fr;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0.5cqw;\n  z-index: 20;\n}\n.d-pad-button {\n  background-color: rgba(0, 0, 0, 0.5);\n  border: none;\n  border-radius: 0.5cqw;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background-color 0.2s;\n  touch-action: manipulation;\n  color: white;\n  font-size: 2.5cqw;\n  font-weight: bold;\n}\n.d-pad-button:hover,\n.d-pad-button:active {\n  background-color: rgba(0, 0, 0, 0.8);\n}\n.d-pad-button.up {\n  grid-area: up;\n}\n.d-pad-button.down {\n  grid-area: down;\n}\n.d-pad-button.left {\n  grid-area: left;\n}\n.d-pad-button.right {\n  grid-area: right;\n}\n.info-sign {\n  position: absolute;\n  top: 69%;\n  left: 50%;\n  transform: translate(-50%, 0%);\n  width: 50cqw;\n  height: 18cqw;\n  object-fit: contain;\n}\n.dialog-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.dialog-content {\n  position: absolute;\n  top: 70%;\n  left: 50%;\n  transform: translate(-50%, -80%);\n  background: white;\n  border-radius: 5px;\n  color: black;\n  text-align: center;\n  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);\n  width: 60%;\n  height: 76%;\n  padding: 1rem;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.dialog-content h2 {\n  margin-top: 0;\n  margin-bottom: 1rem;\n  font-family: "Jersey 10", sans-serif;\n}\n.dialog-content iframe {\n  width: 100%;\n  flex-grow: 1;\n  border: none;\n  border-radius: 8px;\n}\n.close-button {\n  margin-top: 1rem;\n  padding: 10px 20px;\n  border: none;\n  background-color: #5c44e4;\n  color: white;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background-color 0.3s ease;\n}\n.close-button:hover {\n  background-color: #8514f5;\n}\n.close-icon {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: transparent;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #888;\n  padding: 5px;\n  line-height: 1;\n}\n.close-icon:hover {\n  color: #000;\n}\n.explore-button {\n  position: absolute;\n  bottom: 2cqw;\n  right: 2cqw;\n  padding: 1.5cqw 3cqw;\n  background-color: #e90464;\n  color: white;\n  border: 2px solid white;\n  border-radius: 1cqw;\n  font-size: 2cqw;\n  font-weight: bold;\n  cursor: pointer;\n  transition:\n    background-color 0.2s,\n    opacity 0.3s ease-in-out,\n    visibility 0.3s ease-in-out;\n  z-index: 20;\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);\n}\n.explore-button:hover {\n  background-color: #c20354;\n}\n.explore-button {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/v21-game-world/src/app/app.ts", lineNumber: 499 });
})();
export {
  App
};
//# debugId=119b7036-c480-5a90-83f7-1f3155bad741
//# sourceMappingURL=chunk-MOWSFKSA.js.map
