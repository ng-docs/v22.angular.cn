import {
  InjectionToken,
  init_core
} from "./chunk-AVAIUZLS.js";

// src/app/core/constants/links.ts
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var ANGULAR_DEV = "https://angular.dev";
var ANGULAR_LINKS = {
  GITHUB: "https://github.com/angular/angular",
  X: "https://x.com/angular",
  MEDIUM: "https://blog.angular.dev",
  YOUTUBE: "https://www.youtube.com/angular",
  DISCORD: "https://discord.gg/angular",
  BLUESKY: "https://bsky.app/profile/angular.dev",
  STACKOVERFLOW: "https://stackoverflow.com/questions/tagged/angular"
};

// src/app/editor/code-editor/workers/factory-provider.ts
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var TYPESCRIPT_VFS_WORKER_FACTORY = new InjectionToken("TYPESCRIPT_VFS_WORKER_FACTORY");
function createTypescriptVfsWorker() {
  return new Worker(new URL("worker-YK2ACEGL.js", import.meta.url), {
    type: "module"
  });
}
var TYPESCRIPT_VFS_WORKER_PROVIDER = {
  provide: TYPESCRIPT_VFS_WORKER_FACTORY,
  useValue: createTypescriptVfsWorker
};

export {
  ANGULAR_DEV,
  ANGULAR_LINKS,
  TYPESCRIPT_VFS_WORKER_FACTORY,
  TYPESCRIPT_VFS_WORKER_PROVIDER
};
//# debugId=f9656e81-c2ab-5777-9ecf-8e11548712e0
//# sourceMappingURL=chunk-XS5GW5JD.js.map
