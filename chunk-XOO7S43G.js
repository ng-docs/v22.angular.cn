import {
  BehaviorSubject,
  Service,
  init_core,
  init_esm,
  setClassMetadata,
  signal,
  ɵɵdefineService
} from "./chunk-AVAIUZLS.js";
import {
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// src/app/editor/embedded-tutorial-manager.service.ts
init_core();
init_esm();

// src/app/editor/constants.ts
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var TUTORIALS_ASSETS_WEB_PATH = "/assets/tutorials";

// src/app/editor/embedded-tutorial-manager.service.ts
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var EmbeddedTutorialManager = class _EmbeddedTutorialManager {
  tutorialId = signal(
    "",
    ...ngDevMode ? [{ debugName: "tutorialId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tutorialFilesystemTree = signal(
    null,
    ...ngDevMode ? [{ debugName: "tutorialFilesystemTree" }] : (
      /* istanbul ignore next */
      []
    )
  );
  commonFilesystemTree = signal(
    null,
    ...ngDevMode ? [{ debugName: "commonFilesystemTree" }] : (
      /* istanbul ignore next */
      []
    )
  );
  type = signal(
    void 0,
    ...ngDevMode ? [{ debugName: "type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  allFiles = signal(
    [],
    ...ngDevMode ? [{ debugName: "allFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hiddenFiles = signal(
    [],
    ...ngDevMode ? [{ debugName: "hiddenFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tutorialFiles = signal(
    {},
    ...ngDevMode ? [{ debugName: "tutorialFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  openFiles = signal(
    [],
    ...ngDevMode ? [{ debugName: "openFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  answerFiles = signal(
    {},
    ...ngDevMode ? [{ debugName: "answerFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  workInProgressTutorialFiles = signal(
    null,
    ...ngDevMode ? [{ debugName: "workInProgressTutorialFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  workInProgressOpenFiles = signal(
    null,
    ...ngDevMode ? [{ debugName: "workInProgressOpenFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  workInProgressAllFiles = signal(
    null,
    ...ngDevMode ? [{ debugName: "workInProgressAllFiles" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dependencies = signal(
    void 0,
    ...ngDevMode ? [{ debugName: "dependencies" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _shouldReInstallDependencies = signal(
    false,
    ...ngDevMode ? [{ debugName: "_shouldReInstallDependencies" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shouldReInstallDependencies = this._shouldReInstallDependencies.asReadonly();
  metadata = signal(
    void 0,
    ...ngDevMode ? [{ debugName: "metadata" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _shouldChangeTutorial$ = new BehaviorSubject(false);
  tutorialChanged$ = this._shouldChangeTutorial$.asObservable();
  _filesToDeleteFromPreviousProject = signal(
    /* @__PURE__ */ new Set(),
    ...ngDevMode ? [{ debugName: "_filesToDeleteFromPreviousProject" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filesToDeleteFromPreviousProject = this._filesToDeleteFromPreviousProject.asReadonly();
  async fetchAndSetTutorialFiles(tutorial) {
    const [commonSourceCode, tutorialSourceCode, metadata] = await Promise.all([
      this.fetchCommonFiles(),
      this.fetchTutorialSourceCode(tutorial),
      this.fetchTutorialMetadata(tutorial)
    ]);
    const projectChanged = !!this.tutorialId() && this.tutorialId() !== tutorial;
    this.tutorialId.set(tutorial);
    this.type.set(metadata.type);
    this.metadata.set(metadata);
    if (tutorialSourceCode) {
      if (projectChanged) {
        const filesToRemove = this.computeFilesToRemove(metadata.allFiles, this.allFiles());
        if (filesToRemove) {
          this._filesToDeleteFromPreviousProject.set(filesToRemove);
        }
        this._shouldReInstallDependencies.set(this.checkIfDependenciesChanged(metadata.dependencies ?? {}));
      }
      this.tutorialFilesystemTree.set(tutorialSourceCode);
      this.dependencies.set(metadata.dependencies ?? {});
      this.tutorialFiles.set(metadata.tutorialFiles);
      this.answerFiles.set(metadata.answerFiles ?? {});
      this.openFiles.set(metadata.openFiles);
      this.hiddenFiles.set(metadata.hiddenFiles);
      this.allFiles.set(metadata.allFiles);
      this.resetRevealAnswerState();
      if (!this.commonFilesystemTree())
        this.commonFilesystemTree.set(commonSourceCode);
    }
    this._shouldChangeTutorial$.next(projectChanged);
  }
  revealAnswer() {
    if (!this.workInProgressTutorialFiles()) {
      const metadata = this.metadata();
      const tutorialFiles2 = this.tutorialFiles();
      const openFiles = this.openFiles();
      const allFiles = this.allFiles();
      this.workInProgressTutorialFiles.set(Object.keys(tutorialFiles2).length > 0 ? __spreadValues({}, tutorialFiles2) : __spreadValues({}, metadata?.tutorialFiles ?? {}));
      this.workInProgressOpenFiles.set(openFiles.length > 0 ? [...openFiles] : [...metadata?.openFiles ?? []]);
      this.workInProgressAllFiles.set(allFiles.length > 0 ? [...allFiles] : [...metadata?.allFiles ?? []]);
    }
    const answerFilenames = Object.keys(this.answerFiles());
    const currentTutorialFiles = this.tutorialFiles();
    const openFilesAndAnswer = Array.from(
      // use Set to remove duplicates, spread openFiles first to keep files order
      /* @__PURE__ */ new Set([...this.openFiles(), ...answerFilenames])
    ).filter((filename) => !this.hiddenFiles()?.includes(filename));
    const tutorialFiles = Object.fromEntries(openFilesAndAnswer.map((file) => [
      file,
      this.answerFiles()[file] ?? currentTutorialFiles[file]
    ]));
    const allFilesWithAnswer = [...this.allFiles(), ...answerFilenames];
    const filesToDelete = this.computeFilesToRemove(allFilesWithAnswer, this.allFiles());
    if (filesToDelete) {
      this._filesToDeleteFromPreviousProject.set(filesToDelete);
    }
    this.allFiles.set(allFilesWithAnswer);
    this.tutorialFiles.set(tutorialFiles);
    this.openFiles.set(openFilesAndAnswer);
    this._shouldChangeTutorial$.next(true);
  }
  resetRevealAnswer() {
    const metadata = this.metadata();
    if (!metadata) {
      return;
    }
    const allFilesWithoutAnswer = metadata.allFiles;
    const filesToDelete = this.computeFilesToRemove(allFilesWithoutAnswer, this.allFiles());
    if (filesToDelete) {
      this._filesToDeleteFromPreviousProject.set(filesToDelete);
    }
    this.tutorialFiles.set(metadata.tutorialFiles);
    this.openFiles.set(metadata.openFiles);
    this.allFiles.set(allFilesWithoutAnswer);
    this.resetRevealAnswerState();
    this._shouldChangeTutorial$.next(true);
  }
  restoreWorkInProgress() {
    const workInProgressTutorialFiles = this.workInProgressTutorialFiles();
    const workInProgressOpenFiles = this.workInProgressOpenFiles();
    const workInProgressAllFiles = this.workInProgressAllFiles();
    if (!workInProgressTutorialFiles || !workInProgressOpenFiles || !workInProgressAllFiles) {
      return;
    }
    const filesToDelete = this.computeFilesToRemove(workInProgressAllFiles, this.allFiles());
    if (filesToDelete) {
      this._filesToDeleteFromPreviousProject.set(filesToDelete);
    }
    this.tutorialFiles.set(workInProgressTutorialFiles);
    this.openFiles.set(workInProgressOpenFiles);
    this.allFiles.set(workInProgressAllFiles);
    this.resetRevealAnswerState();
    this._shouldChangeTutorial$.next(true);
  }
  async fetchCommonFiles() {
    if (this.commonFilesystemTree() !== null)
      return this.commonFilesystemTree();
    return {};
  }
  async fetchTutorialSourceCode(tutorial) {
    const tutorialSourceCode = await fetch(`${TUTORIALS_ASSETS_WEB_PATH}/${tutorial}/source-code.json`);
    if (!tutorialSourceCode.ok)
      throw new Error(`Missing source code for tutorial ${tutorial}`);
    return await tutorialSourceCode.json();
  }
  async fetchTutorialMetadata(tutorial) {
    const tutorialSourceCode = await fetch(`${TUTORIALS_ASSETS_WEB_PATH}/${tutorial}/metadata.json`);
    if (!tutorialSourceCode.ok)
      throw new Error(`Missing metadata for ${tutorial}`);
    return await tutorialSourceCode.json();
  }
  /**
   * Compare previous and new dependencies to determine if the dependencies changed.
   */
  checkIfDependenciesChanged(newDeps) {
    const existingDeps = this.dependencies();
    for (const name of Object.keys(newDeps)) {
      if (existingDeps?.[name] !== newDeps[name]) {
        return true;
      }
    }
    return false;
  }
  computeFilesToRemove(newFiles, existingFiles) {
    const filesToDelete = new Set(existingFiles);
    for (const file of newFiles) {
      filesToDelete.delete(file);
    }
    return filesToDelete;
  }
  resetRevealAnswerState() {
    this.workInProgressTutorialFiles.set(null);
    this.workInProgressOpenFiles.set(null);
    this.workInProgressAllFiles.set(null);
  }
  static \u0275fac = function EmbeddedTutorialManager_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmbeddedTutorialManager)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _EmbeddedTutorialManager, factory: _EmbeddedTutorialManager.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmbeddedTutorialManager, [{
    type: Service
  }], null, null);
})();

export {
  EmbeddedTutorialManager
};
//# debugId=d92f85fd-9e96-5434-9173-57539f19192e
//# sourceMappingURL=chunk-XOO7S43G.js.map
