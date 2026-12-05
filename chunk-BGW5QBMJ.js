import {
  EventManager,
  Modifier,
  hasModifiers
} from "./chunk-VPCJHXHL.js";
import {
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/_click-event-manager-chunk.mjs
function isFakeClick(event) {
  return event.detail === 0 && event.screenX === 0 && event.screenY === 0;
}
function isProgrammaticClick(event) {
  return !event.isTrusted;
}
var ClickEventManager = class extends EventManager {
  options = {
    preventDefault: false,
    stopPropagation: false
  };
  on(...args) {
    const {
      handler,
      modifiers
    } = this._normalizeInputs(...args);
    this.configs.push(__spreadValues({
      handler,
      matcher: (event) => this._isMatch(event, modifiers)
    }, this.options));
    return this;
  }
  _normalizeInputs(...args) {
    if (args.length === 2) {
      return {
        modifiers: args[0],
        handler: args[1]
      };
    }
    return {
      modifiers: Modifier.None,
      handler: args[0]
    };
  }
  _isMatch(event, modifiers) {
    const isAllowed = isProgrammaticClick(event) || !isFakeClick(event);
    return isAllowed && hasModifiers(event, modifiers);
  }
};

export {
  ClickEventManager
};
//# debugId=0370725d-fecb-5e3f-a1fb-54ab35cfb123
//# sourceMappingURL=chunk-BGW5QBMJ.js.map
