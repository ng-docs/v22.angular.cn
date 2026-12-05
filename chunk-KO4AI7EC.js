import {
  takeUntilDestroyed,
  toSignal
} from "./chunk-VFPBS7WX.js";
import {
  Router,
  RouterLink,
  RouterLinkActive
} from "./chunk-6FB4JJDZ.js";
import {
  MAT_RIPPLE_GLOBAL_OPTIONS,
  MatRipple,
  _StructuralStylesLoader,
  _animationsDisabled,
  coerceBooleanProperty
} from "./chunk-PHU3FY4P.js";
import {
  Listbox,
  Option
} from "./chunk-3II5AZHQ.js";
import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget
} from "./chunk-LZBWC2V3.js";
import {
  CdkConnectedOverlay,
  CdkPortal,
  CdkPortalOutlet,
  ComponentPortal,
  OverlayModule,
  TemplatePortal,
  createFlexibleConnectedPositionStrategy,
  createOverlayRef,
  createRepositionScrollStrategy
} from "./chunk-M2TEVLY7.js";
import {
  CdkScrollable,
  CdkScrollableModule,
  ScrollDispatcher,
  ViewportRuler
} from "./chunk-Z6IRBTIZ.js";
import {
  FormField,
  form
} from "./chunk-4N6MRBFQ.js";
import {
  A11yModule,
  ActiveDescendantKeyManager,
  AriaDescriber,
  CdkMonitorFocus,
  CdkObserveContent,
  FocusKeyManager,
  FocusMonitor,
  MediaMatcher
} from "./chunk-VPCJHXHL.js";
import {
  ENTER,
  ESCAPE,
  SPACE,
  hasModifierKey
} from "./chunk-CFGNIXTL.js";
import {
  BidiModule,
  Directionality,
  Platform,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  coerceNumberProperty
} from "./chunk-OQQAJVND.js";
import {
  DomSanitizer
} from "./chunk-X7DGVZEI.js";
import {
  Location,
  NgComponentOutlet,
  NgTemplateOutlet,
  ViewportScroller,
  isPlatformBrowser
} from "./chunk-KC2MTLQO.js";
import {
  ApplicationRef,
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  DestroyRef,
  Directive,
  EMPTY,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  HostAttributeToken,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Observable,
  Output,
  PLATFORM_ID,
  PendingTasks,
  Pipe,
  QueryList,
  Renderer2,
  RendererFactory2,
  Service,
  Subject,
  Subscription,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  ViewEncapsulation,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  createComponent,
  debounceTime,
  debounced,
  effect,
  filter,
  forwardRef,
  fromEvent,
  init_core,
  init_esm,
  init_operators,
  inject,
  input,
  linkedSignal,
  map,
  merge,
  model,
  numberAttribute,
  of,
  output,
  resource,
  setClassMetadata,
  shareReplay,
  signal,
  skip,
  startWith,
  switchMap,
  takeUntil,
  timer,
  viewChild,
  viewChildren,
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdefineService,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import {
  __commonJS,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/fflate/lib/browser.cjs
var require_browser = __commonJS({
  "node_modules/fflate/lib/browser.cjs"(exports) {
    "use strict";
    exports.deflate = deflate;
    exports.deflateSync = deflateSync;
    exports.inflate = inflate;
    exports.inflateSync = inflateSync;
    exports.gzip = gzip;
    exports.compress = gzip;
    exports.gzipSync = gzipSync;
    exports.compressSync = gzipSync;
    exports.gunzip = gunzip;
    exports.gunzipSync = gunzipSync;
    exports.zlib = zlib;
    exports.zlibSync = zlibSync;
    exports.unzlib = unzlib;
    exports.unzlibSync = unzlibSync;
    exports.gzip = gzip;
    exports.compress = gzip;
    exports.decompress = decompress;
    exports.decompressSync = decompressSync;
    exports.strToU8 = strToU82;
    exports.strFromU8 = strFromU8;
    exports.zip = zip2;
    exports.zipSync = zipSync;
    exports.unzip = unzip;
    exports.unzipSync = unzipSync;
    var ch2 = {};
    var node_worker_1 = {};
    node_worker_1["default"] = (function(c2, id, msg, transfer2, cb) {
      var w = new Worker(ch2[id] || (ch2[id] = URL.createObjectURL(new Blob([
        c2 + ';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'
      ], { type: "text/javascript" }))));
      w.onmessage = function(e) {
        var d2 = e.data, ed = d2.$e$;
        if (ed) {
          var err2 = new Error(ed[0]);
          err2["code"] = ed[1];
          err2.stack = ed[2];
          cb(err2, null);
        } else
          cb(null, d2);
      };
      w.postMessage(msg, transfer2);
      return w;
    });
    var u8 = Uint8Array;
    var u16 = Uint16Array;
    var i32 = Int32Array;
    var fleb = new u8([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0,
      /* unused */
      0,
      0,
      /* impossible */
      0
    ]);
    var fdeb = new u8([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13,
      /* unused */
      0,
      0
    ]);
    var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    var freb = function(eb, start) {
      var b = new u16(31);
      for (var i2 = 0; i2 < 31; ++i2) {
        b[i2] = start += 1 << eb[i2 - 1];
      }
      var r = new i32(b[30]);
      for (var i2 = 1; i2 < 30; ++i2) {
        for (var j = b[i2]; j < b[i2 + 1]; ++j) {
          r[j] = j - b[i2] << 5 | i2;
        }
      }
      return { b, r };
    };
    var _a = freb(fleb, 2);
    var fl = _a.b;
    var revfl = _a.r;
    fl[28] = 258, revfl[258] = 28;
    var _b = freb(fdeb, 0);
    var fd = _b.b;
    var revfd = _b.r;
    var rev = new u16(32768);
    for (i = 0; i < 32768; ++i) {
      x = (i & 43690) >> 1 | (i & 21845) << 1;
      x = (x & 52428) >> 2 | (x & 13107) << 2;
      x = (x & 61680) >> 4 | (x & 3855) << 4;
      rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
    }
    var x;
    var i;
    var hMap = (function(cd, mb, r) {
      var s = cd.length;
      var i2 = 0;
      var l = new u16(mb);
      for (; i2 < s; ++i2) {
        if (cd[i2])
          ++l[cd[i2] - 1];
      }
      var le = new u16(mb);
      for (i2 = 1; i2 < mb; ++i2) {
        le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
      }
      var co;
      if (r) {
        co = new u16(1 << mb);
        var rvb = 15 - mb;
        for (i2 = 0; i2 < s; ++i2) {
          if (cd[i2]) {
            var sv = i2 << 4 | cd[i2];
            var r_1 = mb - cd[i2];
            var v = le[cd[i2] - 1]++ << r_1;
            for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
              co[rev[v] >> rvb] = sv;
            }
          }
        }
      } else {
        co = new u16(s);
        for (i2 = 0; i2 < s; ++i2) {
          if (cd[i2]) {
            co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
          }
        }
      }
      return co;
    });
    var flt = new u8(288);
    for (i = 0; i < 144; ++i)
      flt[i] = 8;
    var i;
    for (i = 144; i < 256; ++i)
      flt[i] = 9;
    var i;
    for (i = 256; i < 280; ++i)
      flt[i] = 7;
    var i;
    for (i = 280; i < 288; ++i)
      flt[i] = 8;
    var i;
    var fdt = new u8(32);
    for (i = 0; i < 32; ++i)
      fdt[i] = 5;
    var i;
    var flm = /* @__PURE__ */ hMap(flt, 9, 0);
    var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
    var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
    var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
    var max = function(a) {
      var m = a[0];
      for (var i2 = 1; i2 < a.length; ++i2) {
        if (a[i2] > m)
          m = a[i2];
      }
      return m;
    };
    var bits = function(d2, p, m) {
      var o = p / 8 | 0;
      return (d2[o] | d2[o + 1] << 8) >> (p & 7) & m;
    };
    var bits16 = function(d2, p) {
      var o = p / 8 | 0;
      return (d2[o] | d2[o + 1] << 8 | d2[o + 2] << 16) >> (p & 7);
    };
    var shft = function(p) {
      return (p + 7) / 8 | 0;
    };
    var slc = function(v, s, e) {
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      return new u8(v.subarray(s, e));
    };
    exports.FlateErrorCode = {
      UnexpectedEOF: 0,
      InvalidBlockType: 1,
      InvalidLengthLiteral: 2,
      InvalidDistance: 3,
      StreamFinished: 4,
      NoStreamHandler: 5,
      InvalidHeader: 6,
      NoCallback: 7,
      InvalidUTF8: 8,
      ExtraFieldTooLong: 9,
      InvalidDate: 10,
      FilenameTooLong: 11,
      StreamFinishing: 12,
      InvalidZipData: 13,
      UnknownCompressionMethod: 14
    };
    var ec = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      // determined by compression function
      "no callback",
      "invalid UTF-8 data",
      "extra field too long",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data"
      // determined by unknown compression method
    ];
    var err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace)
        Error.captureStackTrace(e, err);
      if (!nt)
        throw e;
      return e;
    };
    var inflt = function(dat, st, buf, dict) {
      var sl = dat.length, dl = dict ? dict.length : 0;
      if (!sl || st.f && !st.l)
        return buf || new u8(0);
      var noBuf = !buf;
      var resize = noBuf || st.i != 2;
      var noSt = st.i;
      if (noBuf)
        buf = new u8(sl * 3);
      var cbuf = function(l2) {
        var bl = buf.length;
        if (l2 > bl) {
          var nbuf = new u8(Math.max(bl * 2, l2));
          nbuf.set(buf);
          buf = nbuf;
        }
      };
      var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
      var tbts = sl * 8;
      do {
        if (!lm) {
          final = bits(dat, pos, 1);
          var type = bits(dat, pos + 1, 3);
          pos += 3;
          if (!type) {
            var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
            if (t > sl) {
              if (noSt)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + l);
            buf.set(dat.subarray(s, t), bt);
            st.b = bt += l, st.p = pos = t * 8, st.f = final;
            continue;
          } else if (type == 1)
            lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
            var tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            var ldt = new u8(tl);
            var clt = new u8(19);
            for (var i2 = 0; i2 < hcLen; ++i2) {
              clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
            }
            pos += hcLen * 3;
            var clb = max(clt), clbmsk = (1 << clb) - 1;
            var clm = hMap(clt, clb, 1);
            for (var i2 = 0; i2 < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16) {
                ldt[i2++] = s;
              } else {
                var c2 = 0, n = 0;
                if (s == 16)
                  n = 3 + bits(dat, pos, 3), pos += 2, c2 = ldt[i2 - 1];
                else if (s == 17)
                  n = 3 + bits(dat, pos, 7), pos += 3;
                else if (s == 18)
                  n = 11 + bits(dat, pos, 127), pos += 7;
                while (n--)
                  ldt[i2++] = c2;
              }
            }
            var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
            lbt = max(lt);
            dbt = max(dt);
            lm = hMap(lt, lbt, 1);
            dm = hMap(dt, dbt, 1);
          } else
            err(1);
          if (pos > tbts) {
            if (noSt)
              err(0);
            break;
          }
        }
        if (resize)
          cbuf(bt + 131072);
        var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
        var lpos = pos;
        for (; ; lpos = pos) {
          var c2 = lm[bits16(dat, pos) & lms], sym = c2 >> 4;
          pos += c2 & 15;
          if (pos > tbts) {
            if (noSt)
              err(0);
            break;
          }
          if (!c2)
            err(2);
          if (sym < 256)
            buf[bt++] = sym;
          else if (sym == 256) {
            lpos = pos, lm = null;
            break;
          } else {
            var add = sym - 254;
            if (sym > 264) {
              var i2 = sym - 257, b = fleb[i2];
              add = bits(dat, pos, (1 << b) - 1) + fl[i2];
              pos += b;
            }
            var d2 = dm[bits16(dat, pos) & dms], dsym = d2 >> 4;
            if (!d2)
              err(3);
            pos += d2 & 15;
            var dt = fd[dsym];
            if (dsym > 3) {
              var b = fdeb[dsym];
              dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
            }
            if (pos > tbts) {
              if (noSt)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + 131072);
            var end = bt + add;
            if (bt < dt) {
              var shift = dl - dt, dend = Math.min(dt, end);
              if (shift + bt < 0)
                err(3);
              for (; bt < dend; ++bt)
                buf[bt] = dict[shift + bt];
            }
            for (; bt < end; ++bt)
              buf[bt] = buf[bt - dt];
          }
        }
        st.l = lm, st.p = lpos, st.b = bt, st.f = final;
        if (lm)
          final = 1, st.m = lbt, st.d = dm, st.n = dbt;
      } while (!final);
      return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
    };
    var wbits = function(d2, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d2[o] |= v;
      d2[o + 1] |= v >> 8;
    };
    var wbits16 = function(d2, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d2[o] |= v;
      d2[o + 1] |= v >> 8;
      d2[o + 2] |= v >> 16;
    };
    var hTree = function(d2, mb) {
      var t = [];
      for (var i2 = 0; i2 < d2.length; ++i2) {
        if (d2[i2])
          t.push({ s: i2, f: d2[i2] });
      }
      var s = t.length;
      var t2 = t.slice();
      if (!s)
        return { t: et, l: 0 };
      if (s == 1) {
        var v = new u8(t[0].s + 1);
        v[t[0].s] = 1;
        return { t: v, l: 1 };
      }
      t.sort(function(a, b) {
        return a.f - b.f;
      });
      t.push({ s: -1, f: 25001 });
      var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
      t[0] = { s: -1, f: l.f + r.f, l, r };
      while (i1 != s - 1) {
        l = t[t[i0].f < t[i22].f ? i0++ : i22++];
        r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
        t[i1++] = { s: -1, f: l.f + r.f, l, r };
      }
      var maxSym = t2[0].s;
      for (var i2 = 1; i2 < s; ++i2) {
        if (t2[i2].s > maxSym)
          maxSym = t2[i2].s;
      }
      var tr = new u16(maxSym + 1);
      var mbt = ln(t[i1 - 1], tr, 0);
      if (mbt > mb) {
        var i2 = 0, dt = 0;
        var lft = mbt - mb, cst = 1 << lft;
        t2.sort(function(a, b) {
          return tr[b.s] - tr[a.s] || a.f - b.f;
        });
        for (; i2 < s; ++i2) {
          var i2_1 = t2[i2].s;
          if (tr[i2_1] > mb) {
            dt += cst - (1 << mbt - tr[i2_1]);
            tr[i2_1] = mb;
          } else
            break;
        }
        dt >>= lft;
        while (dt > 0) {
          var i2_2 = t2[i2].s;
          if (tr[i2_2] < mb)
            dt -= 1 << mb - tr[i2_2]++ - 1;
          else
            ++i2;
        }
        for (; i2 >= 0 && dt; --i2) {
          var i2_3 = t2[i2].s;
          if (tr[i2_3] == mb) {
            --tr[i2_3];
            ++dt;
          }
        }
        mbt = mb;
      }
      return { t: new u8(tr), l: mbt };
    };
    var ln = function(n, l, d2) {
      return n.s == -1 ? Math.max(ln(n.l, l, d2 + 1), ln(n.r, l, d2 + 1)) : l[n.s] = d2;
    };
    var lc = function(c2) {
      var s = c2.length;
      while (s && !c2[--s])
        ;
      var cl = new u16(++s);
      var cli = 0, cln = c2[0], cls = 1;
      var w = function(v) {
        cl[cli++] = v;
      };
      for (var i2 = 1; i2 <= s; ++i2) {
        if (c2[i2] == cln && i2 != s)
          ++cls;
        else {
          if (!cln && cls > 2) {
            for (; cls > 138; cls -= 138)
              w(32754);
            if (cls > 2) {
              w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
              cls = 0;
            }
          } else if (cls > 3) {
            w(cln), --cls;
            for (; cls > 6; cls -= 6)
              w(8304);
            if (cls > 2)
              w(cls - 3 << 5 | 8208), cls = 0;
          }
          while (cls--)
            w(cln);
          cls = 1;
          cln = c2[i2];
        }
      }
      return { c: cl.subarray(0, cli), n: s };
    };
    var clen = function(cf, cl) {
      var l = 0;
      for (var i2 = 0; i2 < cl.length; ++i2)
        l += cf[i2] * cl[i2];
      return l;
    };
    var wfblk = function(out, pos, dat) {
      var s = dat.length;
      var o = shft(pos + 2);
      out[o] = s & 255;
      out[o + 1] = s >> 8;
      out[o + 2] = out[o] ^ 255;
      out[o + 3] = out[o + 1] ^ 255;
      for (var i2 = 0; i2 < s; ++i2)
        out[o + i2 + 4] = dat[i2];
      return (o + 4 + s) * 8;
    };
    var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
      wbits(out, p++, final);
      ++lf[256];
      var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
      var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
      var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
      var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
      var lcfreq = new u16(19);
      for (var i2 = 0; i2 < lclt.length; ++i2)
        ++lcfreq[lclt[i2] & 31];
      for (var i2 = 0; i2 < lcdt.length; ++i2)
        ++lcfreq[lcdt[i2] & 31];
      var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
      var nlcc = 19;
      for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
        ;
      var flen = bl + 5 << 3;
      var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
      var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
      if (bs >= 0 && flen <= ftlen && flen <= dtlen)
        return wfblk(out, p, dat.subarray(bs, bs + bl));
      var lm, ll, dm, dl;
      wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
      if (dtlen < ftlen) {
        lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
        var llm = hMap(lct, mlcb, 0);
        wbits(out, p, nlc - 257);
        wbits(out, p + 5, ndc - 1);
        wbits(out, p + 10, nlcc - 4);
        p += 14;
        for (var i2 = 0; i2 < nlcc; ++i2)
          wbits(out, p + 3 * i2, lct[clim[i2]]);
        p += 3 * nlcc;
        var lcts = [lclt, lcdt];
        for (var it = 0; it < 2; ++it) {
          var clct = lcts[it];
          for (var i2 = 0; i2 < clct.length; ++i2) {
            var len = clct[i2] & 31;
            wbits(out, p, llm[len]), p += lct[len];
            if (len > 15)
              wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
          }
        }
      } else {
        lm = flm, ll = flt, dm = fdm, dl = fdt;
      }
      for (var i2 = 0; i2 < li; ++i2) {
        var sym = syms[i2];
        if (sym > 255) {
          var len = sym >> 18 & 31;
          wbits16(out, p, lm[len + 257]), p += ll[len + 257];
          if (len > 7)
            wbits(out, p, sym >> 23 & 31), p += fleb[len];
          var dst = sym & 31;
          wbits16(out, p, dm[dst]), p += dl[dst];
          if (dst > 3)
            wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
        } else {
          wbits16(out, p, lm[sym]), p += ll[sym];
        }
      }
      wbits16(out, p, lm[256]);
      return p + ll[256];
    };
    var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
    var et = /* @__PURE__ */ new u8(0);
    var dflt = function(dat, lvl, plvl, pre, post, st) {
      var s = st.z || dat.length;
      var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
      var w = o.subarray(pre, o.length - post);
      var lst = st.l;
      var pos = (st.r || 0) & 7;
      if (lvl) {
        if (pos)
          w[0] = st.r >> 3;
        var opt = deo[lvl - 1];
        var n = opt >> 13, c2 = opt & 8191;
        var msk_1 = (1 << plvl) - 1;
        var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
        var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
        var hsh = function(i3) {
          return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
        };
        var syms = new i32(25e3);
        var lf = new u16(288), df = new u16(32);
        var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
        for (; i2 + 2 < s; ++i2) {
          var hv = hsh(i2);
          var imod = i2 & 32767, pimod = head[hv];
          prev[imod] = pimod;
          head[hv] = imod;
          if (wi <= i2) {
            var rem = s - i2;
            if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
              pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
              li = lc_1 = eb = 0, bs = i2;
              for (var j = 0; j < 286; ++j)
                lf[j] = 0;
              for (var j = 0; j < 30; ++j)
                df[j] = 0;
            }
            var l = 2, d2 = 0, ch_1 = c2, dif = imod - pimod & 32767;
            if (rem > 2 && hv == hsh(i2 - dif)) {
              var maxn = Math.min(n, rem) - 1;
              var maxd = Math.min(32767, i2);
              var ml = Math.min(258, rem);
              while (dif <= maxd && --ch_1 && imod != pimod) {
                if (dat[i2 + l] == dat[i2 + l - dif]) {
                  var nl = 0;
                  for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                    ;
                  if (nl > l) {
                    l = nl, d2 = dif;
                    if (nl > maxn)
                      break;
                    var mmd = Math.min(dif, nl - 2);
                    var md = 0;
                    for (var j = 0; j < mmd; ++j) {
                      var ti = i2 - dif + j & 32767;
                      var pti = prev[ti];
                      var cd = ti - pti & 32767;
                      if (cd > md)
                        md = cd, pimod = ti;
                    }
                  }
                }
                imod = pimod, pimod = prev[imod];
                dif += imod - pimod & 32767;
              }
            }
            if (d2) {
              syms[li++] = 268435456 | revfl[l] << 18 | revfd[d2];
              var lin = revfl[l] & 31, din = revfd[d2] & 31;
              eb += fleb[lin] + fdeb[din];
              ++lf[257 + lin];
              ++df[din];
              wi = i2 + l;
              ++lc_1;
            } else {
              syms[li++] = dat[i2];
              ++lf[dat[i2]];
            }
          }
        }
        for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
        pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
        if (!lst) {
          st.r = pos & 7 | w[pos / 8 | 0] << 3;
          pos -= 7;
          st.h = head, st.p = prev, st.i = i2, st.w = wi;
        }
      } else {
        for (var i2 = st.w || 0; i2 < s + lst; i2 += 65535) {
          var e = i2 + 65535;
          if (e >= s) {
            w[pos / 8 | 0] = lst;
            e = s;
          }
          pos = wfblk(w, pos + 1, dat.subarray(i2, e));
        }
        st.i = s;
      }
      return slc(o, 0, pre + shft(pos) + post);
    };
    var crct = /* @__PURE__ */ (function() {
      var t = new Int32Array(256);
      for (var i2 = 0; i2 < 256; ++i2) {
        var c2 = i2, k = 9;
        while (--k)
          c2 = (c2 & 1 && -306674912) ^ c2 >>> 1;
        t[i2] = c2;
      }
      return t;
    })();
    var crc = function() {
      var c2 = -1;
      return {
        p: function(d2) {
          var cr = c2;
          for (var i2 = 0; i2 < d2.length; ++i2)
            cr = crct[cr & 255 ^ d2[i2]] ^ cr >>> 8;
          c2 = cr;
        },
        d: function() {
          return ~c2;
        }
      };
    };
    var adler = function() {
      var a = 1, b = 0;
      return {
        p: function(d2) {
          var n = a, m = b;
          var l = d2.length | 0;
          for (var i2 = 0; i2 != l; ) {
            var e = Math.min(i2 + 2655, l);
            for (; i2 < e; ++i2)
              m += n += d2[i2];
            n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
          }
          a = n, b = m;
        },
        d: function() {
          a %= 65521, b %= 65521;
          return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
        }
      };
    };
    var dopt = function(dat, opt, pre, post, st) {
      if (!st) {
        st = { l: 1 };
        if (opt.dictionary) {
          var dict = opt.dictionary.subarray(-32768);
          var newDat = new u8(dict.length + dat.length);
          newDat.set(dict);
          newDat.set(dat, dict.length);
          dat = newDat;
          st.w = dict.length;
        }
      }
      return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
    };
    var mrg = function(a, b) {
      var o = {};
      for (var k in a)
        o[k] = a[k];
      for (var k in b)
        o[k] = b[k];
      return o;
    };
    var wcln = function(fn, fnStr, td2) {
      var dt = fn();
      var st = fn.toString();
      var ks = st.slice(st.indexOf("[") + 1, st.lastIndexOf("]")).replace(/\s+/g, "").split(",");
      for (var i2 = 0; i2 < dt.length; ++i2) {
        var v = dt[i2], k = ks[i2];
        if (typeof v == "function") {
          fnStr += ";" + k + "=";
          var st_1 = v.toString();
          if (v.prototype) {
            if (st_1.indexOf("[native code]") != -1) {
              var spInd = st_1.indexOf(" ", 8) + 1;
              fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
            } else {
              fnStr += st_1;
              for (var t in v.prototype)
                fnStr += ";" + k + ".prototype." + t + "=" + v.prototype[t].toString();
            }
          } else
            fnStr += st_1;
        } else
          td2[k] = v;
      }
      return fnStr;
    };
    var ch = [];
    var cbfs = function(v) {
      var tl = [];
      for (var k in v) {
        if (v[k].buffer) {
          tl.push((v[k] = new v[k].constructor(v[k])).buffer);
        }
      }
      return tl;
    };
    var wrkr = function(fns, init, id, cb) {
      if (!ch[id]) {
        var fnStr = "", td_1 = {}, m = fns.length - 1;
        for (var i2 = 0; i2 < m; ++i2)
          fnStr = wcln(fns[i2], fnStr, td_1);
        ch[id] = { c: wcln(fns[m], fnStr, td_1), e: td_1 };
      }
      var td2 = mrg({}, ch[id].e);
      return (0, node_worker_1.default)(ch[id].c + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage=" + init.toString() + "}", id, td2, cbfs(td2), cb);
    };
    var bInflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, fl, fd, flrm, fdrm, rev, ec, hMap, max, bits, bits16, shft, slc, err, inflt, inflateSync, pbf, gopt];
    };
    var bDflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, revfl, revfd, flm, flt, fdm, fdt, rev, deo, et, hMap, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, shft, slc, dflt, dopt, deflateSync, pbf];
    };
    var gze = function() {
      return [gzh, gzhl, wbytes, crc, crct];
    };
    var guze = function() {
      return [gzs, gzl];
    };
    var zle = function() {
      return [zlh, wbytes, adler];
    };
    var zule = function() {
      return [zls];
    };
    var pbf = function(msg) {
      return postMessage(msg, [msg.buffer]);
    };
    var gopt = function(o) {
      return o && {
        out: o.size && new u8(o.size),
        dictionary: o.dictionary
      };
    };
    var cbify = function(dat, opts, fns, init, id, cb) {
      var w = wrkr(fns, init, id, function(err2, dat2) {
        w.terminate();
        cb(err2, dat2);
      });
      w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
      return function() {
        w.terminate();
      };
    };
    var astrm = function(strm) {
      strm.ondata = function(dat, final) {
        return postMessage([dat, final], [dat.buffer]);
      };
      return function(ev) {
        if (ev.data[0]) {
          strm.push(ev.data[0], ev.data[1]);
          postMessage([ev.data[0].length]);
        } else
          strm.flush(ev.data[1]);
      };
    };
    var astrmify = function(fns, strm, opts, init, id, flush, ext) {
      var t;
      var w = wrkr(fns, init, id, function(err2, dat) {
        if (err2)
          w.terminate(), strm.ondata.call(strm, err2);
        else if (!Array.isArray(dat))
          ext(dat);
        else if (dat.length == 1) {
          strm.queuedSize -= dat[0];
          if (strm.ondrain)
            strm.ondrain(dat[0]);
        } else {
          if (dat[1])
            w.terminate();
          strm.ondata.call(strm, err2, dat[0], dat[1]);
        }
      });
      w.postMessage(opts);
      strm.queuedSize = 0;
      strm.push = function(d2, f) {
        if (!strm.ondata)
          err(5);
        if (t)
          strm.ondata(err(4, 0, 1), null, !!f);
        strm.queuedSize += d2.length;
        w.postMessage([d2, t = f], d2.buffer instanceof ArrayBuffer ? [d2.buffer] : []);
      };
      strm.terminate = function() {
        w.terminate();
      };
      if (flush) {
        strm.flush = function(sync) {
          w.postMessage([0, sync]);
        };
      }
    };
    var b2 = function(d2, b) {
      return d2[b] | d2[b + 1] << 8;
    };
    var b4 = function(d2, b) {
      return (d2[b] | d2[b + 1] << 8 | d2[b + 2] << 16 | d2[b + 3] << 24) >>> 0;
    };
    var b8 = function(d2, b) {
      return b4(d2, b) + b4(d2, b + 4) * 4294967296;
    };
    var wbytes = function(d2, b, v) {
      for (; v; ++b)
        d2[b] = v, v >>>= 8;
    };
    var gzh = function(c2, o) {
      var fn = o.filename;
      c2[0] = 31, c2[1] = 139, c2[2] = 8, c2[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c2[9] = 3;
      if (o.mtime != 0)
        wbytes(c2, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
      if (fn) {
        c2[3] = 8;
        for (var i2 = 0; i2 <= fn.length; ++i2)
          c2[i2 + 10] = fn.charCodeAt(i2);
      }
    };
    var gzs = function(d2) {
      if (d2[0] != 31 || d2[1] != 139 || d2[2] != 8)
        err(6, "invalid gzip data");
      var flg = d2[3];
      var st = 10;
      if (flg & 4)
        st += (d2[10] | d2[11] << 8) + 2;
      for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d2[st++])
        ;
      return st + (flg & 2);
    };
    var gzl = function(d2) {
      var l = d2.length;
      return (d2[l - 4] | d2[l - 3] << 8 | d2[l - 2] << 16 | d2[l - 1] << 24) >>> 0;
    };
    var gzhl = function(o) {
      return 10 + (o.filename ? o.filename.length + 1 : 0);
    };
    var zlh = function(c2, o) {
      var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
      c2[0] = 120, c2[1] = fl2 << 6 | (o.dictionary && 32);
      c2[1] |= 31 - (c2[0] << 8 | c2[1]) % 31;
      if (o.dictionary) {
        var h = adler();
        h.p(o.dictionary);
        wbytes(c2, 2, h.d());
      }
    };
    var zls = function(d2, dict) {
      if ((d2[0] & 15) != 8 || d2[0] >> 4 > 7 || (d2[0] << 8 | d2[1]) % 31)
        err(6, "invalid zlib data");
      if ((d2[1] >> 5 & 1) == +!dict)
        err(6, "invalid zlib data: " + (d2[1] & 32 ? "need" : "unexpected") + " dictionary");
      return (d2[1] >> 3 & 4) + 2;
    };
    function StrmOpt(opts, cb) {
      if (typeof opts == "function")
        cb = opts, opts = {};
      this.ondata = cb;
      return opts;
    }
    var Deflate = /* @__PURE__ */ (function() {
      function Deflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        this.o = opts || {};
        this.s = { l: 0, i: 32768, w: 32768, z: 32768 };
        this.b = new u8(98304);
        if (this.o.dictionary) {
          var dict = this.o.dictionary.subarray(-32768);
          this.b.set(dict, 32768 - dict.length);
          this.s.i = 32768 - dict.length;
        }
      }
      Deflate2.prototype.p = function(c2, f) {
        this.ondata(dopt(c2, this.o, 0, 0, this.s), f);
      };
      Deflate2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        var endLen = chunk.length + this.s.z;
        if (endLen > this.b.length) {
          if (endLen > 2 * this.b.length - 32768) {
            var newBuf = new u8(endLen & -32768);
            newBuf.set(this.b.subarray(0, this.s.z));
            this.b = newBuf;
          }
          var split = this.b.length - this.s.z;
          this.b.set(chunk.subarray(0, split), this.s.z);
          this.s.z = this.b.length;
          this.p(this.b, false);
          this.b.set(this.b.subarray(-32768));
          this.b.set(chunk.subarray(split), 32768);
          this.s.z = chunk.length - split + 32768;
          this.s.i = 32766, this.s.w = 32768;
        } else {
          this.b.set(chunk, this.s.z);
          this.s.z += chunk.length;
        }
        this.s.l = final & 1;
        if (this.s.z > this.s.w + 8191 || final) {
          this.p(this.b, final || false);
          this.s.w = this.s.i, this.s.i -= 2;
        }
        if (final) {
          this.s = this.o = {};
          this.b = et;
        }
      };
      Deflate2.prototype.flush = function(sync) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        this.p(this.b, false);
        this.s.w = this.s.i, this.s.i -= 2;
        if (sync) {
          var c2 = new u8(6);
          c2[0] = this.s.r >> 3;
          var ep = wfblk(c2, this.s.r, et);
          this.s.r = 0;
          this.ondata(c2.subarray(0, ep >> 3), false);
        }
      };
      return Deflate2;
    })();
    exports.Deflate = Deflate;
    var AsyncDeflate = /* @__PURE__ */ (function() {
      function AsyncDeflate2(opts, cb) {
        astrmify([
          bDflt,
          function() {
            return [astrm, Deflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Deflate(ev.data);
          onmessage = astrm(strm);
        }, 6, 1);
      }
      return AsyncDeflate2;
    })();
    exports.AsyncDeflate = AsyncDeflate;
    function deflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt
      ], function(ev) {
        return pbf(deflateSync(ev.data[0], ev.data[1]));
      }, 0, cb);
    }
    function deflateSync(data, opts) {
      return dopt(data, opts || {}, 0, 0);
    }
    var Inflate = /* @__PURE__ */ (function() {
      function Inflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
        this.s = { i: 0, b: dict ? dict.length : 0 };
        this.o = new u8(32768);
        this.p = new u8(0);
        if (dict)
          this.o.set(dict);
      }
      Inflate2.prototype.e = function(c2) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        if (!this.p.length)
          this.p = c2;
        else if (c2.length) {
          var n = new u8(this.p.length + c2.length);
          n.set(this.p), n.set(c2, this.p.length), this.p = n;
        }
      };
      Inflate2.prototype.c = function(final) {
        this.s.i = +(this.d = final || false);
        var bts = this.s.b;
        var dt = inflt(this.p, this.s, this.o);
        this.ondata(slc(dt, bts, this.s.b), this.d);
        this.o = slc(dt, this.s.b - 32768), this.s.b = this.o.length;
        this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
      };
      Inflate2.prototype.push = function(chunk, final) {
        this.e(chunk), this.c(final);
      };
      return Inflate2;
    })();
    exports.Inflate = Inflate;
    var AsyncInflate = /* @__PURE__ */ (function() {
      function AsyncInflate2(opts, cb) {
        astrmify([
          bInflt,
          function() {
            return [astrm, Inflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Inflate(ev.data);
          onmessage = astrm(strm);
        }, 7, 0);
      }
      return AsyncInflate2;
    })();
    exports.AsyncInflate = AsyncInflate;
    function inflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt
      ], function(ev) {
        return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
      }, 1, cb);
    }
    function inflateSync(data, opts) {
      return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Gzip = /* @__PURE__ */ (function() {
      function Gzip2(opts, cb) {
        this.c = crc();
        this.l = 0;
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Gzip2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        this.l += chunk.length;
        Deflate.prototype.push.call(this, chunk, final);
      };
      Gzip2.prototype.p = function(c2, f) {
        var raw = dopt(c2, this.o, this.v && gzhl(this.o), f && 8, this.s);
        if (this.v)
          gzh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l);
        this.ondata(raw, f);
      };
      Gzip2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Gzip2;
    })();
    exports.Gzip = Gzip;
    exports.Compress = Gzip;
    var AsyncGzip = /* @__PURE__ */ (function() {
      function AsyncGzip2(opts, cb) {
        astrmify([
          bDflt,
          gze,
          function() {
            return [astrm, Deflate, Gzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Gzip(ev.data);
          onmessage = astrm(strm);
        }, 8, 1);
      }
      return AsyncGzip2;
    })();
    exports.AsyncGzip = AsyncGzip;
    exports.AsyncCompress = AsyncGzip;
    function gzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        gze,
        function() {
          return [gzipSync];
        }
      ], function(ev) {
        return pbf(gzipSync(ev.data[0], ev.data[1]));
      }, 2, cb);
    }
    function gzipSync(data, opts) {
      if (!opts)
        opts = {};
      var c2 = crc(), l = data.length;
      c2.p(data);
      var d2 = dopt(data, opts, gzhl(opts), 8), s = d2.length;
      return gzh(d2, opts), wbytes(d2, s - 8, c2.d()), wbytes(d2, s - 4, l), d2;
    }
    var Gunzip = /* @__PURE__ */ (function() {
      function Gunzip2(opts, cb) {
        this.v = 1;
        this.r = 0;
        Inflate.call(this, opts, cb);
      }
      Gunzip2.prototype.push = function(chunk, final) {
        Inflate.prototype.e.call(this, chunk);
        this.r += chunk.length;
        if (this.v) {
          var p = this.p.subarray(this.v - 1);
          var s = p.length > 3 ? gzs(p) : 4;
          if (s > p.length) {
            if (!final)
              return;
          } else if (this.v > 1 && this.onmember) {
            this.onmember(this.r - p.length);
          }
          this.p = p.subarray(s), this.v = 0;
        }
        Inflate.prototype.c.call(this, 0);
        if (this.s.f && !this.s.l) {
          this.v = shft(this.s.p) + 9;
          this.s = { i: 0 };
          this.o = new u8(0);
          this.push(new u8(0), final);
        } else if (final) {
          Inflate.prototype.c.call(this, final);
        }
      };
      return Gunzip2;
    })();
    exports.Gunzip = Gunzip;
    var AsyncGunzip = /* @__PURE__ */ (function() {
      function AsyncGunzip2(opts, cb) {
        var _this = this;
        astrmify([
          bInflt,
          guze,
          function() {
            return [astrm, Inflate, Gunzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Gunzip(ev.data);
          strm.onmember = function(offset) {
            return postMessage(offset);
          };
          onmessage = astrm(strm);
        }, 9, 0, function(offset) {
          return _this.onmember && _this.onmember(offset);
        });
      }
      return AsyncGunzip2;
    })();
    exports.AsyncGunzip = AsyncGunzip;
    function gunzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        guze,
        function() {
          return [gunzipSync];
        }
      ], function(ev) {
        return pbf(gunzipSync(ev.data[0], ev.data[1]));
      }, 3, cb);
    }
    function gunzipSync(data, opts) {
      var st = gzs(data);
      if (st + 8 > data.length)
        err(6, "invalid gzip data");
      return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(gzl(data)), opts && opts.dictionary);
    }
    var Zlib = /* @__PURE__ */ (function() {
      function Zlib2(opts, cb) {
        this.c = adler();
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Zlib2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        Deflate.prototype.push.call(this, chunk, final);
      };
      Zlib2.prototype.p = function(c2, f) {
        var raw = dopt(c2, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
        if (this.v)
          zlh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 4, this.c.d());
        this.ondata(raw, f);
      };
      Zlib2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Zlib2;
    })();
    exports.Zlib = Zlib;
    var AsyncZlib = /* @__PURE__ */ (function() {
      function AsyncZlib2(opts, cb) {
        astrmify([
          bDflt,
          zle,
          function() {
            return [astrm, Deflate, Zlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Zlib(ev.data);
          onmessage = astrm(strm);
        }, 10, 1);
      }
      return AsyncZlib2;
    })();
    exports.AsyncZlib = AsyncZlib;
    function zlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        zle,
        function() {
          return [zlibSync];
        }
      ], function(ev) {
        return pbf(zlibSync(ev.data[0], ev.data[1]));
      }, 4, cb);
    }
    function zlibSync(data, opts) {
      if (!opts)
        opts = {};
      var a = adler();
      a.p(data);
      var d2 = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
      return zlh(d2, opts), wbytes(d2, d2.length - 4, a.d()), d2;
    }
    var Unzlib = /* @__PURE__ */ (function() {
      function Unzlib2(opts, cb) {
        Inflate.call(this, opts, cb);
        this.v = opts && opts.dictionary ? 2 : 1;
      }
      Unzlib2.prototype.push = function(chunk, final) {
        Inflate.prototype.e.call(this, chunk);
        if (this.v) {
          if (this.p.length < 6 && !final)
            return;
          this.p = this.p.subarray(zls(this.p, this.v - 1)), this.v = 0;
        }
        if (final) {
          if (this.p.length < 4)
            err(6, "invalid zlib data");
          this.p = this.p.subarray(0, -4);
        }
        Inflate.prototype.c.call(this, final);
      };
      return Unzlib2;
    })();
    exports.Unzlib = Unzlib;
    var AsyncUnzlib = /* @__PURE__ */ (function() {
      function AsyncUnzlib2(opts, cb) {
        astrmify([
          bInflt,
          zule,
          function() {
            return [astrm, Inflate, Unzlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(ev) {
          var strm = new Unzlib(ev.data);
          onmessage = astrm(strm);
        }, 11, 0);
      }
      return AsyncUnzlib2;
    })();
    exports.AsyncUnzlib = AsyncUnzlib;
    function unzlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        zule,
        function() {
          return [unzlibSync];
        }
      ], function(ev) {
        return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
      }, 5, cb);
    }
    function unzlibSync(data, opts) {
      return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Decompress = /* @__PURE__ */ (function() {
      function Decompress2(opts, cb) {
        this.o = StrmOpt.call(this, opts, cb) || {};
        this.G = Gunzip;
        this.I = Inflate;
        this.Z = Unzlib;
      }
      Decompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(dat, final) {
          _this.ondata(dat, final);
        };
      };
      Decompress2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (!this.s) {
          if (this.p && this.p.length) {
            var n = new u8(this.p.length + chunk.length);
            n.set(this.p), n.set(chunk, this.p.length);
          } else
            this.p = chunk;
          if (this.p.length > 2) {
            this.s = this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8 ? new this.G(this.o) : (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || (this.p[0] << 8 | this.p[1]) % 31 ? new this.I(this.o) : new this.Z(this.o);
            this.i();
            this.s.push(this.p, final);
            this.p = null;
          }
        } else
          this.s.push(chunk, final);
      };
      return Decompress2;
    })();
    exports.Decompress = Decompress;
    var AsyncDecompress = /* @__PURE__ */ (function() {
      function AsyncDecompress2(opts, cb) {
        Decompress.call(this, opts, cb);
        this.queuedSize = 0;
        this.G = AsyncGunzip;
        this.I = AsyncInflate;
        this.Z = AsyncUnzlib;
      }
      AsyncDecompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        };
        this.s.ondrain = function(size) {
          _this.queuedSize -= size;
          if (_this.ondrain)
            _this.ondrain(size);
        };
      };
      AsyncDecompress2.prototype.push = function(chunk, final) {
        this.queuedSize += chunk.length;
        Decompress.prototype.push.call(this, chunk, final);
      };
      return AsyncDecompress2;
    })();
    exports.AsyncDecompress = AsyncDecompress;
    function decompress(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzip(data, opts, cb) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflate(data, opts, cb) : unzlib(data, opts, cb);
    }
    function decompressSync(data, opts) {
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzipSync(data, opts) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflateSync(data, opts) : unzlibSync(data, opts);
    }
    var fltn = function(d2, p, t, o) {
      for (var k in d2) {
        var val = d2[k], n = p + k, op = o;
        if (Array.isArray(val))
          op = mrg(o, val[1]), val = val[0];
        if (ArrayBuffer.isView(val))
          t[n] = [val, op];
        else {
          t[n += "/"] = [new u8(0), op];
          fltn(val, n, t, o);
        }
      }
    };
    var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
    var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
    var tds = 0;
    try {
      td.decode(et, { stream: true });
      tds = 1;
    } catch (e) {
    }
    var dutf8 = function(d2) {
      for (var r = "", i2 = 0; ; ) {
        var c2 = d2[i2++];
        var eb = (c2 > 127) + (c2 > 223) + (c2 > 239);
        if (i2 + eb > d2.length)
          return { s: r, r: slc(d2, i2 - 1) };
        if (!eb)
          r += String.fromCharCode(c2);
        else if (eb == 3) {
          c2 = ((c2 & 15) << 18 | (d2[i2++] & 63) << 12 | (d2[i2++] & 63) << 6 | d2[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c2 >> 10, 56320 | c2 & 1023);
        } else if (eb & 1)
          r += String.fromCharCode((c2 & 31) << 6 | d2[i2++] & 63);
        else
          r += String.fromCharCode((c2 & 15) << 12 | (d2[i2++] & 63) << 6 | d2[i2++] & 63);
      }
    };
    var DecodeUTF8 = /* @__PURE__ */ (function() {
      function DecodeUTF82(cb) {
        this.ondata = cb;
        if (tds)
          this.t = new TextDecoder();
        else
          this.p = et;
      }
      DecodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        final = !!final;
        if (this.t) {
          this.ondata(this.t.decode(chunk, { stream: true }), final);
          if (final) {
            if (this.t.decode().length)
              err(8);
            this.t = null;
          }
          return;
        }
        if (!this.p)
          err(4);
        var dat = new u8(this.p.length + chunk.length);
        dat.set(this.p);
        dat.set(chunk, this.p.length);
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (final) {
          if (r.length)
            err(8);
          this.p = null;
        } else
          this.p = r;
        this.ondata(s, final);
      };
      return DecodeUTF82;
    })();
    exports.DecodeUTF8 = DecodeUTF8;
    var EncodeUTF8 = /* @__PURE__ */ (function() {
      function EncodeUTF82(cb) {
        this.ondata = cb;
      }
      EncodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        this.ondata(strToU82(chunk), this.d = final || false);
      };
      return EncodeUTF82;
    })();
    exports.EncodeUTF8 = EncodeUTF8;
    function strToU82(str, latin1) {
      if (latin1) {
        var ar_1 = new u8(str.length);
        for (var i2 = 0; i2 < str.length; ++i2)
          ar_1[i2] = str.charCodeAt(i2);
        return ar_1;
      }
      if (te)
        return te.encode(str);
      var l = str.length;
      var ar = new u8(str.length + (str.length >> 1));
      var ai = 0;
      var w = function(v) {
        ar[ai++] = v;
      };
      for (var i2 = 0; i2 < l; ++i2) {
        if (ai + 5 > ar.length) {
          var n = new u8(ai + 8 + (l - i2 << 1));
          n.set(ar);
          ar = n;
        }
        var c2 = str.charCodeAt(i2);
        if (c2 < 128 || latin1)
          w(c2);
        else if (c2 < 2048)
          w(192 | c2 >> 6), w(128 | c2 & 63);
        else if (c2 > 55295 && c2 < 57344)
          c2 = 65536 + (c2 & 1023 << 10) | str.charCodeAt(++i2) & 1023, w(240 | c2 >> 18), w(128 | c2 >> 12 & 63), w(128 | c2 >> 6 & 63), w(128 | c2 & 63);
        else
          w(224 | c2 >> 12), w(128 | c2 >> 6 & 63), w(128 | c2 & 63);
      }
      return slc(ar, 0, ai);
    }
    function strFromU8(dat, latin1) {
      if (latin1) {
        var r = "";
        for (var i2 = 0; i2 < dat.length; i2 += 16384)
          r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
        return r;
      } else if (td) {
        return td.decode(dat);
      } else {
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (r.length)
          err(8);
        return s;
      }
    }
    var dbf = function(l) {
      return l == 1 ? 3 : l < 6 ? 2 : l == 9 ? 1 : 0;
    };
    var slzh = function(d2, b) {
      return b + 30 + b2(d2, b + 26) + b2(d2, b + 28);
    };
    var zh = function(d2, b, z) {
      var fnl = b2(d2, b + 28), efl = b2(d2, b + 30), fn = strFromU8(d2.subarray(b + 46, b + 46 + fnl), !(b2(d2, b + 8) & 2048)), es = b + 46 + fnl;
      var _a2 = z64hs(d2, es, efl, z, b4(d2, b + 20), b4(d2, b + 24), b4(d2, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
      return [b2(d2, b + 10), sc, su, fn, es + efl + b2(d2, b + 32), off];
    };
    var z64hs = function(d2, b, l, z, sc, su, off) {
      var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
      var nf = nsc + nsu + noff;
      if (z && nf) {
        for (; b + 4 < e; b += 4 + b2(d2, b + 2)) {
          if (b2(d2, b) == 1) {
            return [
              nsc ? b8(d2, b + 4 + 8 * nsu) : sc,
              nsu ? b8(d2, b + 4) : su,
              noff ? b8(d2, b + 4 + 8 * (nsu + nsc)) : off,
              1
            ];
          }
        }
        if (z < 2)
          err(13);
      }
      return [sc, su, off, 0];
    };
    var exfl = function(ex) {
      var le = 0;
      if (ex) {
        for (var k in ex) {
          var l = ex[k].length;
          if (l > 65535)
            err(9);
          le += l + 4;
        }
      }
      return le;
    };
    var wzh = function(d2, b, f, fn, u, c2, ce, co) {
      var fl2 = fn.length, ex = f.extra, col = co && co.length;
      var exl = exfl(ex);
      wbytes(d2, b, ce != null ? 33639248 : 67324752), b += 4;
      if (ce != null)
        d2[b++] = 20, d2[b++] = f.os;
      d2[b] = 20, b += 2;
      d2[b++] = f.flag << 1 | (c2 < 0 && 8), d2[b++] = u && 8;
      d2[b++] = f.compression & 255, d2[b++] = f.compression >> 8;
      var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
      if (y < 0 || y > 119)
        err(10);
      wbytes(d2, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
      if (c2 != -1) {
        wbytes(d2, b, f.crc);
        wbytes(d2, b + 4, c2 < 0 ? -c2 - 2 : c2);
        wbytes(d2, b + 8, f.size);
      }
      wbytes(d2, b + 12, fl2);
      wbytes(d2, b + 14, exl), b += 16;
      if (ce != null) {
        wbytes(d2, b, col);
        wbytes(d2, b + 6, f.attrs);
        wbytes(d2, b + 10, ce), b += 14;
      }
      d2.set(fn, b);
      b += fl2;
      if (exl) {
        for (var k in ex) {
          var exf = ex[k], l = exf.length;
          wbytes(d2, b, +k);
          wbytes(d2, b + 2, l);
          d2.set(exf, b + 4), b += 4 + l;
        }
      }
      if (col)
        d2.set(co, b), b += col;
      return b;
    };
    var wzf = function(o, b, c2, d2, e) {
      wbytes(o, b, 101010256);
      wbytes(o, b + 8, c2);
      wbytes(o, b + 10, c2);
      wbytes(o, b + 12, d2);
      wbytes(o, b + 16, e);
    };
    var ZipPassThrough = /* @__PURE__ */ (function() {
      function ZipPassThrough2(filename) {
        this.filename = filename;
        this.c = crc();
        this.size = 0;
        this.compression = 0;
      }
      ZipPassThrough2.prototype.process = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      ZipPassThrough2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        this.c.p(chunk);
        this.size += chunk.length;
        if (final)
          this.crc = this.c.d();
        this.process(chunk, final || false);
      };
      return ZipPassThrough2;
    })();
    exports.ZipPassThrough = ZipPassThrough;
    var ZipDeflate = /* @__PURE__ */ (function() {
      function ZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new Deflate(opts, function(dat, final) {
          _this.ondata(null, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
      }
      ZipDeflate2.prototype.process = function(chunk, final) {
        try {
          this.d.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, final);
        }
      };
      ZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return ZipDeflate2;
    })();
    exports.ZipDeflate = ZipDeflate;
    var AsyncZipDeflate = /* @__PURE__ */ (function() {
      function AsyncZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new AsyncDeflate(opts, function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
        this.terminate = this.d.terminate;
      }
      AsyncZipDeflate2.prototype.process = function(chunk, final) {
        this.d.push(chunk, final);
      };
      AsyncZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return AsyncZipDeflate2;
    })();
    exports.AsyncZipDeflate = AsyncZipDeflate;
    var Zip = /* @__PURE__ */ (function() {
      function Zip2(cb) {
        this.ondata = cb;
        this.u = [];
        this.d = 1;
      }
      Zip2.prototype.add = function(file) {
        var _this = this;
        if (!this.ondata)
          err(5);
        if (this.d & 2)
          this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, false);
        else {
          var f = strToU82(file.filename), fl_1 = f.length;
          var com = file.comment, o = com && strToU82(com);
          var u = fl_1 != file.filename.length || o && com.length != o.length;
          var hl_1 = fl_1 + exfl(file.extra) + 30;
          if (fl_1 > 65535)
            this.ondata(err(11, 0, 1), null, false);
          var header = new u8(hl_1);
          wzh(header, 0, file, f, u, -1);
          var chks_1 = [header];
          var pAll_1 = function() {
            for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
              var chk = chks_2[_i];
              _this.ondata(null, chk, false);
            }
            chks_1 = [];
          };
          var tr_1 = this.d;
          this.d = 0;
          var ind_1 = this.u.length;
          var uf_1 = mrg(file, {
            f,
            u,
            o,
            t: function() {
              if (file.terminate)
                file.terminate();
            },
            r: function() {
              pAll_1();
              if (tr_1) {
                var nxt = _this.u[ind_1 + 1];
                if (nxt)
                  nxt.r();
                else
                  _this.d = 1;
              }
              tr_1 = 1;
            }
          });
          var cl_1 = 0;
          file.ondata = function(err2, dat, final) {
            if (err2) {
              _this.ondata(err2, dat, final);
              _this.terminate();
            } else {
              cl_1 += dat.length;
              chks_1.push(dat);
              if (final) {
                var dd = new u8(16);
                wbytes(dd, 0, 134695760);
                wbytes(dd, 4, file.crc);
                wbytes(dd, 8, cl_1);
                wbytes(dd, 12, file.size);
                chks_1.push(dd);
                uf_1.c = cl_1, uf_1.b = hl_1 + cl_1 + 16, uf_1.crc = file.crc, uf_1.size = file.size;
                if (tr_1)
                  uf_1.r();
                tr_1 = 1;
              } else if (tr_1)
                pAll_1();
            }
          };
          this.u.push(uf_1);
        }
      };
      Zip2.prototype.end = function() {
        var _this = this;
        if (this.d & 2) {
          this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, true);
          return;
        }
        if (this.d)
          this.e();
        else
          this.u.push({
            r: function() {
              if (!(_this.d & 1))
                return;
              _this.u.splice(-1, 1);
              _this.e();
            },
            t: function() {
            }
          });
        this.d = 3;
      };
      Zip2.prototype.e = function() {
        var bt = 0, l = 0, tl = 0;
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          tl += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0);
        }
        var out = new u8(tl + 22);
        for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
          var f = _c[_b2];
          wzh(out, bt, f, f.f, f.u, -f.c - 2, l, f.o);
          bt += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0), l += f.b;
        }
        wzf(out, bt, this.u.length, tl, l);
        this.ondata(null, out, true);
        this.d = 2;
      };
      Zip2.prototype.terminate = function() {
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          f.t();
        }
        this.d = 2;
      };
      return Zip2;
    })();
    exports.Zip = Zip;
    function zip2(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var r = {};
      fltn(data, "", r, opts);
      var k = Object.keys(r);
      var lft = k.length, o = 0, tot = 0;
      var slft = lft, files = new Array(lft);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var cbf = function() {
        var out = new u8(tot + 22), oe = o, cdl = tot - o;
        tot = 0;
        for (var i3 = 0; i3 < slft; ++i3) {
          var f = files[i3];
          try {
            var l = f.c.length;
            wzh(out, tot, f, f.f, f.u, l);
            var badd = 30 + f.f.length + exfl(f.extra);
            var loc = tot + badd;
            out.set(f.c, loc);
            wzh(out, o, f, f.f, f.u, l, tot, f.m), o += 16 + badd + (f.m ? f.m.length : 0), tot = loc + l;
          } catch (e) {
            return cbd(e, null);
          }
        }
        wzf(out, o, files.length, cdl, oe);
        cbd(null, out);
      };
      if (!lft)
        cbf();
      var _loop_1 = function(i3) {
        var fn = k[i3];
        var _a2 = r[fn], file = _a2[0], p = _a2[1];
        var c2 = crc(), size = file.length;
        c2.p(file);
        var f = strToU82(fn), s = f.length;
        var com = p.comment, m = com && strToU82(com), ms = m && m.length;
        var exl = exfl(p.extra);
        var compression = p.level == 0 ? 0 : 8;
        var cbl = function(e, d2) {
          if (e) {
            tAll();
            cbd(e, null);
          } else {
            var l = d2.length;
            files[i3] = mrg(p, {
              size,
              crc: c2.d(),
              c: d2,
              f,
              m,
              u: s != fn.length || m && com.length != ms,
              compression
            });
            o += 30 + s + exl + l;
            tot += 76 + 2 * (s + exl) + (ms || 0) + l;
            if (!--lft)
              cbf();
          }
        };
        if (s > 65535)
          cbl(err(11, 0, 1), null);
        if (!compression)
          cbl(null, file);
        else if (size < 16e4) {
          try {
            cbl(null, deflateSync(file, p));
          } catch (e) {
            cbl(e, null);
          }
        } else
          term.push(deflate(file, p, cbl));
      };
      for (var i2 = 0; i2 < slft; ++i2) {
        _loop_1(i2);
      }
      return tAll;
    }
    function zipSync(data, opts) {
      if (!opts)
        opts = {};
      var r = {};
      var files = [];
      fltn(data, "", r, opts);
      var o = 0;
      var tot = 0;
      for (var fn in r) {
        var _a2 = r[fn], file = _a2[0], p = _a2[1];
        var compression = p.level == 0 ? 0 : 8;
        var f = strToU82(fn), s = f.length;
        var com = p.comment, m = com && strToU82(com), ms = m && m.length;
        var exl = exfl(p.extra);
        if (s > 65535)
          err(11);
        var d2 = compression ? deflateSync(file, p) : file, l = d2.length;
        var c2 = crc();
        c2.p(file);
        files.push(mrg(p, {
          size: file.length,
          crc: c2.d(),
          c: d2,
          f,
          m,
          u: s != fn.length || m && com.length != ms,
          o,
          compression
        }));
        o += 30 + s + exl + l;
        tot += 76 + 2 * (s + exl) + (ms || 0) + l;
      }
      var out = new u8(tot + 22), oe = o, cdl = tot - o;
      for (var i2 = 0; i2 < files.length; ++i2) {
        var f = files[i2];
        wzh(out, f.o, f, f.f, f.u, f.c.length);
        var badd = 30 + f.f.length + exfl(f.extra);
        out.set(f.c, f.o + badd);
        wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
      }
      wzf(out, o, files.length, cdl, oe);
      return out;
    }
    var UnzipPassThrough = /* @__PURE__ */ (function() {
      function UnzipPassThrough2() {
      }
      UnzipPassThrough2.prototype.push = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      UnzipPassThrough2.compression = 0;
      return UnzipPassThrough2;
    })();
    exports.UnzipPassThrough = UnzipPassThrough;
    var UnzipInflate = /* @__PURE__ */ (function() {
      function UnzipInflate2() {
        var _this = this;
        this.i = new Inflate(function(dat, final) {
          _this.ondata(null, dat, final);
        });
      }
      UnzipInflate2.prototype.push = function(chunk, final) {
        try {
          this.i.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, final);
        }
      };
      UnzipInflate2.compression = 8;
      return UnzipInflate2;
    })();
    exports.UnzipInflate = UnzipInflate;
    var AsyncUnzipInflate = /* @__PURE__ */ (function() {
      function AsyncUnzipInflate2(_, sz) {
        var _this = this;
        if (sz < 32e4) {
          this.i = new Inflate(function(dat, final) {
            _this.ondata(null, dat, final);
          });
        } else {
          this.i = new AsyncInflate(function(err2, dat, final) {
            _this.ondata(err2, dat, final);
          });
          this.terminate = this.i.terminate;
        }
      }
      AsyncUnzipInflate2.prototype.push = function(chunk, final) {
        if (this.i.terminate)
          chunk = slc(chunk, 0);
        this.i.push(chunk, final);
      };
      AsyncUnzipInflate2.compression = 8;
      return AsyncUnzipInflate2;
    })();
    exports.AsyncUnzipInflate = AsyncUnzipInflate;
    var Unzip = /* @__PURE__ */ (function() {
      function Unzip2(cb) {
        this.onfile = cb;
        this.k = [];
        this.o = {
          0: UnzipPassThrough
        };
        this.p = et;
      }
      Unzip2.prototype.push = function(chunk, final) {
        var _this = this;
        if (!this.onfile)
          err(5);
        if (!this.p)
          err(4);
        if (this.c > 0) {
          var len = Math.min(this.c, chunk.length);
          var toAdd = chunk.subarray(0, len);
          this.c -= len;
          if (this.d)
            this.d.push(toAdd, !this.c);
          else
            this.k[0].push(toAdd);
          chunk = chunk.subarray(len);
          if (chunk.length)
            return this.push(chunk, final);
        } else {
          var f = 0, i2 = 0, is = void 0, buf = void 0;
          if (!this.p.length)
            buf = chunk;
          else if (!chunk.length)
            buf = this.p;
          else {
            buf = new u8(this.p.length + chunk.length);
            buf.set(this.p), buf.set(chunk, this.p.length);
          }
          var l = buf.length, oc = this.c, add = oc && this.d;
          var _loop_2 = function() {
            var sig = b4(buf, i2);
            if (sig == 67324752) {
              f = 1, is = i2;
              this_1.d = null;
              this_1.c = 0;
              var bf = b2(buf, i2 + 6), cmp_1 = b2(buf, i2 + 8), u = bf & 2048, dd = bf & 8, fnl = b2(buf, i2 + 26), es = b2(buf, i2 + 28);
              if (l > i2 + 30 + fnl + es) {
                var chks_3 = [];
                this_1.k.unshift(chks_3);
                f = 2;
                var lsc = b4(buf, i2 + 18), lsu = b4(buf, i2 + 22);
                var fn_1 = strFromU8(buf.subarray(i2 + 30, i2 += 30 + fnl), !u);
                var _a2 = z64hs(buf, i2, es, 2, lsc, lsu, 0), sc_1 = _a2[0], su_1 = _a2[1], z64 = _a2[3];
                if (dd)
                  sc_1 = -1 - z64;
                i2 += es;
                this_1.c = sc_1;
                var d_1;
                var file_1 = {
                  name: fn_1,
                  compression: cmp_1,
                  start: function() {
                    if (!file_1.ondata)
                      err(5);
                    if (!sc_1)
                      file_1.ondata(null, et, true);
                    else {
                      var ctr = _this.o[cmp_1];
                      if (!ctr)
                        file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, false);
                      d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
                      d_1.ondata = function(err2, dat3, final2) {
                        file_1.ondata(err2, dat3, final2);
                      };
                      for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
                        var dat2 = chks_4[_i];
                        d_1.push(dat2, false);
                      }
                      if (_this.k[0] == chks_3 && _this.c)
                        _this.d = d_1;
                      else
                        d_1.push(et, true);
                    }
                  },
                  terminate: function() {
                    if (d_1 && d_1.terminate)
                      d_1.terminate();
                  }
                };
                if (sc_1 >= 0)
                  file_1.size = sc_1, file_1.originalSize = su_1;
                this_1.onfile(file_1);
              }
              return "break";
            } else if (oc) {
              if (sig == 134695760) {
                is = i2 += 12 + (oc == -2 && 8), f = 3, this_1.c = 0;
                return "break";
              } else if (sig == 33639248) {
                is = i2 -= 4, f = 3, this_1.c = 0;
                return "break";
              }
            }
          };
          var this_1 = this;
          for (; i2 < l - 4; ++i2) {
            var state_1 = _loop_2();
            if (state_1 === "break")
              break;
          }
          this.p = et;
          if (oc < 0) {
            var dat = f ? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4)) : buf.subarray(0, i2);
            if (add)
              add.push(dat, !!f);
            else
              this.k[+(f == 2)].push(dat);
          }
          if (f & 2)
            return this.push(buf.subarray(i2), final);
          this.p = buf.subarray(i2);
        }
        if (final) {
          if (this.c)
            err(13);
          this.p = null;
        }
      };
      Unzip2.prototype.register = function(decoder2) {
        this.o[decoder2.compression] = decoder2;
      };
      return Unzip2;
    })();
    exports.Unzip = Unzip;
    var mt = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(fn) {
      fn();
    };
    function unzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var files = {};
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var e = data.length - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (!e || data.length - e > 65558) {
          cbd(err(13, 0, 1), null);
          return tAll;
        }
      }
      ;
      var lft = b2(data, e + 8);
      if (lft) {
        var c2 = lft;
        var o = b4(data, e + 16);
        var z = b4(data, e - 20) == 117853008;
        if (z) {
          var ze = b4(data, e - 12);
          z = b4(data, ze) == 101075792;
          if (z) {
            c2 = lft = b4(data, ze + 32);
            o = b4(data, ze + 48);
          }
        }
        var fltr = opts && opts.filter;
        var _loop_3 = function(i3) {
          var _a2 = zh(data, o, z), c_1 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
          o = no;
          var cbl = function(e2, d2) {
            if (e2) {
              tAll();
              cbd(e2, null);
            } else {
              if (d2)
                files[fn] = d2;
              if (!--lft)
                cbd(null, files);
            }
          };
          if (!fltr || fltr({
            name: fn,
            size: sc,
            originalSize: su,
            compression: c_1
          })) {
            if (!c_1)
              cbl(null, slc(data, b, b + sc));
            else if (c_1 == 8) {
              var infl = data.subarray(b, b + sc);
              if (su < 524288 || sc > 0.8 * su) {
                try {
                  cbl(null, inflateSync(infl, { out: new u8(su) }));
                } catch (e2) {
                  cbl(e2, null);
                }
              } else
                term.push(inflate(infl, { size: su }, cbl));
            } else
              cbl(err(14, "unknown compression type " + c_1, 1), null);
          } else
            cbl(null, null);
        };
        for (var i2 = 0; i2 < c2; ++i2) {
          _loop_3(i2);
        }
      } else
        cbd(null, {});
      return tAll;
    }
    function unzipSync(data, opts) {
      var files = {};
      var e = data.length - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (!e || data.length - e > 65558)
          err(13);
      }
      ;
      var c2 = b2(data, e + 8);
      if (!c2)
        return {};
      var o = b4(data, e + 16);
      var z = b4(data, e - 20) == 117853008;
      if (z) {
        var ze = b4(data, e - 12);
        z = b4(data, ze) == 101075792;
        if (z) {
          c2 = b4(data, ze + 32);
          o = b4(data, ze + 48);
        }
      }
      var fltr = opts && opts.filter;
      for (var i2 = 0; i2 < c2; ++i2) {
        var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
        o = no;
        if (!fltr || fltr({
          name: fn,
          size: sc,
          originalSize: su,
          compression: c_2
        })) {
          if (!c_2)
            files[fn] = slc(data, b, b + sc);
          else if (c_2 == 8)
            files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
          else
            err(14, "unknown compression type " + c_2);
        }
      }
      return files;
    }
  }
});

// node_modules/@angular/cdk/fesm2022/clipboard.mjs
init_core();
init_core();
var PendingCopy = class {
  _document;
  _textarea;
  constructor(text, _document) {
    this._document = _document;
    const textarea = this._textarea = this._document.createElement("textarea");
    const styles = textarea.style;
    styles.position = "fixed";
    styles.top = styles.opacity = "0";
    styles.left = "-999em";
    textarea.setAttribute("aria-hidden", "true");
    textarea.value = text;
    textarea.readOnly = true;
    (this._document.fullscreenElement || this._document.body).appendChild(textarea);
  }
  copy() {
    const textarea = this._textarea;
    let successful = false;
    try {
      if (textarea) {
        const currentFocus = this._document.activeElement;
        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);
        successful = this._document.execCommand("copy");
        if (currentFocus) {
          currentFocus.focus();
        }
      }
    } catch {
    }
    return successful;
  }
  destroy() {
    const textarea = this._textarea;
    if (textarea) {
      textarea.remove();
      this._textarea = void 0;
    }
  }
};
var Clipboard = class _Clipboard {
  _document = inject(DOCUMENT);
  copy(text) {
    const pendingCopy = this.beginCopy(text);
    const successful = pendingCopy.copy();
    pendingCopy.destroy();
    return successful;
  }
  beginCopy(text) {
    return new PendingCopy(text, this._document);
  }
  static \u0275fac = function Clipboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Clipboard)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _Clipboard,
    factory: _Clipboard.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Clipboard, [{
    type: Service
  }], null, null);
})();
var CDK_COPY_TO_CLIPBOARD_CONFIG = new InjectionToken("CDK_COPY_TO_CLIPBOARD_CONFIG");
var CdkCopyToClipboard = class _CdkCopyToClipboard {
  _clipboard = inject(Clipboard);
  _ngZone = inject(NgZone);
  text = "";
  attempts = 1;
  copied = new EventEmitter();
  _pending = /* @__PURE__ */ new Set();
  _destroyed = false;
  _currentTimeout;
  constructor() {
    const config = inject(CDK_COPY_TO_CLIPBOARD_CONFIG, {
      optional: true
    });
    if (config && config.attempts != null) {
      this.attempts = config.attempts;
    }
  }
  copy(attempts = this.attempts) {
    attempts = Math.min(attempts, 50);
    if (attempts > 1) {
      let remainingAttempts = attempts;
      const pending = this._clipboard.beginCopy(this.text);
      this._pending.add(pending);
      const attempt = () => {
        const successful = pending.copy();
        if (!successful && --remainingAttempts && !this._destroyed) {
          this._currentTimeout = this._ngZone.runOutsideAngular(() => setTimeout(attempt, 1));
        } else {
          this._currentTimeout = null;
          this._pending.delete(pending);
          pending.destroy();
          this.copied.emit(successful);
        }
      };
      attempt();
    } else {
      this.copied.emit(this._clipboard.copy(this.text));
    }
  }
  ngOnDestroy() {
    if (this._currentTimeout) {
      clearTimeout(this._currentTimeout);
    }
    this._pending.forEach((copy) => copy.destroy());
    this._pending.clear();
    this._destroyed = true;
  }
  static \u0275fac = function CdkCopyToClipboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkCopyToClipboard)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkCopyToClipboard,
    selectors: [["", "cdkCopyToClipboard", ""]],
    hostBindings: function CdkCopyToClipboard_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function CdkCopyToClipboard_click_HostBindingHandler() {
          return ctx.copy();
        });
      }
    },
    inputs: {
      text: [0, "cdkCopyToClipboard", "text"],
      attempts: [0, "cdkCopyToClipboardAttempts", "attempts"]
    },
    outputs: {
      copied: "cdkCopyToClipboardCopied"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkCopyToClipboard, [{
    type: Directive,
    args: [{
      selector: "[cdkCopyToClipboard]",
      host: {
        "(click)": "copy()"
      }
    }]
  }], () => [], {
    text: [{
      type: Input,
      args: ["cdkCopyToClipboard"]
    }],
    attempts: [{
      type: Input,
      args: ["cdkCopyToClipboardAttempts"]
    }],
    copied: [{
      type: Output,
      args: ["cdkCopyToClipboardCopied"]
    }]
  });
})();
var ClipboardModule = class _ClipboardModule {
  static \u0275fac = function ClipboardModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClipboardModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ClipboardModule,
    imports: [CdkCopyToClipboard],
    exports: [CdkCopyToClipboard]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClipboardModule, [{
    type: NgModule,
    args: [{
      imports: [CdkCopyToClipboard],
      exports: [CdkCopyToClipboard]
    }]
  }], null, null);
})();

// node_modules/@webcontainer/api/dist/internal/constants.js
var DEFAULT_EDITOR_ORIGIN = "https://stackblitz.com";

// node_modules/@webcontainer/api/dist/internal/TypedEventTarget.js
var TypedEventTarget = class {
  _bus = new EventTarget();
  listen(listener) {
    function wrappedListener(event) {
      listener(event.data);
    }
    this._bus.addEventListener("message", wrappedListener);
    return () => this._bus.removeEventListener("message", wrappedListener);
  }
  fireEvent(data) {
    this._bus.dispatchEvent(new MessageEvent("message", { data }));
  }
};

// node_modules/@webcontainer/api/dist/internal/tokens.js
var IGNORED_ERROR = new Error();
IGNORED_ERROR.stack = "";
var accessTokenChangedListeners = new TypedEventTarget();
function addAccessTokenChangedListener(listener) {
  return accessTokenChangedListeners.listen(listener);
}

// node_modules/@webcontainer/api/dist/internal/iframe-url.js
var params = {};
var editorOrigin = null;
var iframeSettings = {
  get editorOrigin() {
    if (editorOrigin == null) {
      editorOrigin = new URL(globalThis.WEBCONTAINER_API_IFRAME_URL ?? DEFAULT_EDITOR_ORIGIN).origin;
    }
    return editorOrigin;
  },
  set editorOrigin(newOrigin) {
    editorOrigin = new URL(newOrigin).origin;
  },
  setQueryParam(key, value) {
    params[key] = value;
  },
  get url() {
    const url = new URL(this.editorOrigin);
    url.pathname = "/headless";
    for (const param in params) {
      url.searchParams.set(param, params[param]);
    }
    url.searchParams.set("version", "1.6.4");
    return url;
  }
};

// node_modules/@webcontainer/api/dist/internal/reset-promise.js
function resettablePromise() {
  let resolve;
  let promise;
  function reset() {
    promise = new Promise((_resolve) => resolve = _resolve);
  }
  reset();
  return {
    get promise() {
      return promise;
    },
    resolve(value) {
      return resolve(value);
    },
    reset
  };
}

// node_modules/@webcontainer/api/dist/internal/auth-state.js
var authState = {
  initialized: false,
  bootCalled: false,
  authComplete: resettablePromise(),
  clientId: "",
  oauthScope: "",
  broadcastChannel: null,
  get editorOrigin() {
    return iframeSettings.editorOrigin;
  },
  tokens: null
};
var authFailedListeners = new TypedEventTarget();
var loggedOutListeners = new TypedEventTarget();
function assertAuthTokens(tokens) {
  if (!tokens) {
    throw new Error("Oops! Tokens is not defined when it always should be.");
  }
}

// node_modules/@webcontainer/api/dist/preview-message-types.js
var PreviewMessageType;
(function(PreviewMessageType2) {
  PreviewMessageType2["UncaughtException"] = "PREVIEW_UNCAUGHT_EXCEPTION";
  PreviewMessageType2["UnhandledRejection"] = "PREVIEW_UNHANDLED_REJECTION";
  PreviewMessageType2["ConsoleError"] = "PREVIEW_CONSOLE_ERROR";
})(PreviewMessageType || (PreviewMessageType = {}));

// node_modules/@webcontainer/api/dist/vendor/index.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var comlink_exports = {};
__export(comlink_exports, {
  createEndpoint: () => createEndpoint,
  expose: () => expose,
  proxy: () => proxy,
  proxyMarker: () => proxyMarker,
  releaseProxy: () => releaseProxy,
  transfer: () => transfer,
  transferHandlers: () => transferHandlers,
  windowEndpoint: () => windowEndpoint,
  wrap: () => wrap
});
var proxyMarker = /* @__PURE__ */ Symbol("Comlink.proxy");
var createEndpoint = /* @__PURE__ */ Symbol("Comlink.endpoint");
var releaseProxy = /* @__PURE__ */ Symbol("Comlink.releaseProxy");
var throwMarker = /* @__PURE__ */ Symbol("Comlink.thrown");
var isObject = (val) => typeof val === "object" && val !== null || typeof val === "function";
var proxyTransferHandler = {
  canHandle: (val) => isObject(val) && val[proxyMarker],
  serialize(obj) {
    const { port1, port2 } = new MessageChannel();
    expose(obj, port1);
    return [port2, [port2]];
  },
  deserialize(port) {
    port.start();
    return wrap(port);
  }
};
var throwTransferHandler = {
  canHandle: (value) => isObject(value) && throwMarker in value,
  serialize({ value }) {
    let serialized;
    if (value instanceof Error) {
      serialized = {
        isError: true,
        value: {
          message: value.message,
          name: value.name,
          stack: value.stack
        }
      };
    } else {
      serialized = { isError: false, value };
    }
    return [serialized, []];
  },
  deserialize(serialized) {
    if (serialized.isError) {
      throw Object.assign(new Error(serialized.value.message), serialized.value);
    }
    throw serialized.value;
  }
};
var transferHandlers = /* @__PURE__ */ new Map([
  ["proxy", proxyTransferHandler],
  ["throw", throwTransferHandler]
]);
function expose(obj, ep = self) {
  ep.addEventListener("message", function callback(ev) {
    if (!ev || !ev.data) {
      return;
    }
    const { id, type, path } = Object.assign({ path: [] }, ev.data);
    const argumentList = (ev.data.argumentList || []).map(fromWireValue);
    let returnValue;
    try {
      const parent = path.slice(0, -1).reduce((obj2, prop) => obj2[prop], obj);
      const rawValue = path.reduce((obj2, prop) => obj2[prop], obj);
      switch (type) {
        case 0:
          {
            returnValue = rawValue;
          }
          break;
        case 1:
          {
            parent[path.slice(-1)[0]] = fromWireValue(ev.data.value);
            returnValue = true;
          }
          break;
        case 2:
          {
            returnValue = rawValue.apply(parent, argumentList);
          }
          break;
        case 3:
          {
            const value = new rawValue(...argumentList);
            returnValue = proxy(value);
          }
          break;
        case 4:
          {
            const { port1, port2 } = new MessageChannel();
            expose(obj, port2);
            returnValue = transfer(port1, [port1]);
          }
          break;
        case 5:
          {
            returnValue = void 0;
          }
          break;
      }
    } catch (value) {
      returnValue = { value, [throwMarker]: 0 };
    }
    Promise.resolve(returnValue).catch((value) => {
      return { value, [throwMarker]: 0 };
    }).then((returnValue2) => {
      const [wireValue, transferables] = toWireValue(returnValue2);
      ep.postMessage(Object.assign(Object.assign({}, wireValue), { id }), transferables);
      if (type === 5) {
        ep.removeEventListener("message", callback);
        closeEndPoint(ep);
      }
    });
  });
  if (ep.start) {
    ep.start();
  }
}
function isMessagePort(endpoint) {
  return endpoint.constructor.name === "MessagePort";
}
function closeEndPoint(endpoint) {
  if (isMessagePort(endpoint))
    endpoint.close();
}
function wrap(ep, target) {
  return createProxy(ep, [], target);
}
function throwIfProxyReleased(isReleased) {
  if (isReleased) {
    throw new Error("Proxy has been released and is not useable");
  }
}
function createProxy(ep, path = [], target = function() {
}) {
  let isProxyReleased = false;
  const proxy2 = new Proxy(target, {
    get(_target, prop) {
      throwIfProxyReleased(isProxyReleased);
      if (prop === releaseProxy) {
        return () => {
          return requestResponseMessage(ep, {
            type: 5,
            path: path.map((p) => p.toString())
          }).then(() => {
            closeEndPoint(ep);
            isProxyReleased = true;
          });
        };
      }
      if (prop === "then") {
        if (path.length === 0) {
          return { then: () => proxy2 };
        }
        const r = requestResponseMessage(ep, {
          type: 0,
          path: path.map((p) => p.toString())
        }).then(fromWireValue);
        return r.then.bind(r);
      }
      return createProxy(ep, [...path, prop]);
    },
    set(_target, prop, rawValue) {
      throwIfProxyReleased(isProxyReleased);
      const [value, transferables] = toWireValue(rawValue);
      return requestResponseMessage(ep, {
        type: 1,
        path: [...path, prop].map((p) => p.toString()),
        value
      }, transferables).then(fromWireValue);
    },
    apply(_target, _thisArg, rawArgumentList) {
      throwIfProxyReleased(isProxyReleased);
      const last = path[path.length - 1];
      if (last === createEndpoint) {
        return requestResponseMessage(ep, {
          type: 4
        }).then(fromWireValue);
      }
      if (last === "bind") {
        return createProxy(ep, path.slice(0, -1));
      }
      const [argumentList, transferables] = processArguments(rawArgumentList);
      return requestResponseMessage(ep, {
        type: 2,
        path: path.map((p) => p.toString()),
        argumentList
      }, transferables).then(fromWireValue);
    },
    construct(_target, rawArgumentList) {
      throwIfProxyReleased(isProxyReleased);
      const [argumentList, transferables] = processArguments(rawArgumentList);
      return requestResponseMessage(ep, {
        type: 3,
        path: path.map((p) => p.toString()),
        argumentList
      }, transferables).then(fromWireValue);
    }
  });
  return proxy2;
}
function myFlat(arr) {
  return Array.prototype.concat.apply([], arr);
}
function processArguments(argumentList) {
  const processed = argumentList.map(toWireValue);
  return [processed.map((v) => v[0]), myFlat(processed.map((v) => v[1]))];
}
var transferCache = /* @__PURE__ */ new WeakMap();
function transfer(obj, transfers) {
  transferCache.set(obj, transfers);
  return obj;
}
function proxy(obj) {
  return Object.assign(obj, { [proxyMarker]: true });
}
function windowEndpoint(w, context = self, targetOrigin = "*") {
  return {
    postMessage: (msg, transferables) => w.postMessage(msg, targetOrigin, transferables),
    addEventListener: context.addEventListener.bind(context),
    removeEventListener: context.removeEventListener.bind(context)
  };
}
function toWireValue(value) {
  for (const [name, handler] of transferHandlers) {
    if (handler.canHandle(value)) {
      const [serializedValue, transferables] = handler.serialize(value);
      return [
        {
          type: 3,
          name,
          value: serializedValue
        },
        transferables
      ];
    }
  }
  return [
    {
      type: 0,
      value
    },
    transferCache.get(value) || []
  ];
}
function fromWireValue(value) {
  switch (value.type) {
    case 3:
      return transferHandlers.get(value.name).deserialize(value.value);
    case 0:
      return value.value;
  }
}
function requestResponseMessage(ep, msg, transfers) {
  return new Promise((resolve) => {
    const id = generateUUID();
    ep.addEventListener("message", function l(ev) {
      if (!ev.data || !ev.data.id || ev.data.id !== id) {
        return;
      }
      ep.removeEventListener("message", l);
      resolve(ev.data);
    });
    if (ep.start) {
      ep.start();
    }
    ep.postMessage(Object.assign({ id }, msg), transfers);
  });
}
function generateUUID() {
  return new Array(4).fill(0).map(() => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(16)).join("-");
}

// node_modules/@webcontainer/api/dist/utils/is-preview-message.js
var PREVIEW_MESSAGE_TYPES = [
  PreviewMessageType.ConsoleError,
  PreviewMessageType.UncaughtException,
  PreviewMessageType.UnhandledRejection
];
function isPreviewMessage(data) {
  if (data == null || typeof data !== "object") {
    return false;
  }
  if (!("type" in data) || !PREVIEW_MESSAGE_TYPES.includes(data.type)) {
    return false;
  }
  return true;
}

// node_modules/@webcontainer/api/dist/utils/null-prototype.js
function nullPrototype(source) {
  const prototype = /* @__PURE__ */ Object.create(null);
  if (!source) {
    return prototype;
  }
  return Object.assign(prototype, source);
}

// node_modules/@webcontainer/api/dist/utils/file-system.js
function toInternalFileSystemTree(tree) {
  const newTree = { d: {} };
  for (const name of Object.keys(tree)) {
    const entry = tree[name];
    if ("file" in entry) {
      if ("symlink" in entry.file) {
        newTree.d[name] = { f: { l: entry.file.symlink } };
        continue;
      }
      const contents = entry.file.contents;
      const stringContents = typeof contents === "string" ? contents : toLatin1(contents);
      const binary = typeof contents === "string" ? {} : { b: true };
      newTree.d[name] = { f: __spreadValues({ c: stringContents }, binary) };
      continue;
    }
    const newEntry = toInternalFileSystemTree(entry.directory);
    newTree.d[name] = newEntry;
  }
  return newTree;
}
function toExternalFileSystemTree(tree) {
  const newTree = nullPrototype();
  if ("f" in tree) {
    throw new Error("It is not possible to export a single file in the JSON format.");
  }
  if ("d" in tree) {
    for (const name of Object.keys(tree.d)) {
      const entry = tree.d[name];
      if ("d" in entry) {
        newTree[name] = nullPrototype({
          directory: toExternalFileSystemTree(entry)
        });
      } else if ("f" in entry) {
        if ("c" in entry.f) {
          newTree[name] = nullPrototype({
            file: nullPrototype({
              contents: entry.f.b ? fromBinaryString(entry.f.c) : entry.f.c
            })
          });
        } else if ("l" in entry.f) {
          newTree[name] = nullPrototype({
            file: nullPrototype({
              symlink: entry.f.l
            })
          });
        }
      }
    }
  }
  return newTree;
}
function fromBinaryString(s) {
  const encoded = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) {
    encoded[i] = s[i].charCodeAt(0);
  }
  return encoded;
}
function toLatin1(bytes) {
  let decoded = "";
  for (let i = 0; i < bytes.length; i++) {
    decoded += String.fromCharCode(bytes[i]);
  }
  return decoded;
}

// node_modules/@webcontainer/api/dist/index.js
var bootPromise = null;
var cachedServerPromise = null;
var cachedBootOptions = {};
var decoder = new TextDecoder();
var encoder = new TextEncoder();
var WebContainer = class _WebContainer {
  _instance;
  _runtimeInfo;
  /**
   * Gives access to the underlying file system.
   */
  fs;
  /** @internal */
  static _instance = null;
  /** @internal */
  static _teardownPromise = null;
  _tornDown = false;
  _unsubscribeFromTokenChangedListener = () => {
  };
  /** @internal */
  constructor(_instance, fs, previewScript, _runtimeInfo) {
    this._instance = _instance;
    this._runtimeInfo = _runtimeInfo;
    this.fs = new FileSystemAPIClient(fs);
    if (authState.initialized) {
      this._unsubscribeFromTokenChangedListener = addAccessTokenChangedListener((accessToken) => {
        this._instance.setCredentials({ accessToken, editorOrigin: authState.editorOrigin });
      });
      (async () => {
        await authState.authComplete.promise;
        if (this._tornDown) {
          return;
        }
        assertAuthTokens(authState.tokens);
        await this._instance.setCredentials({
          accessToken: authState.tokens.access,
          editorOrigin: authState.editorOrigin
        });
      })().catch((error) => {
        console.error(error);
      });
    }
  }
  async spawn(command, optionsOrArgs, options) {
    let args = [];
    if (Array.isArray(optionsOrArgs)) {
      args = optionsOrArgs;
    } else {
      options = optionsOrArgs;
    }
    let output2 = void 0;
    let outputStream = new ReadableStream();
    if (options?.output !== false) {
      const result = streamWithPush();
      output2 = result.push;
      outputStream = result.stream;
    }
    let stdout = void 0;
    let stdoutStream;
    let stderr = void 0;
    let stderrStream;
    const wrappedOutput = proxyListener(binaryListener(output2));
    const wrappedStdout = proxyListener(binaryListener(stdout));
    const wrappedStderr = proxyListener(binaryListener(stderr));
    const process = await this._instance.run({
      command,
      args,
      cwd: options?.cwd,
      env: options?.env,
      terminal: options?.terminal
    }, wrappedStdout, wrappedStderr, wrappedOutput);
    return new WebContainerProcessImpl(process, outputStream, stdoutStream, stderrStream);
  }
  async export(path, options) {
    const serializeOptions = {
      format: options?.format ?? "json",
      includes: options?.includes,
      excludes: options?.excludes,
      external: true
    };
    const result = await this._instance.serialize(path, serializeOptions);
    if (serializeOptions.format === "json") {
      const data = JSON.parse(decoder.decode(result));
      return toExternalFileSystemTree(data);
    }
    return result;
  }
  on(event, listener) {
    if (event === "preview-message") {
      const originalListener = listener;
      listener = ((message) => {
        if (isPreviewMessage(message)) {
          originalListener(message);
        }
      });
    }
    const { listener: wrapped, subscribe } = syncSubscription(listener);
    return subscribe(this._instance.on(event, comlink_exports.proxy(wrapped)));
  }
  /**
   * Mounts a tree of files into the filesystem. This can be specified as a tree object ({@link FileSystemTree})
   * or as a binary snapshot generated by [`@webcontainer/snapshot`](https://www.npmjs.com/package/@webcontainer/snapshot).
   *
   * @param snapshotOrTree - A tree of files, or a binary snapshot. Note that binary payloads will be transferred.
   * @param options - Additional options.
   */
  mount(snapshotOrTree, options) {
    const payload = snapshotOrTree instanceof Uint8Array ? snapshotOrTree : snapshotOrTree instanceof ArrayBuffer ? new Uint8Array(snapshotOrTree) : encoder.encode(JSON.stringify(toInternalFileSystemTree(snapshotOrTree)));
    return this._instance.loadFiles(comlink_exports.transfer(payload, [payload.buffer]), {
      mountPoints: options?.mountPoint
    });
  }
  /**
   * Set a custom script to be injected into all previews. When this function is called, every
   * future page reload will contain the provided script tag on all HTML responses.
   *
   * Note:
   *
   * When this function resolves, every preview reloaded _after_ will have the new script.
   * Existing preview have to be explicitely reloaded.
   *
   * To reload a preview you can use `reloadPreview`.
   *
   * @param scriptSrc Source for the script tag.
   * @param options Options to define which type of script this is.
   */
  setPreviewScript(scriptSrc, options) {
    return this._instance.setPreviewScript(scriptSrc, options);
  }
  /**
   * The default value of the `PATH` environment variable for processes started through {@link spawn}.
   */
  get path() {
    return this._runtimeInfo.path;
  }
  /**
   * The full path to the working directory (see {@link FileSystemAPI}).
   */
  get workdir() {
    return this._runtimeInfo.cwd;
  }
  /**
   * Destroys the WebContainer instance, turning it unusable, and releases its resources. After this,
   * a new WebContainer instance can be obtained by calling {@link WebContainer.boot | `boot`}.
   *
   * All entities derived from this instance (e.g. processes, the file system, etc.) also become unusable
   * after calling this method.
   */
  teardown() {
    if (this._tornDown) {
      throw new Error("WebContainer already torn down");
    }
    this._tornDown = true;
    this._unsubscribeFromTokenChangedListener();
    const teardownFn = async () => {
      try {
        await this.fs._teardown();
        await this._instance.teardown();
      } finally {
        this._instance[comlink_exports.releaseProxy]();
        if (_WebContainer._instance === this) {
          _WebContainer._instance = null;
        }
      }
    };
    _WebContainer._teardownPromise = teardownFn();
  }
  /**
   * Boots a WebContainer. Only a single instance of WebContainer can be booted concurrently
   * (see {@link WebContainer.teardown | `teardown`}).
   *
   * Booting WebContainer is an expensive operation.
   */
  static async boot(options = {}) {
    await this._teardownPromise;
    _WebContainer._teardownPromise = null;
    const { workdirName } = options;
    if (window.crossOriginIsolated && options.coep === "none") {
      console.warn(`A Cross-Origin-Embedder-Policy header is required in cross origin isolated environments.
Set the 'coep' option to 'require-corp'.`);
    }
    if (workdirName?.includes("/") || workdirName === ".." || workdirName === ".") {
      throw new Error("workdirName should be a valid folder name");
    }
    authState.bootCalled = true;
    while (bootPromise) {
      await bootPromise;
    }
    if (_WebContainer._instance) {
      throw new Error("Only a single WebContainer instance can be booted");
    }
    const instancePromise = unsynchronizedBoot(options);
    bootPromise = instancePromise.catch(() => {
    });
    try {
      const instance = await instancePromise;
      _WebContainer._instance = instance;
      return instance;
    } finally {
      bootPromise = null;
    }
  }
};
var DIR_ENTRY_TYPE_FILE = 1;
var DIR_ENTRY_TYPE_DIR = 2;
var DirEntImpl = class {
  name;
  _type;
  constructor(name, _type) {
    this.name = name;
    this._type = _type;
  }
  isFile() {
    return this._type === DIR_ENTRY_TYPE_FILE;
  }
  isDirectory() {
    return this._type === DIR_ENTRY_TYPE_DIR;
  }
};
var FSWatcher = class {
  _apiClient;
  _path;
  _options;
  _listener;
  _wrappedListener;
  _watcher;
  _closed = false;
  constructor(_apiClient, _path, _options, _listener) {
    this._apiClient = _apiClient;
    this._path = _path;
    this._options = _options;
    this._listener = _listener;
    this._apiClient._watchers.add(this);
    this._wrappedListener = (event, filename) => {
      if (this._listener && !this._closed) {
        this._listener(event, filename);
      }
    };
    this._apiClient._fs.watch(this._path, this._options, proxyListener(this._wrappedListener)).then((_watcher) => {
      this._watcher = _watcher;
      if (this._closed) {
        return this._teardown();
      }
      return void 0;
    }).catch(console.error);
  }
  async close() {
    if (!this._closed) {
      this._closed = true;
      this._apiClient._watchers.delete(this);
      await this._teardown();
    }
  }
  /**
   * @internal
   */
  async _teardown() {
    await this._watcher?.close().finally(() => {
      this._watcher?.[comlink_exports.releaseProxy]();
    });
  }
};
var WebContainerProcessImpl = class {
  output;
  input;
  exit;
  _process;
  stdout;
  stderr;
  constructor(process, output2, stdout, stderr) {
    this.output = output2;
    this._process = process;
    this.input = new WritableStream({
      write: (data) => {
        this._getProcess()?.write(data).catch(() => {
        });
      }
    });
    this.exit = this._onExit();
    this.stdout = stdout;
    this.stderr = stderr;
  }
  kill() {
    this._process?.kill();
  }
  resize(dimensions) {
    this._getProcess()?.resize(dimensions);
  }
  async _onExit() {
    try {
      return await this._process.onExit;
    } finally {
      this._process?.[comlink_exports.releaseProxy]();
      this._process = null;
    }
  }
  _getProcess() {
    if (this._process == null) {
      console.warn("This process already exited");
    }
    return this._process;
  }
};
var FileSystemAPIClient = class {
  _fs;
  _watchers = /* @__PURE__ */ new Set([]);
  constructor(fs) {
    this._fs = fs;
  }
  rm(...args) {
    return this._fs.rm(...args);
  }
  async readFile(path, encoding) {
    return await this._fs.readFile(path, encoding);
  }
  async rename(oldPath, newPath) {
    return await this._fs.rename(oldPath, newPath);
  }
  async writeFile(path, data, options) {
    if (data instanceof Uint8Array) {
      const buffer = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
      data = comlink_exports.transfer(new Uint8Array(buffer), [buffer]);
    }
    await this._fs.writeFile(path, data, options);
  }
  async readdir(path, options) {
    const result = await this._fs.readdir(path, options);
    if (isStringArray(result)) {
      return result;
    }
    if (isTypedArrayCollection(result)) {
      return result;
    }
    const entries = result.map((entry) => new DirEntImpl(entry.name, entry["Symbol(type)"]));
    return entries;
  }
  async mkdir(path, options) {
    return await this._fs.mkdir(path, options);
  }
  watch(path, options, listener) {
    if (typeof options === "function") {
      listener = options;
      options = null;
    }
    return new FSWatcher(this, path, options, listener);
  }
  /**
   * @internal
   */
  async _teardown() {
    this._fs[comlink_exports.releaseProxy]();
    await Promise.all([...this._watchers].map((watcher) => watcher.close()));
  }
};
async function unsynchronizedBoot(options) {
  const { serverPromise } = serverFactory(options);
  const server = await serverPromise;
  const instance = await server.build({
    host: window.location.host,
    version: "1.6.4",
    workdirName: options.workdirName,
    forwardPreviewErrors: options.forwardPreviewErrors
  });
  const [fs, previewScript, runtimeInfo] = await Promise.all([
    instance.fs(),
    instance.previewScript(),
    instance.runtimeInfo()
  ]);
  return new WebContainer(instance, fs, previewScript, runtimeInfo);
}
function binaryListener(listener) {
  if (listener == null) {
    return void 0;
  }
  return (data) => {
    if (data instanceof Uint8Array) {
      listener(decoder.decode(data));
    } else if (data == null) {
      listener(null);
    }
  };
}
function proxyListener(listener) {
  if (listener == null) {
    return void 0;
  }
  return comlink_exports.proxy(listener);
}
function serverFactory(options) {
  if (cachedServerPromise != null) {
    if (options.coep !== cachedBootOptions.coep) {
      console.warn(`Attempting to boot WebContainer with 'coep: ${options.coep}'`);
      console.warn(`First boot had 'coep: ${cachedBootOptions.coep}', new settings will not take effect!`);
    }
    return { serverPromise: cachedServerPromise };
  }
  if (options.coep) {
    iframeSettings.setQueryParam("coep", options.coep);
  }
  if (options.experimentalNode) {
    iframeSettings.setQueryParam("experimental_node", "1");
  }
  const iframe = document.createElement("iframe");
  iframe.style.display = "none";
  iframe.setAttribute("allow", "cross-origin-isolated");
  const url = iframeSettings.url;
  iframe.src = url.toString();
  const { origin } = url;
  cachedBootOptions = __spreadValues({}, options);
  cachedServerPromise = new Promise((resolve) => {
    const onMessage = (event) => {
      if (event.origin !== origin) {
        return;
      }
      const { data } = event;
      if (data.type === "init") {
        resolve(comlink_exports.wrap(event.ports[0]));
        return;
      }
      if (data.type === "warning") {
        console[data.level].call(console, data.message);
        return;
      }
    };
    window.addEventListener("message", onMessage);
  });
  document.body.insertBefore(iframe, null);
  return { serverPromise: cachedServerPromise };
}
function isStringArray(list) {
  return typeof list[0] === "string";
}
function isTypedArrayCollection(list) {
  return list[0] instanceof Uint8Array;
}
function streamWithPush() {
  let controller = null;
  const stream = new ReadableStream({
    start(controller_) {
      controller = controller_;
    }
  });
  const push = (item) => {
    if (item != null) {
      controller?.enqueue(item);
    } else {
      controller?.close();
      controller = null;
    }
  };
  return { stream, push };
}
function syncSubscription(listener) {
  let stopped = false;
  let unsubscribe = () => {
  };
  const wrapped = ((...args) => {
    if (stopped) {
      return;
    }
    listener(...args);
  });
  return {
    subscribe(promise) {
      promise.then((unsubscribe_) => {
        unsubscribe = unsubscribe_;
        if (stopped) {
          unsubscribe();
        }
      });
      return () => {
        stopped = true;
        unsubscribe();
      };
    },
    listener: wrapped
  };
}

// node_modules/@angular/docs/fesm2022/shared-docs.mjs
init_core();
init_core();

// node_modules/@algolia/client-common/dist/common.js
function createBrowserLocalStorageCache(options) {
  let storage;
  const namespaceKey = `algolia-client-js-${options.key}`;
  function getStorage2() {
    if (storage === void 0) {
      storage = options.localStorage || window.localStorage;
    }
    return storage;
  }
  function getNamespace() {
    return JSON.parse(getStorage2().getItem(namespaceKey) || "{}");
  }
  function setNamespace(namespace) {
    getStorage2().setItem(namespaceKey, JSON.stringify(namespace));
  }
  function yieldToMain() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
  function getFilteredNamespace() {
    const timeToLive = options.timeToLive ? options.timeToLive * 1e3 : null;
    const namespace = getNamespace();
    const currentTime = (/* @__PURE__ */ new Date()).getTime();
    let changed = false;
    const filtered = Object.fromEntries(
      Object.entries(namespace).filter(([, cacheItem]) => {
        if (!cacheItem || cacheItem.timestamp === void 0) {
          changed = true;
          return false;
        }
        if (!timeToLive) {
          return true;
        }
        if (cacheItem.timestamp + timeToLive < currentTime) {
          changed = true;
          return false;
        }
        return true;
      })
    );
    return { namespace: filtered, changed };
  }
  return {
    get(key, defaultValue, events = {
      miss: () => Promise.resolve()
    }) {
      return yieldToMain().then(() => {
        const { namespace, changed } = getFilteredNamespace();
        const cachedItem = namespace[JSON.stringify(key)];
        if (changed) {
          setNamespace(namespace);
        }
        if (cachedItem) {
          return cachedItem.value;
        }
        return defaultValue().then((value) => events.miss(value).then(() => value));
      });
    },
    set(key, value) {
      return yieldToMain().then(() => {
        const namespace = getNamespace();
        namespace[JSON.stringify(key)] = {
          timestamp: (/* @__PURE__ */ new Date()).getTime(),
          value
        };
        getStorage2().setItem(namespaceKey, JSON.stringify(namespace));
        return value;
      });
    },
    delete(key) {
      return yieldToMain().then(() => {
        const namespace = getNamespace();
        delete namespace[JSON.stringify(key)];
        getStorage2().setItem(namespaceKey, JSON.stringify(namespace));
      });
    },
    clear() {
      return Promise.resolve().then(() => {
        getStorage2().removeItem(namespaceKey);
      });
    }
  };
}
function createNullCache() {
  return {
    get(_key, defaultValue, events = {
      miss: () => Promise.resolve()
    }) {
      const value = defaultValue();
      return value.then((result) => Promise.all([result, events.miss(result)])).then(([result]) => result);
    },
    set(_key, value) {
      return Promise.resolve(value);
    },
    delete(_key) {
      return Promise.resolve();
    },
    clear() {
      return Promise.resolve();
    }
  };
}
function createFallbackableCache(options) {
  const caches = [...options.caches];
  const current = caches.shift();
  if (current === void 0) {
    return createNullCache();
  }
  return {
    get(key, defaultValue, events = {
      miss: () => Promise.resolve()
    }) {
      return current.get(key, defaultValue, events).catch(() => {
        return createFallbackableCache({ caches }).get(key, defaultValue, events);
      });
    },
    set(key, value) {
      return current.set(key, value).catch(() => {
        return createFallbackableCache({ caches }).set(key, value);
      });
    },
    delete(key) {
      return current.delete(key).catch(() => {
        return createFallbackableCache({ caches }).delete(key);
      });
    },
    clear() {
      return current.clear().catch(() => {
        return createFallbackableCache({ caches }).clear();
      });
    }
  };
}
function createMemoryCache(options = { serializable: true }) {
  let cache = {};
  return {
    get(key, defaultValue, events = {
      miss: () => Promise.resolve()
    }) {
      const keyAsString = JSON.stringify(key);
      if (keyAsString in cache) {
        return Promise.resolve(options.serializable ? JSON.parse(cache[keyAsString]) : cache[keyAsString]);
      }
      const promise = defaultValue();
      return promise.then((value) => events.miss(value)).then(() => promise);
    },
    set(key, value) {
      cache[JSON.stringify(key)] = options.serializable ? JSON.stringify(value) : value;
      return Promise.resolve(value);
    },
    delete(key) {
      delete cache[JSON.stringify(key)];
      return Promise.resolve();
    },
    clear() {
      cache = {};
      return Promise.resolve();
    }
  };
}
function createAlgoliaAgent(version) {
  const algoliaAgent = {
    value: `Algolia for JavaScript (${version})`,
    add(options) {
      const addedAlgoliaAgent = `; ${options.segment}${options.version !== void 0 ? ` (${options.version})` : ""}`;
      if (algoliaAgent.value.indexOf(addedAlgoliaAgent) === -1) {
        algoliaAgent.value = `${algoliaAgent.value}${addedAlgoliaAgent}`;
      }
      return algoliaAgent;
    }
  };
  return algoliaAgent;
}
function createAuth(appId, apiKey, authMode = "WithinHeaders") {
  const credentials = {
    "x-algolia-api-key": apiKey,
    "x-algolia-application-id": appId
  };
  return {
    headers() {
      return authMode === "WithinHeaders" ? credentials : {};
    },
    queryParameters() {
      return authMode === "WithinQueryParameters" ? credentials : {};
    }
  };
}
function getAlgoliaAgent({ algoliaAgents, client, version }) {
  const defaultAlgoliaAgent = createAlgoliaAgent(version).add({
    segment: client,
    version
  });
  algoliaAgents.forEach((algoliaAgent) => defaultAlgoliaAgent.add(algoliaAgent));
  return defaultAlgoliaAgent;
}
function createNullLogger() {
  return {
    debug(_message, _args) {
      return Promise.resolve();
    },
    info(_message, _args) {
      return Promise.resolve();
    },
    error(_message, _args) {
      return Promise.resolve();
    }
  };
}
var MAX_LINE_BUFFER_SIZE = 10 * 1024 * 1024;
async function* readableStreamToAsyncIterable(stream) {
  const reader = stream.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      yield value;
    }
  } finally {
    reader.releaseLock();
  }
}
function toAsyncIterable(stream) {
  if (Symbol.asyncIterator in stream) {
    return stream;
  }
  return readableStreamToAsyncIterable(stream);
}
async function* iterLines(stream) {
  const decoder2 = new TextDecoder("utf-8");
  const buffer = [];
  let bufferSize = 0;
  let trailingCR = false;
  let isFirstLine = true;
  for await (const chunk of toAsyncIterable(stream)) {
    const text = decoder2.decode(chunk, { stream: true });
    let offset = 0;
    if (trailingCR) {
      trailingCR = false;
      if (text.length > 0 && text[0] === "\n") {
        offset = 1;
      }
    }
    while (offset < text.length) {
      const crIdx = text.indexOf("\r", offset);
      const lfIdx = text.indexOf("\n", offset);
      if (crIdx === -1 && lfIdx === -1) {
        const remaining2 = text.slice(offset);
        buffer.push(remaining2);
        bufferSize += remaining2.length;
        if (bufferSize > MAX_LINE_BUFFER_SIZE) {
          throw new Error("SSE line buffer exceeded 10MB");
        }
        break;
      }
      let endIdx;
      let skipLen;
      if (crIdx !== -1 && (lfIdx === -1 || crIdx < lfIdx)) {
        endIdx = crIdx;
        if (crIdx + 1 < text.length) {
          skipLen = text[crIdx + 1] === "\n" ? 2 : 1;
        } else {
          trailingCR = true;
          skipLen = 1;
        }
      } else {
        endIdx = lfIdx;
        skipLen = 1;
      }
      const segment = text.slice(offset, endIdx);
      buffer.push(segment);
      let line = buffer.length === 1 ? buffer[0] : buffer.join("");
      buffer.length = 0;
      bufferSize = 0;
      if (isFirstLine) {
        if (line.startsWith("\uFEFF")) {
          line = line.slice(1);
        }
        isFirstLine = false;
      }
      yield line;
      offset = endIdx + skipLen;
    }
  }
  const remaining = decoder2.decode();
  if (remaining) {
    buffer.push(remaining);
  }
  if (buffer.length > 0) {
    let line = buffer.join("");
    if (isFirstLine && line.startsWith("\uFEFF")) {
      line = line.slice(1);
    }
    yield line;
  }
}
var SSEDecoder = class {
  data = [];
  eventType = "";
  lastEventId = null;
  retry = null;
  decode(line) {
    if (line === "") {
      return this.dispatch();
    }
    if (line[0] === ":") {
      return null;
    }
    const colonIdx = line.indexOf(":");
    let field;
    let value;
    if (colonIdx === -1) {
      field = line;
      value = "";
    } else {
      field = line.slice(0, colonIdx);
      value = line.slice(colonIdx + 1);
      if (value[0] === " ") {
        value = value.slice(1);
      }
    }
    switch (field) {
      case "data":
        this.data.push(value);
        break;
      case "event":
        this.eventType = value;
        break;
      case "id":
        if (!value.includes("\0")) {
          this.lastEventId = value;
        }
        break;
      case "retry":
        if (/^[0-9]+$/.test(value)) {
          this.retry = parseInt(value, 10);
        }
        break;
    }
    return null;
  }
  dispatch() {
    const currentEventType = this.eventType;
    this.eventType = "";
    if (this.data.length === 0) {
      return null;
    }
    const event = {
      data: this.data.join("\n"),
      event: currentEventType,
      id: this.lastEventId,
      retry: this.retry
    };
    this.data = [];
    return event;
  }
};
async function* iterSSEEvents(stream) {
  const decoder2 = new SSEDecoder();
  for await (const line of iterLines(stream)) {
    const event = decoder2.decode(line);
    if (event !== null) {
      yield event;
    }
  }
}
var COMPRESSION_THRESHOLD = 750;
var EXPIRATION_DELAY = 2 * 60 * 1e3;
function createStatefulHost(host, status = "up") {
  const lastUpdate = Date.now();
  function isUp() {
    return status === "up" || Date.now() - lastUpdate > EXPIRATION_DELAY;
  }
  function isTimedOut() {
    return status === "timed out" && Date.now() - lastUpdate <= EXPIRATION_DELAY;
  }
  return __spreadProps(__spreadValues({}, host), { status, lastUpdate, isUp, isTimedOut });
}
var AlgoliaError = class extends Error {
  name = "AlgoliaError";
  constructor(message, name) {
    super(message);
    if (name) {
      this.name = name;
    }
  }
};
var ErrorWithStackTrace = class extends AlgoliaError {
  stackTrace;
  correlationId;
  constructor(message, stackTrace, name, correlationId) {
    super(correlationId ? `${message} (Correlation-ID: ${correlationId})` : message, name);
    this.stackTrace = stackTrace;
    this.correlationId = correlationId;
  }
};
var RetryError = class extends ErrorWithStackTrace {
  constructor(stackTrace, correlationId) {
    super(
      "Unreachable hosts - your application id may be incorrect. If the error persists, please visit our help center https://alg.li/support-unreachable-hosts or reach out to the Algolia Support team: https://alg.li/support",
      stackTrace,
      "RetryError",
      correlationId
    );
  }
};
var ApiError = class extends ErrorWithStackTrace {
  status;
  constructor(message, status, stackTrace, name = "ApiError", correlationId) {
    super(message, stackTrace, name, correlationId);
    this.status = status;
  }
};
var DeserializationError = class extends AlgoliaError {
  response;
  correlationId;
  constructor(message, response, correlationId) {
    super(correlationId ? `${message} (Correlation-ID: ${correlationId})` : message, "DeserializationError");
    this.response = response;
    this.correlationId = correlationId;
  }
};
var DetailedApiError = class extends ApiError {
  error;
  constructor(message, status, error, stackTrace, correlationId) {
    super(message, status, stackTrace, "DetailedApiError", correlationId);
    this.error = error;
  }
};
function shuffle(array) {
  const shuffledArray = array;
  for (let c2 = array.length - 1; c2 > 0; c2--) {
    const b = Math.floor(Math.random() * (c2 + 1));
    const a = array[c2];
    shuffledArray[c2] = array[b];
    shuffledArray[b] = a;
  }
  return shuffledArray;
}
function serializeUrl(host, path, queryParameters) {
  const queryParametersAsString = serializeQueryParameters(queryParameters);
  let url = `${host.protocol}://${host.url}${host.port ? `:${host.port}` : ""}/${path.charAt(0) === "/" ? path.substring(1) : path}`;
  if (queryParametersAsString.length) {
    url += `?${queryParametersAsString}`;
  }
  return url;
}
function serializeQueryParameters(parameters) {
  return Object.keys(parameters).filter((key) => parameters[key] !== void 0).sort().map(
    (key) => `${key}=${encodeURIComponent(
      Object.prototype.toString.call(parameters[key]) === "[object Array]" ? parameters[key].join(",") : parameters[key]
    ).replace(/\+/g, "%20")}`
  ).join("&");
}
function serializeData(request, requestOptions) {
  if (request.method === "GET" || request.data === void 0 && requestOptions.data === void 0) {
    return void 0;
  }
  const data = Array.isArray(request.data) ? request.data : __spreadValues(__spreadValues({}, request.data), requestOptions.data);
  return JSON.stringify(data);
}
function serializeHeaders(baseHeaders, requestHeaders, requestOptionsHeaders) {
  const headers = __spreadValues(__spreadValues(__spreadValues({
    Accept: "application/json"
  }, baseHeaders), requestHeaders), requestOptionsHeaders);
  const serializedHeaders = {};
  Object.keys(headers).forEach((header) => {
    const value = headers[header];
    serializedHeaders[header.toLowerCase()] = value;
  });
  return serializedHeaders;
}
function deserializeSuccess(response) {
  if (response.status === 204 || response.content.length === 0) {
    return void 0;
  }
  try {
    return JSON.parse(response.content);
  } catch (e) {
    throw new DeserializationError(e.message, response, getCorrelationId(response.headers));
  }
}
function deserializeSuccessWithHttpInfo(response) {
  return {
    status: response.status,
    headers: response.headers,
    content: response.content,
    data: deserializeSuccess(response)
  };
}
function getCorrelationId(headers) {
  if (!headers) {
    return void 0;
  }
  if (headers["correlation-id"] !== void 0) {
    return headers["correlation-id"];
  }
  const header = Object.keys(headers).find((key) => key.toLowerCase() === "correlation-id");
  return header === void 0 ? void 0 : headers[header];
}
function getLastCorrelationId(stackTrace) {
  for (let i = stackTrace.length - 1; i >= 0; i--) {
    const correlationId = getCorrelationId(stackTrace[i].response.headers);
    if (correlationId !== void 0) {
      return correlationId;
    }
  }
  return void 0;
}
function deserializeFailure(response, stackFrame) {
  const { content, status } = response;
  const correlationId = getCorrelationId(response.headers);
  try {
    const parsed = JSON.parse(content);
    if ("error" in parsed) {
      return new DetailedApiError(parsed.message, status, parsed.error, stackFrame, correlationId);
    }
    return new ApiError(parsed.message, status, stackFrame, "ApiError", correlationId);
  } catch {
  }
  return new ApiError(content, status, stackFrame, "ApiError", correlationId);
}
var BASE62_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
var REQUEST_ID_LENGTH = 11;
function generateRequestId() {
  var _a;
  let requestId = "";
  if (typeof ((_a = globalThis.crypto) == null ? void 0 : _a.getRandomValues) === "function") {
    const bytes = new Uint8Array(REQUEST_ID_LENGTH);
    globalThis.crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      requestId += BASE62_CHARS[byte % BASE62_CHARS.length];
    }
    return requestId;
  }
  for (let i = 0; i < REQUEST_ID_LENGTH; i++) {
    requestId += BASE62_CHARS[Math.floor(Math.random() * BASE62_CHARS.length)];
  }
  return requestId;
}
var DEFAULT_RATE_LIMIT_WAIT_MS = 1e3;
function isNetworkError({ isTimedOut, status }) {
  return !isTimedOut && ~~status === 0;
}
function isRetryable({ isTimedOut, status }) {
  return isTimedOut || isNetworkError({ isTimedOut, status }) || ~~(status / 100) !== 2 && ~~(status / 100) !== 4;
}
function isSuccess({ status }) {
  return ~~(status / 100) === 2;
}
function isRateLimited({ status }) {
  return ~~status === 429;
}
var HTTP_429_MESSAGE = /^HTTP 429(?:\D|$)/;
function isRateLimitedError(error) {
  if (typeof error === "object" && error !== null && "status" in error) {
    return isRateLimited(error);
  }
  return error instanceof Error && HTTP_429_MESSAGE.test(error.message);
}
function headersFromError(error) {
  if (typeof error === "object" && error !== null && "headers" in error) {
    return error.headers;
  }
  return void 0;
}
function parseRetryAfterMs(headers) {
  var _a;
  const raw = (_a = headers == null ? void 0 : headers["retry-after"]) == null ? void 0 : _a.trim();
  if (raw === void 0 || raw.length === 0) {
    return DEFAULT_RATE_LIMIT_WAIT_MS;
  }
  if (!/^\d+$/.test(raw)) {
    return DEFAULT_RATE_LIMIT_WAIT_MS;
  }
  const seconds = Number.parseInt(raw, 10);
  if (seconds <= 0) {
    return DEFAULT_RATE_LIMIT_WAIT_MS;
  }
  return seconds * 1e3;
}
function stackTraceWithoutCredentials(stackTrace) {
  return stackTrace.map((stackFrame) => stackFrameWithoutCredentials(stackFrame));
}
function stackFrameWithoutCredentials(stackFrame) {
  const modifiedHeaders = stackFrame.request.headers["x-algolia-api-key"] ? { "x-algolia-api-key": "*****" } : {};
  return __spreadProps(__spreadValues({}, stackFrame), {
    request: __spreadProps(__spreadValues({}, stackFrame.request), {
      headers: __spreadValues(__spreadValues({}, stackFrame.request.headers), modifiedHeaders)
    })
  });
}
function createTransporter({
  hosts,
  hostsCache,
  baseHeaders,
  logger,
  baseQueryParameters,
  algoliaAgent,
  timeouts,
  requester,
  requestsCache,
  responsesCache,
  compress,
  compression,
  requestIdChannel,
  maxRateLimitRetries = 3
}) {
  function injectRequestId(headers, queryParameters) {
    if (requestIdChannel === void 0 || headers["request-id"] !== void 0 || Object.keys(queryParameters).some((parameter) => parameter.toLowerCase() === "x-algolia-request-id")) {
      return;
    }
    if (requestIdChannel === "headers") {
      headers["request-id"] = generateRequestId();
    } else {
      queryParameters["x-algolia-request-id"] = generateRequestId();
    }
  }
  const wait = (ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
  async function createRetryableOptions(compatibleHosts) {
    const statefulHosts = await Promise.all(
      compatibleHosts.map((compatibleHost) => {
        return hostsCache.get(compatibleHost, () => {
          return Promise.resolve(createStatefulHost(compatibleHost));
        });
      })
    );
    const hostsUp = statefulHosts.filter((host) => host.isUp());
    const hostsTimedOut = statefulHosts.filter((host) => host.isTimedOut());
    const hostsAvailable = [...hostsUp, ...hostsTimedOut];
    const compatibleHostsAvailable = hostsAvailable.length > 0 ? hostsAvailable : compatibleHosts;
    return {
      hosts: compatibleHostsAvailable,
      getTimeout(timeoutsCount, baseTimeout) {
        const timeoutMultiplier = hostsTimedOut.length === 0 && timeoutsCount === 0 ? 1 : hostsTimedOut.length + 3 + timeoutsCount;
        return timeoutMultiplier * baseTimeout;
      }
    };
  }
  async function retryableRequest(request, requestOptions, isRead) {
    const stackTrace = [];
    const serializedData = serializeData(request, requestOptions);
    const headers = serializeHeaders(baseHeaders, request.headers, requestOptions.headers);
    const wantsCompression = compression === "gzip" && serializedData !== void 0 && serializedData.length > COMPRESSION_THRESHOLD && (request.method === "POST" || request.method === "PUT");
    if (wantsCompression && compress === void 0) {
      logger.info("Compression is disabled because no compress method is available.");
    }
    const shouldCompress = wantsCompression && compress !== void 0;
    const data = shouldCompress ? await compress(serializedData) : serializedData;
    if (shouldCompress) {
      headers["content-encoding"] = "gzip";
    }
    const dataQueryParameters = request.method === "GET" ? __spreadValues(__spreadValues({}, request.data), requestOptions.data) : {};
    const queryParameters = __spreadValues(__spreadValues(__spreadValues({}, baseQueryParameters), request.queryParameters), dataQueryParameters);
    if (algoliaAgent.value) {
      queryParameters["x-algolia-agent"] = algoliaAgent.value;
    }
    if (requestOptions && requestOptions.queryParameters) {
      for (const key of Object.keys(requestOptions.queryParameters)) {
        if (!requestOptions.queryParameters[key] || Object.prototype.toString.call(requestOptions.queryParameters[key]) === "[object Object]") {
          queryParameters[key] = requestOptions.queryParameters[key];
        } else {
          queryParameters[key] = requestOptions.queryParameters[key].toString();
        }
      }
    }
    injectRequestId(headers, queryParameters);
    let timeoutsCount = 0;
    let rateLimitRetriesLeft = maxRateLimitRetries;
    const retry = async (retryableHosts, getTimeout) => {
      const host = retryableHosts.pop();
      if (host === void 0) {
        throw new RetryError(stackTraceWithoutCredentials(stackTrace), getLastCorrelationId(stackTrace));
      }
      const timeout = __spreadValues(__spreadValues({}, timeouts), requestOptions.timeouts);
      const payload = {
        data,
        headers,
        method: request.method,
        url: serializeUrl(host, request.path, queryParameters),
        connectTimeout: getTimeout(timeoutsCount, timeout.connect),
        responseTimeout: getTimeout(timeoutsCount, isRead ? timeout.read : timeout.write)
      };
      const pushToStackTrace = (response2) => {
        const stackFrame = {
          request: payload,
          response: response2,
          host,
          triesLeft: retryableHosts.length
        };
        stackTrace.push(stackFrame);
        return stackFrame;
      };
      const response = await requester.send(payload);
      if (isRateLimited(response) && rateLimitRetriesLeft > 0) {
        rateLimitRetriesLeft--;
        retryableHosts.push(host);
        const stackFrame = pushToStackTrace(response);
        const waitMs = parseRetryAfterMs(response.headers);
        logger.info("Retryable failure", __spreadProps(__spreadValues({}, stackFrameWithoutCredentials(stackFrame)), {
          wait: waitMs,
          rateLimitRetriesLeft
        }));
        await wait(waitMs);
        return retry(retryableHosts, getTimeout);
      }
      if (isRetryable(response)) {
        const stackFrame = pushToStackTrace(response);
        if (response.isTimedOut) {
          timeoutsCount++;
        }
        logger.info("Retryable failure", stackFrameWithoutCredentials(stackFrame));
        await hostsCache.set(host, createStatefulHost(host, response.isTimedOut ? "timed out" : "down"));
        return retry(retryableHosts, getTimeout);
      }
      if (isSuccess(response)) {
        return response;
      }
      pushToStackTrace(response);
      throw deserializeFailure(response, stackTraceWithoutCredentials(stackTrace));
    };
    const compatibleHosts = hosts.filter(
      (host) => host.accept === "readWrite" || (isRead ? host.accept === "read" : host.accept === "write")
    );
    const options = await createRetryableOptions(compatibleHosts);
    return retry([...options.hosts].reverse(), options.getTimeout);
  }
  function createRequest(request, requestOptions = {}) {
    const createRetryableRequest = () => {
      return retryableRequest(request, requestOptions, isRead).then(
        (response) => deserializeSuccess(response)
      );
    };
    const isRead = request.useReadTransporter || request.method === "GET";
    const cacheable = requestOptions.cacheable || request.cacheable;
    if (cacheable !== true) {
      return createRetryableRequest();
    }
    const key = {
      request,
      requestOptions,
      transporter: {
        queryParameters: baseQueryParameters,
        headers: baseHeaders
      }
    };
    return responsesCache.get(
      key,
      () => {
        return requestsCache.get(
          key,
          () => (
            /**
             * Finally, if there is no request in progress with the same key,
             * this `createRetryableRequest()` will actually trigger the
             * retryable request.
             */
            requestsCache.set(key, createRetryableRequest()).then(
              (response) => Promise.all([requestsCache.delete(key), response]),
              (err) => Promise.all([requestsCache.delete(key), Promise.reject(err)])
            ).then(([_, response]) => response)
          )
        );
      },
      {
        /**
         * Of course, once we get this response back from the server, we
         * tell response cache to actually store the received response
         * to be used later.
         */
        miss: (response) => responsesCache.set(key, response)
      }
    );
  }
  function createRequestWithHttpInfo(request, requestOptions = {}) {
    const isRead = request.useReadTransporter || request.method === "GET";
    return retryableRequest(request, requestOptions, isRead).then(
      (response) => deserializeSuccessWithHttpInfo(response)
    );
  }
  async function* requestStream(request, requestOptions = {}) {
    if (!requester.sendStream) {
      throw new Error("This requester does not support streaming");
    }
    const data = serializeData(request, requestOptions);
    const headers = serializeHeaders(baseHeaders, request.headers, requestOptions.headers);
    headers["accept"] = "text/event-stream";
    const dataQueryParameters = request.method === "GET" ? __spreadValues(__spreadValues({}, request.data), requestOptions.data) : {};
    const queryParameters = __spreadValues(__spreadValues(__spreadValues({}, baseQueryParameters), request.queryParameters), dataQueryParameters);
    if (algoliaAgent.value) {
      queryParameters["x-algolia-agent"] = algoliaAgent.value;
    }
    if (requestOptions && requestOptions.queryParameters) {
      for (const key of Object.keys(requestOptions.queryParameters)) {
        if (!requestOptions.queryParameters[key] || Object.prototype.toString.call(requestOptions.queryParameters[key]) === "[object Object]") {
          queryParameters[key] = requestOptions.queryParameters[key];
        } else {
          queryParameters[key] = requestOptions.queryParameters[key].toString();
        }
      }
    }
    injectRequestId(headers, queryParameters);
    const isRead = request.useReadTransporter || request.method === "GET";
    const compatibleHosts = hosts.filter(
      (host2) => host2.accept === "readWrite" || (isRead ? host2.accept === "read" : host2.accept === "write")
    );
    const options = await createRetryableOptions(compatibleHosts);
    const host = options.hosts[0];
    if (!host) {
      throw new RetryError([]);
    }
    const timeout = __spreadValues(__spreadValues({}, timeouts), requestOptions.timeouts);
    const payload = {
      data,
      headers,
      method: request.method,
      url: serializeUrl(host, request.path, queryParameters),
      connectTimeout: timeout.connect,
      responseTimeout: isRead ? timeout.read : timeout.write
    };
    let rateLimitRetriesLeft = maxRateLimitRetries;
    while (true) {
      let stream;
      try {
        stream = await requester.sendStream(payload);
      } catch (error) {
        if (isRateLimitedError(error) && rateLimitRetriesLeft > 0) {
          rateLimitRetriesLeft--;
          const waitMs = parseRetryAfterMs(headersFromError(error));
          logger.info("Retryable failure", {
            wait: waitMs,
            rateLimitRetriesLeft,
            host
          });
          await wait(waitMs);
          continue;
        }
        throw error;
      }
      yield* iterSSEEvents(stream);
      return;
    }
  }
  return {
    hostsCache,
    requester,
    timeouts,
    logger,
    algoliaAgent,
    baseHeaders,
    baseQueryParameters,
    requestIdChannel,
    hosts,
    maxRateLimitRetries,
    request: createRequest,
    requestWithHttpInfo: createRequestWithHttpInfo,
    requestStream,
    requestsCache,
    responsesCache
  };
}
function validateRequired(field, method, value) {
  if (value == null || typeof value === "string" && value.length === 0) {
    throw new Error(`Parameter \`${field}\` is required when calling \`${method}\`.`);
  }
}

// node_modules/@algolia/requester-browser-xhr/dist/requester.xhr.js
function d(r) {
  let t = {};
  for (let o of r.trim().split(/[\r\n]+/)) {
    let e = o.indexOf(": ");
    e > 0 && (t[o.slice(0, e).toLowerCase()] = o.slice(e + 2));
  }
  return t;
}
function c() {
  function r(t) {
    return new Promise((o) => {
      let e = new XMLHttpRequest();
      e.open(t.method, t.url, true), Object.keys(t.headers).forEach((n) => e.setRequestHeader(n, t.headers[n]));
      let u = (n, a) => setTimeout(() => {
        e.abort(), o({ status: 0, content: a, isTimedOut: true });
      }, n), i = u(t.connectTimeout, "Connection timeout"), s;
      e.onreadystatechange = () => {
        e.readyState > e.OPENED && s === void 0 && (clearTimeout(i), s = u(t.responseTimeout, "Socket timeout"));
      }, e.onerror = () => {
        e.status === 0 && (clearTimeout(i), clearTimeout(s), o({ content: e.responseText || "Network request failed", status: e.status, isTimedOut: false }));
      }, e.onload = () => {
        clearTimeout(i), clearTimeout(s), o({ content: e.responseText, headers: d(e.getAllResponseHeaders()), status: e.status, isTimedOut: false });
      }, e.send(t.data);
    });
  }
  return { send: r };
}

// node_modules/algoliasearch/dist/lite/builds/browser.js
var apiClientVersion = "5.61.0";
function getDefaultHosts(appId) {
  return [
    {
      url: `${appId}-dsn.algolia.net`,
      accept: "read",
      protocol: "https"
    },
    {
      url: `${appId}.algolia.net`,
      accept: "write",
      protocol: "https"
    }
  ].concat(
    shuffle([
      {
        url: `${appId}-1.algolianet.com`,
        accept: "readWrite",
        protocol: "https"
      },
      {
        url: `${appId}-2.algolianet.com`,
        accept: "readWrite",
        protocol: "https"
      },
      {
        url: `${appId}-3.algolianet.com`,
        accept: "readWrite",
        protocol: "https"
      }
    ])
  );
}
function createLiteClient(_a) {
  var _b = _a, {
    appId: appIdOption,
    apiKey: apiKeyOption,
    authMode,
    algoliaAgents
  } = _b, options = __objRest(_b, [
    "appId",
    "apiKey",
    "authMode",
    "algoliaAgents"
  ]);
  const auth2 = createAuth(appIdOption, apiKeyOption, authMode);
  const transporter = createTransporter(__spreadProps(__spreadValues({
    hosts: getDefaultHosts(appIdOption)
  }, options), {
    algoliaAgent: getAlgoliaAgent({
      algoliaAgents,
      client: "Lite",
      version: apiClientVersion
    }),
    baseHeaders: __spreadValues(__spreadValues({
      "content-type": "text/plain"
    }, auth2.headers()), options.baseHeaders),
    baseQueryParameters: __spreadValues(__spreadValues({}, auth2.queryParameters()), options.baseQueryParameters)
  }));
  return {
    transporter,
    /**
     * The `appId` currently in use.
     */
    appId: appIdOption,
    /**
     * The `apiKey` currently in use.
     */
    apiKey: apiKeyOption,
    /**
     * Clears the cache of the transporter for the `requestsCache` and `responsesCache` properties.
     */
    clearCache() {
      return Promise.all([transporter.requestsCache.clear(), transporter.responsesCache.clear()]).then(() => void 0);
    },
    /**
     * Get the value of the `algoliaAgent`, used by our libraries internally and telemetry system.
     */
    get _ua() {
      return transporter.algoliaAgent.value;
    },
    /**
     * Adds a `segment` to the `x-algolia-agent` sent with every requests.
     *
     * @param segment - The algolia agent (user-agent) segment to add.
     * @param version - The version of the agent.
     */
    addAlgoliaAgent(segment, version) {
      transporter.algoliaAgent.add({ segment, version });
    },
    /**
     * Helper method to switch the API key used to authenticate the requests.
     *
     * @param params - Method params.
     * @param params.apiKey - The new API Key to use.
     */
    setClientApiKey({ apiKey }) {
      if (!authMode || authMode === "WithinHeaders") {
        transporter.baseHeaders["x-algolia-api-key"] = apiKey;
      } else {
        transporter.baseQueryParameters["x-algolia-api-key"] = apiKey;
      }
    },
    /**
     * Helper: calls the `search` method but with certainty that we will only request Algolia records (hits) and not facets.
     * Disclaimer: We don't assert that the parameters you pass to this method only contains `hits` requests to prevent impacting search performances, this helper is purely for typing purposes.
     *
     * @summary Search multiple indices for `hits`.
     * @param searchMethodParams - Query requests and strategies. Results will be received in the same order as the queries.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     */
    searchForHits(searchMethodParams, requestOptions) {
      return this.search(searchMethodParams, requestOptions);
    },
    /**
     * Helper: calls the `search` method but with certainty that we will only request Algolia facets and not records (hits).
     * Disclaimer: We don't assert that the parameters you pass to this method only contains `facets` requests to prevent impacting search performances, this helper is purely for typing purposes.
     *
     * @summary Search multiple indices for `facets`.
     * @param searchMethodParams - Query requests and strategies. Results will be received in the same order as the queries.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     */
    searchForFacets(searchMethodParams, requestOptions) {
      return this.search(searchMethodParams, requestOptions);
    },
    /**
     * This method lets you send requests to the Algolia REST API.
     * @param customPost - The customPost object.
     * @param customPost.path - Path of the endpoint, for example `1/newFeature`.
     * @param customPost.parameters - Query parameters to apply to the current query.
     * @param customPost.body - Parameters to send with the custom request.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     */
    customPost({ path, parameters, body }, requestOptions) {
      validateRequired("path", "customPost", path);
      const requestPath = "/{path}".replace("{path}", path);
      const headers = {};
      const queryParameters = parameters ? parameters : {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: body ? body : {}
      };
      return transporter.request(request, requestOptions);
    },
    /**
     * This method lets you send requests to the Algolia REST API.
     *
     * Resolves with the full HTTP response information: status code, headers (when the requester captures them), raw body and deserialized data. Bypasses the requests and responses caches: always performs the API call.
     * @param customPost - The customPost object.
     * @param customPost.path - Path of the endpoint, for example `1/newFeature`.
     * @param customPost.parameters - Query parameters to apply to the current query.
     * @param customPost.body - Parameters to send with the custom request.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     * @see customPost for the plain version.
     */
    customPostWithHTTPInfo({ path, parameters, body }, requestOptions) {
      validateRequired("path", "customPostWithHTTPInfo", path);
      const requestPath = "/{path}".replace("{path}", path);
      const headers = {};
      const queryParameters = parameters ? parameters : {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: body ? body : {}
      };
      return transporter.requestWithHttpInfo(request, requestOptions);
    },
    /**
     * Retrieves recommendations from selected AI models.
     *
     * Required API Key ACLs:
     *  - search
     * @param getRecommendationsParams - The getRecommendationsParams object.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     */
    getRecommendations(getRecommendationsParams, requestOptions) {
      if (getRecommendationsParams && Array.isArray(getRecommendationsParams)) {
        const newSignatureRequest = {
          requests: getRecommendationsParams
        };
        getRecommendationsParams = newSignatureRequest;
      }
      validateRequired("getRecommendationsParams", "getRecommendations", getRecommendationsParams);
      validateRequired("getRecommendationsParams.requests", "getRecommendations", getRecommendationsParams.requests);
      const requestPath = "/1/indexes/*/recommendations";
      const headers = {};
      const queryParameters = {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: getRecommendationsParams,
        useReadTransporter: true,
        cacheable: true
      };
      return transporter.request(request, requestOptions);
    },
    /**
     * Retrieves recommendations from selected AI models.
     *
     * Resolves with the full HTTP response information: status code, headers (when the requester captures them), raw body and deserialized data. Bypasses the requests and responses caches: always performs the API call.
     *
     * Required API Key ACLs:
     *  - search
     * @param getRecommendationsParams - The getRecommendationsParams object.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     * @see getRecommendations for the plain version.
     */
    getRecommendationsWithHTTPInfo(getRecommendationsParams, requestOptions) {
      if (getRecommendationsParams && Array.isArray(getRecommendationsParams)) {
        const newSignatureRequest = {
          requests: getRecommendationsParams
        };
        getRecommendationsParams = newSignatureRequest;
      }
      validateRequired("getRecommendationsParams", "getRecommendationsWithHTTPInfo", getRecommendationsParams);
      validateRequired(
        "getRecommendationsParams.requests",
        "getRecommendationsWithHTTPInfo",
        getRecommendationsParams.requests
      );
      const requestPath = "/1/indexes/*/recommendations";
      const headers = {};
      const queryParameters = {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: getRecommendationsParams,
        useReadTransporter: true,
        cacheable: true
      };
      return transporter.requestWithHttpInfo(request, requestOptions);
    },
    /**
     * Runs multiple search queries against one or more indices in a single API request.  Use cases include:  - Searching different indices, such as products and marketing content. - Run multiple queries on the same index with different parameters or filters.  If you know the expected result type, use the `searchForHits` or `searchForFacets` helper to simplify the response format.
     *
     * Required API Key ACLs:
     *  - search
     * @param searchMethodParams - Multi-query search request body. Results are returned in the same order as the requests.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     */
    search(searchMethodParams, requestOptions) {
      if (searchMethodParams && Array.isArray(searchMethodParams)) {
        const newSignatureRequest = {
          requests: searchMethodParams.map((_a2) => {
            var _b2 = _a2, { params: params2 } = _b2, legacyRequest = __objRest(_b2, ["params"]);
            if (legacyRequest.type === "facet") {
              return __spreadProps(__spreadValues(__spreadValues({}, legacyRequest), params2), {
                type: "facet"
              });
            }
            return __spreadProps(__spreadValues(__spreadValues({}, legacyRequest), params2), {
              facet: void 0,
              maxFacetHits: void 0,
              facetQuery: void 0
            });
          })
        };
        searchMethodParams = newSignatureRequest;
      }
      validateRequired("searchMethodParams", "search", searchMethodParams);
      validateRequired("searchMethodParams.requests", "search", searchMethodParams.requests);
      const requestPath = "/1/indexes/*/queries";
      const headers = {};
      const queryParameters = {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: searchMethodParams,
        useReadTransporter: true,
        cacheable: true
      };
      return transporter.request(request, requestOptions);
    },
    /**
     * Runs multiple search queries against one or more indices in a single API request.  Use cases include:  - Searching different indices, such as products and marketing content. - Run multiple queries on the same index with different parameters or filters.  If you know the expected result type, use the `searchForHits` or `searchForFacets` helper to simplify the response format.
     *
     * Resolves with the full HTTP response information: status code, headers (when the requester captures them), raw body and deserialized data. Bypasses the requests and responses caches: always performs the API call.
     *
     * Required API Key ACLs:
     *  - search
     * @param searchMethodParams - Multi-query search request body. Results are returned in the same order as the requests.
     * @param requestOptions - The requestOptions to send along with the query, they will be merged with the transporter requestOptions.
     * @see search for the plain version.
     */
    searchWithHTTPInfo(searchMethodParams, requestOptions) {
      if (searchMethodParams && Array.isArray(searchMethodParams)) {
        const newSignatureRequest = {
          requests: searchMethodParams.map((_a2) => {
            var _b2 = _a2, { params: params2 } = _b2, legacyRequest = __objRest(_b2, ["params"]);
            if (legacyRequest.type === "facet") {
              return __spreadProps(__spreadValues(__spreadValues({}, legacyRequest), params2), {
                type: "facet"
              });
            }
            return __spreadProps(__spreadValues(__spreadValues({}, legacyRequest), params2), {
              facet: void 0,
              maxFacetHits: void 0,
              facetQuery: void 0
            });
          })
        };
        searchMethodParams = newSignatureRequest;
      }
      validateRequired("searchMethodParams", "searchWithHTTPInfo", searchMethodParams);
      validateRequired("searchMethodParams.requests", "searchWithHTTPInfo", searchMethodParams.requests);
      const requestPath = "/1/indexes/*/queries";
      const headers = {};
      const queryParameters = {};
      const request = {
        method: "POST",
        path: requestPath,
        queryParameters,
        headers,
        data: searchMethodParams,
        useReadTransporter: true,
        cacheable: true
      };
      return transporter.requestWithHttpInfo(request, requestOptions);
    }
  };
}
function liteClient(appId, apiKey, options) {
  if (!appId || typeof appId !== "string") {
    throw new Error("`appId` is missing.");
  }
  if (!apiKey || typeof apiKey !== "string") {
    throw new Error("`apiKey` is missing.");
  }
  const _a = options || {}, { compression: _compression } = _a, browserOptions = __objRest(_a, ["compression"]);
  return createLiteClient(__spreadValues({
    appId,
    apiKey,
    timeouts: {
      connect: 1e3,
      read: 2e3,
      write: 3e4
    },
    logger: createNullLogger(),
    requester: c(),
    algoliaAgents: [{ segment: "Browser" }],
    authMode: "WithinQueryParameters",
    requestIdChannel: "queryParameters",
    responsesCache: createMemoryCache(),
    requestsCache: createMemoryCache({ serializable: false }),
    hostsCache: createFallbackableCache({
      caches: [createBrowserLocalStorageCache({ key: `${apiClientVersion}-${appId}` }), createMemoryCache()]
    })
  }, browserOptions));
}

// node_modules/@angular/docs/fesm2022/shared-docs.mjs
init_esm();

// node_modules/@angular/material/fesm2022/_tooltip-chunk.mjs
init_operators();
init_core();
init_core();
init_esm();
var SCROLL_THROTTLE_MS = 20;
function getMatTooltipInvalidPositionError(position) {
  return Error(`Tooltip position "${position}" is invalid.`);
}
var MAT_TOOLTIP_SCROLL_STRATEGY = new InjectionToken("mat-tooltip-scroll-strategy", {
  providedIn: "root",
  factory: () => {
    const injector = inject(Injector);
    return () => createRepositionScrollStrategy(injector, {
      scrollThrottle: SCROLL_THROTTLE_MS
    });
  }
});
var MAT_TOOLTIP_DEFAULT_OPTIONS = new InjectionToken("mat-tooltip-default-options", {
  providedIn: "root",
  factory: () => ({
    showDelay: 0,
    hideDelay: 0,
    touchendHideDelay: 1500
  })
});
var PANEL_CLASS = "tooltip-panel";
var passiveListenerOptions = {
  passive: true
};
var MIN_VIEWPORT_TOOLTIP_THRESHOLD = 8;
var UNBOUNDED_ANCHOR_GAP = 8;
var MIN_HEIGHT = 24;
var MAX_WIDTH = 200;
var MatTooltip = class _MatTooltip {
  _elementRef = inject(ElementRef);
  _ngZone = inject(NgZone);
  _platform = inject(Platform);
  _ariaDescriber = inject(AriaDescriber);
  _focusMonitor = inject(FocusMonitor);
  _dir = inject(Directionality);
  _injector = inject(Injector);
  _viewContainerRef = inject(ViewContainerRef);
  _mediaMatcher = inject(MediaMatcher);
  _document = inject(DOCUMENT);
  _renderer = inject(Renderer2);
  _animationsDisabled = _animationsDisabled();
  _defaultOptions = inject(MAT_TOOLTIP_DEFAULT_OPTIONS, {
    optional: true
  });
  _overlayRef = null;
  _tooltipInstance = null;
  _overlayPanelClass;
  _portal;
  _position = "below";
  _positionAtOrigin = false;
  _disabled = false;
  _tooltipClass;
  _viewInitialized = false;
  _pointerExitEventsInitialized = false;
  _tooltipComponent = TooltipComponent;
  _viewportMargin = 8;
  _currentPosition;
  _cssClassPrefix = "mat-mdc";
  _ariaDescriptionPending = false;
  _dirSubscribed = false;
  get position() {
    return this._position;
  }
  set position(value) {
    if (value !== this._position) {
      this._position = value;
      if (this._overlayRef) {
        this._updatePosition(this._overlayRef);
        this._tooltipInstance?.show(0);
        this._overlayRef.updatePosition();
      }
    }
  }
  get positionAtOrigin() {
    return this._positionAtOrigin;
  }
  set positionAtOrigin(value) {
    this._positionAtOrigin = coerceBooleanProperty(value);
    this._detach();
    this._overlayRef = null;
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    const isDisabled = coerceBooleanProperty(value);
    if (this._disabled !== isDisabled) {
      this._disabled = isDisabled;
      if (isDisabled) {
        this.hide(0);
      } else {
        this._setupPointerEnterEventsIfNeeded();
      }
      this._syncAriaDescription(this.message);
    }
  }
  get showDelay() {
    return this._showDelay;
  }
  set showDelay(value) {
    this._showDelay = coerceNumberProperty(value);
  }
  _showDelay;
  get hideDelay() {
    return this._hideDelay;
  }
  set hideDelay(value) {
    this._hideDelay = coerceNumberProperty(value);
    if (this._tooltipInstance) {
      this._tooltipInstance._mouseLeaveHideDelay = this._hideDelay;
    }
  }
  _hideDelay;
  touchGestures = "auto";
  get message() {
    return this._message;
  }
  set message(value) {
    const oldMessage = this._message;
    this._message = value != null ? String(value).trim() : "";
    if (!this._message && this._isTooltipVisible()) {
      this.hide(0);
    } else {
      this._setupPointerEnterEventsIfNeeded();
      this._updateTooltipMessage();
    }
    this._syncAriaDescription(oldMessage);
  }
  _message = "";
  get tooltipClass() {
    return this._tooltipClass;
  }
  set tooltipClass(value) {
    this._tooltipClass = value;
    if (this._tooltipInstance) {
      this._setTooltipClass(this._tooltipClass);
    }
  }
  _eventCleanups = [];
  _touchstartTimeout = null;
  _destroyed = new Subject();
  _isDestroyed = false;
  constructor() {
    const defaultOptions = this._defaultOptions;
    if (defaultOptions) {
      this._showDelay = defaultOptions.showDelay;
      this._hideDelay = defaultOptions.hideDelay;
      if (defaultOptions.position) {
        this.position = defaultOptions.position;
      }
      if (defaultOptions.positionAtOrigin) {
        this.positionAtOrigin = defaultOptions.positionAtOrigin;
      }
      if (defaultOptions.touchGestures) {
        this.touchGestures = defaultOptions.touchGestures;
      }
      if (defaultOptions.tooltipClass) {
        this.tooltipClass = defaultOptions.tooltipClass;
      }
    }
    this._viewportMargin = MIN_VIEWPORT_TOOLTIP_THRESHOLD;
  }
  ngAfterViewInit() {
    this._viewInitialized = true;
    this._setupPointerEnterEventsIfNeeded();
    this._focusMonitor.monitor(this._elementRef).pipe(takeUntil(this._destroyed)).subscribe((origin) => {
      if (!origin) {
        this._ngZone.run(() => this.hide(0));
      } else if (origin === "keyboard") {
        this._ngZone.run(() => this.show());
      }
    });
  }
  ngOnDestroy() {
    const nativeElement = this._elementRef.nativeElement;
    if (this._touchstartTimeout) {
      clearTimeout(this._touchstartTimeout);
    }
    if (this._overlayRef) {
      this._overlayRef.dispose();
      this._tooltipInstance = null;
    }
    this._eventCleanups.forEach((cleanup) => cleanup());
    this._eventCleanups.length = 0;
    this._destroyed.next();
    this._destroyed.complete();
    this._isDestroyed = true;
    this._ariaDescriber.removeDescription(nativeElement, this.message, "tooltip");
    this._focusMonitor.stopMonitoring(nativeElement);
  }
  show(delay = this.showDelay, origin) {
    if (this.disabled || !this.message || this._isTooltipVisible()) {
      this._tooltipInstance?._cancelPendingAnimations();
      return;
    }
    const overlayRef = this._createOverlay(origin);
    this._detach();
    this._portal = this._portal || new ComponentPortal(this._tooltipComponent, this._viewContainerRef);
    const instance = this._tooltipInstance = overlayRef.attach(this._portal).instance;
    instance._triggerElement = this._elementRef.nativeElement;
    instance._mouseLeaveHideDelay = this._hideDelay;
    instance.afterHidden().pipe(takeUntil(this._destroyed)).subscribe(() => this._detach());
    this._setTooltipClass(this._tooltipClass);
    this._updateTooltipMessage();
    instance.show(delay);
  }
  hide(delay = this.hideDelay) {
    const instance = this._tooltipInstance;
    if (instance) {
      if (instance.isVisible()) {
        instance.hide(delay);
      } else {
        instance._cancelPendingAnimations();
        this._detach();
      }
    }
  }
  toggle(origin) {
    this._isTooltipVisible() ? this.hide() : this.show(void 0, origin);
  }
  _isTooltipVisible() {
    return !!this._tooltipInstance && this._tooltipInstance.isVisible();
  }
  _createOverlay(origin) {
    if (this._overlayRef) {
      const existingStrategy = this._overlayRef.getConfig().positionStrategy;
      if ((!this.positionAtOrigin || !origin) && existingStrategy._origin instanceof ElementRef) {
        return this._overlayRef;
      }
      this._detach();
    }
    const scrollableAncestors = this._injector.get(ScrollDispatcher).getAncestorScrollContainers(this._elementRef);
    const panelClass = `${this._cssClassPrefix}-${PANEL_CLASS}`;
    const strategy = createFlexibleConnectedPositionStrategy(this._injector, this.positionAtOrigin ? origin || this._elementRef : this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(false).withViewportMargin(this._viewportMargin).withScrollableContainers(scrollableAncestors).withPopoverLocation("global");
    strategy.positionChanges.pipe(takeUntil(this._destroyed)).subscribe((change) => {
      this._updateCurrentPositionClass(change.connectionPair);
      if (this._tooltipInstance) {
        if (change.scrollableViewProperties.isOverlayClipped && this._tooltipInstance.isVisible()) {
          this._ngZone.run(() => this.hide(0));
        }
      }
    });
    this._overlayRef = createOverlayRef(this._injector, {
      direction: this._dir,
      positionStrategy: strategy,
      panelClass: this._overlayPanelClass ? [...this._overlayPanelClass, panelClass] : panelClass,
      scrollStrategy: this._injector.get(MAT_TOOLTIP_SCROLL_STRATEGY)(),
      disableAnimations: this._animationsDisabled,
      eventPredicate: this._overlayEventPredicate
    });
    this._updatePosition(this._overlayRef);
    this._overlayRef.detachments().pipe(takeUntil(this._destroyed)).subscribe(() => this._detach());
    this._overlayRef.outsidePointerEvents().pipe(takeUntil(this._destroyed)).subscribe(() => this._tooltipInstance?._handleBodyInteraction());
    this._overlayRef.keydownEvents().pipe(takeUntil(this._destroyed)).subscribe((event) => {
      event.preventDefault();
      event.stopPropagation();
      this._ngZone.run(() => this.hide(0));
    });
    if (this._defaultOptions?.disableTooltipInteractivity) {
      this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`);
    }
    if (!this._dirSubscribed) {
      this._dirSubscribed = true;
      this._dir.change.pipe(takeUntil(this._destroyed)).subscribe(() => {
        if (this._overlayRef) {
          this._updatePosition(this._overlayRef);
        }
      });
    }
    return this._overlayRef;
  }
  _detach() {
    if (this._overlayRef && this._overlayRef.hasAttached()) {
      this._overlayRef.detach();
    }
    this._tooltipInstance = null;
  }
  _updatePosition(overlayRef) {
    const position = overlayRef.getConfig().positionStrategy;
    const origin = this._getOrigin();
    const overlay = this._getOverlayPosition();
    position.withPositions([this._addOffset(__spreadValues(__spreadValues({}, origin.main), overlay.main)), this._addOffset(__spreadValues(__spreadValues({}, origin.fallback), overlay.fallback))]);
  }
  _addOffset(position) {
    const offset = UNBOUNDED_ANCHOR_GAP;
    const isLtr = !this._dir || this._dir.value == "ltr";
    if (position.originY === "top") {
      position.offsetY = -offset;
    } else if (position.originY === "bottom") {
      position.offsetY = offset;
    } else if (position.originX === "start") {
      position.offsetX = isLtr ? -offset : offset;
    } else if (position.originX === "end") {
      position.offsetX = isLtr ? offset : -offset;
    }
    return position;
  }
  _getOrigin() {
    const isLtr = !this._dir || this._dir.value == "ltr";
    const position = this.position;
    let originPosition;
    if (position == "above" || position == "below") {
      originPosition = {
        originX: "center",
        originY: position == "above" ? "top" : "bottom"
      };
    } else if (position == "before" || position == "left" && isLtr || position == "right" && !isLtr) {
      originPosition = {
        originX: "start",
        originY: "center"
      };
    } else if (position == "after" || position == "right" && isLtr || position == "left" && !isLtr) {
      originPosition = {
        originX: "end",
        originY: "center"
      };
    } else if (typeof ngDevMode === "undefined" || ngDevMode) {
      throw getMatTooltipInvalidPositionError(position);
    }
    const {
      x,
      y
    } = this._invertPosition(originPosition.originX, originPosition.originY);
    return {
      main: originPosition,
      fallback: {
        originX: x,
        originY: y
      }
    };
  }
  _getOverlayPosition() {
    const isLtr = !this._dir || this._dir.value == "ltr";
    const position = this.position;
    let overlayPosition;
    if (position == "above") {
      overlayPosition = {
        overlayX: "center",
        overlayY: "bottom"
      };
    } else if (position == "below") {
      overlayPosition = {
        overlayX: "center",
        overlayY: "top"
      };
    } else if (position == "before" || position == "left" && isLtr || position == "right" && !isLtr) {
      overlayPosition = {
        overlayX: "end",
        overlayY: "center"
      };
    } else if (position == "after" || position == "right" && isLtr || position == "left" && !isLtr) {
      overlayPosition = {
        overlayX: "start",
        overlayY: "center"
      };
    } else if (typeof ngDevMode === "undefined" || ngDevMode) {
      throw getMatTooltipInvalidPositionError(position);
    }
    const {
      x,
      y
    } = this._invertPosition(overlayPosition.overlayX, overlayPosition.overlayY);
    return {
      main: overlayPosition,
      fallback: {
        overlayX: x,
        overlayY: y
      }
    };
  }
  _updateTooltipMessage() {
    if (this._tooltipInstance) {
      this._tooltipInstance.message = this.message;
      this._tooltipInstance._markForCheck();
      afterNextRender(() => {
        if (this._tooltipInstance) {
          this._overlayRef.updatePosition();
        }
      }, {
        injector: this._injector
      });
    }
  }
  _setTooltipClass(tooltipClass) {
    if (this._tooltipInstance) {
      this._tooltipInstance.tooltipClass = tooltipClass instanceof Set ? Array.from(tooltipClass) : tooltipClass;
      this._tooltipInstance._markForCheck();
    }
  }
  _invertPosition(x, y) {
    if (this.position === "above" || this.position === "below") {
      if (y === "top") {
        y = "bottom";
      } else if (y === "bottom") {
        y = "top";
      }
    } else {
      if (x === "end") {
        x = "start";
      } else if (x === "start") {
        x = "end";
      }
    }
    return {
      x,
      y
    };
  }
  _updateCurrentPositionClass(connectionPair) {
    const {
      overlayY,
      originX,
      originY
    } = connectionPair;
    let newPosition;
    if (overlayY === "center") {
      if (this._dir && this._dir.value === "rtl") {
        newPosition = originX === "end" ? "left" : "right";
      } else {
        newPosition = originX === "start" ? "left" : "right";
      }
    } else {
      newPosition = overlayY === "bottom" && originY === "top" ? "above" : "below";
    }
    if (newPosition !== this._currentPosition) {
      const overlayRef = this._overlayRef;
      if (overlayRef) {
        const classPrefix = `${this._cssClassPrefix}-${PANEL_CLASS}-`;
        overlayRef.removePanelClass(classPrefix + this._currentPosition);
        overlayRef.addPanelClass(classPrefix + newPosition);
      }
      this._currentPosition = newPosition;
    }
  }
  _setupPointerEnterEventsIfNeeded() {
    if (this._disabled || !this.message || !this._viewInitialized || this._eventCleanups.length) {
      return;
    }
    if (!this._isTouchPlatform()) {
      this._addListener("mouseenter", (event) => {
        this._setupPointerExitEventsIfNeeded();
        let point = void 0;
        if (event.x !== void 0 && event.y !== void 0) {
          point = event;
        }
        this.show(void 0, point);
      });
    } else if (this.touchGestures !== "off") {
      this._disableNativeGesturesIfNecessary();
      this._addListener("touchstart", (event) => {
        const touch = event.targetTouches?.[0];
        const origin = touch ? {
          x: touch.clientX,
          y: touch.clientY
        } : void 0;
        this._setupPointerExitEventsIfNeeded();
        if (this._touchstartTimeout) {
          clearTimeout(this._touchstartTimeout);
        }
        const DEFAULT_LONGPRESS_DELAY = 500;
        this._touchstartTimeout = setTimeout(() => {
          this._touchstartTimeout = null;
          this.show(void 0, origin);
        }, this._defaultOptions?.touchLongPressShowDelay ?? DEFAULT_LONGPRESS_DELAY);
      });
    }
  }
  _setupPointerExitEventsIfNeeded() {
    if (this._pointerExitEventsInitialized) {
      return;
    }
    this._pointerExitEventsInitialized = true;
    if (!this._isTouchPlatform()) {
      this._addListener("mouseleave", (event) => {
        const newTarget = event.relatedTarget;
        if (!newTarget || !this._overlayRef?.overlayElement.contains(newTarget)) {
          this.hide();
        }
      });
      this._addListener("wheel", (event) => {
        if (this._isTooltipVisible()) {
          const elementUnderPointer = this._document.elementFromPoint(event.clientX, event.clientY);
          const element = this._elementRef.nativeElement;
          if (elementUnderPointer !== element && !element.contains(elementUnderPointer)) {
            this.hide();
          }
        }
      });
    } else if (this.touchGestures !== "off") {
      this._disableNativeGesturesIfNecessary();
      const touchendListener = () => {
        if (this._touchstartTimeout) {
          clearTimeout(this._touchstartTimeout);
        }
        this.hide(this._defaultOptions?.touchendHideDelay);
      };
      this._addListener("touchend", touchendListener);
      this._addListener("touchcancel", touchendListener);
    }
  }
  _addListener(name, listener) {
    this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement, name, listener, passiveListenerOptions));
  }
  _isTouchPlatform() {
    const detectHoverCapability = this._defaultOptions?.detectHoverCapability;
    if (typeof detectHoverCapability === "function") {
      return !detectHoverCapability();
    }
    if (this._platform.IOS || this._platform.ANDROID) {
      return true;
    } else if (!this._platform.isBrowser) {
      return false;
    }
    return !!detectHoverCapability && this._mediaMatcher.matchMedia("(any-hover: none)").matches;
  }
  _disableNativeGesturesIfNecessary() {
    const gestures = this.touchGestures;
    if (gestures !== "off") {
      const element = this._elementRef.nativeElement;
      const style = element.style;
      if (gestures === "on" || element.nodeName !== "INPUT" && element.nodeName !== "TEXTAREA") {
        style["userSelect"] = style["msUserSelect"] = style["webkitUserSelect"] = style["MozUserSelect"] = "none";
      }
      if (gestures === "on" || !element.draggable) {
        style["webkitUserDrag"] = "none";
      }
      style["touchAction"] = "none";
      style["webkitTapHighlightColor"] = "transparent";
    }
  }
  _syncAriaDescription(oldMessage) {
    if (this._ariaDescriptionPending) {
      return;
    }
    this._ariaDescriptionPending = true;
    this._ariaDescriber.removeDescription(this._elementRef.nativeElement, oldMessage, "tooltip");
    if (!this._isDestroyed) {
      afterNextRender({
        write: () => {
          this._ariaDescriptionPending = false;
          if (this.message && !this.disabled) {
            this._ariaDescriber.describe(this._elementRef.nativeElement, this.message, "tooltip");
          }
        }
      }, {
        injector: this._injector
      });
    }
  }
  _overlayEventPredicate = (event) => {
    if (event.type === "keydown") {
      return this._isTooltipVisible() && event.keyCode === ESCAPE && !hasModifierKey(event);
    }
    return true;
  };
  static \u0275fac = function MatTooltip_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTooltip)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatTooltip,
    selectors: [["", "matTooltip", ""]],
    hostAttrs: [1, "mat-mdc-tooltip-trigger"],
    hostVars: 2,
    hostBindings: function MatTooltip_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("mat-mdc-tooltip-disabled", ctx.disabled);
      }
    },
    inputs: {
      position: [0, "matTooltipPosition", "position"],
      positionAtOrigin: [0, "matTooltipPositionAtOrigin", "positionAtOrigin"],
      disabled: [0, "matTooltipDisabled", "disabled"],
      showDelay: [0, "matTooltipShowDelay", "showDelay"],
      hideDelay: [0, "matTooltipHideDelay", "hideDelay"],
      touchGestures: [0, "matTooltipTouchGestures", "touchGestures"],
      message: [0, "matTooltip", "message"],
      tooltipClass: [0, "matTooltipClass", "tooltipClass"]
    },
    exportAs: ["matTooltip"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTooltip, [{
    type: Directive,
    args: [{
      selector: "[matTooltip]",
      exportAs: "matTooltip",
      host: {
        "class": "mat-mdc-tooltip-trigger",
        "[class.mat-mdc-tooltip-disabled]": "disabled"
      }
    }]
  }], () => [], {
    position: [{
      type: Input,
      args: ["matTooltipPosition"]
    }],
    positionAtOrigin: [{
      type: Input,
      args: ["matTooltipPositionAtOrigin"]
    }],
    disabled: [{
      type: Input,
      args: ["matTooltipDisabled"]
    }],
    showDelay: [{
      type: Input,
      args: ["matTooltipShowDelay"]
    }],
    hideDelay: [{
      type: Input,
      args: ["matTooltipHideDelay"]
    }],
    touchGestures: [{
      type: Input,
      args: ["matTooltipTouchGestures"]
    }],
    message: [{
      type: Input,
      args: ["matTooltip"]
    }],
    tooltipClass: [{
      type: Input,
      args: ["matTooltipClass"]
    }]
  });
})();
var TooltipComponent = class _TooltipComponent {
  _changeDetectorRef = inject(ChangeDetectorRef);
  _elementRef = inject(ElementRef);
  _isMultiline = false;
  message;
  tooltipClass;
  _showTimeoutId;
  _hideTimeoutId;
  _triggerElement;
  _mouseLeaveHideDelay;
  _animationsDisabled = _animationsDisabled();
  _tooltip;
  _closeOnInteraction = false;
  _isVisible = false;
  _onHide = new Subject();
  _showAnimation = "mat-mdc-tooltip-show";
  _hideAnimation = "mat-mdc-tooltip-hide";
  show(delay) {
    if (this._hideTimeoutId != null) {
      clearTimeout(this._hideTimeoutId);
    }
    this._showTimeoutId = setTimeout(() => {
      this._toggleVisibility(true);
      this._showTimeoutId = void 0;
    }, delay);
  }
  hide(delay) {
    if (this._showTimeoutId != null) {
      clearTimeout(this._showTimeoutId);
    }
    this._hideTimeoutId = setTimeout(() => {
      this._toggleVisibility(false);
      this._hideTimeoutId = void 0;
    }, delay);
  }
  afterHidden() {
    return this._onHide;
  }
  isVisible() {
    return this._isVisible;
  }
  ngOnDestroy() {
    this._cancelPendingAnimations();
    this._onHide.complete();
    this._triggerElement = null;
  }
  _handleBodyInteraction() {
    if (this._closeOnInteraction) {
      this.hide(0);
    }
  }
  _markForCheck() {
    this._changeDetectorRef.markForCheck();
  }
  _handleMouseLeave({
    relatedTarget
  }) {
    if (!relatedTarget || !this._triggerElement.contains(relatedTarget)) {
      if (this.isVisible()) {
        this.hide(this._mouseLeaveHideDelay);
      } else {
        this._finalizeAnimation(false);
      }
    }
  }
  _onShow() {
    this._isMultiline = this._isTooltipMultiline();
    this._markForCheck();
  }
  _isTooltipMultiline() {
    const rect = this._elementRef.nativeElement.getBoundingClientRect();
    return rect.height > MIN_HEIGHT && rect.width >= MAX_WIDTH;
  }
  _handleAnimationEnd({
    animationName
  }) {
    if (animationName === this._showAnimation || animationName === this._hideAnimation) {
      this._finalizeAnimation(animationName === this._showAnimation);
    }
  }
  _cancelPendingAnimations() {
    if (this._showTimeoutId != null) {
      clearTimeout(this._showTimeoutId);
    }
    if (this._hideTimeoutId != null) {
      clearTimeout(this._hideTimeoutId);
    }
    this._showTimeoutId = this._hideTimeoutId = void 0;
  }
  _finalizeAnimation(toVisible) {
    if (toVisible) {
      this._closeOnInteraction = true;
    } else if (!this.isVisible()) {
      this._onHide.next();
    }
  }
  _toggleVisibility(isVisible) {
    const tooltip = this._tooltip.nativeElement;
    const showClass = this._showAnimation;
    const hideClass = this._hideAnimation;
    tooltip.classList.remove(isVisible ? hideClass : showClass);
    tooltip.classList.add(isVisible ? showClass : hideClass);
    if (this._isVisible !== isVisible) {
      this._isVisible = isVisible;
      this._changeDetectorRef.markForCheck();
    }
    if (isVisible && !this._animationsDisabled && typeof getComputedStyle === "function") {
      const styles = getComputedStyle(tooltip);
      if (styles.getPropertyValue("animation-duration") === "0s" || styles.getPropertyValue("animation-name") === "none") {
        this._animationsDisabled = true;
      }
    }
    if (isVisible) {
      this._onShow();
    }
    if (this._animationsDisabled) {
      tooltip.classList.add("_mat-animation-noopable");
      this._finalizeAnimation(isVisible);
    }
  }
  static \u0275fac = function TooltipComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TooltipComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["tooltip"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _TooltipComponent,
      selectors: [["mat-tooltip-component"]],
      viewQuery: function TooltipComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 7);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tooltip = _t.first);
        }
      },
      hostAttrs: ["aria-hidden", "true"],
      hostBindings: function TooltipComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("mouseleave", function TooltipComponent_mouseleave_HostBindingHandler($event) {
            return ctx._handleMouseLeave($event);
          });
        }
      },
      decls: 4,
      vars: 5,
      consts: [["tooltip", ""], [1, "mdc-tooltip", "mat-mdc-tooltip", 3, "animationend"], [1, "mat-mdc-tooltip-surface", "mdc-tooltip__surface"]],
      template: function TooltipComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275domElementStart(0, "div", 1, 0);
          \u0275\u0275domListener("animationend", function TooltipComponent_Template_div_animationend_0_listener($event) {
            return ctx._handleAnimationEnd($event);
          });
          \u0275\u0275domElementStart(2, "div", 2);
          \u0275\u0275text(3);
          \u0275\u0275domElementEnd()();
        }
        if (rf & 2) {
          \u0275\u0275classMap(ctx.tooltipClass);
          \u0275\u0275classProp("mdc-tooltip--multiline", ctx._isMultiline);
          \u0275\u0275advance(3);
          \u0275\u0275textInterpolate(ctx.message);
        }
      },
      styles: ['.mat-mdc-tooltip {\n  position: relative;\n  transform: scale(0);\n  display: inline-flex;\n}\n.mat-mdc-tooltip::before {\n  content: "";\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: -1;\n  position: absolute;\n}\n.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {\n  top: -8px;\n}\n.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {\n  bottom: -8px;\n}\n.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {\n  left: -8px;\n}\n.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {\n  right: -8px;\n}\n.mat-mdc-tooltip._mat-animation-noopable {\n  animation: none;\n  transform: scale(1);\n}\n\n.mat-mdc-tooltip-surface {\n  word-break: normal;\n  overflow-wrap: anywhere;\n  padding: 4px 8px;\n  min-width: 40px;\n  max-width: 200px;\n  min-height: 24px;\n  max-height: 40vh;\n  box-sizing: border-box;\n  overflow: hidden;\n  text-align: center;\n  will-change: transform, opacity;\n  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));\n  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));\n  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));\n  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));\n  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));\n  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));\n  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));\n  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));\n}\n.mat-mdc-tooltip-surface::before {\n  position: absolute;\n  box-sizing: border-box;\n  width: 100%;\n  height: 100%;\n  top: 0;\n  left: 0;\n  border: 1px solid transparent;\n  border-radius: inherit;\n  content: "";\n  pointer-events: none;\n}\n.mdc-tooltip--multiline .mat-mdc-tooltip-surface {\n  text-align: left;\n}\n[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {\n  text-align: right;\n}\n\n.mat-mdc-tooltip-panel {\n  line-height: normal;\n}\n.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {\n  pointer-events: none;\n}\n\n@keyframes mat-mdc-tooltip-show {\n  0% {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes mat-mdc-tooltip-hide {\n  0% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  100% {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n}\n.mat-mdc-tooltip-show {\n  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;\n}\n\n.mat-mdc-tooltip-hide {\n  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;\n}\n'],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipComponent, [{
    type: Component,
    args: [{
      selector: "mat-tooltip-component",
      encapsulation: ViewEncapsulation.None,
      host: {
        "(mouseleave)": "_handleMouseLeave($event)",
        "aria-hidden": "true"
      },
      template: '<div\n  #tooltip\n  class="mdc-tooltip mat-mdc-tooltip"\n  [class]="tooltipClass"\n  (animationend)="_handleAnimationEnd($event)"\n  [class.mdc-tooltip--multiline]="_isMultiline">\n  <div class="mat-mdc-tooltip-surface mdc-tooltip__surface">{{message}}</div>\n</div>\n',
      styles: ['.mat-mdc-tooltip {\n  position: relative;\n  transform: scale(0);\n  display: inline-flex;\n}\n.mat-mdc-tooltip::before {\n  content: "";\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: -1;\n  position: absolute;\n}\n.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {\n  top: -8px;\n}\n.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {\n  bottom: -8px;\n}\n.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {\n  left: -8px;\n}\n.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {\n  right: -8px;\n}\n.mat-mdc-tooltip._mat-animation-noopable {\n  animation: none;\n  transform: scale(1);\n}\n\n.mat-mdc-tooltip-surface {\n  word-break: normal;\n  overflow-wrap: anywhere;\n  padding: 4px 8px;\n  min-width: 40px;\n  max-width: 200px;\n  min-height: 24px;\n  max-height: 40vh;\n  box-sizing: border-box;\n  overflow: hidden;\n  text-align: center;\n  will-change: transform, opacity;\n  background-color: var(--mat-tooltip-container-color, var(--mat-sys-inverse-surface));\n  color: var(--mat-tooltip-supporting-text-color, var(--mat-sys-inverse-on-surface));\n  border-radius: var(--mat-tooltip-container-shape, var(--mat-sys-corner-extra-small));\n  font-family: var(--mat-tooltip-supporting-text-font, var(--mat-sys-body-small-font));\n  font-size: var(--mat-tooltip-supporting-text-size, var(--mat-sys-body-small-size));\n  font-weight: var(--mat-tooltip-supporting-text-weight, var(--mat-sys-body-small-weight));\n  line-height: var(--mat-tooltip-supporting-text-line-height, var(--mat-sys-body-small-line-height));\n  letter-spacing: var(--mat-tooltip-supporting-text-tracking, var(--mat-sys-body-small-tracking));\n}\n.mat-mdc-tooltip-surface::before {\n  position: absolute;\n  box-sizing: border-box;\n  width: 100%;\n  height: 100%;\n  top: 0;\n  left: 0;\n  border: 1px solid transparent;\n  border-radius: inherit;\n  content: "";\n  pointer-events: none;\n}\n.mdc-tooltip--multiline .mat-mdc-tooltip-surface {\n  text-align: left;\n}\n[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {\n  text-align: right;\n}\n\n.mat-mdc-tooltip-panel {\n  line-height: normal;\n}\n.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {\n  pointer-events: none;\n}\n\n@keyframes mat-mdc-tooltip-show {\n  0% {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes mat-mdc-tooltip-hide {\n  0% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  100% {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n}\n.mat-mdc-tooltip-show {\n  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;\n}\n\n.mat-mdc-tooltip-hide {\n  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;\n}\n']
    }]
  }], null, {
    _tooltip: [{
      type: ViewChild,
      args: ["tooltip", {
        static: true
      }]
    }]
  });
})();

// node_modules/@angular/material/fesm2022/tooltip.mjs
init_core();
init_core();
var MatTooltipModule = class _MatTooltipModule {
  static \u0275fac = function MatTooltipModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTooltipModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatTooltipModule,
    imports: [A11yModule, OverlayModule, MatTooltip, TooltipComponent],
    exports: [MatTooltip, TooltipComponent, BidiModule, CdkScrollableModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [A11yModule, OverlayModule, BidiModule, CdkScrollableModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTooltipModule, [{
    type: NgModule,
    args: [{
      imports: [A11yModule, OverlayModule, MatTooltip, TooltipComponent],
      exports: [MatTooltip, TooltipComponent, BidiModule, CdkScrollableModule]
    }]
  }], null, null);
})();

// node_modules/@angular/material/fesm2022/tabs.mjs
init_core();
init_core();
init_esm();

// node_modules/@angular/cdk/fesm2022/observers-private.mjs
init_core();
init_core();
init_esm();
init_operators();
var loopLimitExceededErrorHandler = (e) => {
  if (e instanceof ErrorEvent && e.message === "ResizeObserver loop limit exceeded") {
    console.error(`${e.message}. This could indicate a performance issue with your app. See https://github.com/WICG/resize-observer/blob/master/explainer.md#error-handling`);
  }
};
var SingleBoxSharedResizeObserver = class {
  _box;
  _destroyed = new Subject();
  _resizeSubject = new Subject();
  _resizeObserver;
  _elementObservables = /* @__PURE__ */ new Map();
  constructor(_box) {
    this._box = _box;
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver((entries) => this._resizeSubject.next(entries));
    }
  }
  observe(target) {
    if (!this._elementObservables.has(target)) {
      this._elementObservables.set(target, new Observable((observer) => {
        const subscription = this._resizeSubject.subscribe(observer);
        this._resizeObserver?.observe(target, {
          box: this._box
        });
        return () => {
          this._resizeObserver?.unobserve(target);
          subscription.unsubscribe();
          this._elementObservables.delete(target);
        };
      }).pipe(map((entries) => entries.filter((entry) => entry.target === target)), filter((entries) => entries.length > 0), shareReplay({
        bufferSize: 1,
        refCount: true
      }), takeUntil(this._destroyed)));
    }
    return this._elementObservables.get(target);
  }
  destroy() {
    this._destroyed.next();
    this._destroyed.complete();
    this._resizeSubject.complete();
    this._elementObservables.clear();
  }
};
var SharedResizeObserver = class _SharedResizeObserver {
  _cleanupErrorListener;
  _observers = /* @__PURE__ */ new Map();
  _ngZone = inject(NgZone);
  constructor() {
    if (typeof ResizeObserver !== "undefined" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      this._ngZone.runOutsideAngular(() => {
        const renderer = inject(RendererFactory2).createRenderer(null, null);
        this._cleanupErrorListener = renderer.listen("window", "error", loopLimitExceededErrorHandler);
      });
    }
  }
  ngOnDestroy() {
    for (const [, observer] of this._observers) {
      observer.destroy();
    }
    this._observers.clear();
    this._cleanupErrorListener?.();
  }
  observe(target, options) {
    const box = options?.box || "content-box";
    if (!this._observers.has(box)) {
      this._observers.set(box, new SingleBoxSharedResizeObserver(box));
    }
    return this._observers.get(box).observe(target);
  }
  static \u0275fac = function SharedResizeObserver_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SharedResizeObserver)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _SharedResizeObserver,
    factory: _SharedResizeObserver.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SharedResizeObserver, [{
    type: Service
  }], () => [], null);
})();

// node_modules/@angular/material/fesm2022/tabs.mjs
init_operators();
var MAT_TAB_CONTENT = new InjectionToken("MatTabContent");
var MatTabContent = class _MatTabContent {
  template = inject(TemplateRef);
  static \u0275fac = function MatTabContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatTabContent,
    selectors: [["", "matTabContent", ""]],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_TAB_CONTENT,
      useExisting: _MatTabContent
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabContent, [{
    type: Directive,
    args: [{
      selector: "[matTabContent]",
      providers: [{
        provide: MAT_TAB_CONTENT,
        useExisting: MatTabContent
      }]
    }]
  }], null, null);
})();
var MAT_TAB_LABEL = new InjectionToken("MatTabLabel");
var MAT_TAB = new InjectionToken("MAT_TAB");
var MatTabLabel = class _MatTabLabel extends CdkPortal {
  _closestTab = inject(MAT_TAB, {
    optional: true
  });
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatTabLabel_BaseFactory = void 0;
    return function MatTabLabel_Factory(__ngFactoryType__) {
      return (\u0275MatTabLabel_BaseFactory || (\u0275MatTabLabel_BaseFactory = \u0275\u0275getInheritedFactory(_MatTabLabel)))(__ngFactoryType__ || _MatTabLabel);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatTabLabel,
    selectors: [["", "mat-tab-label", ""], ["", "matTabLabel", ""]],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_TAB_LABEL,
      useExisting: _MatTabLabel
    }]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabLabel, [{
    type: Directive,
    args: [{
      selector: "[mat-tab-label], [matTabLabel]",
      providers: [{
        provide: MAT_TAB_LABEL,
        useExisting: MatTabLabel
      }]
    }]
  }], null, null);
})();
var MAT_TAB_GROUP = new InjectionToken("MAT_TAB_GROUP");
var MatTab = class _MatTab {
  _viewContainerRef = inject(ViewContainerRef);
  _closestTabGroup = inject(MAT_TAB_GROUP, {
    optional: true
  });
  disabled = false;
  get templateLabel() {
    return this._templateLabel;
  }
  set templateLabel(value) {
    this._setTemplateLabelInput(value);
  }
  _templateLabel;
  _explicitContent = void 0;
  _implicitContent;
  textLabel = "";
  ariaLabel;
  ariaLabelledby;
  labelClass;
  bodyClass;
  id = null;
  _contentPortal = null;
  get content() {
    return this._contentPortal;
  }
  _stateChanges = new Subject();
  position = null;
  origin = null;
  isActive = false;
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
  }
  ngOnChanges(changes) {
    if (Object.hasOwn(changes, "textLabel") || Object.hasOwn(changes, "disabled")) {
      this._stateChanges.next();
    }
  }
  ngOnDestroy() {
    this._stateChanges.complete();
  }
  ngOnInit() {
    this._contentPortal = new TemplatePortal(this._explicitContent || this._implicitContent, this._viewContainerRef);
  }
  _setTemplateLabelInput(value) {
    if (value && value._closestTab === this) {
      this._templateLabel = value;
    }
  }
  static \u0275fac = function MatTab_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTab)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["*"];
    function MatTab_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTab,
      selectors: [["mat-tab"]],
      contentQueries: function MatTab_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatTabLabel, 5)(dirIndex, MatTabContent, 7, TemplateRef);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.templateLabel = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._explicitContent = _t.first);
        }
      },
      viewQuery: function MatTab_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(TemplateRef, 7);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._implicitContent = _t.first);
        }
      },
      hostAttrs: ["hidden", ""],
      hostVars: 1,
      hostBindings: function MatTab_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("id", null);
        }
      },
      inputs: {
        disabled: [2, "disabled", "disabled", booleanAttribute],
        textLabel: [0, "label", "textLabel"],
        ariaLabel: [0, "aria-label", "ariaLabel"],
        ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
        labelClass: "labelClass",
        bodyClass: "bodyClass",
        id: "id"
      },
      exportAs: ["matTab"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: MAT_TAB,
        useExisting: _MatTab
      }]), \u0275\u0275NgOnChangesFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function MatTab_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275domTemplate(0, MatTab_ng_template_0_Template, 1, 0, "ng-template");
        }
      },
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTab, [{
    type: Component,
    args: [{
      selector: "mat-tab",
      changeDetection: ChangeDetectionStrategy.Eager,
      encapsulation: ViewEncapsulation.None,
      exportAs: "matTab",
      providers: [{
        provide: MAT_TAB,
        useExisting: MatTab
      }],
      host: {
        "hidden": "",
        "[attr.id]": "null"
      },
      template: "<!-- Create a template for the content of the <mat-tab> so that we can grab a reference to this\n    TemplateRef and use it in a Portal to render the tab content in the appropriate place in the\n    tab-group. -->\n<ng-template><ng-content></ng-content></ng-template>\n"
    }]
  }], () => [], {
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    templateLabel: [{
      type: ContentChild,
      args: [MatTabLabel]
    }],
    _explicitContent: [{
      type: ContentChild,
      args: [MatTabContent, {
        read: TemplateRef,
        static: true
      }]
    }],
    _implicitContent: [{
      type: ViewChild,
      args: [TemplateRef, {
        static: true
      }]
    }],
    textLabel: [{
      type: Input,
      args: ["label"]
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    labelClass: [{
      type: Input
    }],
    bodyClass: [{
      type: Input
    }],
    id: [{
      type: Input
    }]
  });
})();
var ACTIVE_CLASS = "mdc-tab-indicator--active";
var NO_TRANSITION_CLASS = "mdc-tab-indicator--no-transition";
var MatInkBar = class {
  _items;
  _currentItem;
  constructor(_items) {
    this._items = _items;
  }
  hide() {
    this._items.forEach((item) => item.deactivateInkBar());
    this._currentItem = void 0;
  }
  alignToElement(element) {
    const correspondingItem = this._items.find((item) => item.elementRef.nativeElement === element);
    const currentItem = this._currentItem;
    if (correspondingItem === currentItem) {
      return;
    }
    currentItem?.deactivateInkBar();
    if (correspondingItem) {
      const domRect = currentItem?.elementRef.nativeElement.getBoundingClientRect?.();
      correspondingItem.activateInkBar(domRect);
      this._currentItem = correspondingItem;
    }
  }
};
var InkBarItem = class _InkBarItem {
  _elementRef = inject(ElementRef);
  _inkBarElement = null;
  _inkBarContentElement = null;
  _fitToContent = false;
  get fitInkBarToContent() {
    return this._fitToContent;
  }
  set fitInkBarToContent(newValue) {
    if (this._fitToContent !== newValue) {
      this._fitToContent = newValue;
      if (this._inkBarElement) {
        this._appendInkBarElement();
      }
    }
  }
  activateInkBar(previousIndicatorClientRect) {
    const element = this._elementRef.nativeElement;
    if (!previousIndicatorClientRect || !element.getBoundingClientRect || !this._inkBarContentElement) {
      element.classList.add(ACTIVE_CLASS);
      return;
    }
    const currentClientRect = element.getBoundingClientRect();
    const widthDelta = previousIndicatorClientRect.width / currentClientRect.width;
    const xPosition = previousIndicatorClientRect.left - currentClientRect.left;
    element.classList.add(NO_TRANSITION_CLASS);
    this._inkBarContentElement.style.setProperty("transform", `translateX(${xPosition}px) scaleX(${widthDelta})`);
    element.getBoundingClientRect();
    element.classList.remove(NO_TRANSITION_CLASS);
    element.classList.add(ACTIVE_CLASS);
    this._inkBarContentElement.style.setProperty("transform", "");
  }
  deactivateInkBar() {
    this._elementRef.nativeElement.classList.remove(ACTIVE_CLASS);
  }
  ngOnInit() {
    this._createInkBarElement();
  }
  ngOnDestroy() {
    this._inkBarElement?.remove();
    this._inkBarElement = this._inkBarContentElement = null;
  }
  _createInkBarElement() {
    const documentNode = this._elementRef.nativeElement.ownerDocument || document;
    const inkBarElement = this._inkBarElement = documentNode.createElement("span");
    const inkBarContentElement = this._inkBarContentElement = documentNode.createElement("span");
    inkBarElement.className = "mdc-tab-indicator";
    inkBarContentElement.className = "mdc-tab-indicator__content mdc-tab-indicator__content--underline";
    inkBarElement.appendChild(this._inkBarContentElement);
    this._appendInkBarElement();
  }
  _appendInkBarElement() {
    if (!this._inkBarElement && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw Error("Ink bar element has not been created and cannot be appended");
    }
    const parentElement = this._fitToContent ? this._elementRef.nativeElement.querySelector(".mdc-tab__content") : this._elementRef.nativeElement;
    if (!parentElement && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw Error("Missing element to host the ink bar");
    }
    parentElement.appendChild(this._inkBarElement);
  }
  static \u0275fac = function InkBarItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InkBarItem)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _InkBarItem,
    inputs: {
      fitInkBarToContent: [2, "fitInkBarToContent", "fitInkBarToContent", booleanAttribute]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InkBarItem, [{
    type: Directive
  }], null, {
    fitInkBarToContent: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var _MAT_INK_BAR_POSITIONER = new InjectionToken("MatInkBarPositioner", {
  providedIn: "root",
  factory: () => {
    const method = (element) => ({
      left: element ? (element.offsetLeft || 0) + "px" : "0",
      width: element ? (element.offsetWidth || 0) + "px" : "0"
    });
    return method;
  }
});
var MatTabLabelWrapper = class _MatTabLabelWrapper extends InkBarItem {
  elementRef = inject(ElementRef);
  disabled = false;
  focus() {
    this.elementRef.nativeElement.focus();
  }
  getOffsetLeft() {
    return this.elementRef.nativeElement.offsetLeft;
  }
  getOffsetWidth() {
    return this.elementRef.nativeElement.offsetWidth;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatTabLabelWrapper_BaseFactory = void 0;
    return function MatTabLabelWrapper_Factory(__ngFactoryType__) {
      return (\u0275MatTabLabelWrapper_BaseFactory || (\u0275MatTabLabelWrapper_BaseFactory = \u0275\u0275getInheritedFactory(_MatTabLabelWrapper)))(__ngFactoryType__ || _MatTabLabelWrapper);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatTabLabelWrapper,
    selectors: [["", "matTabLabelWrapper", ""]],
    hostVars: 3,
    hostBindings: function MatTabLabelWrapper_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-disabled", !!ctx.disabled);
        \u0275\u0275classProp("mat-mdc-tab-disabled", ctx.disabled);
      }
    },
    inputs: {
      disabled: [2, "disabled", "disabled", booleanAttribute]
    },
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabLabelWrapper, [{
    type: Directive,
    args: [{
      selector: "[matTabLabelWrapper]",
      host: {
        "[class.mat-mdc-tab-disabled]": "disabled",
        "[attr.aria-disabled]": "!!disabled"
      }
    }]
  }], null, {
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var passiveEventListenerOptions = {
  passive: true
};
var HEADER_SCROLL_DELAY = 650;
var HEADER_SCROLL_INTERVAL = 100;
function normalizeDuration(value) {
  const stringValue = value + "";
  if (/^[0-9]+(?:\.[0-9]+)?$/.test(stringValue)) {
    return `${value}ms`;
  } else if (/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(stringValue)) {
    return stringValue;
  } else {
    return "";
  }
}
var MatPaginatedTabHeader = class _MatPaginatedTabHeader {
  _elementRef = inject(ElementRef);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _viewportRuler = inject(ViewportRuler);
  _dir = inject(Directionality, {
    optional: true
  });
  _ngZone = inject(NgZone);
  _platform = inject(Platform);
  _sharedResizeObserver = inject(SharedResizeObserver);
  _injector = inject(Injector);
  _renderer = inject(Renderer2);
  _animationsDisabled = _animationsDisabled();
  _eventCleanups;
  _scrollDistance = 0;
  _selectedIndexChanged = false;
  _destroyed = new Subject();
  _showPaginationControls = false;
  _disableScrollAfter = true;
  _disableScrollBefore = true;
  _tabLabelCount;
  _scrollDistanceChanged = false;
  _keyManager;
  _currentTextContent;
  _stopScrolling = new Subject();
  disablePagination = false;
  get selectedIndex() {
    return this._selectedIndex;
  }
  set selectedIndex(v) {
    const value = isNaN(v) ? 0 : v;
    if (this._selectedIndex != value) {
      this._selectedIndexChanged = true;
      this._selectedIndex = value;
      if (this._keyManager) {
        this._keyManager.updateActiveItem(value);
      }
    }
  }
  _selectedIndex = 0;
  selectFocusedIndex = new EventEmitter();
  indexFocused = new EventEmitter();
  constructor() {
    this._eventCleanups = this._ngZone.runOutsideAngular(() => [this._renderer.listen(this._elementRef.nativeElement, "mouseleave", () => this._stopInterval())]);
  }
  ngAfterViewInit() {
    this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement, "touchstart", () => this._handlePaginatorPress("before"), passiveEventListenerOptions), this._renderer.listen(this._nextPaginator.nativeElement, "touchstart", () => this._handlePaginatorPress("after"), passiveEventListenerOptions));
  }
  ngAfterContentInit() {
    const dirChange = this._dir ? this._dir.change : of("ltr");
    const resize = this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(debounceTime(32), takeUntil(this._destroyed));
    const viewportResize = this._viewportRuler.change(150).pipe(takeUntil(this._destroyed));
    const realign = () => {
      this.updatePagination();
      this._alignInkBarToSelectedTab();
    };
    this._keyManager = new FocusKeyManager(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(() => false);
    this._keyManager.updateActiveItem(Math.max(this._selectedIndex, 0));
    afterNextRender(realign, {
      injector: this._injector
    });
    merge(dirChange, viewportResize, resize, this._items.changes, this._itemsResized()).pipe(takeUntil(this._destroyed)).subscribe(() => {
      this._ngZone.run(() => {
        Promise.resolve().then(() => {
          this._scrollDistance = Math.max(0, Math.min(this._getMaxScrollDistance(), this._scrollDistance));
          realign();
        });
      });
      this._keyManager?.withHorizontalOrientation(this._getLayoutDirection());
    });
    this._keyManager.change.subscribe((newFocusIndex) => {
      this.indexFocused.emit(newFocusIndex);
      this._setTabFocus(newFocusIndex);
    });
  }
  _itemsResized() {
    if (typeof ResizeObserver !== "function") {
      return EMPTY;
    }
    return this._items.changes.pipe(startWith(this._items), switchMap((tabItems) => new Observable((observer) => this._ngZone.runOutsideAngular(() => {
      const resizeObserver = new ResizeObserver((entries) => observer.next(entries));
      tabItems.forEach((item) => resizeObserver.observe(item.elementRef.nativeElement));
      return () => {
        resizeObserver.disconnect();
      };
    }))), skip(1), filter((entries) => entries.some((e) => e.contentRect.width > 0 && e.contentRect.height > 0)));
  }
  ngAfterContentChecked() {
    if (this._tabLabelCount != this._items.length) {
      this.updatePagination();
      this._tabLabelCount = this._items.length;
      this._changeDetectorRef.markForCheck();
    }
    if (this._selectedIndexChanged) {
      this._scrollToLabel(this._selectedIndex);
      this._checkScrollingControls();
      this._alignInkBarToSelectedTab();
      this._selectedIndexChanged = false;
      this._changeDetectorRef.markForCheck();
    }
    if (this._scrollDistanceChanged) {
      this._updateTabScrollPosition();
      this._scrollDistanceChanged = false;
      this._changeDetectorRef.markForCheck();
    }
  }
  ngOnDestroy() {
    this._eventCleanups.forEach((cleanup) => cleanup());
    this._keyManager?.destroy();
    this._destroyed.next();
    this._destroyed.complete();
    this._stopScrolling.complete();
  }
  _handleKeydown(event) {
    if (hasModifierKey(event)) {
      return;
    }
    switch (event.keyCode) {
      case ENTER:
      case SPACE:
        if (this.focusIndex !== this.selectedIndex) {
          const item = this._items.get(this.focusIndex);
          if (item && !item.disabled) {
            this.selectFocusedIndex.emit(this.focusIndex);
            this._itemSelected(event);
          }
        }
        break;
      default:
        this._keyManager?.onKeydown(event);
    }
  }
  _onContentChanges() {
    const textContent = this._elementRef.nativeElement.textContent;
    if (textContent !== this._currentTextContent) {
      this._currentTextContent = textContent || "";
      this._ngZone.run(() => {
        this.updatePagination();
        this._alignInkBarToSelectedTab();
        this._changeDetectorRef.markForCheck();
      });
    }
  }
  updatePagination() {
    this._checkPaginationEnabled();
    this._checkScrollingControls();
    this._updateTabScrollPosition();
  }
  get focusIndex() {
    return this._keyManager ? this._keyManager.activeItemIndex : 0;
  }
  set focusIndex(value) {
    if (!this._isValidIndex(value) || this.focusIndex === value || !this._keyManager) {
      return;
    }
    this._keyManager.setActiveItem(value);
  }
  _isValidIndex(index) {
    return this._items ? !!this._items.toArray()[index] : true;
  }
  _setTabFocus(tabIndex) {
    if (this._showPaginationControls) {
      this._scrollToLabel(tabIndex);
    }
    if (this._items && this._items.length) {
      this._items.toArray()[tabIndex].focus();
      const containerEl = this._tabListContainer.nativeElement;
      const dir = this._getLayoutDirection();
      if (dir == "ltr") {
        containerEl.scrollLeft = 0;
      } else {
        containerEl.scrollLeft = containerEl.scrollWidth - containerEl.offsetWidth;
      }
    }
  }
  _getLayoutDirection() {
    return this._dir && this._dir.value === "rtl" ? "rtl" : "ltr";
  }
  _updateTabScrollPosition() {
    if (this.disablePagination) {
      return;
    }
    const scrollDistance = this.scrollDistance;
    const translateX = this._getLayoutDirection() === "ltr" ? -scrollDistance : scrollDistance;
    this._tabList.nativeElement.style.transform = `translateX(${Math.round(translateX)}px)`;
    if (this._platform.TRIDENT || this._platform.EDGE) {
      this._tabListContainer.nativeElement.scrollLeft = 0;
    }
  }
  get scrollDistance() {
    return this._scrollDistance;
  }
  set scrollDistance(value) {
    this._scrollTo(value);
  }
  _scrollHeader(direction) {
    const viewLength = this._tabListContainer.nativeElement.offsetWidth;
    const scrollAmount = (direction == "before" ? -1 : 1) * viewLength / 3;
    return this._scrollTo(this._scrollDistance + scrollAmount);
  }
  _handlePaginatorClick(direction) {
    this._stopInterval();
    this._scrollHeader(direction);
  }
  _scrollToLabel(labelIndex) {
    if (this.disablePagination) {
      return;
    }
    const selectedLabel = this._items ? this._items.toArray()[labelIndex] : null;
    if (!selectedLabel) {
      return;
    }
    const viewLength = this._tabListContainer.nativeElement.offsetWidth;
    const {
      offsetLeft,
      offsetWidth
    } = selectedLabel.elementRef.nativeElement;
    let labelBeforePos, labelAfterPos;
    if (this._getLayoutDirection() == "ltr") {
      labelBeforePos = offsetLeft;
      labelAfterPos = labelBeforePos + offsetWidth;
    } else {
      labelAfterPos = this._tabListInner.nativeElement.offsetWidth - offsetLeft;
      labelBeforePos = labelAfterPos - offsetWidth;
    }
    const beforeVisiblePos = this.scrollDistance;
    const afterVisiblePos = this.scrollDistance + viewLength;
    if (labelBeforePos < beforeVisiblePos) {
      this.scrollDistance -= beforeVisiblePos - labelBeforePos;
    } else if (labelAfterPos > afterVisiblePos) {
      this.scrollDistance += Math.min(labelAfterPos - afterVisiblePos, labelBeforePos - beforeVisiblePos);
    }
  }
  _checkPaginationEnabled() {
    if (this.disablePagination) {
      this._showPaginationControls = false;
    } else {
      const scrollWidth = this._tabListInner.nativeElement.scrollWidth;
      const containerWidth = this._elementRef.nativeElement.offsetWidth;
      const isEnabled = scrollWidth - containerWidth >= 5;
      if (!isEnabled) {
        this.scrollDistance = 0;
      }
      if (isEnabled !== this._showPaginationControls) {
        this._showPaginationControls = isEnabled;
        this._changeDetectorRef.markForCheck();
      }
    }
  }
  _checkScrollingControls() {
    if (this.disablePagination) {
      this._disableScrollAfter = this._disableScrollBefore = true;
    } else {
      this._disableScrollBefore = this.scrollDistance == 0;
      this._disableScrollAfter = this.scrollDistance == this._getMaxScrollDistance();
      this._changeDetectorRef.markForCheck();
    }
  }
  _getMaxScrollDistance() {
    const lengthOfTabList = this._tabListInner.nativeElement.scrollWidth;
    const viewLength = this._tabListContainer.nativeElement.offsetWidth;
    return lengthOfTabList - viewLength || 0;
  }
  _alignInkBarToSelectedTab() {
    const selectedItem = this._items && this._items.length ? this._items.toArray()[this.selectedIndex] : null;
    const selectedLabelWrapper = selectedItem ? selectedItem.elementRef.nativeElement : null;
    if (selectedLabelWrapper) {
      this._inkBar.alignToElement(selectedLabelWrapper);
    } else {
      this._inkBar.hide();
    }
  }
  _stopInterval() {
    this._stopScrolling.next();
  }
  _handlePaginatorPress(direction, mouseEvent) {
    if (mouseEvent && mouseEvent.button != null && mouseEvent.button !== 0) {
      return;
    }
    this._stopInterval();
    timer(HEADER_SCROLL_DELAY, HEADER_SCROLL_INTERVAL).pipe(takeUntil(merge(this._stopScrolling, this._destroyed))).subscribe(() => {
      const {
        maxScrollDistance,
        distance
      } = this._scrollHeader(direction);
      if (distance === 0 || distance >= maxScrollDistance) {
        this._stopInterval();
      }
    });
  }
  _scrollTo(position) {
    if (this.disablePagination) {
      return {
        maxScrollDistance: 0,
        distance: 0
      };
    }
    const maxScrollDistance = this._getMaxScrollDistance();
    this._scrollDistance = Math.max(0, Math.min(maxScrollDistance, position));
    this._scrollDistanceChanged = true;
    this._checkScrollingControls();
    return {
      maxScrollDistance,
      distance: this._scrollDistance
    };
  }
  static \u0275fac = function MatPaginatedTabHeader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginatedTabHeader)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatPaginatedTabHeader,
    inputs: {
      disablePagination: [2, "disablePagination", "disablePagination", booleanAttribute],
      selectedIndex: [2, "selectedIndex", "selectedIndex", numberAttribute]
    },
    outputs: {
      selectFocusedIndex: "selectFocusedIndex",
      indexFocused: "indexFocused"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginatedTabHeader, [{
    type: Directive
  }], () => [], {
    disablePagination: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    selectedIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    selectFocusedIndex: [{
      type: Output
    }],
    indexFocused: [{
      type: Output
    }]
  });
})();
var MatTabHeader = class _MatTabHeader extends MatPaginatedTabHeader {
  _items;
  _tabListContainer;
  _tabList;
  _tabListInner;
  _nextPaginator;
  _previousPaginator;
  _inkBar;
  ariaLabel;
  ariaLabelledby;
  disableRipple = false;
  ngAfterContentInit() {
    this._inkBar = new MatInkBar(this._items);
    super.ngAfterContentInit();
  }
  _itemSelected(event) {
    event.preventDefault();
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatTabHeader_BaseFactory = void 0;
    return function MatTabHeader_Factory(__ngFactoryType__) {
      return (\u0275MatTabHeader_BaseFactory || (\u0275MatTabHeader_BaseFactory = \u0275\u0275getInheritedFactory(_MatTabHeader)))(__ngFactoryType__ || _MatTabHeader);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["tabListContainer"];
    const _c1 = ["tabList"];
    const _c2 = ["tabListInner"];
    const _c3 = ["nextPaginator"];
    const _c4 = ["previousPaginator"];
    const _c5 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabHeader,
      selectors: [["mat-tab-header"]],
      contentQueries: function MatTabHeader_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatTabLabelWrapper, 4);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._items = _t);
        }
      },
      viewQuery: function MatTabHeader_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 5)(_c4, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabListContainer = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabList = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabListInner = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._nextPaginator = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._previousPaginator = _t.first);
        }
      },
      hostAttrs: [1, "mat-mdc-tab-header"],
      hostVars: 4,
      hostBindings: function MatTabHeader_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-controls-enabled", ctx._showPaginationControls)("mat-mdc-tab-header-rtl", ctx._getLayoutDirection() == "rtl");
        }
      },
      inputs: {
        ariaLabel: [0, "aria-label", "ariaLabel"],
        ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
        disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute]
      },
      features: [\u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c5,
      decls: 13,
      vars: 10,
      consts: [["previousPaginator", ""], ["tabListContainer", ""], ["tabList", ""], ["tabListInner", ""], ["nextPaginator", ""], ["mat-ripple", "", 1, "mat-mdc-tab-header-pagination", "mat-mdc-tab-header-pagination-before", 3, "click", "mousedown", "touchend", "matRippleDisabled"], [1, "mat-mdc-tab-header-pagination-chevron"], [1, "mat-mdc-tab-label-container", 3, "keydown"], ["role", "tablist", 1, "mat-mdc-tab-list", 3, "cdkObserveContent"], [1, "mat-mdc-tab-labels"], ["mat-ripple", "", 1, "mat-mdc-tab-header-pagination", "mat-mdc-tab-header-pagination-after", 3, "mousedown", "click", "touchend", "matRippleDisabled"]],
      template: function MatTabHeader_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275elementStart(0, "div", 5, 0);
          \u0275\u0275listener("click", function MatTabHeader_Template_div_click_0_listener() {
            return ctx._handlePaginatorClick("before");
          })("mousedown", function MatTabHeader_Template_div_mousedown_0_listener($event) {
            return ctx._handlePaginatorPress("before", $event);
          })("touchend", function MatTabHeader_Template_div_touchend_0_listener() {
            return ctx._stopInterval();
          });
          \u0275\u0275element(2, "div", 6);
          \u0275\u0275elementEnd();
          \u0275\u0275elementStart(3, "div", 7, 1);
          \u0275\u0275listener("keydown", function MatTabHeader_Template_div_keydown_3_listener($event) {
            return ctx._handleKeydown($event);
          });
          \u0275\u0275elementStart(5, "div", 8, 2);
          \u0275\u0275listener("cdkObserveContent", function MatTabHeader_Template_div_cdkObserveContent_5_listener() {
            return ctx._onContentChanges();
          });
          \u0275\u0275elementStart(7, "div", 9, 3);
          \u0275\u0275projection(9);
          \u0275\u0275elementEnd()()();
          \u0275\u0275elementStart(10, "div", 10, 4);
          \u0275\u0275listener("mousedown", function MatTabHeader_Template_div_mousedown_10_listener($event) {
            return ctx._handlePaginatorPress("after", $event);
          })("click", function MatTabHeader_Template_div_click_10_listener() {
            return ctx._handlePaginatorClick("after");
          })("touchend", function MatTabHeader_Template_div_touchend_10_listener() {
            return ctx._stopInterval();
          });
          \u0275\u0275element(12, "div", 6);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-disabled", ctx._disableScrollBefore);
          \u0275\u0275property("matRippleDisabled", ctx._disableScrollBefore || ctx.disableRipple);
          \u0275\u0275advance(3);
          \u0275\u0275classProp("_mat-animation-noopable", ctx._animationsDisabled);
          \u0275\u0275advance(2);
          \u0275\u0275attribute("aria-label", ctx.ariaLabel || null)("aria-labelledby", ctx.ariaLabelledby || null);
          \u0275\u0275advance(5);
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-disabled", ctx._disableScrollAfter);
          \u0275\u0275property("matRippleDisabled", ctx._disableScrollAfter || ctx.disableRipple);
        }
      },
      dependencies: [MatRipple, CdkObserveContent],
      styles: [".mat-mdc-tab-header {\n  display: flex;\n  overflow: hidden;\n  position: relative;\n  flex-shrink: 0;\n}\n\n.mdc-tab-indicator .mdc-tab-indicator__content {\n  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);\n}\n\n.mat-mdc-tab-header-pagination {\n  -webkit-user-select: none;\n  user-select: none;\n  position: relative;\n  display: none;\n  justify-content: center;\n  align-items: center;\n  min-width: 32px;\n  cursor: pointer;\n  z-index: 2;\n  -webkit-tap-highlight-color: transparent;\n  touch-action: none;\n  box-sizing: content-box;\n  outline: 0;\n}\n.mat-mdc-tab-header-pagination::-moz-focus-inner {\n  border: 0;\n}\n.mat-mdc-tab-header-pagination .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {\n  display: flex;\n}\n\n.mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {\n  padding-left: 4px;\n}\n.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(-135deg);\n}\n\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-pagination-after {\n  padding-right: 4px;\n}\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(45deg);\n}\n\n.mat-mdc-tab-header-pagination-chevron {\n  border-style: solid;\n  border-width: 2px 2px 0 0;\n  height: 8px;\n  width: 8px;\n  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));\n}\n\n.mat-mdc-tab-header-pagination-disabled {\n  box-shadow: none;\n  cursor: default;\n  pointer-events: none;\n}\n.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {\n  opacity: 0.4;\n}\n\n.mat-mdc-tab-list {\n  flex-grow: 1;\n  position: relative;\n  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n._mat-animation-noopable .mat-mdc-tab-list {\n  transition: none;\n}\n\n.mat-mdc-tab-label-container {\n  display: flex;\n  flex-grow: 1;\n  overflow: hidden;\n  z-index: 1;\n  border-bottom-style: solid;\n  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);\n  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));\n}\n.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {\n  border-bottom: none;\n  border-top-style: solid;\n  border-top-width: var(--%NS%mat-tab-divider-height, 1px);\n  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));\n}\n\n.mat-mdc-tab-labels {\n  display: flex;\n  flex: 1 0 auto;\n}\n[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {\n  justify-content: center;\n}\n[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {\n  justify-content: flex-end;\n}\n.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {\n  min-height: var(--%NS%mat-tab-container-height, 48px);\n}\n\n.mat-mdc-tab::before {\n  margin: 5px;\n}\n@media (forced-colors: active) {\n  .mat-mdc-tab[aria-disabled=true] {\n    color: GrayText;\n  }\n}\n"],
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabHeader, [{
    type: Component,
    args: [{
      selector: "mat-tab-header",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.Eager,
      host: {
        "class": "mat-mdc-tab-header",
        "[class.mat-mdc-tab-header-pagination-controls-enabled]": "_showPaginationControls",
        "[class.mat-mdc-tab-header-rtl]": "_getLayoutDirection() == 'rtl'"
      },
      imports: [MatRipple, CdkObserveContent],
      template: `<!--
 Note that this intentionally uses a \`div\` instead of a \`button\`, because it's not part of
 the regular tabs flow and is only here to support mouse users. It should also not be focusable.
-->
<div class="mat-mdc-tab-header-pagination mat-mdc-tab-header-pagination-before"
     #previousPaginator
     mat-ripple
     [matRippleDisabled]="_disableScrollBefore || disableRipple"
     [class.mat-mdc-tab-header-pagination-disabled]="_disableScrollBefore"
     (click)="_handlePaginatorClick('before')"
     (mousedown)="_handlePaginatorPress('before', $event)"
     (touchend)="_stopInterval()">
  <div class="mat-mdc-tab-header-pagination-chevron"></div>
</div>

<div
  class="mat-mdc-tab-label-container"
  #tabListContainer
  (keydown)="_handleKeydown($event)"
  [class._mat-animation-noopable]="_animationsDisabled">
  <div
    #tabList
    class="mat-mdc-tab-list"
    role="tablist"
    [attr.aria-label]="ariaLabel || null"
    [attr.aria-labelledby]="ariaLabelledby || null"
    (cdkObserveContent)="_onContentChanges()">
    <div class="mat-mdc-tab-labels" #tabListInner>
      <ng-content></ng-content>
    </div>
  </div>
</div>

<div class="mat-mdc-tab-header-pagination mat-mdc-tab-header-pagination-after"
     #nextPaginator
     mat-ripple
     [matRippleDisabled]="_disableScrollAfter || disableRipple"
     [class.mat-mdc-tab-header-pagination-disabled]="_disableScrollAfter"
     (mousedown)="_handlePaginatorPress('after', $event)"
     (click)="_handlePaginatorClick('after')"
     (touchend)="_stopInterval()">
  <div class="mat-mdc-tab-header-pagination-chevron"></div>
</div>
`,
      styles: [".mat-mdc-tab-header {\n  display: flex;\n  overflow: hidden;\n  position: relative;\n  flex-shrink: 0;\n}\n\n.mdc-tab-indicator .mdc-tab-indicator__content {\n  transition-duration: var(--mat-tab-header-animation-duration, 250ms);\n}\n\n.mat-mdc-tab-header-pagination {\n  -webkit-user-select: none;\n  user-select: none;\n  position: relative;\n  display: none;\n  justify-content: center;\n  align-items: center;\n  min-width: 32px;\n  cursor: pointer;\n  z-index: 2;\n  -webkit-tap-highlight-color: transparent;\n  touch-action: none;\n  box-sizing: content-box;\n  outline: 0;\n}\n.mat-mdc-tab-header-pagination::-moz-focus-inner {\n  border: 0;\n}\n.mat-mdc-tab-header-pagination .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {\n  display: flex;\n}\n\n.mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {\n  padding-left: 4px;\n}\n.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(-135deg);\n}\n\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-pagination-after {\n  padding-right: 4px;\n}\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(45deg);\n}\n\n.mat-mdc-tab-header-pagination-chevron {\n  border-style: solid;\n  border-width: 2px 2px 0 0;\n  height: 8px;\n  width: 8px;\n  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));\n}\n\n.mat-mdc-tab-header-pagination-disabled {\n  box-shadow: none;\n  cursor: default;\n  pointer-events: none;\n}\n.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {\n  opacity: 0.4;\n}\n\n.mat-mdc-tab-list {\n  flex-grow: 1;\n  position: relative;\n  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n._mat-animation-noopable .mat-mdc-tab-list {\n  transition: none;\n}\n\n.mat-mdc-tab-label-container {\n  display: flex;\n  flex-grow: 1;\n  overflow: hidden;\n  z-index: 1;\n  border-bottom-style: solid;\n  border-bottom-width: var(--mat-tab-divider-height, 1px);\n  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));\n}\n.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {\n  border-bottom: none;\n  border-top-style: solid;\n  border-top-width: var(--mat-tab-divider-height, 1px);\n  border-top-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));\n}\n\n.mat-mdc-tab-labels {\n  display: flex;\n  flex: 1 0 auto;\n}\n[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {\n  justify-content: center;\n}\n[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {\n  justify-content: flex-end;\n}\n.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {\n  min-height: var(--mat-tab-container-height, 48px);\n}\n\n.mat-mdc-tab::before {\n  margin: 5px;\n}\n@media (forced-colors: active) {\n  .mat-mdc-tab[aria-disabled=true] {\n    color: GrayText;\n  }\n}\n"]
    }]
  }], null, {
    _items: [{
      type: ContentChildren,
      args: [MatTabLabelWrapper, {
        descendants: false
      }]
    }],
    _tabListContainer: [{
      type: ViewChild,
      args: ["tabListContainer", {
        static: true
      }]
    }],
    _tabList: [{
      type: ViewChild,
      args: ["tabList", {
        static: true
      }]
    }],
    _tabListInner: [{
      type: ViewChild,
      args: ["tabListInner", {
        static: true
      }]
    }],
    _nextPaginator: [{
      type: ViewChild,
      args: ["nextPaginator"]
    }],
    _previousPaginator: [{
      type: ViewChild,
      args: ["previousPaginator"]
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var MAT_TABS_CONFIG = new InjectionToken("MAT_TABS_CONFIG");
var MatTabBodyPortal = class _MatTabBodyPortal extends CdkPortalOutlet {
  _host = inject(MatTabBody);
  _ngZone = inject(NgZone);
  _centeringSub = Subscription.EMPTY;
  _leavingSub = Subscription.EMPTY;
  ngOnInit() {
    super.ngOnInit();
    this._centeringSub = this._host._beforeCentering.pipe(startWith(this._host._isCenterPosition())).subscribe((isCentering) => {
      if (this._host._content && isCentering && !this.hasAttached()) {
        this._ngZone.run(() => {
          Promise.resolve().then();
          this.attach(this._host._content);
        });
      }
    });
    this._leavingSub = this._host._afterLeavingCenter.subscribe(() => {
      if (!this._host.preserveContent) {
        this._ngZone.run(() => this.detach());
      }
    });
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._centeringSub.unsubscribe();
    this._leavingSub.unsubscribe();
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatTabBodyPortal_BaseFactory = void 0;
    return function MatTabBodyPortal_Factory(__ngFactoryType__) {
      return (\u0275MatTabBodyPortal_BaseFactory || (\u0275MatTabBodyPortal_BaseFactory = \u0275\u0275getInheritedFactory(_MatTabBodyPortal)))(__ngFactoryType__ || _MatTabBodyPortal);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatTabBodyPortal,
    selectors: [["", "matTabBodyHost", ""]],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabBodyPortal, [{
    type: Directive,
    args: [{
      selector: "[matTabBodyHost]"
    }]
  }], null, null);
})();
var MatTabBody = class _MatTabBody {
  _elementRef = inject(ElementRef);
  _dir = inject(Directionality, {
    optional: true
  });
  _ngZone = inject(NgZone);
  _injector = inject(Injector);
  _renderer = inject(Renderer2);
  _diAnimationsDisabled = _animationsDisabled();
  _eventCleanups;
  _initialized = false;
  _fallbackTimer;
  _positionIndex;
  _dirChangeSubscription = Subscription.EMPTY;
  _position;
  _previousPosition;
  _onCentering = new EventEmitter();
  _beforeCentering = new EventEmitter();
  _afterLeavingCenter = new EventEmitter();
  _onCentered = new EventEmitter(true);
  _portalHost;
  _contentElement;
  _content;
  animationDuration = "500ms";
  preserveContent = false;
  set position(position) {
    this._positionIndex = position;
    this._computePositionAnimationState();
  }
  constructor() {
    if (this._dir) {
      const changeDetectorRef = inject(ChangeDetectorRef);
      this._dirChangeSubscription = this._dir.change.subscribe((dir) => {
        this._computePositionAnimationState(dir);
        changeDetectorRef.markForCheck();
      });
    }
  }
  ngOnInit() {
    this._bindTransitionEvents();
    if (this._position === "center") {
      this._setActiveClass(true);
      afterNextRender(() => this._onCentering.emit(this._elementRef.nativeElement.clientHeight), {
        injector: this._injector
      });
    }
    this._initialized = true;
  }
  ngOnDestroy() {
    clearTimeout(this._fallbackTimer);
    this._eventCleanups?.forEach((cleanup) => cleanup());
    this._dirChangeSubscription.unsubscribe();
  }
  _bindTransitionEvents() {
    this._ngZone.runOutsideAngular(() => {
      const element = this._elementRef.nativeElement;
      const transitionDone = (event) => {
        if (event.target === this._contentElement?.nativeElement) {
          this._elementRef.nativeElement.classList.remove("mat-tab-body-animating");
          if (event.type === "transitionend") {
            this._transitionDone();
          }
        }
      };
      this._eventCleanups = [this._renderer.listen(element, "transitionstart", (event) => {
        if (event.target === this._contentElement?.nativeElement) {
          this._elementRef.nativeElement.classList.add("mat-tab-body-animating");
          this._transitionStarted();
        }
      }), this._renderer.listen(element, "transitionend", transitionDone), this._renderer.listen(element, "transitioncancel", transitionDone)];
    });
  }
  _transitionStarted() {
    clearTimeout(this._fallbackTimer);
    const isCentering = this._position === "center";
    this._beforeCentering.emit(isCentering);
    if (isCentering) {
      this._onCentering.emit(this._elementRef.nativeElement.clientHeight);
    }
  }
  _transitionDone() {
    if (this._position === "center") {
      this._onCentered.emit();
    } else if (this._previousPosition === "center") {
      this._afterLeavingCenter.emit();
    }
  }
  _setActiveClass(isActive) {
    this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active", isActive);
  }
  _getLayoutDirection() {
    return this._dir && this._dir.value === "rtl" ? "rtl" : "ltr";
  }
  _isCenterPosition() {
    return this._positionIndex === 0;
  }
  _computePositionAnimationState(dir = this._getLayoutDirection()) {
    this._previousPosition = this._position;
    if (this._positionIndex < 0) {
      this._position = dir == "ltr" ? "left" : "right";
    } else if (this._positionIndex > 0) {
      this._position = dir == "ltr" ? "right" : "left";
    } else {
      this._position = "center";
    }
    if (this._animationsDisabled()) {
      this._simulateTransitionEvents();
    } else if (this._initialized && (this._position === "center" || this._previousPosition === "center")) {
      clearTimeout(this._fallbackTimer);
      this._fallbackTimer = this._ngZone.runOutsideAngular(() => setTimeout(() => this._simulateTransitionEvents(), 100));
    }
  }
  _simulateTransitionEvents() {
    this._transitionStarted();
    afterNextRender(() => this._transitionDone(), {
      injector: this._injector
    });
  }
  _animationsDisabled() {
    return this._diAnimationsDisabled || this.animationDuration === "0ms" || this.animationDuration === "0s";
  }
  static \u0275fac = function MatTabBody_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabBody)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["content"];
    function MatTabBody_ng_template_2_Template(rf, ctx) {
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabBody,
      selectors: [["mat-tab-body"]],
      viewQuery: function MatTabBody_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(MatTabBodyPortal, 5)(_c0, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._portalHost = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._contentElement = _t.first);
        }
      },
      hostAttrs: [1, "mat-mdc-tab-body"],
      hostVars: 1,
      hostBindings: function MatTabBody_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("inert", ctx._position === "center" ? null : "");
        }
      },
      inputs: {
        _content: [0, "content", "_content"],
        animationDuration: "animationDuration",
        preserveContent: "preserveContent",
        position: "position"
      },
      outputs: {
        _onCentering: "_onCentering",
        _beforeCentering: "_beforeCentering",
        _onCentered: "_onCentered"
      },
      decls: 3,
      vars: 6,
      consts: [["content", ""], ["cdkScrollable", "", 1, "mat-mdc-tab-body-content"], ["matTabBodyHost", ""]],
      template: function MatTabBody_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "div", 1, 0);
          \u0275\u0275template(2, MatTabBody_ng_template_2_Template, 0, 0, "ng-template", 2);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275classProp("mat-tab-body-content-left", ctx._position === "left")("mat-tab-body-content-right", ctx._position === "right")("mat-tab-body-content-can-animate", ctx._position === "center" || ctx._previousPosition === "center");
        }
      },
      dependencies: [MatTabBodyPortal, CdkScrollable],
      styles: [".mat-mdc-tab-body {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  display: block;\n  overflow: hidden;\n  outline: 0;\n  flex-basis: 100%;\n}\n.mat-mdc-tab-body.mat-mdc-tab-body-active {\n  position: relative;\n  overflow-x: hidden;\n  overflow-y: auto;\n  z-index: 1;\n  flex-grow: 1;\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {\n  overflow-y: hidden;\n}\n\n.mat-mdc-tab-body-content {\n  height: 100%;\n  overflow: auto;\n  transform: none;\n  visibility: hidden;\n}\n.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {\n  visibility: visible;\n}\n.mat-tab-body-animating > .mat-mdc-tab-body-content {\n  min-height: 1px;\n}\n.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {\n  overflow: hidden;\n}\n\n.mat-tab-body-content-can-animate {\n  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {\n  transition: none;\n}\n\n.mat-tab-body-content-left {\n  transform: translate3d(-100%, 0, 0);\n}\n\n.mat-tab-body-content-right {\n  transform: translate3d(100%, 0, 0);\n}\n"],
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabBody, [{
    type: Component,
    args: [{
      selector: "mat-tab-body",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.Eager,
      host: {
        "class": "mat-mdc-tab-body",
        "[attr.inert]": '_position === "center" ? null : ""'
      },
      imports: [MatTabBodyPortal, CdkScrollable],
      template: `<div
   class="mat-mdc-tab-body-content"
   #content
   cdkScrollable
   [class.mat-tab-body-content-left]="_position === 'left'"
   [class.mat-tab-body-content-right]="_position === 'right'"
   [class.mat-tab-body-content-can-animate]="_position === 'center' || _previousPosition === 'center'">
  <ng-template matTabBodyHost></ng-template>
</div>
`,
      styles: [".mat-mdc-tab-body {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  display: block;\n  overflow: hidden;\n  outline: 0;\n  flex-basis: 100%;\n}\n.mat-mdc-tab-body.mat-mdc-tab-body-active {\n  position: relative;\n  overflow-x: hidden;\n  overflow-y: auto;\n  z-index: 1;\n  flex-grow: 1;\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {\n  overflow-y: hidden;\n}\n\n.mat-mdc-tab-body-content {\n  height: 100%;\n  overflow: auto;\n  transform: none;\n  visibility: hidden;\n}\n.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {\n  visibility: visible;\n}\n.mat-tab-body-animating > .mat-mdc-tab-body-content {\n  min-height: 1px;\n}\n.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {\n  overflow: hidden;\n}\n\n.mat-tab-body-content-can-animate {\n  transition: transform var(--mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {\n  transition: none;\n}\n\n.mat-tab-body-content-left {\n  transform: translate3d(-100%, 0, 0);\n}\n\n.mat-tab-body-content-right {\n  transform: translate3d(100%, 0, 0);\n}\n"]
    }]
  }], () => [], {
    _onCentering: [{
      type: Output
    }],
    _beforeCentering: [{
      type: Output
    }],
    _onCentered: [{
      type: Output
    }],
    _portalHost: [{
      type: ViewChild,
      args: [MatTabBodyPortal]
    }],
    _contentElement: [{
      type: ViewChild,
      args: ["content"]
    }],
    _content: [{
      type: Input,
      args: ["content"]
    }],
    animationDuration: [{
      type: Input
    }],
    preserveContent: [{
      type: Input
    }],
    position: [{
      type: Input
    }]
  });
})();
var MatTabGroup = class _MatTabGroup {
  _elementRef = inject(ElementRef);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _ngZone = inject(NgZone);
  _tabsSubscription = Subscription.EMPTY;
  _tabLabelSubscription = Subscription.EMPTY;
  _tabBodySubscription = Subscription.EMPTY;
  _diAnimationsDisabled = _animationsDisabled();
  _bodyAnimationDuration;
  _headerAnimationDuration;
  _allTabs;
  _tabBodies;
  _tabBodyWrapper;
  _tabHeader;
  _tabs = new QueryList();
  _indexToSelect = 0;
  _lastFocusedTabIndex = null;
  _tabBodyWrapperHeight = 0;
  color;
  get fitInkBarToContent() {
    return this._fitInkBarToContent;
  }
  set fitInkBarToContent(value) {
    this._fitInkBarToContent = value;
    this._changeDetectorRef.markForCheck();
  }
  _fitInkBarToContent = false;
  stretchTabs = true;
  alignTabs = null;
  dynamicHeight = false;
  get selectedIndex() {
    return this._selectedIndex;
  }
  set selectedIndex(value) {
    this._indexToSelect = isNaN(value) ? null : value;
  }
  _selectedIndex = null;
  headerPosition = "above";
  get animationDuration() {
    return this._animationDuration;
  }
  set animationDuration(value) {
    this._animationDuration = value;
    if (value && typeof value === "object") {
      this._bodyAnimationDuration = normalizeDuration(value.body);
      this._headerAnimationDuration = normalizeDuration(value.header);
    } else {
      this._headerAnimationDuration = this._bodyAnimationDuration = normalizeDuration(value);
    }
  }
  _animationDuration;
  get contentTabIndex() {
    return this._contentTabIndex;
  }
  set contentTabIndex(value) {
    this._contentTabIndex = isNaN(value) ? null : value;
  }
  _contentTabIndex = null;
  disablePagination = false;
  disableRipple = false;
  preserveContent = false;
  get backgroundColor() {
    return this._backgroundColor;
  }
  set backgroundColor(value) {
    const classList = this._elementRef.nativeElement.classList;
    classList.remove("mat-tabs-with-background", `mat-background-${this.backgroundColor}`);
    if (value) {
      classList.add("mat-tabs-with-background", `mat-background-${value}`);
    }
    this._backgroundColor = value;
  }
  _backgroundColor;
  ariaLabel;
  ariaLabelledby;
  selectedIndexChange = new EventEmitter();
  focusChange = new EventEmitter();
  animationDone = new EventEmitter();
  selectedTabChange = new EventEmitter(true);
  _groupId;
  _isServer = !inject(Platform).isBrowser;
  constructor() {
    const defaultConfig = inject(MAT_TABS_CONFIG, {
      optional: true
    });
    this._groupId = inject(_IdGenerator).getId("mat-tab-group-");
    this.animationDuration = defaultConfig && defaultConfig.animationDuration ? defaultConfig.animationDuration : "500ms";
    this.disablePagination = defaultConfig && defaultConfig.disablePagination != null ? defaultConfig.disablePagination : false;
    this.dynamicHeight = defaultConfig && defaultConfig.dynamicHeight != null ? defaultConfig.dynamicHeight : false;
    if (defaultConfig?.contentTabIndex != null) {
      this.contentTabIndex = defaultConfig.contentTabIndex;
    }
    this.preserveContent = !!defaultConfig?.preserveContent;
    this.fitInkBarToContent = defaultConfig && defaultConfig.fitInkBarToContent != null ? defaultConfig.fitInkBarToContent : false;
    this.stretchTabs = defaultConfig && defaultConfig.stretchTabs != null ? defaultConfig.stretchTabs : true;
    this.alignTabs = defaultConfig && defaultConfig.alignTabs != null ? defaultConfig.alignTabs : null;
  }
  ngAfterContentChecked() {
    const indexToSelect = this._indexToSelect = this._clampTabIndex(this._indexToSelect);
    if (this._selectedIndex != indexToSelect) {
      const isFirstRun = this._selectedIndex == null;
      if (!isFirstRun) {
        this.selectedTabChange.emit(this._createChangeEvent(indexToSelect));
        const wrapper = this._tabBodyWrapper.nativeElement;
        wrapper.style.minHeight = wrapper.clientHeight + "px";
      }
      Promise.resolve().then(() => {
        this._tabs.forEach((tab, index) => tab.isActive = index === indexToSelect);
        if (!isFirstRun) {
          this.selectedIndexChange.emit(indexToSelect);
          this._tabBodyWrapper.nativeElement.style.minHeight = "";
        }
      });
    }
    this._tabs.forEach((tab, index) => {
      tab.position = index - indexToSelect;
      if (this._selectedIndex != null && tab.position == 0 && !tab.origin) {
        tab.origin = indexToSelect - this._selectedIndex;
      }
    });
    if (this._selectedIndex !== indexToSelect) {
      this._selectedIndex = indexToSelect;
      this._lastFocusedTabIndex = null;
      this._changeDetectorRef.markForCheck();
    }
  }
  ngAfterContentInit() {
    this._subscribeToAllTabChanges();
    this._subscribeToTabLabels();
    this._tabsSubscription = this._tabs.changes.subscribe(() => {
      const indexToSelect = this._clampTabIndex(this._indexToSelect);
      if (indexToSelect === this._selectedIndex) {
        const tabs = this._tabs.toArray();
        let selectedTab;
        for (let i = 0; i < tabs.length; i++) {
          if (tabs[i].isActive) {
            this._indexToSelect = this._selectedIndex = i;
            this._lastFocusedTabIndex = null;
            selectedTab = tabs[i];
            break;
          }
        }
        if (!selectedTab && tabs[indexToSelect]) {
          Promise.resolve().then(() => {
            tabs[indexToSelect].isActive = true;
            this.selectedTabChange.emit(this._createChangeEvent(indexToSelect));
          });
        }
      }
      this._changeDetectorRef.markForCheck();
    });
  }
  ngAfterViewInit() {
    this._tabBodySubscription = this._tabBodies.changes.subscribe(() => this._bodyCentered(true));
  }
  _subscribeToAllTabChanges() {
    this._allTabs.changes.pipe(startWith(this._allTabs)).subscribe((tabs) => {
      this._tabs.reset(tabs.filter((tab) => {
        return tab._closestTabGroup === this || !tab._closestTabGroup;
      }));
      this._tabs.notifyOnChanges();
    });
  }
  ngOnDestroy() {
    this._tabs.destroy();
    this._tabsSubscription.unsubscribe();
    this._tabLabelSubscription.unsubscribe();
    this._tabBodySubscription.unsubscribe();
  }
  realignInkBar() {
    if (this._tabHeader) {
      this._tabHeader._alignInkBarToSelectedTab();
    }
  }
  updatePagination() {
    if (this._tabHeader) {
      this._tabHeader.updatePagination();
    }
  }
  focusTab(index) {
    const header = this._tabHeader;
    if (header) {
      header.focusIndex = index;
    }
  }
  _focusChanged(index) {
    this._lastFocusedTabIndex = index;
    this.focusChange.emit(this._createChangeEvent(index));
  }
  _createChangeEvent(index) {
    const event = new MatTabChangeEvent();
    event.index = index;
    if (this._tabs && this._tabs.length) {
      event.tab = this._tabs.toArray()[index];
    }
    return event;
  }
  _subscribeToTabLabels() {
    if (this._tabLabelSubscription) {
      this._tabLabelSubscription.unsubscribe();
    }
    this._tabLabelSubscription = merge(...this._tabs.map((tab) => tab._stateChanges)).subscribe(() => this._changeDetectorRef.markForCheck());
  }
  _clampTabIndex(index) {
    return Math.min(this._tabs.length - 1, Math.max(index || 0, 0));
  }
  _getTabLabelId(tab, index) {
    return tab.id || `${this._groupId}-label-${index}`;
  }
  _getTabContentId(index) {
    return `${this._groupId}-content-${index}`;
  }
  _setTabBodyWrapperHeight(tabHeight) {
    if (!this.dynamicHeight || !this._tabBodyWrapperHeight) {
      this._tabBodyWrapperHeight = tabHeight;
      return;
    }
    const wrapper = this._tabBodyWrapper.nativeElement;
    wrapper.style.height = this._tabBodyWrapperHeight + "px";
    if (this._tabBodyWrapper.nativeElement.offsetHeight) {
      wrapper.style.height = tabHeight + "px";
    }
  }
  _removeTabBodyWrapperHeight() {
    const wrapper = this._tabBodyWrapper.nativeElement;
    this._tabBodyWrapperHeight = wrapper.clientHeight;
    wrapper.style.height = "";
    this._ngZone.run(() => this.animationDone.emit());
  }
  _handleClick(tab, tabHeader, index) {
    tabHeader.focusIndex = index;
    if (!tab.disabled) {
      this.selectedIndex = index;
    }
  }
  _getTabIndex(index) {
    const targetIndex = this._lastFocusedTabIndex ?? this.selectedIndex;
    return index === targetIndex ? 0 : -1;
  }
  _tabFocusChanged(focusOrigin, index) {
    if (focusOrigin && focusOrigin !== "mouse" && focusOrigin !== "touch") {
      this._tabHeader.focusIndex = index;
    }
  }
  _bodyCentered(isCenter) {
    if (isCenter) {
      this._tabBodies?.forEach((body, i) => body._setActiveClass(i === this._selectedIndex));
    }
  }
  _bodyAnimationsDisabled() {
    return this._diAnimationsDisabled || this._bodyAnimationDuration === "0" || this._bodyAnimationDuration === "0ms";
  }
  static \u0275fac = function MatTabGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabGroup)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["tabBodyWrapper"];
    const _c1 = ["tabHeader"];
    const _c2 = ["*"];
    function MatTabGroup_For_3_Conditional_6_ng_template_0_Template(rf, ctx) {
    }
    function MatTabGroup_For_3_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, MatTabGroup_For_3_Conditional_6_ng_template_0_Template, 0, 0, "ng-template", 12);
      }
      if (rf & 2) {
        const tab_r3 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275property("cdkPortalOutlet", tab_r3.templateLabel);
      }
    }
    function MatTabGroup_For_3_Conditional_7_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275text(0);
      }
      if (rf & 2) {
        const tab_r3 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275textInterpolate(tab_r3.textLabel);
      }
    }
    function MatTabGroup_For_3_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 7, 2);
        \u0275\u0275listener("click", function MatTabGroup_For_3_Template_div_click_0_listener() {
          const ctx_r1 = \u0275\u0275restoreView(_r1);
          const tab_r3 = ctx_r1.$implicit;
          const $index_r4 = ctx_r1.$index;
          const ctx_r4 = \u0275\u0275nextContext();
          const tabHeader_r6 = \u0275\u0275reference(1);
          return \u0275\u0275resetView(ctx_r4._handleClick(tab_r3, tabHeader_r6, $index_r4));
        })("cdkFocusChange", function MatTabGroup_For_3_Template_div_cdkFocusChange_0_listener($event) {
          const $index_r4 = \u0275\u0275restoreView(_r1).$index;
          const ctx_r4 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r4._tabFocusChanged($event, $index_r4));
        });
        \u0275\u0275element(2, "span", 8)(3, "div", 9);
        \u0275\u0275elementStart(4, "span", 10)(5, "span", 11);
        \u0275\u0275conditionalCreate(6, MatTabGroup_For_3_Conditional_6_Template, 1, 1, null, 12)(7, MatTabGroup_For_3_Conditional_7_Template, 1, 1);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const tab_r3 = ctx.$implicit;
        const $index_r4 = ctx.$index;
        const tabNode_r7 = \u0275\u0275reference(1);
        const ctx_r4 = \u0275\u0275nextContext();
        \u0275\u0275classMap(tab_r3.labelClass);
        \u0275\u0275classProp("mdc-tab--active", ctx_r4.selectedIndex === $index_r4);
        \u0275\u0275property("id", ctx_r4._getTabLabelId(tab_r3, $index_r4))("disabled", tab_r3.disabled)("fitInkBarToContent", ctx_r4.fitInkBarToContent);
        \u0275\u0275attribute("tabIndex", ctx_r4._getTabIndex($index_r4))("aria-posinset", $index_r4 + 1)("aria-setsize", ctx_r4._tabs.length)("aria-controls", ctx_r4._getTabContentId($index_r4))("aria-selected", ctx_r4.selectedIndex === $index_r4)("aria-label", tab_r3.ariaLabel || null)("aria-labelledby", !tab_r3.ariaLabel && tab_r3.ariaLabelledby ? tab_r3.ariaLabelledby : null);
        \u0275\u0275advance(3);
        \u0275\u0275property("matRippleTrigger", tabNode_r7)("matRippleDisabled", tab_r3.disabled || ctx_r4.disableRipple);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(tab_r3.templateLabel ? 6 : 7);
      }
    }
    function MatTabGroup_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
      }
    }
    function MatTabGroup_For_8_Template(rf, ctx) {
      if (rf & 1) {
        const _r8 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "mat-tab-body", 13);
        \u0275\u0275listener("_onCentered", function MatTabGroup_For_8_Template_mat_tab_body__onCentered_0_listener() {
          \u0275\u0275restoreView(_r8);
          const ctx_r4 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r4._removeTabBodyWrapperHeight());
        })("_onCentering", function MatTabGroup_For_8_Template_mat_tab_body__onCentering_0_listener($event) {
          \u0275\u0275restoreView(_r8);
          const ctx_r4 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r4._setTabBodyWrapperHeight($event));
        })("_beforeCentering", function MatTabGroup_For_8_Template_mat_tab_body__beforeCentering_0_listener($event) {
          \u0275\u0275restoreView(_r8);
          const ctx_r4 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r4._bodyCentered($event));
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const tab_r9 = ctx.$implicit;
        const $index_r10 = ctx.$index;
        const ctx_r4 = \u0275\u0275nextContext();
        \u0275\u0275classMap(tab_r9.bodyClass);
        \u0275\u0275property("id", ctx_r4._getTabContentId($index_r10))("content", tab_r9.content)("position", tab_r9.position)("animationDuration", ctx_r4._bodyAnimationDuration)("preserveContent", ctx_r4.preserveContent);
        \u0275\u0275attribute("tabindex", ctx_r4.contentTabIndex != null && ctx_r4.selectedIndex === $index_r10 ? ctx_r4.contentTabIndex : null)("aria-labelledby", ctx_r4._getTabLabelId(tab_r9, $index_r10))("aria-hidden", ctx_r4.selectedIndex !== $index_r10);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabGroup,
      selectors: [["mat-tab-group"]],
      contentQueries: function MatTabGroup_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatTab, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._allTabs = _t);
        }
      },
      viewQuery: function MatTabGroup_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 5)(_c1, 5)(MatTabBody, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabBodyWrapper = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabHeader = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabBodies = _t);
        }
      },
      hostAttrs: [1, "mat-mdc-tab-group"],
      hostVars: 13,
      hostBindings: function MatTabGroup_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("mat-align-tabs", ctx.alignTabs);
          \u0275\u0275classMap("mat-" + (ctx.color || "primary"));
          \u0275\u0275styleProp("--%NS%mat-tab-body-animation-duration", ctx._bodyAnimationDuration)("--%NS%mat-tab-header-animation-duration", ctx._headerAnimationDuration);
          \u0275\u0275classProp("mat-mdc-tab-group-dynamic-height", ctx.dynamicHeight)("mat-mdc-tab-group-inverted-header", ctx.headerPosition === "below")("mat-mdc-tab-group-stretch-tabs", ctx.stretchTabs);
        }
      },
      inputs: {
        color: "color",
        fitInkBarToContent: [2, "fitInkBarToContent", "fitInkBarToContent", booleanAttribute],
        stretchTabs: [2, "mat-stretch-tabs", "stretchTabs", booleanAttribute],
        alignTabs: [0, "mat-align-tabs", "alignTabs"],
        dynamicHeight: [2, "dynamicHeight", "dynamicHeight", booleanAttribute],
        selectedIndex: [2, "selectedIndex", "selectedIndex", numberAttribute],
        headerPosition: "headerPosition",
        animationDuration: "animationDuration",
        contentTabIndex: [2, "contentTabIndex", "contentTabIndex", numberAttribute],
        disablePagination: [2, "disablePagination", "disablePagination", booleanAttribute],
        disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
        preserveContent: [2, "preserveContent", "preserveContent", booleanAttribute],
        backgroundColor: "backgroundColor",
        ariaLabel: [0, "aria-label", "ariaLabel"],
        ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"]
      },
      outputs: {
        selectedIndexChange: "selectedIndexChange",
        focusChange: "focusChange",
        animationDone: "animationDone",
        selectedTabChange: "selectedTabChange"
      },
      exportAs: ["matTabGroup"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: MAT_TAB_GROUP,
        useExisting: _MatTabGroup
      }])],
      ngContentSelectors: _c2,
      decls: 9,
      vars: 8,
      consts: [["tabHeader", ""], ["tabBodyWrapper", ""], ["tabNode", ""], [3, "indexFocused", "selectFocusedIndex", "selectedIndex", "disableRipple", "disablePagination", "aria-label", "aria-labelledby"], ["role", "tab", "matTabLabelWrapper", "", "cdkMonitorElementFocus", "", 1, "mdc-tab", "mat-mdc-tab", "mat-focus-indicator", 3, "id", "mdc-tab--active", "class", "disabled", "fitInkBarToContent"], [1, "mat-mdc-tab-body-wrapper"], ["role", "tabpanel", 3, "id", "class", "content", "position", "animationDuration", "preserveContent"], ["role", "tab", "matTabLabelWrapper", "", "cdkMonitorElementFocus", "", 1, "mdc-tab", "mat-mdc-tab", "mat-focus-indicator", 3, "click", "cdkFocusChange", "id", "disabled", "fitInkBarToContent"], [1, "mdc-tab__ripple"], ["mat-ripple", "", 1, "mat-mdc-tab-ripple", 3, "matRippleTrigger", "matRippleDisabled"], [1, "mdc-tab__content"], [1, "mdc-tab__text-label"], [3, "cdkPortalOutlet"], ["role", "tabpanel", 3, "_onCentered", "_onCentering", "_beforeCentering", "id", "content", "position", "animationDuration", "preserveContent"]],
      template: function MatTabGroup_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275elementStart(0, "mat-tab-header", 3, 0);
          \u0275\u0275listener("indexFocused", function MatTabGroup_Template_mat_tab_header_indexFocused_0_listener($event) {
            return ctx._focusChanged($event);
          })("selectFocusedIndex", function MatTabGroup_Template_mat_tab_header_selectFocusedIndex_0_listener($event) {
            return ctx.selectedIndex = $event;
          });
          \u0275\u0275repeaterCreate(2, MatTabGroup_For_3_Template, 8, 17, "div", 4, \u0275\u0275repeaterTrackByIdentity);
          \u0275\u0275elementEnd();
          \u0275\u0275conditionalCreate(4, MatTabGroup_Conditional_4_Template, 1, 0);
          \u0275\u0275elementStart(5, "div", 5, 1);
          \u0275\u0275repeaterCreate(7, MatTabGroup_For_8_Template, 1, 10, "mat-tab-body", 6, \u0275\u0275repeaterTrackByIdentity);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275property("selectedIndex", ctx.selectedIndex || 0)("disableRipple", ctx.disableRipple)("disablePagination", ctx.disablePagination);
          \u0275\u0275ariaProperty("aria-label", ctx.ariaLabel)("aria-labelledby", ctx.ariaLabelledby);
          \u0275\u0275advance(2);
          \u0275\u0275repeater(ctx._tabs);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx._isServer ? 4 : -1);
          \u0275\u0275advance();
          \u0275\u0275classProp("_mat-animation-noopable", ctx._bodyAnimationsDisabled());
          \u0275\u0275advance(2);
          \u0275\u0275repeater(ctx._tabs);
        }
      },
      dependencies: [MatTabHeader, MatTabLabelWrapper, CdkMonitorFocus, MatRipple, CdkPortalOutlet, MatTabBody],
      styles: ['.mdc-tab {\n  min-width: 90px;\n  padding: 0 24px;\n  display: flex;\n  flex: 1 0 auto;\n  justify-content: center;\n  box-sizing: border-box;\n  border: none;\n  outline: none;\n  text-align: center;\n  white-space: nowrap;\n  cursor: pointer;\n  z-index: 1;\n  touch-action: manipulation;\n}\n\n.mdc-tab__content {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: inherit;\n  pointer-events: none;\n}\n\n.mdc-tab__text-label {\n  transition: 150ms color linear;\n  display: inline-block;\n  line-height: 1;\n  z-index: 2;\n}\n\n.mdc-tab--active .mdc-tab__text-label {\n  transition-delay: 100ms;\n}\n\n._mat-animation-noopable .mdc-tab__text-label {\n  transition: none;\n}\n\n.mdc-tab-indicator {\n  display: flex;\n  position: absolute;\n  top: 0;\n  left: 0;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.mdc-tab-indicator__content {\n  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);\n  transform-origin: left;\n  opacity: 0;\n}\n\n.mdc-tab-indicator__content--underline {\n  align-self: flex-end;\n  box-sizing: border-box;\n  width: 100%;\n  border-top-style: solid;\n}\n\n.mdc-tab-indicator--active .mdc-tab-indicator__content {\n  opacity: 1;\n}\n\n._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {\n  transition: none;\n}\n\n.mat-mdc-tab-ripple.mat-mdc-tab-ripple {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n  pointer-events: none;\n}\n\n.mat-mdc-tab {\n  -webkit-tap-highlight-color: transparent;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-decoration: none;\n  background: none;\n  height: var(--%NS%mat-tab-container-height, 48px);\n  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));\n  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));\n  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));\n  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));\n  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));\n}\n.mat-mdc-tab.mdc-tab {\n  flex-grow: 0;\n}\n.mat-mdc-tab .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));\n  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);\n  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);\n}\n.mat-mdc-tab:hover .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab:focus .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,\n.mat-mdc-tab.mdc-tab--active .mat-ripple-element {\n  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));\n}\n.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));\n}\n.mat-mdc-tab.mat-mdc-tab-disabled {\n  opacity: 0.4;\n  pointer-events: none;\n}\n.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {\n  pointer-events: none;\n}\n.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,\n.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {\n  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));\n}\n.mat-mdc-tab .mdc-tab__ripple::before {\n  content: "";\n  display: block;\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  opacity: 0;\n  pointer-events: none;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));\n  display: inline-flex;\n  align-items: center;\n}\n.mat-mdc-tab .mdc-tab__content {\n  position: relative;\n  pointer-events: auto;\n}\n.mat-mdc-tab:hover .mdc-tab__ripple::before {\n  opacity: 0.04;\n}\n.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {\n  opacity: 0.12;\n}\n.mat-mdc-tab .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {\n  flex-grow: 1;\n}\n\n.mat-mdc-tab-group {\n  display: flex;\n  flex-direction: column;\n  max-width: 100%;\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {\n  background-color: var(--%NS%mat-tab-background-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {\n  background-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {\n  flex-direction: column-reverse;\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {\n  align-self: flex-start;\n}\n\n.mat-mdc-tab-body-wrapper {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-mdc-tab-body-wrapper._mat-animation-noopable {\n  transition: none !important;\n  animation: none !important;\n}\n'],
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabGroup, [{
    type: Component,
    args: [{
      selector: "mat-tab-group",
      exportAs: "matTabGroup",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.Eager,
      providers: [{
        provide: MAT_TAB_GROUP,
        useExisting: MatTabGroup
      }],
      host: {
        "class": "mat-mdc-tab-group",
        "[class]": '"mat-" + (color || "primary")',
        "[class.mat-mdc-tab-group-dynamic-height]": "dynamicHeight",
        "[class.mat-mdc-tab-group-inverted-header]": 'headerPosition === "below"',
        "[class.mat-mdc-tab-group-stretch-tabs]": "stretchTabs",
        "[attr.mat-align-tabs]": "alignTabs",
        "[style.--mat-tab-body-animation-duration]": "_bodyAnimationDuration",
        "[style.--mat-tab-header-animation-duration]": "_headerAnimationDuration"
      },
      imports: [MatTabHeader, MatTabLabelWrapper, CdkMonitorFocus, MatRipple, CdkPortalOutlet, MatTabBody],
      template: '<mat-tab-header #tabHeader\n                [selectedIndex]="selectedIndex || 0"\n                [disableRipple]="disableRipple"\n                [disablePagination]="disablePagination"\n                [aria-label]="ariaLabel"\n                [aria-labelledby]="ariaLabelledby"\n                (indexFocused)="_focusChanged($event)"\n                (selectFocusedIndex)="selectedIndex = $event">\n\n  @for (tab of _tabs; track tab) {\n    <div class="mdc-tab mat-mdc-tab mat-focus-indicator"\n        #tabNode\n        role="tab"\n        matTabLabelWrapper\n        cdkMonitorElementFocus\n        [id]="_getTabLabelId(tab, $index)"\n        [attr.tabIndex]="_getTabIndex($index)"\n        [attr.aria-posinset]="$index + 1"\n        [attr.aria-setsize]="_tabs.length"\n        [attr.aria-controls]="_getTabContentId($index)"\n        [attr.aria-selected]="selectedIndex === $index"\n        [attr.aria-label]="tab.ariaLabel || null"\n        [attr.aria-labelledby]="(!tab.ariaLabel && tab.ariaLabelledby) ? tab.ariaLabelledby : null"\n        [class.mdc-tab--active]="selectedIndex === $index"\n        [class]="tab.labelClass"\n        [disabled]="tab.disabled"\n        [fitInkBarToContent]="fitInkBarToContent"\n        (click)="_handleClick(tab, tabHeader, $index)"\n        (cdkFocusChange)="_tabFocusChanged($event, $index)">\n      <span class="mdc-tab__ripple"></span>\n\n      <!-- Needs to be a separate element, because we can\'t put\n          `overflow: hidden` on tab due to the ink bar. -->\n      <div\n        class="mat-mdc-tab-ripple"\n        mat-ripple\n        [matRippleTrigger]="tabNode"\n        [matRippleDisabled]="tab.disabled || disableRipple"></div>\n\n      <span class="mdc-tab__content">\n        <span class="mdc-tab__text-label">\n          <!--\n            If there is a label template, use it, otherwise fall back to the text label.\n            Note that we don\'t have indentation around the text label, because it adds\n            whitespace around the text which breaks some internal tests.\n          -->\n          @if (tab.templateLabel) {\n            <ng-template [cdkPortalOutlet]="tab.templateLabel"></ng-template>\n          } @else {{{tab.textLabel}}}\n        </span>\n      </span>\n    </div>\n  }\n</mat-tab-header>\n\n<!--\n  We need to project the content somewhere to avoid hydration errors. Some observations:\n  1. This is only necessary on the server.\n  2. We get a hydration error if there aren\'t any nodes after the `ng-content`.\n  3. We get a hydration error if `ng-content` is wrapped in another element.\n-->\n@if (_isServer) {\n  <ng-content/>\n}\n\n<div\n  class="mat-mdc-tab-body-wrapper"\n  [class._mat-animation-noopable]="_bodyAnimationsDisabled()"\n  #tabBodyWrapper>\n  @for (tab of _tabs; track tab;) {\n    <mat-tab-body role="tabpanel"\n                 [id]="_getTabContentId($index)"\n                 [attr.tabindex]="(contentTabIndex != null && selectedIndex === $index) ? contentTabIndex : null"\n                 [attr.aria-labelledby]="_getTabLabelId(tab, $index)"\n                 [attr.aria-hidden]="selectedIndex !== $index"\n                 [class]="tab.bodyClass"\n                 [content]="tab.content!"\n                 [position]="tab.position!"\n                 [animationDuration]="_bodyAnimationDuration"\n                 [preserveContent]="preserveContent"\n                 (_onCentered)="_removeTabBodyWrapperHeight()"\n                 (_onCentering)="_setTabBodyWrapperHeight($event)"\n                 (_beforeCentering)="_bodyCentered($event)"/>\n  }\n</div>\n',
      styles: ['.mdc-tab {\n  min-width: 90px;\n  padding: 0 24px;\n  display: flex;\n  flex: 1 0 auto;\n  justify-content: center;\n  box-sizing: border-box;\n  border: none;\n  outline: none;\n  text-align: center;\n  white-space: nowrap;\n  cursor: pointer;\n  z-index: 1;\n  touch-action: manipulation;\n}\n\n.mdc-tab__content {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: inherit;\n  pointer-events: none;\n}\n\n.mdc-tab__text-label {\n  transition: 150ms color linear;\n  display: inline-block;\n  line-height: 1;\n  z-index: 2;\n}\n\n.mdc-tab--active .mdc-tab__text-label {\n  transition-delay: 100ms;\n}\n\n._mat-animation-noopable .mdc-tab__text-label {\n  transition: none;\n}\n\n.mdc-tab-indicator {\n  display: flex;\n  position: absolute;\n  top: 0;\n  left: 0;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.mdc-tab-indicator__content {\n  transition: var(--mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);\n  transform-origin: left;\n  opacity: 0;\n}\n\n.mdc-tab-indicator__content--underline {\n  align-self: flex-end;\n  box-sizing: border-box;\n  width: 100%;\n  border-top-style: solid;\n}\n\n.mdc-tab-indicator--active .mdc-tab-indicator__content {\n  opacity: 1;\n}\n\n._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {\n  transition: none;\n}\n\n.mat-mdc-tab-ripple.mat-mdc-tab-ripple {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n  pointer-events: none;\n}\n\n.mat-mdc-tab {\n  -webkit-tap-highlight-color: transparent;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-decoration: none;\n  background: none;\n  height: var(--mat-tab-container-height, 48px);\n  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));\n  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));\n  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));\n  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));\n  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));\n}\n.mat-mdc-tab.mdc-tab {\n  flex-grow: 0;\n}\n.mat-mdc-tab .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));\n  border-top-width: var(--mat-tab-active-indicator-height, 2px);\n  border-radius: var(--mat-tab-active-indicator-shape, 0);\n}\n.mat-mdc-tab:hover .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab:focus .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {\n  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,\n.mat-mdc-tab.mdc-tab--active .mat-ripple-element {\n  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label {\n  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));\n}\n.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label {\n  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));\n}\n.mat-mdc-tab.mat-mdc-tab-disabled {\n  opacity: 0.4;\n  pointer-events: none;\n}\n.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {\n  pointer-events: none;\n}\n.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,\n.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {\n  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));\n}\n.mat-mdc-tab .mdc-tab__ripple::before {\n  content: "";\n  display: block;\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  opacity: 0;\n  pointer-events: none;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));\n  display: inline-flex;\n  align-items: center;\n}\n.mat-mdc-tab .mdc-tab__content {\n  position: relative;\n  pointer-events: auto;\n}\n.mat-mdc-tab:hover .mdc-tab__ripple::before {\n  opacity: 0.04;\n}\n.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {\n  opacity: 0.12;\n}\n.mat-mdc-tab .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {\n  flex-grow: 1;\n}\n\n.mat-mdc-tab-group {\n  display: flex;\n  flex-direction: column;\n  max-width: 100%;\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {\n  background-color: var(--mat-tab-background-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {\n  color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {\n  color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {\n  background-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {\n  color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {\n  flex-direction: column-reverse;\n}\n.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {\n  align-self: flex-start;\n}\n\n.mat-mdc-tab-body-wrapper {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n.mat-mdc-tab-body-wrapper._mat-animation-noopable {\n  transition: none !important;\n  animation: none !important;\n}\n']
    }]
  }], () => [], {
    _allTabs: [{
      type: ContentChildren,
      args: [MatTab, {
        descendants: true
      }]
    }],
    _tabBodies: [{
      type: ViewChildren,
      args: [MatTabBody]
    }],
    _tabBodyWrapper: [{
      type: ViewChild,
      args: ["tabBodyWrapper"]
    }],
    _tabHeader: [{
      type: ViewChild,
      args: ["tabHeader"]
    }],
    color: [{
      type: Input
    }],
    fitInkBarToContent: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    stretchTabs: [{
      type: Input,
      args: [{
        alias: "mat-stretch-tabs",
        transform: booleanAttribute
      }]
    }],
    alignTabs: [{
      type: Input,
      args: [{
        alias: "mat-align-tabs"
      }]
    }],
    dynamicHeight: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    selectedIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    headerPosition: [{
      type: Input
    }],
    animationDuration: [{
      type: Input
    }],
    contentTabIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    disablePagination: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    preserveContent: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    backgroundColor: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    selectedIndexChange: [{
      type: Output
    }],
    focusChange: [{
      type: Output
    }],
    animationDone: [{
      type: Output
    }],
    selectedTabChange: [{
      type: Output
    }]
  });
})();
var MatTabChangeEvent = class {
  index;
  tab;
};
var MatTabNav = class _MatTabNav extends MatPaginatedTabHeader {
  _focusedItem = signal(null, ...ngDevMode ? [{
    debugName: "_focusedItem"
  }] : []);
  get fitInkBarToContent() {
    return this._fitInkBarToContent.value;
  }
  set fitInkBarToContent(value) {
    this._fitInkBarToContent.next(value);
    this._changeDetectorRef.markForCheck();
  }
  _fitInkBarToContent = new BehaviorSubject(false);
  stretchTabs = true;
  animationDuration = "";
  _items;
  get backgroundColor() {
    return this._backgroundColor;
  }
  set backgroundColor(value) {
    const classList = this._elementRef.nativeElement.classList;
    classList.remove("mat-tabs-with-background", `mat-background-${this.backgroundColor}`);
    if (value) {
      classList.add("mat-tabs-with-background", `mat-background-${value}`);
    }
    this._backgroundColor = value;
  }
  _backgroundColor;
  get disableRipple() {
    return this._disableRipple();
  }
  set disableRipple(value) {
    this._disableRipple.set(value);
  }
  _disableRipple = signal(false, ...ngDevMode ? [{
    debugName: "_disableRipple"
  }] : []);
  color = "primary";
  tabPanel;
  _tabListContainer;
  _tabList;
  _tabListInner;
  _nextPaginator;
  _previousPaginator;
  _inkBar;
  constructor() {
    const defaultConfig = inject(MAT_TABS_CONFIG, {
      optional: true
    });
    super();
    this.disablePagination = defaultConfig && defaultConfig.disablePagination != null ? defaultConfig.disablePagination : false;
    this.fitInkBarToContent = defaultConfig && defaultConfig.fitInkBarToContent != null ? defaultConfig.fitInkBarToContent : false;
    this.stretchTabs = defaultConfig && defaultConfig.stretchTabs != null ? defaultConfig.stretchTabs : true;
  }
  _itemSelected() {
  }
  ngAfterContentInit() {
    this._inkBar = new MatInkBar(this._items);
    this._items.changes.pipe(startWith(null), takeUntil(this._destroyed)).subscribe(() => this.updateActiveLink());
    super.ngAfterContentInit();
    this._keyManager.change.pipe(startWith(null), takeUntil(this._destroyed)).subscribe(() => this._focusedItem.set(this._keyManager?.activeItem || null));
  }
  ngAfterViewInit() {
    if (!this.tabPanel && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new Error("A mat-tab-nav-panel must be specified via [tabPanel].");
    }
    super.ngAfterViewInit();
  }
  updateActiveLink() {
    if (!this._items) {
      return;
    }
    const items = this._items.toArray();
    for (let i = 0; i < items.length; i++) {
      if (items[i].active) {
        this.selectedIndex = i;
        if (this.tabPanel) {
          this.tabPanel._activeTabId = items[i].id;
        }
        this._focusedItem.set(items[i]);
        this._changeDetectorRef.markForCheck();
        return;
      }
    }
    this.selectedIndex = -1;
  }
  _getRole() {
    return this.tabPanel ? "tablist" : this._elementRef.nativeElement.getAttribute("role");
  }
  _hasFocus(link) {
    return this._keyManager?.activeItem === link;
  }
  static \u0275fac = function MatTabNav_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabNav)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["tabListContainer"];
    const _c1 = ["tabList"];
    const _c2 = ["tabListInner"];
    const _c3 = ["nextPaginator"];
    const _c4 = ["previousPaginator"];
    const _c5 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabNav,
      selectors: [["", "mat-tab-nav-bar", ""]],
      contentQueries: function MatTabNav_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, MatTabLink, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._items = _t);
        }
      },
      viewQuery: function MatTabNav_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 5)(_c4, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabListContainer = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabList = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._tabListInner = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._nextPaginator = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._previousPaginator = _t.first);
        }
      },
      hostAttrs: [1, "mat-mdc-tab-nav-bar", "mat-mdc-tab-header"],
      hostVars: 17,
      hostBindings: function MatTabNav_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("role", ctx._getRole());
          \u0275\u0275styleProp("--%NS%mat-tab-header-animation-duration", ctx.animationDuration);
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-controls-enabled", ctx._showPaginationControls)("mat-mdc-tab-header-rtl", ctx._getLayoutDirection() == "rtl")("mat-mdc-tab-nav-bar-stretch-tabs", ctx.stretchTabs)("mat-primary", ctx.color !== "warn" && ctx.color !== "accent")("mat-accent", ctx.color === "accent")("mat-warn", ctx.color === "warn")("_mat-animation-noopable", ctx._animationsDisabled);
        }
      },
      inputs: {
        fitInkBarToContent: [2, "fitInkBarToContent", "fitInkBarToContent", booleanAttribute],
        stretchTabs: [2, "mat-stretch-tabs", "stretchTabs", booleanAttribute],
        animationDuration: [2, "animationDuration", "animationDuration", normalizeDuration],
        backgroundColor: "backgroundColor",
        disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
        color: "color",
        tabPanel: "tabPanel"
      },
      exportAs: ["matTabNavBar", "matTabNav"],
      features: [\u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c5,
      decls: 13,
      vars: 6,
      consts: [["previousPaginator", ""], ["tabListContainer", ""], ["tabList", ""], ["tabListInner", ""], ["nextPaginator", ""], ["mat-ripple", "", 1, "mat-mdc-tab-header-pagination", "mat-mdc-tab-header-pagination-before", 3, "click", "mousedown", "touchend", "matRippleDisabled"], [1, "mat-mdc-tab-header-pagination-chevron"], [1, "mat-mdc-tab-link-container", 3, "keydown"], [1, "mat-mdc-tab-list", 3, "cdkObserveContent"], [1, "mat-mdc-tab-links"], ["mat-ripple", "", 1, "mat-mdc-tab-header-pagination", "mat-mdc-tab-header-pagination-after", 3, "mousedown", "click", "touchend", "matRippleDisabled"]],
      template: function MatTabNav_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275elementStart(0, "div", 5, 0);
          \u0275\u0275listener("click", function MatTabNav_Template_div_click_0_listener() {
            return ctx._handlePaginatorClick("before");
          })("mousedown", function MatTabNav_Template_div_mousedown_0_listener($event) {
            return ctx._handlePaginatorPress("before", $event);
          })("touchend", function MatTabNav_Template_div_touchend_0_listener() {
            return ctx._stopInterval();
          });
          \u0275\u0275element(2, "div", 6);
          \u0275\u0275elementEnd();
          \u0275\u0275elementStart(3, "div", 7, 1);
          \u0275\u0275listener("keydown", function MatTabNav_Template_div_keydown_3_listener($event) {
            return ctx._handleKeydown($event);
          });
          \u0275\u0275elementStart(5, "div", 8, 2);
          \u0275\u0275listener("cdkObserveContent", function MatTabNav_Template_div_cdkObserveContent_5_listener() {
            return ctx._onContentChanges();
          });
          \u0275\u0275elementStart(7, "div", 9, 3);
          \u0275\u0275projection(9);
          \u0275\u0275elementEnd()()();
          \u0275\u0275elementStart(10, "div", 10, 4);
          \u0275\u0275listener("mousedown", function MatTabNav_Template_div_mousedown_10_listener($event) {
            return ctx._handlePaginatorPress("after", $event);
          })("click", function MatTabNav_Template_div_click_10_listener() {
            return ctx._handlePaginatorClick("after");
          })("touchend", function MatTabNav_Template_div_touchend_10_listener() {
            return ctx._stopInterval();
          });
          \u0275\u0275element(12, "div", 6);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-disabled", ctx._disableScrollBefore);
          \u0275\u0275property("matRippleDisabled", ctx._disableScrollBefore || ctx.disableRipple);
          \u0275\u0275advance(10);
          \u0275\u0275classProp("mat-mdc-tab-header-pagination-disabled", ctx._disableScrollAfter);
          \u0275\u0275property("matRippleDisabled", ctx._disableScrollAfter || ctx.disableRipple);
        }
      },
      dependencies: [MatRipple, CdkObserveContent],
      styles: [".mdc-tab {\n  min-width: 90px;\n  padding: 0 24px;\n  display: flex;\n  flex: 1 0 auto;\n  justify-content: center;\n  box-sizing: border-box;\n  border: none;\n  outline: none;\n  text-align: center;\n  white-space: nowrap;\n  cursor: pointer;\n  z-index: 1;\n  touch-action: manipulation;\n}\n\n.mdc-tab__content {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: inherit;\n  pointer-events: none;\n}\n\n.mdc-tab__text-label {\n  transition: 150ms color linear;\n  display: inline-block;\n  line-height: 1;\n  z-index: 2;\n}\n\n.mdc-tab--active .mdc-tab__text-label {\n  transition-delay: 100ms;\n}\n\n._mat-animation-noopable .mdc-tab__text-label {\n  transition: none;\n}\n\n.mdc-tab-indicator {\n  display: flex;\n  position: absolute;\n  top: 0;\n  left: 0;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.mdc-tab-indicator__content {\n  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);\n  transform-origin: left;\n  opacity: 0;\n}\n\n.mdc-tab-indicator__content--underline {\n  align-self: flex-end;\n  box-sizing: border-box;\n  width: 100%;\n  border-top-style: solid;\n}\n\n.mdc-tab-indicator--active .mdc-tab-indicator__content {\n  opacity: 1;\n}\n\n._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {\n  transition: none;\n}\n\n.mat-mdc-tab-ripple.mat-mdc-tab-ripple {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n  pointer-events: none;\n}\n\n.mat-mdc-tab-header {\n  display: flex;\n  overflow: hidden;\n  position: relative;\n  flex-shrink: 0;\n}\n\n.mdc-tab-indicator .mdc-tab-indicator__content {\n  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);\n}\n\n.mat-mdc-tab-header-pagination {\n  -webkit-user-select: none;\n  user-select: none;\n  position: relative;\n  display: none;\n  justify-content: center;\n  align-items: center;\n  min-width: 32px;\n  cursor: pointer;\n  z-index: 2;\n  -webkit-tap-highlight-color: transparent;\n  touch-action: none;\n  box-sizing: content-box;\n  outline: 0;\n}\n.mat-mdc-tab-header-pagination::-moz-focus-inner {\n  border: 0;\n}\n.mat-mdc-tab-header-pagination .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {\n  display: flex;\n}\n\n.mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {\n  padding-left: 4px;\n}\n.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(-135deg);\n}\n\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-pagination-after {\n  padding-right: 4px;\n}\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(45deg);\n}\n\n.mat-mdc-tab-header-pagination-chevron {\n  border-style: solid;\n  border-width: 2px 2px 0 0;\n  height: 8px;\n  width: 8px;\n  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));\n}\n\n.mat-mdc-tab-header-pagination-disabled {\n  box-shadow: none;\n  cursor: default;\n  pointer-events: none;\n}\n.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {\n  opacity: 0.4;\n}\n\n.mat-mdc-tab-list {\n  flex-grow: 1;\n  position: relative;\n  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n._mat-animation-noopable .mat-mdc-tab-list {\n  transition: none;\n}\n\n.mat-mdc-tab-links {\n  display: flex;\n  flex: 1 0 auto;\n}\n[mat-align-tabs=center] > .mat-mdc-tab-link-container .mat-mdc-tab-links {\n  justify-content: center;\n}\n[mat-align-tabs=end] > .mat-mdc-tab-link-container .mat-mdc-tab-links {\n  justify-content: flex-end;\n}\n.cdk-drop-list .mat-mdc-tab-links, .mat-mdc-tab-links.cdk-drop-list {\n  min-height: var(--%NS%mat-tab-container-height, 48px);\n}\n\n.mat-mdc-tab-link-container {\n  display: flex;\n  flex-grow: 1;\n  overflow: hidden;\n  z-index: 1;\n  border-bottom-style: solid;\n  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);\n  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));\n}\n\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination {\n  background-color: var(--%NS%mat-tab-background-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mat-mdc-tab-link .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-focus-indicator::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {\n  border-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mdc-tab__ripple::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {\n  background-color: var(--%NS%mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {\n  color: var(--%NS%mat-tab-foreground-color);\n}\n"],
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabNav, [{
    type: Component,
    args: [{
      selector: "[mat-tab-nav-bar]",
      exportAs: "matTabNavBar, matTabNav",
      host: {
        "[attr.role]": "_getRole()",
        "class": "mat-mdc-tab-nav-bar mat-mdc-tab-header",
        "[class.mat-mdc-tab-header-pagination-controls-enabled]": "_showPaginationControls",
        "[class.mat-mdc-tab-header-rtl]": "_getLayoutDirection() == 'rtl'",
        "[class.mat-mdc-tab-nav-bar-stretch-tabs]": "stretchTabs",
        "[class.mat-primary]": 'color !== "warn" && color !== "accent"',
        "[class.mat-accent]": 'color === "accent"',
        "[class.mat-warn]": 'color === "warn"',
        "[class._mat-animation-noopable]": "_animationsDisabled",
        "[style.--mat-tab-header-animation-duration]": "animationDuration"
      },
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.Eager,
      imports: [MatRipple, CdkObserveContent],
      template: `<!--
 Note that this intentionally uses a \`div\` instead of a \`button\`, because it's not part of
 the regular tabs flow and is only here to support mouse users. It should also not be focusable.
-->
<div class="mat-mdc-tab-header-pagination mat-mdc-tab-header-pagination-before"
     #previousPaginator
     mat-ripple
     [matRippleDisabled]="_disableScrollBefore || disableRipple"
     [class.mat-mdc-tab-header-pagination-disabled]="_disableScrollBefore"
     (click)="_handlePaginatorClick('before')"
     (mousedown)="_handlePaginatorPress('before', $event)"
     (touchend)="_stopInterval()">
  <div class="mat-mdc-tab-header-pagination-chevron"></div>
</div>

<div class="mat-mdc-tab-link-container" #tabListContainer (keydown)="_handleKeydown($event)">
  <div class="mat-mdc-tab-list" #tabList (cdkObserveContent)="_onContentChanges()">
    <div class="mat-mdc-tab-links" #tabListInner>
      <ng-content></ng-content>
    </div>
  </div>
</div>

<div class="mat-mdc-tab-header-pagination mat-mdc-tab-header-pagination-after"
     #nextPaginator
     mat-ripple
     [matRippleDisabled]="_disableScrollAfter || disableRipple"
     [class.mat-mdc-tab-header-pagination-disabled]="_disableScrollAfter"
     (mousedown)="_handlePaginatorPress('after', $event)"
     (click)="_handlePaginatorClick('after')"
     (touchend)="_stopInterval()">
  <div class="mat-mdc-tab-header-pagination-chevron"></div>
</div>
`,
      styles: [".mdc-tab {\n  min-width: 90px;\n  padding: 0 24px;\n  display: flex;\n  flex: 1 0 auto;\n  justify-content: center;\n  box-sizing: border-box;\n  border: none;\n  outline: none;\n  text-align: center;\n  white-space: nowrap;\n  cursor: pointer;\n  z-index: 1;\n  touch-action: manipulation;\n}\n\n.mdc-tab__content {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: inherit;\n  pointer-events: none;\n}\n\n.mdc-tab__text-label {\n  transition: 150ms color linear;\n  display: inline-block;\n  line-height: 1;\n  z-index: 2;\n}\n\n.mdc-tab--active .mdc-tab__text-label {\n  transition-delay: 100ms;\n}\n\n._mat-animation-noopable .mdc-tab__text-label {\n  transition: none;\n}\n\n.mdc-tab-indicator {\n  display: flex;\n  position: absolute;\n  top: 0;\n  left: 0;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.mdc-tab-indicator__content {\n  transition: var(--mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);\n  transform-origin: left;\n  opacity: 0;\n}\n\n.mdc-tab-indicator__content--underline {\n  align-self: flex-end;\n  box-sizing: border-box;\n  width: 100%;\n  border-top-style: solid;\n}\n\n.mdc-tab-indicator--active .mdc-tab-indicator__content {\n  opacity: 1;\n}\n\n._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {\n  transition: none;\n}\n\n.mat-mdc-tab-ripple.mat-mdc-tab-ripple {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n  pointer-events: none;\n}\n\n.mat-mdc-tab-header {\n  display: flex;\n  overflow: hidden;\n  position: relative;\n  flex-shrink: 0;\n}\n\n.mdc-tab-indicator .mdc-tab-indicator__content {\n  transition-duration: var(--mat-tab-header-animation-duration, 250ms);\n}\n\n.mat-mdc-tab-header-pagination {\n  -webkit-user-select: none;\n  user-select: none;\n  position: relative;\n  display: none;\n  justify-content: center;\n  align-items: center;\n  min-width: 32px;\n  cursor: pointer;\n  z-index: 2;\n  -webkit-tap-highlight-color: transparent;\n  touch-action: none;\n  box-sizing: content-box;\n  outline: 0;\n}\n.mat-mdc-tab-header-pagination::-moz-focus-inner {\n  border: 0;\n}\n.mat-mdc-tab-header-pagination .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {\n  display: flex;\n}\n\n.mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {\n  padding-left: 4px;\n}\n.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(-135deg);\n}\n\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,\n.mat-mdc-tab-header-pagination-after {\n  padding-right: 4px;\n}\n.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {\n  transform: rotate(45deg);\n}\n\n.mat-mdc-tab-header-pagination-chevron {\n  border-style: solid;\n  border-width: 2px 2px 0 0;\n  height: 8px;\n  width: 8px;\n  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));\n}\n\n.mat-mdc-tab-header-pagination-disabled {\n  box-shadow: none;\n  cursor: default;\n  pointer-events: none;\n}\n.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {\n  opacity: 0.4;\n}\n\n.mat-mdc-tab-list {\n  flex-grow: 1;\n  position: relative;\n  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);\n}\n._mat-animation-noopable .mat-mdc-tab-list {\n  transition: none;\n}\n\n.mat-mdc-tab-links {\n  display: flex;\n  flex: 1 0 auto;\n}\n[mat-align-tabs=center] > .mat-mdc-tab-link-container .mat-mdc-tab-links {\n  justify-content: center;\n}\n[mat-align-tabs=end] > .mat-mdc-tab-link-container .mat-mdc-tab-links {\n  justify-content: flex-end;\n}\n.cdk-drop-list .mat-mdc-tab-links, .mat-mdc-tab-links.cdk-drop-list {\n  min-height: var(--mat-tab-container-height, 48px);\n}\n\n.mat-mdc-tab-link-container {\n  display: flex;\n  flex-grow: 1;\n  overflow: hidden;\n  z-index: 1;\n  border-bottom-style: solid;\n  border-bottom-width: var(--mat-tab-divider-height, 1px);\n  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));\n}\n\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination {\n  background-color: var(--mat-tab-background-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mat-mdc-tab-link .mdc-tab__text-label {\n  color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab__text-label {\n  color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-focus-indicator::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {\n  border-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mdc-tab__ripple::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {\n  background-color: var(--mat-tab-foreground-color);\n}\n.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {\n  color: var(--mat-tab-foreground-color);\n}\n"]
    }]
  }], () => [], {
    fitInkBarToContent: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    stretchTabs: [{
      type: Input,
      args: [{
        alias: "mat-stretch-tabs",
        transform: booleanAttribute
      }]
    }],
    animationDuration: [{
      type: Input,
      args: [{
        transform: normalizeDuration
      }]
    }],
    _items: [{
      type: ContentChildren,
      args: [forwardRef(() => MatTabLink), {
        descendants: true
      }]
    }],
    backgroundColor: [{
      type: Input
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    color: [{
      type: Input
    }],
    tabPanel: [{
      type: Input
    }],
    _tabListContainer: [{
      type: ViewChild,
      args: ["tabListContainer", {
        static: true
      }]
    }],
    _tabList: [{
      type: ViewChild,
      args: ["tabList", {
        static: true
      }]
    }],
    _tabListInner: [{
      type: ViewChild,
      args: ["tabListInner", {
        static: true
      }]
    }],
    _nextPaginator: [{
      type: ViewChild,
      args: ["nextPaginator"]
    }],
    _previousPaginator: [{
      type: ViewChild,
      args: ["previousPaginator"]
    }]
  });
})();
var MatTabLink = class _MatTabLink extends InkBarItem {
  _tabNavBar = inject(MatTabNav);
  elementRef = inject(ElementRef);
  _focusMonitor = inject(FocusMonitor);
  _destroyed = new Subject();
  _isActive = false;
  _tabIndex = computed(() => this._tabNavBar._focusedItem() === this ? this.tabIndex : -1, ...ngDevMode ? [{
    debugName: "_tabIndex"
  }] : []);
  get active() {
    return this._isActive;
  }
  set active(value) {
    if (value !== this._isActive) {
      this._isActive = value;
      this._tabNavBar.updateActiveLink();
    }
  }
  disabled = false;
  get disableRipple() {
    return this._disableRipple();
  }
  set disableRipple(value) {
    this._disableRipple.set(value);
  }
  _disableRipple = signal(false, ...ngDevMode ? [{
    debugName: "_disableRipple"
  }] : []);
  tabIndex = 0;
  rippleConfig;
  get rippleDisabled() {
    return this.disabled || this.disableRipple || this._tabNavBar.disableRipple || !!this.rippleConfig.disabled;
  }
  id = inject(_IdGenerator).getId("mat-tab-link-");
  constructor() {
    super();
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const globalRippleOptions = inject(MAT_RIPPLE_GLOBAL_OPTIONS, {
      optional: true
    });
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    this.rippleConfig = globalRippleOptions || {};
    this.tabIndex = tabIndex == null ? 0 : parseInt(tabIndex) || 0;
    if (_animationsDisabled()) {
      this.rippleConfig.animation = {
        enterDuration: 0,
        exitDuration: 0
      };
    }
    this._tabNavBar._fitInkBarToContent.pipe(takeUntil(this._destroyed)).subscribe((fitInkBarToContent) => {
      this.fitInkBarToContent = fitInkBarToContent;
    });
  }
  focus() {
    this.elementRef.nativeElement.focus();
  }
  ngAfterViewInit() {
    this._focusMonitor.monitor(this.elementRef);
  }
  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
    super.ngOnDestroy();
    this._focusMonitor.stopMonitoring(this.elementRef);
  }
  _handleFocus() {
    this._tabNavBar.focusIndex = this._tabNavBar._items.toArray().indexOf(this);
  }
  _handleKeydown(event) {
    if (event.keyCode === SPACE || event.keyCode === ENTER) {
      if (this.disabled) {
        event.preventDefault();
      } else if (this._tabNavBar.tabPanel) {
        if (event.keyCode === SPACE) {
          event.preventDefault();
        }
        this.elementRef.nativeElement.click();
      }
    }
  }
  _getAriaControls() {
    return this._tabNavBar.tabPanel ? this._tabNavBar.tabPanel?.id : this.elementRef.nativeElement.getAttribute("aria-controls");
  }
  _getAriaSelected() {
    if (this._tabNavBar.tabPanel) {
      return this.active ? "true" : "false";
    } else {
      return this.elementRef.nativeElement.getAttribute("aria-selected");
    }
  }
  _getAriaCurrent() {
    return this.active && !this._tabNavBar.tabPanel ? "page" : null;
  }
  _getRole() {
    return this._tabNavBar.tabPanel ? "tab" : this.elementRef.nativeElement.getAttribute("role");
  }
  static \u0275fac = function MatTabLink_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabLink)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabLink,
      selectors: [["", "mat-tab-link", ""], ["", "matTabLink", ""]],
      hostAttrs: [1, "mdc-tab", "mat-mdc-tab-link", "mat-focus-indicator"],
      hostVars: 11,
      hostBindings: function MatTabLink_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("focus", function MatTabLink_focus_HostBindingHandler() {
            return ctx._handleFocus();
          })("keydown", function MatTabLink_keydown_HostBindingHandler($event) {
            return ctx._handleKeydown($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275attribute("aria-controls", ctx._getAriaControls())("aria-current", ctx._getAriaCurrent())("aria-disabled", ctx.disabled)("aria-selected", ctx._getAriaSelected())("id", ctx.id)("tabIndex", ctx._tabIndex())("role", ctx._getRole());
          \u0275\u0275classProp("mat-mdc-tab-disabled", ctx.disabled)("mdc-tab--active", ctx.active);
        }
      },
      inputs: {
        active: [2, "active", "active", booleanAttribute],
        disabled: [2, "disabled", "disabled", booleanAttribute],
        disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
        tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)],
        id: "id"
      },
      exportAs: ["matTabLink"],
      features: [\u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 5,
      vars: 2,
      consts: [[1, "mdc-tab__ripple"], ["mat-ripple", "", 1, "mat-mdc-tab-ripple", 3, "matRippleTrigger", "matRippleDisabled"], [1, "mdc-tab__content"], [1, "mdc-tab__text-label"]],
      template: function MatTabLink_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275element(0, "span", 0)(1, "div", 1);
          \u0275\u0275elementStart(2, "span", 2)(3, "span", 3);
          \u0275\u0275projection(4);
          \u0275\u0275elementEnd()();
        }
        if (rf & 2) {
          \u0275\u0275advance();
          \u0275\u0275property("matRippleTrigger", ctx.elementRef.nativeElement)("matRippleDisabled", ctx.rippleDisabled);
        }
      },
      dependencies: [MatRipple],
      styles: ['.mat-mdc-tab-link {\n  -webkit-tap-highlight-color: transparent;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-decoration: none;\n  background: none;\n  height: var(--%NS%mat-tab-container-height, 48px);\n  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));\n  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));\n  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));\n  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));\n  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));\n}\n.mat-mdc-tab-link.mdc-tab {\n  flex-grow: 0;\n}\n.mat-mdc-tab-link .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));\n  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);\n  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);\n}\n.mat-mdc-tab-link:hover .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link:focus .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active .mdc-tab__ripple::before,\n.mat-mdc-tab-link.mdc-tab--active .mat-ripple-element {\n  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));\n}\n.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {\n  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled {\n  opacity: 0.4;\n  pointer-events: none;\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__content {\n  pointer-events: none;\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__ripple::before,\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mat-ripple-element {\n  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));\n}\n.mat-mdc-tab-link .mdc-tab__ripple::before {\n  content: "";\n  display: block;\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  opacity: 0;\n  pointer-events: none;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-link .mdc-tab__text-label {\n  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));\n  display: inline-flex;\n  align-items: center;\n}\n.mat-mdc-tab-link .mdc-tab__content {\n  position: relative;\n  pointer-events: auto;\n}\n.mat-mdc-tab-link:hover .mdc-tab__ripple::before {\n  opacity: 0.04;\n}\n.mat-mdc-tab-link.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab-link.cdk-keyboard-focused .mdc-tab__ripple::before {\n  opacity: 0.12;\n}\n.mat-mdc-tab-link .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));\n}\n.mat-mdc-tab-header.mat-mdc-tab-nav-bar-stretch-tabs .mat-mdc-tab-link {\n  flex-grow: 1;\n}\n.mat-mdc-tab-link::before {\n  margin: 5px;\n}\n\n@media (max-width: 599px) {\n  .mat-mdc-tab-link {\n    min-width: 72px;\n  }\n}\n'],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabLink, [{
    type: Component,
    args: [{
      selector: "[mat-tab-link], [matTabLink]",
      exportAs: "matTabLink",
      encapsulation: ViewEncapsulation.None,
      host: {
        "class": "mdc-tab mat-mdc-tab-link mat-focus-indicator",
        "[attr.aria-controls]": "_getAriaControls()",
        "[attr.aria-current]": "_getAriaCurrent()",
        "[attr.aria-disabled]": "disabled",
        "[attr.aria-selected]": "_getAriaSelected()",
        "[attr.id]": "id",
        "[attr.tabIndex]": "_tabIndex()",
        "[attr.role]": "_getRole()",
        "[class.mat-mdc-tab-disabled]": "disabled",
        "[class.mdc-tab--active]": "active",
        "(focus)": "_handleFocus()",
        "(keydown)": "_handleKeydown($event)"
      },
      imports: [MatRipple],
      template: '<span class="mdc-tab__ripple"></span>\n\n<div\n  class="mat-mdc-tab-ripple"\n  mat-ripple\n  [matRippleTrigger]="elementRef.nativeElement"\n  [matRippleDisabled]="rippleDisabled"></div>\n\n<span class="mdc-tab__content">\n  <span class="mdc-tab__text-label">\n    <ng-content></ng-content>\n  </span>\n</span>\n\n',
      styles: ['.mat-mdc-tab-link {\n  -webkit-tap-highlight-color: transparent;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-decoration: none;\n  background: none;\n  height: var(--mat-tab-container-height, 48px);\n  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));\n  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));\n  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));\n  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));\n  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));\n}\n.mat-mdc-tab-link.mdc-tab {\n  flex-grow: 0;\n}\n.mat-mdc-tab-link .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));\n  border-top-width: var(--mat-tab-active-indicator-height, 2px);\n  border-radius: var(--mat-tab-active-indicator-shape, 0);\n}\n.mat-mdc-tab-link:hover .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link:focus .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active .mdc-tab__text-label {\n  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active .mdc-tab__ripple::before,\n.mat-mdc-tab-link.mdc-tab--active .mat-ripple-element {\n  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active:hover .mdc-tab__text-label {\n  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active:hover .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));\n}\n.mat-mdc-tab-link.mdc-tab--active:focus .mdc-tab__text-label {\n  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link.mdc-tab--active:focus .mdc-tab-indicator__content--underline {\n  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled {\n  opacity: 0.4;\n  pointer-events: none;\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__content {\n  pointer-events: none;\n}\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__ripple::before,\n.mat-mdc-tab-link.mat-mdc-tab-disabled .mat-ripple-element {\n  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));\n}\n.mat-mdc-tab-link .mdc-tab__ripple::before {\n  content: "";\n  display: block;\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  opacity: 0;\n  pointer-events: none;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-link .mdc-tab__text-label {\n  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));\n  display: inline-flex;\n  align-items: center;\n}\n.mat-mdc-tab-link .mdc-tab__content {\n  position: relative;\n  pointer-events: auto;\n}\n.mat-mdc-tab-link:hover .mdc-tab__ripple::before {\n  opacity: 0.04;\n}\n.mat-mdc-tab-link.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab-link.cdk-keyboard-focused .mdc-tab__ripple::before {\n  opacity: 0.12;\n}\n.mat-mdc-tab-link .mat-ripple-element {\n  opacity: 0.12;\n  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-tab-header.mat-mdc-tab-nav-bar-stretch-tabs .mat-mdc-tab-link {\n  flex-grow: 1;\n}\n.mat-mdc-tab-link::before {\n  margin: 5px;\n}\n\n@media (max-width: 599px) {\n  .mat-mdc-tab-link {\n    min-width: 72px;\n  }\n}\n']
    }]
  }], () => [], {
    active: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? 0 : numberAttribute(value)
      }]
    }],
    id: [{
      type: Input
    }]
  });
})();
var MatTabNavPanel = class _MatTabNavPanel {
  id = inject(_IdGenerator).getId("mat-tab-nav-panel-");
  _activeTabId;
  static \u0275fac = function MatTabNavPanel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabNavPanel)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatTabNavPanel,
      selectors: [["mat-tab-nav-panel"]],
      hostAttrs: ["role", "tabpanel", 1, "mat-mdc-tab-nav-panel"],
      hostVars: 2,
      hostBindings: function MatTabNavPanel_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("aria-labelledby", ctx._activeTabId)("id", ctx.id);
        }
      },
      inputs: {
        id: "id"
      },
      exportAs: ["matTabNavPanel"],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function MatTabNavPanel_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabNavPanel, [{
    type: Component,
    args: [{
      selector: "mat-tab-nav-panel",
      exportAs: "matTabNavPanel",
      template: "<ng-content></ng-content>",
      host: {
        "[attr.aria-labelledby]": "_activeTabId",
        "[attr.id]": "id",
        "class": "mat-mdc-tab-nav-panel",
        "role": "tabpanel"
      },
      encapsulation: ViewEncapsulation.None
    }]
  }], null, {
    id: [{
      type: Input
    }]
  });
})();
var MatTabsModule = class _MatTabsModule {
  static \u0275fac = function MatTabsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatTabsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatTabsModule,
    imports: [MatTabContent, MatTabLabel, MatTab, MatTabGroup, MatTabNav, MatTabNavPanel, MatTabLink],
    exports: [BidiModule, MatTabContent, MatTabLabel, MatTab, MatTabGroup, MatTabNav, MatTabNavPanel, MatTabLink]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatTabsModule, [{
    type: NgModule,
    args: [{
      imports: [MatTabContent, MatTabLabel, MatTab, MatTabGroup, MatTabNav, MatTabNavPanel, MatTabLink],
      exports: [BidiModule, MatTabContent, MatTabLabel, MatTab, MatTabGroup, MatTabNav, MatTabNavPanel, MatTabLink]
    }]
  }], null, null);
})();

// node_modules/@angular/docs/fesm2022/shared-docs.mjs
/**
 * @license Angular v0.0.0
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var ClickOutside = class _ClickOutside {
  ignoredElementsIds = input([], __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "ignoredElementsIds"
  } : {}), {
    alias: "docsClickOutsideIgnore"
  }));
  clickOutside = output({
    alias: "docsClickOutside"
  });
  document = inject(DOCUMENT);
  elementRef = inject(ElementRef);
  onClick(event) {
    if (!this.elementRef.nativeElement.contains(event.target) && !this.wasClickedOnIgnoredElement(event)) {
      this.clickOutside.emit();
    }
  }
  wasClickedOnIgnoredElement(event) {
    if (this.ignoredElementsIds().length === 0) {
      return false;
    }
    return this.ignoredElementsIds().some((elementId) => {
      const element = this.document.getElementById(elementId);
      const target = event.target;
      const contains = element?.contains(target);
      return contains;
    });
  }
  static \u0275fac = function ClickOutside_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClickOutside)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ClickOutside,
    selectors: [["", "docsClickOutside", ""]],
    hostBindings: function ClickOutside_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function ClickOutside_click_HostBindingHandler($event) {
          return ctx.onClick($event);
        }, \u0275\u0275resolveDocument);
      }
    },
    inputs: {
      ignoredElementsIds: [1, "docsClickOutsideIgnore", "ignoredElementsIds"]
    },
    outputs: {
      clickOutside: "docsClickOutside"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClickOutside, [{
    type: Directive,
    args: [{
      selector: "[docsClickOutside]",
      host: {
        "(document:click)": "onClick($event)"
      }
    }]
  }], null, {
    ignoredElementsIds: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "docsClickOutsideIgnore",
        required: false
      }]
    }],
    clickOutside: [{
      type: Output,
      args: ["docsClickOutside"]
    }]
  });
})();
var setCookieConsent = (state) => {
  try {
    if (window.gtag) {
      const consentOptions = {
        ad_user_data: state,
        ad_personalization: state,
        ad_storage: state,
        analytics_storage: state
      };
      if (state === "denied") {
        window.gtag("consent", "default", __spreadProps(__spreadValues({}, consentOptions), {
          wait_for_update: 500
        }));
      } else if (state === "granted") {
        window.gtag("consent", "update", __spreadValues({}, consentOptions));
      }
    }
  } catch {
    if (state === "denied") {
      console.error("Unable to set default cookie consent.");
    } else if (state === "granted") {
      console.error("Unable to grant cookie consent.");
    }
  }
};
var shouldReduceMotion = () => typeof window !== "undefined" && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches === true;
var isMobile = typeof window !== "undefined" && window.navigator.userAgent.toLowerCase().includes("mobi");
var isApple = typeof window !== "undefined" && (/iPad|iPhone/.test(window.navigator.userAgent) || window.navigator.userAgent.includes("Mac"));
var isIpad = typeof window !== "undefined" && isApple && !!window.navigator.maxTouchPoints && window.navigator.maxTouchPoints > 1;
var isIos = isMobile && isApple || isIpad;
var isFirefox = typeof window !== "undefined" && window.navigator.userAgent.includes("Firefox/");
var DOCS_CONTENT_LOADER = new InjectionToken("DOCS_CONTENT_LOADER");
function contentResolver(contentPath) {
  return () => inject(DOCS_CONTENT_LOADER).getContent(contentPath);
}
var ENVIRONMENT = new InjectionToken("ENVIRONMENT");
var EXAMPLE_VIEWER_CONTENT_LOADER = new InjectionToken("EXAMPLE_VIEWER_CONTENT_LOADER");
var IS_SEARCH_DIALOG_OPEN = new InjectionToken("", {
  factory: () => signal(false)
});
var LOCAL_STORAGE = new InjectionToken("LOCAL_STORAGE", {
  factory: () => getStorage(inject(PLATFORM_ID))
});
var getStorage = (platformId) => {
  return isPlatformBrowser(platformId) ? new LocalStorage() : null;
};
var LocalStorage = class {
  get length() {
    try {
      return localStorage.length;
    } catch {
      return 0;
    }
  }
  clear() {
    try {
      localStorage.clear();
    } catch {
    }
  }
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }
  key(index) {
    try {
      return localStorage.key(index);
    } catch {
      return null;
    }
  }
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch {
    }
  }
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
    }
  }
};
var PREVIEWS_COMPONENTS = new InjectionToken("PREVIEWS_COMPONENTS");
var WINDOW = new InjectionToken("WINDOW");
function windowProvider(document2) {
  return document2.defaultView;
}
var flatNavigationData = (tree) => {
  const result = [];
  const traverse = (node, level) => {
    node.level = level;
    if (node.path) {
      result.push(node);
    }
    if (node.children) {
      for (const child of node.children) {
        child.parent = node;
        traverse(child, level + 1);
      }
    }
  };
  for (const node of tree) {
    traverse(node, 1);
  }
  return result;
};
var getNavigationItemsTree = (tree, mapFn) => {
  const traverse = (node) => {
    mapFn(node);
    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  };
  for (const node of tree) {
    traverse(node);
  }
  return tree;
};
var findNavigationItem = (items, predicate) => {
  let result = null;
  const traverse = (node) => {
    if (predicate(node)) {
      result = node;
    }
    if (node.children && !result) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  };
  for (const node of items) {
    traverse(node);
  }
  return result;
};
function isExternalLink(link) {
  return link.startsWith("http://") || link.startsWith("https://");
}
function markExternalLinks(item) {
  if (item.path) {
    item.isExternal = isExternalLink(item.path);
  }
}
var mapNavigationItemsToRoutes = (navigationItems, additionalRouteProperties) => navigationItems.filter((route) => Boolean(route.path) && !isExternalLink(route.path)).map((navigationItem) => {
  const route = __spreadValues({
    path: navigationItem.path
  }, additionalRouteProperties);
  route.data = __spreadValues(__spreadValues({}, navigationItem), route.data);
  route.resolve = __spreadValues({
    "docContent": (snapshot) => {
      return snapshot.data["contentPath"] !== void 0 ? inject(DOCS_CONTENT_LOADER).getContent(snapshot.data["contentPath"]) : void 0;
    }
  }, route.resolve);
  return route;
});
var normalizePath = (path) => {
  if (path[0] === "/") {
    return path.substring(1);
  }
  return path;
};
var getBaseUrlAfterRedirects = (url, router) => {
  const route = router.parseUrl(url);
  route.fragment = null;
  route.queryParams = {};
  return normalizePath(route.toString());
};
function handleHrefClickEventWithRouter(e, router, relativeUrl) {
  const pointerEvent = e;
  if (pointerEvent.ctrlKey || pointerEvent.shiftKey || pointerEvent.altKey || pointerEvent.metaKey) {
    return;
  }
  e.preventDefault();
  router.navigateByUrl(relativeUrl);
}
function getActivatedRouteSnapshotFromRouter(router) {
  let route = router.routerState.root.snapshot;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route;
}
var checkFilesInDirectory = async (dir, fs, filterFromRootPredicate, files = []) => {
  const entries = await fs.readdir(dir, {
    withFileTypes: true
  }) ?? [];
  for (const entry of entries) {
    const fullPath = normalizePath(`${dir}/${entry.name}`);
    if (filterFromRootPredicate && !filterFromRootPredicate?.(entry.name)) {
      continue;
    }
    if (entry.isFile()) {
      const content = await fs.readFile(fullPath, "utf-8");
      files.push({
        content,
        path: fullPath
      });
    } else if (entry.isDirectory()) {
      await checkFilesInDirectory(fullPath, fs, null, files);
    }
  }
  return files;
};
function getRelativeUrl(absoluteUrl, result = "relative") {
  const url = new URL(normalizePath(absoluteUrl));
  if (result === "hash") {
    return url.hash?.substring(1) ?? "";
  }
  if (result === "pathname") {
    return `${removeTrailingSlash(normalizePath(url.pathname))}`;
  }
  return `${removeTrailingSlash(normalizePath(url.pathname))}${url.hash ?? ""}`;
}
var removeTrailingSlash = (url) => {
  if (url.endsWith("/")) {
    return url.slice(0, -1);
  }
  return url;
};
var zip;
var strToU8;
async function generateZip(files) {
  if (zip === void 0 || strToU8 === void 0) {
    const fflate = require_browser();
    zip = fflate.zip;
    strToU8 = fflate.strToU8;
  }
  const filesObj = {};
  files.forEach(({
    path,
    content
  }) => {
    filesObj[path] = typeof content === "string" ? strToU8(content) : content;
  });
  return new Promise((resolve, reject) => {
    zip(filesObj, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}
var ExternalLink = class _ExternalLink {
  anchor = inject(ElementRef);
  platformId = inject(PLATFORM_ID);
  target;
  rel;
  constructor() {
    this.setAnchorTarget();
  }
  setAnchorTarget() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (isExternalLink(this.anchor.nativeElement.href)) {
      this.target = "_blank";
      this.rel = "noopener";
    }
  }
  static \u0275fac = function ExternalLink_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExternalLink)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ExternalLink,
    selectors: [["a", "href", "", 3, "noBlankForExternalLink", ""]],
    hostVars: 2,
    hostBindings: function ExternalLink_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("target", ctx.target)("rel", ctx.rel);
      }
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExternalLink, [{
    type: Directive,
    args: [{
      selector: "a[href]:not([noBlankForExternalLink])",
      host: {
        "[attr.target]": "target",
        "[attr.rel]": "rel"
      }
    }]
  }], () => [], null);
})();
var SearchItem = class _SearchItem {
  disabled = false;
  item = input(...ngDevMode ? [void 0, {
    debugName: "item"
  }] : []);
  elementRef = inject(ElementRef);
  _isActive = signal(false, ...ngDevMode ? [{
    debugName: "_isActive"
  }] : []);
  get isActive() {
    return this._isActive();
  }
  setActiveStyles() {
    this._isActive.set(true);
  }
  setInactiveStyles() {
    this._isActive.set(false);
  }
  scrollIntoView() {
    this.elementRef?.nativeElement.scrollIntoView({
      block: "nearest"
    });
  }
  static \u0275fac = function SearchItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchItem)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _SearchItem,
    selectors: [["", "docsSearchItem", ""]],
    hostVars: 2,
    hostBindings: function SearchItem_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("active", ctx.isActive);
      }
    },
    inputs: {
      disabled: "disabled",
      item: [1, "item"]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchItem, [{
    type: Directive,
    args: [{
      selector: "[docsSearchItem]",
      host: {
        "[class.active]": "isActive"
      }
    }]
  }], null, {
    disabled: [{
      type: Input
    }],
    item: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "item",
        required: false
      }]
    }]
  });
})();
var NavigationState = class _NavigationState {
  router = inject(Router);
  _activeNavigationItem = signal(null, ...ngDevMode ? [{
    debugName: "_activeNavigationItem"
  }] : []);
  _expandedItems = signal([], ...ngDevMode ? [{
    debugName: "_expandedItems"
  }] : []);
  _isMobileNavVisible = signal(false, ...ngDevMode ? [{
    debugName: "_isMobileNavVisible"
  }] : []);
  _level = linkedSignal(() => this._expandedItems().length, ...ngDevMode ? [{
    debugName: "_level"
  }] : []);
  crossCategoryOrigin = signal(void 0, ...ngDevMode ? [{
    debugName: "crossCategoryOrigin"
  }] : []);
  primaryActiveRouteItem = signal(null, ...ngDevMode ? [{
    debugName: "primaryActiveRouteItem"
  }] : []);
  activeNavigationItem = this._activeNavigationItem.asReadonly();
  expandedItems = this._expandedItems.asReadonly();
  isMobileNavVisible = this._isMobileNavVisible.asReadonly();
  level = this._level.asReadonly();
  async toggleItem(item) {
    if (!item.children) {
      return;
    }
    if (item.isExpanded) {
      this.collapse(item);
    } else if (item.children && item.children.length > 0 && item.children[0].path) {
      const navigationSucceeds = await this.navigateToFirstPageOfTheCategory(item.children[0].path);
      if (!navigationSucceeds) {
        this.expand(item);
      }
    }
  }
  cleanExpandedState() {
    this._expandedItems.set([]);
  }
  expandItemHierarchy(item, shouldExpand, skipExpandPredicateFn) {
    if (skipExpandPredicateFn && skipExpandPredicateFn(item)) {
      this.cleanExpandedState();
      return;
    }
    const parentItem = this.actualExpandedItems().find((expandedItem) => item.parent?.label === expandedItem.label && item.parent?.path === expandedItem.path);
    if (parentItem) {
      this._expandedItems.update((expandedItems) => expandedItems.filter((item2) => item2.level !== void 0 && parentItem.level !== void 0 && item2.level <= parentItem.level));
    } else {
      let itemsToExpand = [];
      let node = item.parent;
      while (node && shouldExpand(node)) {
        itemsToExpand.push(__spreadProps(__spreadValues({}, node), {
          isExpanded: true
        }));
        node = node.parent;
      }
      this._expandedItems.set(itemsToExpand.reverse());
    }
  }
  setActiveNavigationItem(item) {
    this._activeNavigationItem.set(item);
  }
  setMobileNavigationListVisibility(isVisible) {
    this._isMobileNavVisible.set(isVisible);
  }
  expand(item) {
    this._expandedItems.update(() => {
      return [...this.actualExpandedItems() ?? [], __spreadProps(__spreadValues({}, item), {
        isExpanded: true
      })];
    });
  }
  collapse(item) {
    item.isExpanded = false;
    this._level.set(this.actualExpandedItems().length - 1);
  }
  actualExpandedItems() {
    return this.expandedItems().slice(0, this.level());
  }
  async navigateToFirstPageOfTheCategory(path) {
    return this.router.navigateByUrl(path);
  }
  static \u0275fac = function NavigationState_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavigationState)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _NavigationState,
    factory: _NavigationState.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavigationState, [{
    type: Service
  }], null, null);
})();
var TOC_SKIP_CONTENT_MARKER = "toc-skip-content";
var TableOfContentsLoader = class _TableOfContentsLoader {
  toleranceThreshold = 40;
  tableOfContentItems = signal([], ...ngDevMode ? [{
    debugName: "tableOfContentItems"
  }] : []);
  document = inject(DOCUMENT);
  buildTableOfContent(docElement) {
    const headings = this.getHeadings(docElement);
    const tocList = headings.map((heading) => ({
      id: heading.id,
      level: heading.tagName.toLowerCase(),
      title: this.getHeadingTitle(heading)
    }));
    this.tableOfContentItems.set(tocList);
  }
  getHeadingTitle(heading) {
    const div = this.document.createElement("div");
    div.innerHTML = heading.innerHTML;
    div.querySelectorAll("docs-copy-link-button").forEach((el) => el.remove());
    return (div.textContent || "").trim();
  }
  getHeadings(element) {
    return Array.from(element.querySelectorAll(`h2[id]:not(docs-example-viewer h2):not([${TOC_SKIP_CONTENT_MARKER}]),h3[id]:not(docs-example-viewer h3):not([${TOC_SKIP_CONTENT_MARKER}])`));
  }
  setupIntersectionObserver(element, destroyRef, onActiveId) {
    const headings = this.getHeadings(element);
    if (headings.length === 0) {
      return;
    }
    onActiveId(headings[0].id);
    headings.forEach((heading) => {
      const ioConfiguration = {
        rootMargin: "0% 0% -95% 0%",
        threshold: 0
      };
      const observer = new IntersectionObserver((entries, o) => {
        if (entries[0].isIntersecting) {
          onActiveId(entries[0].target.id);
        }
      }, ioConfiguration);
      observer.observe(heading);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
  static \u0275fac = function TableOfContentsLoader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableOfContentsLoader)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _TableOfContentsLoader,
    factory: _TableOfContentsLoader.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableOfContentsLoader, [{
    type: Service
  }], null, null);
})();
var SEARCH_DELAY = 200;
var MAX_VALUE_PER_FACET = 5;
var ALGOLIA_CLIENT = new InjectionToken("Search service");
var provideAlgoliaSearchClient = (config) => {
  return {
    provide: ALGOLIA_CLIENT,
    useFactory: () => liteClient(config.algolia.appId, config.algolia.apiKey)
  };
};
var Search = class _Search {
  searchQuery = signal("", ...ngDevMode ? [{
    debugName: "searchQuery"
  }] : []);
  config = inject(ENVIRONMENT);
  client = inject(ALGOLIA_CLIENT);
  debounceParams = debounced(this.searchQuery, SEARCH_DELAY);
  resultsResource = resource(__spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "resultsResource"
  } : {}), {
    params: () => this.debounceParams.value() || void 0,
    loader: async ({
      params: params2
    }) => this.searchWithQuery(params2)
  }));
  searchResults = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "searchResults"
  } : {}), {
    source: this.resultsResource.value,
    computation: (next, prev) => (!next && this.searchQuery() ? prev?.value : next) ?? []
  }));
  emptyState = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "emptyState"
  } : {}), {
    source: () => ({
      query: this.searchQuery(),
      pending: this.searchQuery() !== this.debounceParams.value() || this.resultsResource.isLoading()
    }),
    computation: ({
      query,
      pending
    }, prev) => {
      if (!query) {
        return "start";
      }
      return pending ? prev?.value ?? "start" : "no-results";
    }
  }));
  getUniqueSearchResultItems(items) {
    const uniqueUrls = /* @__PURE__ */ new Set();
    return items.filter((item) => {
      if (item.type === "content" && !item._snippetResult.content) {
        return false;
      }
      if (item.type.indexOf("lvl") === 0 && item._snippetResult.hierarchy?.[item.type]?.matchLevel === "none") {
        return false;
      }
      if (item["url"] && typeof item["url"] === "string" && !uniqueUrls.has(item["url"])) {
        uniqueUrls.add(item["url"]);
        return true;
      }
      return false;
    });
  }
  parseResult(response) {
    if (!response) {
      return;
    }
    const result = response.results[0];
    if (!result || !("hits" in result)) {
      return;
    }
    const items = result.hits;
    return this.getUniqueSearchResultItems(items).map((hitItem) => {
      const content = hitItem._snippetResult.content;
      const hierarchy = hitItem._snippetResult.hierarchy;
      const category = hitItem.hierarchy?.lvl0 ?? null;
      const lvl1Value = hierarchy?.lvl1?.value || hitItem.hierarchy?.lvl1;
      const sublabelSnippet = this.getBestSnippetForMatch(hitItem);
      const label = lvl1Value || sublabelSnippet || "";
      const hasSubLabel = lvl1Value && (hierarchy?.lvl2 || hierarchy?.lvl3 || hierarchy?.lvl4);
      return {
        id: hitItem.objectID,
        type: hitItem.hierarchy.lvl0 === "Tutorials" ? "code" : "doc",
        url: hitItem.url,
        labelHtml: this.parseLabelToHtml(label),
        subLabelHtml: this.parseLabelToHtml(hasSubLabel ? sublabelSnippet : null),
        contentHtml: content ? this.parseLabelToHtml(content.value) : null,
        package: category === "Reference" ? extractPackageNameFromUrl(hitItem.url) : null,
        category: hitItem.hierarchy?.lvl0 ?? null
      };
    });
  }
  getBestSnippetForMatch(result) {
    const hierarchy = result._snippetResult.hierarchy;
    if (hierarchy === void 0) {
      return "";
    }
    if (matched(hierarchy.lvl4)) {
      return hierarchy.lvl4.value;
    }
    if (matched(hierarchy.lvl3)) {
      return hierarchy.lvl3.value;
    }
    if (matched(hierarchy.lvl2)) {
      return hierarchy.lvl2.value;
    }
    return hierarchy.lvl3?.value ?? hierarchy.lvl2?.value ?? "";
  }
  parseLabelToHtml(label) {
    if (label === null) {
      return null;
    }
    const parts = [];
    while (label.indexOf("<\u0275>") !== -1) {
      const beforeMatch = label.substring(0, label.indexOf("<\u0275>"));
      const match = label.substring(label.indexOf("<\u0275>") + 3, label.indexOf("</\u0275>"));
      parts.push({
        highlight: false,
        text: beforeMatch
      });
      parts.push({
        highlight: true,
        text: match
      });
      label = label.substring(label.indexOf("</\u0275>") + 4);
    }
    parts.push({
      highlight: false,
      text: label
    });
    return parts.map((part) => {
      return part.highlight ? `<mark>${part.text}</mark>` : `<span>${part.text}</span>`;
    }).join("");
  }
  searchWithQuery(query) {
    return this.client.search([{
      indexName: this.config.algolia.indexName,
      params: {
        query,
        maxValuesPerFacet: MAX_VALUE_PER_FACET,
        attributesToRetrieve: ["hierarchy.lvl0", "hierarchy.lvl1", "hierarchy.lvl2", "hierarchy.lvl3", "hierarchy.lvl4", "hierarchy.lvl5", "hierarchy.lvl6", "content", "type", "url"],
        hitsPerPage: 20,
        snippetEllipsisText: "\u2026",
        highlightPreTag: "<\u0275>",
        highlightPostTag: "</\u0275>",
        attributesToHighlight: [],
        attributesToSnippet: ["hierarchy.lvl1:10", "hierarchy.lvl2:10", "hierarchy.lvl3:10", "hierarchy.lvl4:10", "hierarchy.lvl5:10", "hierarchy.lvl6:10", "content:10"]
      },
      type: "default"
    }]).then((response) => {
      return this.parseResult(response);
    });
  }
  static \u0275fac = function Search_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Search)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _Search,
    factory: _Search.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Search, [{
    type: Service
  }], null, null);
})();
function matched(snippet) {
  return snippet?.matchLevel !== void 0 && snippet.matchLevel !== "none";
}
function extractPackageNameFromUrl(url) {
  const extractedSegment = url.match(/\/api\/(.*)\/.*#?/);
  if (extractedSegment == null) {
    return null;
  }
  return `<code>@angular/${extractedSegment[1]}</code>`;
}
var SEARCH_HISTORY_LS_KEY = "docs-search-history-v1";
var MAX_RECENT_HISTORY_SIZE = 10;
function cleanUpHtml(label) {
  return (label || "").replace(/<\/?mark>/g, "");
}
var SearchHistory = class _SearchHistory {
  localStorage = inject(LOCAL_STORAGE);
  history = signal(/* @__PURE__ */ new Map(), ...ngDevMode ? [{
    debugName: "history"
  }] : []);
  allItems = computed(() => Array.from(this.history().values()).sort((a, b) => b.createdAt - a.createdAt), ...ngDevMode ? [{
    debugName: "allItems"
  }] : []);
  items = computed(() => ({
    recent: this.allItems().filter((v) => !v.isFavorite),
    favorite: this.allItems().filter((v) => v.isFavorite)
  }), ...ngDevMode ? [{
    debugName: "items"
  }] : []);
  hasItems = computed(() => this.allItems().length > 0, ...ngDevMode ? [{
    debugName: "hasItems"
  }] : []);
  constructor() {
    this.loadHistory();
  }
  addItem(item) {
    if (this.history().get(item.id)?.isFavorite) {
      return;
    }
    this.updateHistory((map2) => {
      map2.set(item.id, {
        id: item.id,
        labelHtml: cleanUpHtml(item.labelHtml),
        subLabelHtml: item.subLabelHtml ? cleanUpHtml(item.subLabelHtml) : void 0,
        url: item.url,
        isFavorite: false,
        createdAt: Date.now()
      });
      if (this.items().recent.length >= MAX_RECENT_HISTORY_SIZE) {
        const {
          id
        } = this.items().recent.at(-1);
        map2.delete(id);
      }
    });
  }
  removeItem(item) {
    this.updateHistory((map2) => {
      map2.delete(item.id);
    });
  }
  makeFavorite(item) {
    this.updateHistory((map2) => {
      const updated = map2.get(item.id);
      if (updated) {
        map2.set(item.id, __spreadProps(__spreadValues({}, updated), {
          isFavorite: true,
          createdAt: Date.now()
        }));
      }
    });
  }
  loadHistory() {
    let parsedData;
    try {
      const historyData = this.localStorage?.getItem(SEARCH_HISTORY_LS_KEY);
      parsedData = JSON.parse(historyData ?? "[]");
    } catch {
      parsedData = [];
    }
    const history = /* @__PURE__ */ new Map();
    for (const item of parsedData) {
      history.set(item.id, item);
    }
    this.history.set(history);
  }
  updateHistory(updateFn) {
    const history = new Map(this.history());
    updateFn(history);
    this.history.set(history);
    try {
      this.localStorage?.setItem(SEARCH_HISTORY_LS_KEY, JSON.stringify(this.allItems()));
    } catch {
    }
  }
  static \u0275fac = function SearchHistory_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchHistory)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _SearchHistory,
    factory: _SearchHistory.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchHistory, [{
    type: Service
  }], () => [], null);
})();
var IconComponent = class _IconComponent {
  static isFontLoaded = signal(false, ...ngDevMode ? [{
    debugName: "isFontLoaded"
  }] : []);
  fontSize = computed(() => _IconComponent.isFontLoaded() ? null : 0, ...ngDevMode ? [{
    debugName: "fontSize"
  }] : []);
  static whenFontLoad;
  constructor() {
    if (_IconComponent.isFontLoaded()) {
      return;
    }
    const document2 = inject(DOCUMENT);
    afterNextRender(async () => {
      _IconComponent.whenFontLoad ??= document2.fonts.load('normal 1px "Material Symbols Outlined"');
      await _IconComponent.whenFontLoad;
      _IconComponent.isFontLoaded.set(true);
    });
  }
  static \u0275fac = function IconComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IconComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _IconComponent,
      selectors: [["docs-icon"]],
      hostAttrs: ["aria-hidden", "true", "translate", "no", 1, "material-symbols-outlined"],
      hostVars: 2,
      hostBindings: function IconComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275styleProp("font-size", ctx.fontSize(), "px");
        }
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IconComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      styles: [".docs-icon_high-contrast[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n}\n\n/*# sourceMappingURL=icon.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IconComponent, [{
    type: Component,
    args: [{
      selector: "docs-icon",
      host: {
        "class": "material-symbols-outlined",
        "[style.font-size.px]": "fontSize()",
        "aria-hidden": "true",
        "translate": "no"
      },
      template: "<ng-content />",
      styles: [".docs-icon_high-contrast {\n  color: var(--primary-contrast);\n}\n\n/*# sourceMappingURL=icon.component.css.map */\n"]
    }]
  }], () => [], null);
})();
var TableOfContentsLevel;
(function(TableOfContentsLevel2) {
  TableOfContentsLevel2["H2"] = "h2";
  TableOfContentsLevel2["H3"] = "h3";
})(TableOfContentsLevel || (TableOfContentsLevel = {}));
var TableOfContents = class _TableOfContents {
  contentSourceElement = input.required(...ngDevMode ? [{
    debugName: "contentSourceElement"
  }] : []);
  location = inject(Location);
  tableOfContentsLoader = inject(TableOfContentsLoader);
  viewportScroller = inject(ViewportScroller);
  destroyRef = inject(DestroyRef);
  tableOfContentItems = this.tableOfContentsLoader.tableOfContentItems;
  activeItemId = signal(null, ...ngDevMode ? [{
    debugName: "activeItemId"
  }] : []);
  TableOfContentsLevel = TableOfContentsLevel;
  constructor() {
    afterNextRender({
      read: () => {
        this.tableOfContentsLoader.buildTableOfContent(this.contentSourceElement());
        this.setupActiveItemListener(this.contentSourceElement());
      }
    });
  }
  scrollToTop() {
    this.viewportScroller.scrollToPosition([0, 0]);
  }
  setupActiveItemListener(contentSourceElement) {
    if (contentSourceElement) {
      this.tableOfContentsLoader.setupIntersectionObserver(contentSourceElement, this.destroyRef, (id) => {
        this.activeItemId.set(id);
      });
    }
  }
  static \u0275fac = function TableOfContents_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableOfContents)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _forTrack0 = ($index, $item) => $item.id;
    function TableOfContents_For_7_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "li", 5)(1, "a", 6);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const item_r1 = ctx.$implicit;
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275classProp("docs-toc-item-h2", item_r1.level === ctx_r1.TableOfContentsLevel.H2)("docs-toc-item-h3", item_r1.level === ctx_r1.TableOfContentsLevel.H3);
        \u0275\u0275advance();
        \u0275\u0275classProp("docs-faceted-list-item-active", item_r1.id === ctx_r1.activeItemId());
        \u0275\u0275property("href", ctx_r1.location.path() + "#" + item_r1.id, \u0275\u0275sanitizeUrl)("title", item_r1.title);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", item_r1.title, " ");
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _TableOfContents,
      selectors: [["docs-table-of-contents"]],
      inputs: {
        contentSourceElement: [1, "contentSourceElement"]
      },
      decls: 12,
      vars: 0,
      consts: [[1, "docs-title"], [1, "docs-faceted-list"], [1, "docs-faceted-list-item", 3, "docs-toc-item-h2", "docs-toc-item-h3"], ["type", "button", 3, "click"], ["role", "presentation"], [1, "docs-faceted-list-item"], [3, "href", "title"]],
      template: function TableOfContents_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "aside")(1, "nav")(2, "header")(3, "h2", 0);
          \u0275\u0275text(4, "\u672C\u9875\u5185\u5BB9");
          \u0275\u0275elementEnd()();
          \u0275\u0275elementStart(5, "ul", 1);
          \u0275\u0275repeaterCreate(6, TableOfContents_For_7_Template, 3, 9, "li", 2, _forTrack0);
          \u0275\u0275elementEnd()();
          \u0275\u0275elementStart(8, "button", 3);
          \u0275\u0275listener("click", function TableOfContents_Template_button_click_8_listener() {
            return ctx.scrollToTop();
          });
          \u0275\u0275elementStart(9, "docs-icon", 4);
          \u0275\u0275text(10, "arrow_upward_alt");
          \u0275\u0275elementEnd();
          \u0275\u0275text(11, "\u8FD4\u56DE\u9876\u90E8");
          \u0275\u0275elementEnd()();
        }
        if (rf & 2) {
          \u0275\u0275advance(6);
          \u0275\u0275repeater(ctx.tableOfContentItems());
        }
      },
      dependencies: [IconComponent],
      styles: ["[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  position: fixed;\n  right: 1rem;\n  top: 0;\n  height: fit-content;\n  width: 14rem;\n  padding-right: 1rem;\n  max-height: 100vh;\n  overflow-y: scroll;\n  box-sizing: border-box;\n}\n@media (min-width: 1431px) {\n  [_nghost-%COMP%] {\n    width: 16rem;\n  }\n}\n@media (min-width: 1801px) {\n  [_nghost-%COMP%] {\n    width: 25rem;\n  }\n}\n[_nghost-%COMP%]   aside[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n[_nghost-%COMP%]   [_ngcontent-%COMP%]:has(ul li:only-child) {\n  display: none;\n}\n@media (max-width: 1430px) {\n  [_nghost-%COMP%] {\n    position: relative;\n    right: 0;\n    max-height: min-content;\n    width: 100%;\n  }\n}\n[_nghost-%COMP%]   .docs-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  margin-block-start: var(--%NS%layout-padding);\n}\n[_nghost-%COMP%]::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n[_nghost-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb {\n  background-color: var(--%NS%septenary-contrast);\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background-color: var(--%NS%quinary-contrast);\n}\n[_nghost-%COMP%]   .docs-faceted-list-item[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n}\n[_nghost-%COMP%]   .docs-faceted-list-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 0.5rem 0.5rem 0.5rem 1rem;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n[_nghost-%COMP%]   .docs-faceted-list-item.docs-toc-item-h3[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding-inline-start: 2rem;\n}\n\nbutton[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  font-size: 0.875rem;\n  font-family: var(--%NS%inter-font);\n  display: flex;\n  align-items: center;\n  margin: 0.5rem 0;\n  color: var(--%NS%tertiary-contrast);\n  transition: color 0.3s ease;\n  cursor: pointer;\n}\nbutton[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {\n  margin-inline-end: 0.35rem;\n  opacity: 0.6;\n  transition: opacity 0.3s ease;\n}\nbutton[_ngcontent-%COMP%]:hover   docs-icon[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n@media (max-width: 1430px) {\n  button[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n\n/*# sourceMappingURL=table-of-contents.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableOfContents, [{
    type: Component,
    args: [{
      selector: "docs-table-of-contents",
      imports: [IconComponent],
      template: `<aside>
  <nav>
    <header>
      <h2 class="docs-title">\u672C\u9875\u5185\u5BB9</h2>
    </header>
    <ul class="docs-faceted-list">
      <!-- TODO: Hide li elements with class docs-toc-item-h3 for laptop, table and phone screen resolutions  -->
      @for (item of tableOfContentItems(); track item.id) {
        <li
          class="docs-faceted-list-item"
          [class.docs-toc-item-h2]="item.level === TableOfContentsLevel.H2"
          [class.docs-toc-item-h3]="item.level === TableOfContentsLevel.H3"
        >
          <!-- Not using routerLink + fragment because of: https://github.com/angular/angular/issues/30139 -->
          <a
            [href]="location.path() + '#' + item.id"
            [class.docs-faceted-list-item-active]="item.id === activeItemId()"
            [title]="item.title"
          >
            {{ item.title }}
          </a>
        </li>
      }
    </ul>
  </nav>
  <button type="button" (click)="scrollToTop()">
    <docs-icon role="presentation">arrow_upward_alt</docs-icon>\u8FD4\u56DE\u9876\u90E8</button>
</aside>
`,
      styles: [":host {\n  display: flex;\n  flex-direction: column;\n  position: fixed;\n  right: 1rem;\n  top: 0;\n  height: fit-content;\n  width: 14rem;\n  padding-right: 1rem;\n  max-height: 100vh;\n  overflow-y: scroll;\n  box-sizing: border-box;\n}\n@media (min-width: 1431px) {\n  :host {\n    width: 16rem;\n  }\n}\n@media (min-width: 1801px) {\n  :host {\n    width: 25rem;\n  }\n}\n:host aside {\n  margin-bottom: 2rem;\n}\n:host :has(ul li:only-child) {\n  display: none;\n}\n@media (max-width: 1430px) {\n  :host {\n    position: relative;\n    right: 0;\n    max-height: min-content;\n    width: 100%;\n  }\n}\n:host .docs-title {\n  font-size: 1.25rem;\n  margin-block-start: var(--layout-padding);\n}\n:host::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n:host::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n:host::-webkit-scrollbar-thumb {\n  background-color: var(--septenary-contrast);\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n}\n:host::-webkit-scrollbar-thumb:hover {\n  background-color: var(--quinary-contrast);\n}\n:host .docs-faceted-list-item {\n  font-size: 0.875rem;\n}\n:host .docs-faceted-list-item a {\n  display: block;\n  padding: 0.5rem 0.5rem 0.5rem 1rem;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n:host .docs-faceted-list-item.docs-toc-item-h3 a {\n  padding-inline-start: 2rem;\n}\n\nbutton {\n  background: transparent;\n  border: none;\n  font-size: 0.875rem;\n  font-family: var(--inter-font);\n  display: flex;\n  align-items: center;\n  margin: 0.5rem 0;\n  color: var(--tertiary-contrast);\n  transition: color 0.3s ease;\n  cursor: pointer;\n}\nbutton docs-icon {\n  margin-inline-end: 0.35rem;\n  opacity: 0.6;\n  transition: opacity 0.3s ease;\n}\nbutton:hover docs-icon {\n  opacity: 1;\n}\n@media (max-width: 1430px) {\n  button {\n    display: none;\n  }\n}\n\n/*# sourceMappingURL=table-of-contents.component.css.map */\n"]
    }]
  }], () => [], {
    contentSourceElement: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "contentSourceElement",
        required: true
      }]
    }]
  });
})();
var Breadcrumb = class _Breadcrumb {
  navigationState = inject(NavigationState);
  breadcrumbItems = computed(() => {
    const breadcrumbs = [];
    let activeItem = this.navigationState.activeNavigationItem()?.parent;
    while (activeItem != null) {
      breadcrumbs.push(activeItem);
      activeItem = activeItem.parent;
    }
    return breadcrumbs.reverse();
  }, ...ngDevMode ? [{
    debugName: "breadcrumbItems"
  }] : []);
  static \u0275fac = function Breadcrumb_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Breadcrumb)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    function Breadcrumb_For_1_Conditional_1_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 1);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const breadcrumb_r1 = \u0275\u0275nextContext(2).$implicit;
        \u0275\u0275property("href", breadcrumb_r1.path, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(breadcrumb_r1.label);
      }
    }
    function Breadcrumb_For_1_Conditional_1_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 2);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const breadcrumb_r1 = \u0275\u0275nextContext(2).$implicit;
        \u0275\u0275property("routerLink", "/" + breadcrumb_r1.path);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(breadcrumb_r1.label);
      }
    }
    function Breadcrumb_For_1_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Breadcrumb_For_1_Conditional_1_Conditional_0_Template, 2, 2, "a", 1)(1, Breadcrumb_For_1_Conditional_1_Conditional_1_Template, 2, 2, "a", 2);
      }
      if (rf & 2) {
        const breadcrumb_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275conditional(breadcrumb_r1.isExternal ? 0 : 1);
      }
    }
    function Breadcrumb_For_1_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span");
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const breadcrumb_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(breadcrumb_r1.label);
      }
    }
    function Breadcrumb_For_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, Breadcrumb_For_1_Conditional_1_Template, 2, 1)(2, Breadcrumb_For_1_Conditional_2_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const breadcrumb_r1 = ctx.$implicit;
        \u0275\u0275advance();
        \u0275\u0275conditional(breadcrumb_r1.path ? 1 : 2);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _Breadcrumb,
      selectors: [["docs-breadcrumb"]],
      decls: 2,
      vars: 0,
      consts: [[1, "docs-breadcrumb"], [3, "href"], [3, "routerLink"]],
      template: function Breadcrumb_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, Breadcrumb_For_1_Template, 3, 1, "div", 0, \u0275\u0275repeaterTrackByIndex);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.breadcrumbItems());
        }
      },
      dependencies: [RouterLink],
      styles: ['[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding-block-end: 1.5rem;\n}\n\n.docs-breadcrumb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%quaternary-contrast);\n  font-size: 0.875rem;\n  display: flex;\n  align-items: center;\n}\n.docs-breadcrumb[_ngcontent-%COMP%]:not(:last-child)   span[_ngcontent-%COMP%]::after {\n  content: "chevron_right";\n  font-family: var(--%NS%icons);\n  margin-inline: 0.5rem;\n  color: var(--%NS%quinary-contrast);\n}\n\n/*# sourceMappingURL=breadcrumb.component.css.map */']
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Breadcrumb, [{
    type: Component,
    args: [{
      selector: "docs-breadcrumb",
      imports: [RouterLink],
      template: `@for (breadcrumb of breadcrumbItems(); track $index) {
  <div class="docs-breadcrumb">
    @if (breadcrumb.path) {
      @if (breadcrumb.isExternal) {
        <a [href]="breadcrumb.path">{{ breadcrumb.label }}</a>
      } @else {
        <a [routerLink]="'/' + breadcrumb.path">{{ breadcrumb.label }}</a>
      }
    } @else {
      <span>{{ breadcrumb.label }}</span>
    }
  </div>
}
`,
      styles: [':host {\n  display: flex;\n  align-items: center;\n  padding-block-end: 1.5rem;\n}\n\n.docs-breadcrumb span {\n  color: var(--quaternary-contrast);\n  font-size: 0.875rem;\n  display: flex;\n  align-items: center;\n}\n.docs-breadcrumb:not(:last-child) span::after {\n  content: "chevron_right";\n  font-family: var(--icons);\n  margin-inline: 0.5rem;\n  color: var(--quinary-contrast);\n}\n\n/*# sourceMappingURL=breadcrumb.component.css.map */\n']
    }]
  }], null, null);
})();
var CONFIRMATION_DISPLAY_TIME_MS$1 = 1e3;
var CopyLinkButton = class _CopyLinkButton {
  href = input.required(...ngDevMode ? [{
    debugName: "href"
  }] : []);
  label = input.required(...ngDevMode ? [{
    debugName: "label"
  }] : []);
  showCopySuccess = signal(false, ...ngDevMode ? [{
    debugName: "showCopySuccess"
  }] : []);
  clipboard = inject(Clipboard);
  copyLink() {
    const link = `${window.location.origin}${this.href()}`;
    this.clipboard.copy(link);
    this.showCopySuccess.set(true);
    setTimeout(() => {
      this.showCopySuccess.set(false);
    }, CONFIRMATION_DISPLAY_TIME_MS$1);
  }
  static \u0275fac = function CopyLinkButton_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CopyLinkButton)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _CopyLinkButton,
    selectors: [["docs-copy-link-button"]],
    hostAttrs: ["matTooltipPosition", "above"],
    hostVars: 3,
    hostBindings: function CopyLinkButton_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function CopyLinkButton_click_HostBindingHandler() {
          return ctx.copyLink();
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("ariaLabel", "Copy link to " + ctx.label());
        \u0275\u0275classProp("docs-copy-link-success", ctx.showCopySuccess());
      }
    },
    inputs: {
      href: [1, "href"],
      label: [1, "label"]
    },
    features: [\u0275\u0275HostDirectivesFeature([{
      directive: MatTooltip,
      inputs: ["matTooltip", "matTooltip"]
    }])],
    decls: 1,
    vars: 0,
    template: function CopyLinkButton_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "docs-icon");
      }
    },
    dependencies: [IconComponent],
    styles: ["[_nghost-%COMP%] {\n      cursor: pointer;\n      padding: 0;\n      margin-left: 8px;\n      display: inline-flex;\n      align-items: center;\n      opacity: 0;\n      transition: opacity 0.3s ease;\n      color: var(--%NS%quaternary-contrast);\n      vertical-align: middle;\n    }\n    .docs-copy-link-success[_nghost-%COMP%] {\n      color: var(--%NS%bright-blue);\n    }\n    docs-icon[_ngcontent-%COMP%]::before {\n      content: '\\e250'; \n      font-family: 'Material Symbols Outlined';\n    }\n    .docs-copy-link-success[_nghost-%COMP%]   docs-icon[_ngcontent-%COMP%]::before {\n      content: '\\e668'; \n    }"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CopyLinkButton, [{
    type: Component,
    args: [{
      selector: "docs-copy-link-button",
      template: `<docs-icon></docs-icon>`,
      hostDirectives: [{
        directive: MatTooltip,
        inputs: ["matTooltip"]
      }],
      host: {
        "[ariaLabel]": '"Copy link to " + label()',
        "(click)": "copyLink()",
        "matTooltipPosition": "above",
        "[class.docs-copy-link-success]": "showCopySuccess()"
      },
      imports: [IconComponent],
      styles: [`
    :host {
      cursor: pointer;
      padding: 0;
      margin-left: 8px;
      display: inline-flex;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      color: var(--quaternary-contrast);
      vertical-align: middle;
    }
    :host(.docs-copy-link-success) {
      color: var(--bright-blue);
    }
    docs-icon::before {
      content: '\\e250'; /* codepoint for "link" */
      font-family: 'Material Symbols Outlined';
    }
    :host(.docs-copy-link-success) docs-icon::before {
      content: '\\e668'; /* codepoint for "check" */
    }
  `]
    }]
  }], null, {
    href: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "href",
        required: true
      }]
    }],
    label: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "label",
        required: true
      }]
    }]
  });
})();
var CONFIRMATION_DISPLAY_TIME_MS = 2e3;
var CopySourceCodeButton = class _CopySourceCodeButton {
  changeDetector = inject(ChangeDetectorRef);
  clipboard = inject(Clipboard);
  elementRef = inject(ElementRef);
  showCopySuccess = signal(false, ...ngDevMode ? [{
    debugName: "showCopySuccess"
  }] : []);
  showCopyFailure = signal(false, ...ngDevMode ? [{
    debugName: "showCopyFailure"
  }] : []);
  copySourceCode() {
    try {
      const codeElement = this.elementRef.nativeElement.parentElement.querySelector("code");
      const sourceCode = this.getSourceCode(codeElement);
      this.clipboard.copy(sourceCode);
      this.showResult(this.showCopySuccess);
    } catch {
      this.showResult(this.showCopyFailure);
    }
  }
  getSourceCode(codeElement) {
    this.showCopySuccess.set(false);
    this.showCopyFailure.set(false);
    const lines = Array.from(codeElement.querySelectorAll(".line:not(.hidden)"));
    if (lines.length) {
      return lines.map((line) => line.textContent).join("\n").trim();
    }
    return (codeElement.innerText || "").trim();
  }
  showResult(messageState) {
    messageState.set(true);
    setTimeout(() => {
      messageState.set(false);
      this.changeDetector.markForCheck();
    }, CONFIRMATION_DISPLAY_TIME_MS);
  }
  static \u0275fac = function CopySourceCodeButton_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CopySourceCodeButton)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _CopySourceCodeButton,
    selectors: [["button", "docs-copy-source-code", ""]],
    hostAttrs: ["type", "button", "aria-label", "Copy example source to clipboard", "title", "Copy example source"],
    hostVars: 4,
    hostBindings: function CopySourceCodeButton_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function CopySourceCodeButton_click_HostBindingHandler() {
          return ctx.copySourceCode();
        });
      }
      if (rf & 2) {
        \u0275\u0275classProp("docs-copy-source-code-button-success", ctx.showCopySuccess())("docs-copy-source-code-button-failed", ctx.showCopyFailure());
      }
    },
    decls: 5,
    vars: 0,
    consts: [["aria-hidden", "true", "width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "docs-copy"], ["d", "M5 22C4.45 22 3.97917 21.8042 3.5875 21.4125C3.19583 21.0208 3 20.55 3 20V6H5V20H16V22H5ZM9 18C8.45 18 7.97917 17.8042 7.5875 17.4125C7.19583 17.0208 7 16.55 7 16V4C7 3.45 7.19583 2.97917 7.5875 2.5875C7.97917 2.19583 8.45 2 9 2H18C18.55 2 19.0208 2.19583 19.4125 2.5875C19.8042 2.97917 20 3.45 20 4V16C20 16.55 19.8042 17.0208 19.4125 17.4125C19.0208 17.8042 18.55 18 18 18H9ZM9 16H18V4H9V16Z", "fill", "#A39FA9"], [1, "docs-check"]],
    template: function CopySourceCodeButton_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "i");
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 0);
        \u0275\u0275element(2, "path", 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(3, "docs-icon", 2);
        \u0275\u0275text(4, "check");
        \u0275\u0275elementEnd();
      }
    },
    dependencies: [IconComponent],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CopySourceCodeButton, [{
    type: Component,
    args: [{
      selector: "button[docs-copy-source-code]",
      imports: [IconComponent],
      host: {
        "type": "button",
        "aria-label": "Copy example source to clipboard",
        "title": "Copy example source",
        "(click)": "copySourceCode()",
        "[class.docs-copy-source-code-button-success]": "showCopySuccess()",
        "[class.docs-copy-source-code-button-failed]": "showCopyFailure()"
      },
      template: '<i>\n  <svg\n    aria-hidden="true"\n    width="24"\n    height="24"\n    viewBox="0 0 24 24"\n    fill="none"\n    xmlns="http://www.w3.org/2000/svg"\n    class="docs-copy"\n  >\n    <path\n      d="M5 22C4.45 22 3.97917 21.8042 3.5875 21.4125C3.19583 21.0208 3 20.55 3 20V6H5V20H16V22H5ZM9 18C8.45 18 7.97917 17.8042 7.5875 17.4125C7.19583 17.0208 7 16.55 7 16V4C7 3.45 7.19583 2.97917 7.5875 2.5875C7.97917 2.19583 8.45 2 9 2H18C18.55 2 19.0208 2.19583 19.4125 2.5875C19.8042 2.97917 20 3.45 20 4V16C20 16.55 19.8042 17.0208 19.4125 17.4125C19.0208 17.8042 18.55 18 18 18H9ZM9 16H18V4H9V16Z"\n      fill="#A39FA9"\n    />\n  </svg>\n</i>\n\n<docs-icon class="docs-check">check</docs-icon>\n'
    }]
  }], null, null);
})();
var idCounter = 0;
var TabGroup = class _TabGroup {
  _renderer = inject(Renderer2);
  _tabpanels = viewChildren("tabpanel", ...ngDevMode ? [{
    debugName: "_tabpanels"
  }] : []);
  tabs = input(...ngDevMode ? [void 0, {
    debugName: "tabs"
  }] : []);
  computedTabs = computed(() => {
    return this.tabs()?.map((tab) => {
      const id = idCounter++;
      return {
        tabId: `docs-tab-${id}`,
        tabPanelId: `docs-tab-panel-${id}`,
        label: tab.label,
        panel: tab.panel
      };
    }) ?? [];
  }, ...ngDevMode ? [{
    debugName: "computedTabs"
  }] : []);
  selectedTab = linkedSignal(() => this.computedTabs()[0]?.tabId, ...ngDevMode ? [{
    debugName: "selectedTab"
  }] : []);
  constructor() {
    afterRenderEffect(() => {
      const tabs = this.computedTabs();
      const tabpanels = this._tabpanels();
      if (tabpanels.length !== tabs.length) return;
      for (let i = 0; i < tabs.length; i++) {
        tabpanels[i].nativeElement.innerHTML = "";
        this._renderer.appendChild(tabpanels[i].nativeElement, tabs[i].panel);
        tabs[i].panel.removeAttribute("class");
        tabs[i].panel.removeAttribute("label");
      }
    });
  }
  static \u0275fac = function TabGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TabGroup)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["tabpanel"];
    const _forTrack0 = ($index, $item) => $item.tabId;
    function TabGroup_For_2_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275domElementStart(0, "button", 4);
        \u0275\u0275domListener("click", function TabGroup_For_2_Template_button_click_0_listener() {
          const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
          const ctx_r2 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r2.selectedTab.set(tab_r2.tabId));
        });
        \u0275\u0275text(1);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        const tab_r2 = ctx.$implicit;
        const ctx_r2 = \u0275\u0275nextContext();
        \u0275\u0275classProp("docs-tab-active", tab_r2.tabId === ctx_r2.selectedTab());
        \u0275\u0275domProperty("id", tab_r2.tabId);
        \u0275\u0275attribute("aria-selected", tab_r2.tabId === ctx_r2.selectedTab())("aria-controls", tab_r2.tabPanelId);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", tab_r2.label, " ");
      }
    }
    function TabGroup_For_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElement(0, "div", 3, 0);
      }
      if (rf & 2) {
        const tab_r4 = ctx.$implicit;
        const ctx_r2 = \u0275\u0275nextContext();
        \u0275\u0275domProperty("id", tab_r4.tabPanelId)("hidden", tab_r4.tabId !== ctx_r2.selectedTab());
        \u0275\u0275attribute("aria-labelledby", tab_r4.tabId);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _TabGroup,
      selectors: [["docs-tab-group"]],
      viewQuery: function TabGroup_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx._tabpanels, _c0, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      hostAttrs: [1, "docs-tab-group"],
      inputs: {
        tabs: [1, "tabs"]
      },
      decls: 5,
      vars: 0,
      consts: [["tabpanel", ""], ["role", "tablist", 1, "docs-tab-list"], ["role", "tab", 1, "docs-tab", 3, "id", "docs-tab-active", "aria-selected", "aria-controls"], ["role", "tabpanel", 1, "docs-tab-panel", 3, "id", "hidden"], ["role", "tab", 1, "docs-tab", 3, "click", "id"]],
      template: function TabGroup_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275domElementStart(0, "div", 1);
          \u0275\u0275repeaterCreate(1, TabGroup_For_2_Template, 2, 6, "button", 2, _forTrack0);
          \u0275\u0275domElementEnd();
          \u0275\u0275repeaterCreate(3, TabGroup_For_4_Template, 2, 3, "div", 3, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275advance();
          \u0275\u0275repeater(ctx.computedTabs());
          \u0275\u0275advance(2);
          \u0275\u0275repeater(ctx.computedTabs());
        }
      },
      styles: ['.docs-tab-list[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 500;\n  border-block-end: 1px solid var(--%NS%senary-contrast);\n}\n\n.docs-tab[_ngcontent-%COMP%] {\n  padding: 1rem;\n  position: relative;\n  background-color: var(--%NS%quaternary-contrast);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n  transition: background-color 0.3s ease;\n}\n.docs-tab[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 1px;\n  background: var(--%NS%primary-contrast);\n  opacity: 0;\n  transform: scaleX(0.7);\n  transition: transform 0.3s ease, opacity 0.3s ease;\n}\n.docs-tab[_ngcontent-%COMP%]:hover {\n  background-color: var(--%NS%primary-contrast);\n}\n.docs-tab[_ngcontent-%COMP%]:hover::before {\n  opacity: 0.3;\n}\n.docs-tab.docs-tab-active[_ngcontent-%COMP%] {\n  background-image: var(--%NS%pink-to-purple-vertical-gradient);\n}\n.docs-tab.docs-tab-active[_ngcontent-%COMP%]::before {\n  opacity: 1;\n  transform: scaleX(1);\n  background: var(--%NS%pink-to-purple-vertical-gradient);\n}\n.docs-tab.docs-tab-active[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n  transform: scaleX(1.1);\n}\n\n.docs-tab-panel[_ngcontent-%COMP%] {\n  padding-top: 1rem;\n}\n\n/*# sourceMappingURL=tab-group.component.css.map */']
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabGroup, [{
    type: Component,
    args: [{
      selector: "docs-tab-group",
      host: {
        class: "docs-tab-group"
      },
      template: '<div role="tablist" class="docs-tab-list">\n  @for (tab of computedTabs(); track tab.tabId) {\n    <button\n      [id]="tab.tabId"\n      role="tab"\n      class="docs-tab"\n      [class.docs-tab-active]="tab.tabId === selectedTab()"\n      [aria-selected]="tab.tabId === selectedTab()"\n      [aria-controls]="tab.tabPanelId"\n      (click)="selectedTab.set(tab.tabId)"\n    >\n      {{ tab.label }}\n    </button>\n  }\n</div>\n\n@for (tab of computedTabs(); track tab.tabId) {\n  <div\n    [id]="tab.tabPanelId"\n    role="tabpanel"\n    class="docs-tab-panel"\n    [attr.aria-labelledby]="tab.tabId"\n    [hidden]="tab.tabId !== selectedTab()"\n    #tabpanel\n  ></div>\n}\n',
      styles: ['.docs-tab-list {\n  font-size: 0.875rem;\n  font-weight: 500;\n  border-block-end: 1px solid var(--senary-contrast);\n}\n\n.docs-tab {\n  padding: 1rem;\n  position: relative;\n  background-color: var(--quaternary-contrast);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n  transition: background-color 0.3s ease;\n}\n.docs-tab::before {\n  content: "";\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 1px;\n  background: var(--primary-contrast);\n  opacity: 0;\n  transform: scaleX(0.7);\n  transition: transform 0.3s ease, opacity 0.3s ease;\n}\n.docs-tab:hover {\n  background-color: var(--primary-contrast);\n}\n.docs-tab:hover::before {\n  opacity: 0.3;\n}\n.docs-tab.docs-tab-active {\n  background-image: var(--pink-to-purple-vertical-gradient);\n}\n.docs-tab.docs-tab-active::before {\n  opacity: 1;\n  transform: scaleX(1);\n  background: var(--pink-to-purple-vertical-gradient);\n}\n.docs-tab.docs-tab-active:hover::before {\n  opacity: 1;\n  transform: scaleX(1.1);\n}\n\n.docs-tab-panel {\n  padding-top: 1rem;\n}\n\n/*# sourceMappingURL=tab-group.component.css.map */\n']
    }]
  }], () => [], {
    _tabpanels: [{
      type: ViewChildren,
      args: ["tabpanel", {
        isSignal: true
      }]
    }],
    tabs: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabs",
        required: false
      }]
    }]
  });
})();
var CODE_LINE_NUMBER_CLASS_NAME = "shiki-ln-number";
var CODE_LINE_CLASS_NAME = "line";
var GAP_CODE_LINE_CLASS_NAME = "gap";
var HIDDEN_CLASS_NAME = "hidden";
var ExampleViewer = class _ExampleViewer {
  exampleMetadata = input(null, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "exampleMetadata"
  } : {}), {
    alias: "metadata"
  }));
  githubUrl = input(null, ...ngDevMode ? [{
    debugName: "githubUrl"
  }] : []);
  stackblitzUrl = input(null, ...ngDevMode ? [{
    debugName: "stackblitzUrl"
  }] : []);
  clipboard = inject(Clipboard);
  document = inject(DOCUMENT);
  injector = inject(Injector);
  elementRef = inject(ElementRef);
  exampleViewerContentLoader = inject(EXAMPLE_VIEWER_CONTENT_LOADER);
  shouldDisplayFullName = computed(() => {
    const fileExtensions = this.exampleMetadata()?.files.map((file) => this.getFileExtension(file.name)) ?? [];
    return new Set(fileExtensions).size !== fileExtensions.length;
  }, ...ngDevMode ? [{
    debugName: "shouldDisplayFullName"
  }] : []);
  exampleComponent;
  expandable = signal(false, ...ngDevMode ? [{
    debugName: "expandable"
  }] : []);
  expanded = signal(false, ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  snippetCode = signal(void 0, ...ngDevMode ? [{
    debugName: "snippetCode"
  }] : []);
  selectedTabIndex = signal(0, ...ngDevMode ? [{
    debugName: "selectedTabIndex"
  }] : []);
  showCode = signal(true, ...ngDevMode ? [{
    debugName: "showCode"
  }] : []);
  tabs = computed(() => this.exampleMetadata()?.files.map((file) => ({
    name: file.title ?? (this.shouldDisplayFullName() ? file.name : this.getFileExtension(file.name)),
    code: file.sanitizedContent
  })), ...ngDevMode ? [{
    debugName: "tabs"
  }] : []);
  async renderExample() {
    const path = this.exampleMetadata()?.path;
    if (path && this.exampleMetadata()?.preview) {
      this.exampleComponent = await this.exampleViewerContentLoader.loadPreview(path);
    }
    this.snippetCode.set(this.exampleMetadata()?.files[0]);
    if (this.exampleMetadata()?.hideCode) {
      this.showCode.set(false);
    }
    afterNextRender(() => {
      this.setCodeLinesVisibility();
      this.elementRef.nativeElement.setAttribute("id", `example-${this.exampleMetadata()?.id.toString()}`);
      this.updateExpandable();
    }, {
      injector: this.injector
    });
  }
  toggleExampleVisibility() {
    this.expanded.update((expanded) => !expanded);
    this.setCodeLinesVisibility();
  }
  toggleCodeVisibility() {
    const showCode = !this.showCode();
    this.showCode.set(showCode);
    if (showCode) {
      afterNextRender(() => this.setCodeLinesVisibility(), {
        injector: this.injector
      });
    }
  }
  copyLink() {
    const fullUrl = location.origin + location.pathname + location.search + "#example-" + this.exampleMetadata()?.id;
    this.clipboard.copy(fullUrl);
  }
  onTabIndexChange(index) {
    this.selectedTabIndex.set(index);
    this.snippetCode.set(this.exampleMetadata()?.files[index]);
    afterNextRender(() => {
      this.setCodeLinesVisibility();
      this.updateExpandable();
    }, {
      injector: this.injector
    });
  }
  updateExpandable() {
    this.expandable.set(!!this.snippetCode()?.visibleLinesRange && (this.expanded() || this.getHiddenCodeLines().length > 0));
  }
  getFileExtension(name) {
    const segments = name.split(".");
    return segments.length ? segments[segments.length - 1].toLocaleUpperCase() : "";
  }
  setCodeLinesVisibility() {
    this.expanded() ? this.handleExpandedStateForCodeBlock() : this.handleCollapsedStateForCodeBlock();
  }
  handleExpandedStateForCodeBlock() {
    const lines = this.getHiddenCodeLines();
    const lineNumbers = this.getHiddenCodeLineNumbers();
    const gapLines = Array.from(this.elementRef.nativeElement.querySelectorAll(`.${CODE_LINE_CLASS_NAME}.${GAP_CODE_LINE_CLASS_NAME}`));
    for (const line of lines) {
      line.classList.remove(HIDDEN_CLASS_NAME);
    }
    for (const lineNumber of lineNumbers) {
      lineNumber.classList.remove(HIDDEN_CLASS_NAME);
    }
    for (const expandLine of gapLines) {
      expandLine.remove();
    }
  }
  handleCollapsedStateForCodeBlock() {
    const visibleLinesRange = this.snippetCode()?.visibleLinesRange;
    if (!visibleLinesRange) {
      return;
    }
    const linesToDisplay = (visibleLinesRange?.split(",") ?? []).map((line) => Number(line));
    const lines = Array.from(this.elementRef.nativeElement.querySelectorAll(`.${CODE_LINE_CLASS_NAME}`));
    const lineNumbers = Array.from(this.elementRef.nativeElement.querySelectorAll(`.${CODE_LINE_NUMBER_CLASS_NAME}`));
    const appendGapBefore = [];
    for (const [index, line] of lines.entries()) {
      if (!linesToDisplay.includes(index + 1)) {
        line.classList.add(HIDDEN_CLASS_NAME);
      } else if (!linesToDisplay.includes(index)) {
        appendGapBefore.push(line);
      }
    }
    for (const [index, lineNumber] of lineNumbers.entries()) {
      if (!linesToDisplay.includes(index + 1)) {
        lineNumber.classList.add(HIDDEN_CLASS_NAME);
      }
    }
    for (const [index, element] of appendGapBefore.entries()) {
      if (index === 0) {
        continue;
      }
      const separator = this.document.createElement("div");
      separator.textContent = `...`;
      separator.classList.add(CODE_LINE_CLASS_NAME);
      separator.classList.add(GAP_CODE_LINE_CLASS_NAME);
      element.parentNode?.insertBefore(separator, element);
    }
  }
  getHiddenCodeLines() {
    return Array.from(this.elementRef.nativeElement.querySelectorAll(`.${CODE_LINE_CLASS_NAME}.${HIDDEN_CLASS_NAME}`));
  }
  getHiddenCodeLineNumbers() {
    return Array.from(this.elementRef.nativeElement.querySelectorAll(`.${CODE_LINE_NUMBER_CLASS_NAME}.${HIDDEN_CLASS_NAME}`));
  }
  static \u0275fac = function ExampleViewer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExampleViewer)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    function ExampleViewer_Conditional_2_For_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "mat-tab", 17);
      }
      if (rf & 2) {
        const tab_r3 = ctx.$implicit;
        \u0275\u0275property("label", tab_r3.name);
      }
    }
    function ExampleViewer_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "mat-tab-group", 16, 1);
        \u0275\u0275listener("selectedTabChange", function ExampleViewer_Conditional_2_Template_mat_tab_group_selectedTabChange_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1.onTabIndexChange($event.index));
        });
        \u0275\u0275repeaterCreate(2, ExampleViewer_Conditional_2_For_3_Template, 1, 1, "mat-tab", 17, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275property("selectedIndex", ctx_r1.selectedTabIndex());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx_r1.tabs());
      }
    }
    function ExampleViewer_Conditional_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 7)(1, "docs-icon");
        \u0275\u0275text(2, "code");
        \u0275\u0275elementEnd();
        \u0275\u0275text(3, "\u663E\u793A\u4EE3\u7801");
        \u0275\u0275elementEnd();
      }
    }
    function ExampleViewer_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "docs-icon");
        \u0275\u0275text(1, "code_off");
        \u0275\u0275elementEnd();
      }
    }
    function ExampleViewer_ng_container_11_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function ExampleViewer_Conditional_12_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 19);
        \u0275\u0275element(1, "path", 21);
        \u0275\u0275elementEnd();
      }
    }
    function ExampleViewer_Conditional_12_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 20);
        \u0275\u0275element(1, "path", 22);
        \u0275\u0275elementEnd();
      }
    }
    function ExampleViewer_Conditional_12_Template(rf, ctx) {
      if (rf & 1) {
        const _r4 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 18);
        \u0275\u0275listener("click", function ExampleViewer_Conditional_12_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r4);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1.toggleExampleVisibility());
        });
        \u0275\u0275elementStart(1, "i", 9);
        \u0275\u0275conditionalCreate(2, ExampleViewer_Conditional_12_Conditional_2_Template, 2, 0, "svg", 19)(3, ExampleViewer_Conditional_12_Conditional_3_Template, 2, 0, "svg", 20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275property("matTooltip", \u0275\u0275interpolate1("", ctx_r1.expanded() ? "Collapse" : "Expand", " example"));
        \u0275\u0275attribute("aria-label", (ctx_r1.expanded() ? "Collapse" : "Expand") + " code example");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx_r1.expanded() ? 2 : 3);
      }
    }
    function ExampleViewer_Conditional_13_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "div", 25);
      }
      if (rf & 2) {
        \u0275\u0275property("innerHTML", ctx, \u0275\u0275sanitizeHtml);
      }
    }
    function ExampleViewer_Conditional_13_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 23);
        \u0275\u0275element(1, "button", 24);
        \u0275\u0275conditionalCreate(2, ExampleViewer_Conditional_13_Conditional_2_Template, 1, 1, "div", 25);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_3_0 = void 0;
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275classProp("shell", ctx_r1.snippetCode()?.shell);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_3_0 = ctx_r1.snippetCode()?.sanitizedContent) ? 2 : -1, tmp_3_0);
      }
    }
    function ExampleViewer_Conditional_14_ng_container_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function ExampleViewer_Conditional_14_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 15);
        \u0275\u0275template(1, ExampleViewer_Conditional_14_ng_container_1_Template, 1, 0, "ng-container", 26);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275property("ngComponentOutlet", ctx_r1.exampleComponent);
      }
    }
    function ExampleViewer_ng_template_15_Conditional_0_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 27)(1, "i", 9);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(2, "svg", 10);
        \u0275\u0275element(3, "path", 29);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(3);
        \u0275\u0275property("href", ctx_r1.githubUrl(), \u0275\u0275sanitizeUrl);
      }
    }
    function ExampleViewer_ng_template_15_Conditional_0_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 28)(1, "i", 9);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(2, "svg", 30);
        \u0275\u0275element(3, "path", 31);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(3);
        \u0275\u0275property("href", ctx_r1.stackblitzUrl(), \u0275\u0275sanitizeUrl);
      }
    }
    function ExampleViewer_ng_template_15_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, ExampleViewer_ng_template_15_Conditional_0_Conditional_0_Template, 4, 1, "a", 27);
        \u0275\u0275conditionalCreate(1, ExampleViewer_ng_template_15_Conditional_0_Conditional_1_Template, 4, 1, "a", 28);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275conditional(ctx_r1.githubUrl() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.stackblitzUrl() ? 1 : -1);
      }
    }
    function ExampleViewer_ng_template_15_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, ExampleViewer_ng_template_15_Conditional_0_Template, 2, 2);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275conditional(ctx_r1.exampleComponent ? 0 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _ExampleViewer,
      selectors: [["docs-example-viewer"]],
      inputs: {
        exampleMetadata: [1, "metadata", "exampleMetadata"],
        githubUrl: [1, "githubUrl"],
        stackblitzUrl: [1, "stackblitzUrl"]
      },
      decls: 17,
      vars: 12,
      consts: [["openCodeInExternalProvider", ""], ["codeTabs", ""], ["role", "group", 1, "docs-example-viewer"], [1, "docs-example-viewer-actions"], ["animationDuration", "0ms", "mat-stretch-tabs", "false", 3, "selectedIndex"], [1, "docs-example-viewer-icons"], ["type", "button", "role", "switch", "matTooltipPosition", "above", 1, "docs-example-code-toggle", 3, "click", "matTooltip"], [1, "docs-example-show-code"], ["type", "button", "matTooltip", "\u590D\u5236\u793A\u4F8B\u94FE\u63A5", "matTooltipPosition", "above", 1, "docs-example-copy-link", 3, "click"], ["aria-hidden", "true"], ["aria-hidden", "true", "width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "inherit", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M11 17H7C5.61667 17 4.4375 16.5125 3.4625 15.5375C2.4875 14.5625 2 13.3833 2 12C2 10.6167 2.4875 9.4375 3.4625 8.4625C4.4375 7.4875 5.61667 7 7 7H11V9H7C6.16667 9 5.45833 9.29167 4.875 9.875C4.29167 10.4583 4 11.1667 4 12C4 12.8333 4.29167 13.5417 4.875 14.125C5.45833 14.7083 6.16667 15 7 15H11V17ZM8 13V11H16V13H8ZM13 17V15H17C17.8333 15 18.5417 14.7083 19.125 14.125C19.7083 13.5417 20 12.8333 20 12C20 11.1667 19.7083 10.4583 19.125 9.875C18.5417 9.29167 17.8333 9 17 9H13V7H17C18.3833 7 19.5625 7.4875 20.5375 8.4625C21.5125 9.4375 22 10.6167 22 12C22 13.3833 21.5125 14.5625 20.5375 15.5375C19.5625 16.5125 18.3833 17 17 17H13Z", "fill", "inherit"], [4, "ngTemplateOutlet"], ["type", "button", "matTooltipPosition", "above", 3, "matTooltip"], [1, "docs-example-viewer-code-wrapper", 3, "shell"], [1, "docs-example-viewer-preview"], ["animationDuration", "0ms", "mat-stretch-tabs", "false", 3, "selectedTabChange", "selectedIndex"], [3, "label"], ["type", "button", "matTooltipPosition", "above", 3, "click", "matTooltip"], ["aria-hidden", "true", "xmlns", "http://www.w3.org/2000/svg", "width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none"], ["aria-hidden", "true", "xmlns", "http://www.w3.org/2000/svg", "width", "24", "height", "24", "fill", "none"], ["d", "M3 21v-8h2v4.6L17.6 5H13V3h8v8h-2V6.4L6.4 19H11v2H3Z"], ["fill", "var(--quaternary-contrast)", "d", "M3.4 22 2 20.6 8.6 14H4v-2h8v8h-2v-4.6L3.4 22ZM12 12V4h2v4.6L20.6 2 22 3.4 15.4 10H20v2h-8Z"], [1, "docs-example-viewer-code-wrapper"], ["docs-copy-source-code", ""], [1, "docs-example-code-block", 3, "innerHTML"], [4, "ngComponentOutlet"], ["target", "_blank", "aria-label", "\u5728 GitHub \u4E0A\u6253\u5F00\u793A\u4F8B", "matTooltip", "\u5728 GitHub \u4E0A\u6253\u5F00\u793A\u4F8B", "matTooltipPosition", "above", 1, "docs-example-github-link", 3, "href"], ["target", "_blank", "aria-label", "\u5728 StackBlitz \u4E2D\u7F16\u8F91\u793A\u4F8B", "matTooltip", "\u5728 StackBlitz \u4E2D\u7F16\u8F91\u793A\u4F8B", "matTooltipPosition", "above", 1, "docs-example-stackblitz-link", 3, "href"], ["fill-rule", "evenodd", "clip-rule", "evenodd", "d", "M9.16141 22.8681C9.16141 22.5894 9.15159 21.8509 9.14614 20.8707C5.96014 21.5798 5.28759 19.296 5.28759 19.296C4.76668 17.9389 4.01559 17.5778 4.01559 17.5778C2.97541 16.8485 4.09414 16.8638 4.09414 16.8638C5.24396 16.9467 5.84886 18.0747 5.84886 18.0747C6.8705 19.8692 8.52923 19.3516 9.18268 19.0505C9.28686 18.2912 9.5825 17.7736 9.90977 17.4801C7.36632 17.184 4.69196 16.176 4.69196 11.6754C4.69196 10.3936 5.13868 9.34523 5.87123 8.52377C5.75396 8.22705 5.36014 7.03305 5.98359 5.41577C5.98359 5.41577 6.94577 5.09996 9.13359 6.61959C10.0467 6.35941 11.0269 6.2285 12.0016 6.22414C12.9741 6.2285 13.9538 6.35941 14.869 6.61959C17.0558 5.09996 18.0163 5.41577 18.0163 5.41577C18.6414 7.0325 18.2481 8.2265 18.1298 8.52377C18.864 9.34523 19.3069 10.3936 19.3069 11.6754C19.3069 16.1874 16.6287 17.1801 14.077 17.4709C14.4889 17.8336 14.8543 18.5503 14.8543 19.6461C14.8543 21.2165 14.8396 22.4836 14.8396 22.8681C14.8396 23.1829 15.0463 23.5478 15.6278 23.4327C20.1758 21.877 23.4545 17.4774 23.4545 12.2907C23.4545 5.80359 18.3256 0.54541 11.9994 0.54541C5.67432 0.54541 0.54541 5.80359 0.54541 12.2907C0.545956 17.479 3.82796 21.8814 8.37977 23.4343C8.95196 23.5418 9.16141 23.179 9.16141 22.8681Z", "fill", "inherit"], ["width", "24", "height", "24", "viewBox", "0 0 356 511", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["fill-rule", "evenodd", "clip-rule", "evenodd", "d", "M138.719 150.22C62.6928 232.614 0.340573 300.4 0.158928 300.856C-0.0227172 301.311 33.9559 301.799 75.6665 301.939L151.505 302.195L117.656 396.511C74.7852 515.966 76.7972 510.288 77.3522 510.288C78.2145 510.288 355.296 209.735 355.296 208.799C355.296 208.245 325.263 207.879 279.943 207.879C233.709 207.879 204.591 207.518 204.591 206.943C204.591 206.428 220.136 162.751 239.137 109.883C279.06 -1.20153 278.545 0.264614 277.638 0.347453C277.26 0.382384 214.746 67.8247 138.719 150.22Z"]],
      template: function ExampleViewer_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "div", 2)(1, "header", 3);
          \u0275\u0275conditionalCreate(2, ExampleViewer_Conditional_2_Template, 4, 1, "mat-tab-group", 4);
          \u0275\u0275elementStart(3, "div", 5)(4, "button", 6);
          \u0275\u0275listener("click", function ExampleViewer_Template_button_click_4_listener() {
            return ctx.toggleCodeVisibility();
          });
          \u0275\u0275conditionalCreate(5, ExampleViewer_Conditional_5_Template, 4, 0, "span", 7)(6, ExampleViewer_Conditional_6_Template, 2, 0, "docs-icon");
          \u0275\u0275elementEnd();
          \u0275\u0275elementStart(7, "button", 8);
          \u0275\u0275listener("click", function ExampleViewer_Template_button_click_7_listener() {
            return ctx.copyLink();
          });
          \u0275\u0275elementStart(8, "i", 9);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(9, "svg", 10);
          \u0275\u0275element(10, "path", 11);
          \u0275\u0275elementEnd()()();
          \u0275\u0275template(11, ExampleViewer_ng_container_11_Template, 1, 0, "ng-container", 12);
          \u0275\u0275conditionalCreate(12, ExampleViewer_Conditional_12_Template, 4, 4, "button", 13);
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(13, ExampleViewer_Conditional_13_Template, 3, 3, "div", 14);
          \u0275\u0275conditionalCreate(14, ExampleViewer_Conditional_14_Template, 2, 1, "div", 15);
          \u0275\u0275template(15, ExampleViewer_ng_template_15_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          const openCodeInExternalProvider_r5 = \u0275\u0275reference(16);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.showCode() ? 2 : -1);
          \u0275\u0275advance(2);
          \u0275\u0275classProp("docs-example-code-toggle__show", !ctx.showCode());
          \u0275\u0275property("matTooltip", ctx.showCode() ? "Hide code" : "Show code");
          \u0275\u0275attribute("aria-checked", ctx.showCode())("aria-label", ctx.showCode() ? "Hide code" : "Show code");
          \u0275\u0275advance();
          \u0275\u0275conditional(!ctx.showCode() ? 5 : 6);
          \u0275\u0275advance(2);
          \u0275\u0275attribute("aria-label", "Copy link to " + ctx.exampleMetadata()?.title + " example to the clipboard");
          \u0275\u0275advance(4);
          \u0275\u0275property("ngTemplateOutlet", openCodeInExternalProvider_r5);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.expandable() ? 12 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showCode() ? 13 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.exampleComponent ? 14 : -1);
        }
      },
      dependencies: [CopySourceCodeButton, MatTabGroup, MatTab, MatTooltip, IconComponent, NgTemplateOutlet, NgComponentOutlet],
      styles: [".docs-dark-mode   [_nghost-%COMP%]   .docs-example-viewer-preview[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n  background: var(--%NS%primary-constrast);\n}\n@media screen and (prefers-color-scheme: dark) {\n  [_nghost-%COMP%]   .docs-example-viewer-preview[_ngcontent-%COMP%] {\n    color: var(--%NS%primary-contrast);\n    background: var(--%NS%primary-constrast);\n  }\n}\n.docs-light-mode   [_nghost-%COMP%]   .docs-example-viewer-preview[_ngcontent-%COMP%] {\n  background: var(--%NS%page-background);\n}\n\n.docs-example-viewer[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n\n.docs-example-viewer-actions[_ngcontent-%COMP%] {\n  background: var(--%NS%subtle-purple);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  border-bottom: 1px solid var(--%NS%senary-contrast);\n  transition: background 0.3s ease, border-color 0.3s ease;\n  padding-inline-end: 0.65rem;\n  font-family: var(--%NS%inter-tight-font);\n  height: 3rem;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   mat-tab-group[_ngcontent-%COMP%] {\n  max-width: calc(100% - 140px);\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-of-type {\n  background-image: var(--%NS%purple-to-blue-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n  padding: 0.7rem 1.1rem;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  width: 100%;\n  justify-content: flex-end;\n  padding-inline-start: 1rem;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n  cursor: pointer;\n  height: 24px;\n  width: 24px;\n  color: var(--%NS%quaternary-contrast);\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], \n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {\n  transition: fill 0.3s ease;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], \n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  fill: currentColor;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%tertiary-contrast);\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   .docs-example-code-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: auto;\n}\n.docs-example-viewer-actions[_ngcontent-%COMP%]   .docs-example-viewer-icons[_ngcontent-%COMP%]   .docs-example-code-toggle[_ngcontent-%COMP%]   .docs-example-show-code[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n\n.docs-example-viewer-code-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  font-size: 0.875rem;\n  transition: border-color 0.3s ease;\n  container: viewerblock/inline-size;\n  background-color: var(--%NS%octonary-contrast);\n}\n.docs-example-viewer-code-wrapper[_ngcontent-%COMP%]   button[docs-copy-source-code][_ngcontent-%COMP%] {\n  top: 0.31rem;\n}\n.docs-example-viewer-code-wrapper[_ngcontent-%COMP%]   .docs-example-code-block[_ngcontent-%COMP%] {\n  overflow: auto;\n  max-height: 35rem;\n}\n\n/*# sourceMappingURL=example-viewer.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExampleViewer, [{
    type: Component,
    args: [{
      selector: "docs-example-viewer",
      imports: [CopySourceCodeButton, MatTabGroup, MatTab, MatTooltip, IconComponent, NgTemplateOutlet, NgComponentOutlet],
      template: `<div class="docs-example-viewer" role="group">
  <header class="docs-example-viewer-actions">
    @if (showCode()) {
      <mat-tab-group
        #codeTabs
        animationDuration="0ms"
        mat-stretch-tabs="false"
        [selectedIndex]="selectedTabIndex()"
        (selectedTabChange)="onTabIndexChange($event.index)"
      >
        @for (tab of tabs(); track tab) {
          <mat-tab [label]="tab.name" />
        }
      </mat-tab-group>
    }

    <div class="docs-example-viewer-icons">
      <button
        type="button"
        role="switch"
        class="docs-example-code-toggle"
        [class.docs-example-code-toggle__show]="!showCode()"
        [attr.aria-checked]="showCode()"
        [attr.aria-label]="showCode() ? 'Hide code' : 'Show code'"
        (click)="toggleCodeVisibility()"
        [matTooltip]="showCode() ? 'Hide code' : 'Show code'"
        matTooltipPosition="above"
      >
        @if (!showCode()) {
          <span class="docs-example-show-code"><docs-icon>code</docs-icon>\u663E\u793A\u4EE3\u7801</span>
        } @else {
          <docs-icon>code_off</docs-icon>
        }
      </button>
      <button
        type="button"
        class="docs-example-copy-link"
        [attr.aria-label]="'Copy link to ' + exampleMetadata()?.title + ' example to the clipboard'"
        (click)="copyLink()"
        matTooltip="\u590D\u5236\u793A\u4F8B\u94FE\u63A5"
        matTooltipPosition="above"
      >
        <i aria-hidden="true">
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="inherit"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- link icon -->
            <path
              d="M11 17H7C5.61667 17 4.4375 16.5125 3.4625 15.5375C2.4875 14.5625 2 13.3833 2 12C2 10.6167 2.4875 9.4375 3.4625 8.4625C4.4375 7.4875 5.61667 7 7 7H11V9H7C6.16667 9 5.45833 9.29167 4.875 9.875C4.29167 10.4583 4 11.1667 4 12C4 12.8333 4.29167 13.5417 4.875 14.125C5.45833 14.7083 6.16667 15 7 15H11V17ZM8 13V11H16V13H8ZM13 17V15H17C17.8333 15 18.5417 14.7083 19.125 14.125C19.7083 13.5417 20 12.8333 20 12C20 11.1667 19.7083 10.4583 19.125 9.875C18.5417 9.29167 17.8333 9 17 9H13V7H17C18.3833 7 19.5625 7.4875 20.5375 8.4625C21.5125 9.4375 22 10.6167 22 12C22 13.3833 21.5125 14.5625 20.5375 15.5375C19.5625 16.5125 18.3833 17 17 17H13Z"
              fill="inherit"
            />
          </svg>
        </i>
      </button>
      <ng-container *ngTemplateOutlet="openCodeInExternalProvider" />
      @if (expandable()) {
        <button
          type="button"
          (click)="toggleExampleVisibility()"
          [attr.aria-label]="(expanded() ? 'Collapse' : 'Expand') + ' code example'"
          matTooltip="{{ expanded() ? 'Collapse' : 'Expand' }} example"
          matTooltipPosition="above"
        >
          <i aria-hidden="true">
            @if (!expanded()) {
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <!-- Expand arrow -->
                <path d="M3 21v-8h2v4.6L17.6 5H13V3h8v8h-2V6.4L6.4 19H11v2H3Z" />
              </svg>
            } @else {
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
              >
                <path
                  fill="var(--quaternary-contrast)"
                  d="M3.4 22 2 20.6 8.6 14H4v-2h8v8h-2v-4.6L3.4 22ZM12 12V4h2v4.6L20.6 2 22 3.4 15.4 10H20v2h-8Z"
                />
              </svg>
            }
          </i>
        </button>
      }
    </div>
  </header>

  @if (showCode()) {
    <div class="docs-example-viewer-code-wrapper" [class.shell]="snippetCode()?.shell">
      <button docs-copy-source-code></button>
      @if (snippetCode()?.sanitizedContent; as content) {
        <div class="docs-example-code-block" [innerHTML]="content"></div>
      }
    </div>
  }

  @if (exampleComponent) {
    <div class="docs-example-viewer-preview">
      <ng-container *ngComponentOutlet="exampleComponent" />
    </div>
  }

  <ng-template #openCodeInExternalProvider>
    @if (exampleComponent) {
      @if (githubUrl()) {
        <a
          [href]="githubUrl()"
          target="_blank"
          class="docs-example-github-link"
          aria-label="\u5728 GitHub \u4E0A\u6253\u5F00\u793A\u4F8B"
          matTooltip="\u5728 GitHub \u4E0A\u6253\u5F00\u793A\u4F8B"
          matTooltipPosition="above"
        >
          <i aria-hidden="true">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="inherit"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.16141 22.8681C9.16141 22.5894 9.15159 21.8509 9.14614 20.8707C5.96014 21.5798 5.28759 19.296 5.28759 19.296C4.76668 17.9389 4.01559 17.5778 4.01559 17.5778C2.97541 16.8485 4.09414 16.8638 4.09414 16.8638C5.24396 16.9467 5.84886 18.0747 5.84886 18.0747C6.8705 19.8692 8.52923 19.3516 9.18268 19.0505C9.28686 18.2912 9.5825 17.7736 9.90977 17.4801C7.36632 17.184 4.69196 16.176 4.69196 11.6754C4.69196 10.3936 5.13868 9.34523 5.87123 8.52377C5.75396 8.22705 5.36014 7.03305 5.98359 5.41577C5.98359 5.41577 6.94577 5.09996 9.13359 6.61959C10.0467 6.35941 11.0269 6.2285 12.0016 6.22414C12.9741 6.2285 13.9538 6.35941 14.869 6.61959C17.0558 5.09996 18.0163 5.41577 18.0163 5.41577C18.6414 7.0325 18.2481 8.2265 18.1298 8.52377C18.864 9.34523 19.3069 10.3936 19.3069 11.6754C19.3069 16.1874 16.6287 17.1801 14.077 17.4709C14.4889 17.8336 14.8543 18.5503 14.8543 19.6461C14.8543 21.2165 14.8396 22.4836 14.8396 22.8681C14.8396 23.1829 15.0463 23.5478 15.6278 23.4327C20.1758 21.877 23.4545 17.4774 23.4545 12.2907C23.4545 5.80359 18.3256 0.54541 11.9994 0.54541C5.67432 0.54541 0.54541 5.80359 0.54541 12.2907C0.545956 17.479 3.82796 21.8814 8.37977 23.4343C8.95196 23.5418 9.16141 23.179 9.16141 22.8681Z"
                fill="inherit"
              />
            </svg>
          </i>
        </a>
      }
      @if (stackblitzUrl()) {
        <a
          [href]="stackblitzUrl()"
          target="_blank"
          class="docs-example-stackblitz-link"
          aria-label="\u5728 StackBlitz \u4E2D\u7F16\u8F91\u793A\u4F8B"
          matTooltip="\u5728 StackBlitz \u4E2D\u7F16\u8F91\u793A\u4F8B"
          matTooltipPosition="above"
        >
          <i aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 356 511"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M138.719 150.22C62.6928 232.614 0.340573 300.4 0.158928 300.856C-0.0227172 301.311 33.9559 301.799 75.6665 301.939L151.505 302.195L117.656 396.511C74.7852 515.966 76.7972 510.288 77.3522 510.288C78.2145 510.288 355.296 209.735 355.296 208.799C355.296 208.245 325.263 207.879 279.943 207.879C233.709 207.879 204.591 207.518 204.591 206.943C204.591 206.428 220.136 162.751 239.137 109.883C279.06 -1.20153 278.545 0.264614 277.638 0.347453C277.26 0.382384 214.746 67.8247 138.719 150.22Z"
              />
            </svg>
          </i>
        </a>
      }
    }
  </ng-template>
</div>
`,
      styles: [".docs-dark-mode :host .docs-example-viewer-preview {\n  color: var(--primary-contrast);\n  background: var(--primary-constrast);\n}\n@media screen and (prefers-color-scheme: dark) {\n  :host .docs-example-viewer-preview {\n    color: var(--primary-contrast);\n    background: var(--primary-constrast);\n  }\n}\n.docs-light-mode :host .docs-example-viewer-preview {\n  background: var(--page-background);\n}\n\n.docs-example-viewer {\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n\n.docs-example-viewer-actions {\n  background: var(--subtle-purple);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  border-bottom: 1px solid var(--senary-contrast);\n  transition: background 0.3s ease, border-color 0.3s ease;\n  padding-inline-end: 0.65rem;\n  font-family: var(--inter-tight-font);\n  height: 3rem;\n}\n.docs-example-viewer-actions mat-tab-group {\n  max-width: calc(100% - 140px);\n}\n.docs-example-viewer-actions span:first-of-type {\n  background-image: var(--purple-to-blue-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n  padding: 0.7rem 1.1rem;\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  margin: 0;\n  word-wrap: break-word;\n  width: fit-content;\n}\n.docs-example-viewer-actions .docs-example-viewer-icons {\n  display: flex;\n  gap: 0.75rem;\n  width: 100%;\n  justify-content: flex-end;\n  padding-inline-start: 1rem;\n}\n.docs-example-viewer-actions .docs-example-viewer-icons a,\n.docs-example-viewer-actions .docs-example-viewer-icons button {\n  padding: 0;\n  margin: 0;\n  cursor: pointer;\n  height: 24px;\n  width: 24px;\n  color: var(--quaternary-contrast);\n}\n.docs-example-viewer-actions .docs-example-viewer-icons a path,\n.docs-example-viewer-actions .docs-example-viewer-icons button path {\n  transition: fill 0.3s ease;\n}\n.docs-example-viewer-actions .docs-example-viewer-icons a svg,\n.docs-example-viewer-actions .docs-example-viewer-icons button svg {\n  fill: currentColor;\n}\n.docs-example-viewer-actions .docs-example-viewer-icons a:hover,\n.docs-example-viewer-actions .docs-example-viewer-icons button:hover {\n  color: var(--tertiary-contrast);\n}\n.docs-example-viewer-actions .docs-example-viewer-icons .docs-example-code-toggle {\n  display: flex;\n  align-items: center;\n  width: auto;\n}\n.docs-example-viewer-actions .docs-example-viewer-icons .docs-example-code-toggle .docs-example-show-code {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n\n.docs-example-viewer-code-wrapper {\n  position: relative;\n  font-size: 0.875rem;\n  transition: border-color 0.3s ease;\n  container: viewerblock/inline-size;\n  background-color: var(--octonary-contrast);\n}\n.docs-example-viewer-code-wrapper button[docs-copy-source-code] {\n  top: 0.31rem;\n}\n.docs-example-viewer-code-wrapper .docs-example-code-block {\n  overflow: auto;\n  max-height: 35rem;\n}\n\n/*# sourceMappingURL=example-viewer.component.css.map */\n"]
    }]
  }], null, {
    exampleMetadata: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "metadata",
        required: false
      }]
    }],
    githubUrl: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "githubUrl",
        required: false
      }]
    }],
    stackblitzUrl: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "stackblitzUrl",
        required: false
      }]
    }]
  });
})();
var TOC_HOST_ELEMENT_NAME = "docs-table-of-contents";
var DOCS_VIEWER_SELECTOR = "docs-viewer, main[docsViewer]";
var DOCS_CODE_SELECTOR = ".docs-code";
var DOCS_CODE_MUTLIFILE_SELECTOR = ".docs-code-multifile";
var DOCS_CODE_TAB_GROUP_SELECTOR = ".docs-tab-group";
var DOCS_CODE_TAB_SELECTOR = ".docs-tab";
var GITHUB_CONTENT_URL = "https://github.com/angular/angular/blob/{{BUILD_SCM_ABBREV_HASH}}";
var DocViewer = class _DocViewer {
  docContent = input(...ngDevMode ? [void 0, {
    debugName: "docContent"
  }] : []);
  hasToc = input(false, ...ngDevMode ? [{
    debugName: "hasToc"
  }] : []);
  contentLoaded = output();
  destroyRef = inject(DestroyRef);
  document = inject(DOCUMENT);
  elementRef = inject(ElementRef);
  location = inject(Location);
  navigationState = inject(NavigationState);
  router = inject(Router);
  viewContainer = inject(ViewContainerRef);
  environmentInjector = inject(EnvironmentInjector);
  injector = inject(Injector);
  appRef = inject(ApplicationRef);
  sanitizer = inject(DomSanitizer);
  animateContent = false;
  pendingTasks = inject(PendingTasks);
  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  preserveInitialContent = true;
  countOfExamples = 0;
  constructor() {
    effect(async () => {
      const removeTask = this.pendingTasks.add();
      await this.renderContentsAndRunClientSetup(this.docContent());
      removeTask();
    });
  }
  async renderContentsAndRunClientSetup(content) {
    const contentContainer = this.elementRef.nativeElement;
    if (content) {
      const shouldPreserveExistingContent = this.shouldPreserveExistingContent(contentContainer);
      if (this.isBrowser && !shouldPreserveExistingContent && !this.document.startViewTransition) {
        this.animateContent = true;
      }
      this.preserveInitialContent = false;
      if (!shouldPreserveExistingContent) {
        contentContainer.innerHTML = content;
      }
    }
    if (this.isBrowser) {
      this.setupAnchorListeners(contentContainer);
      this.rewriteRelativeAnchors(contentContainer);
      await this.loadExamples();
      this.loadCopySourceCodeButtons();
      this.loadCopyLinkAnchors(contentContainer);
      this.constructTabs(contentContainer);
      this.setupVideoFacades(contentContainer);
    }
    this.loadBreadcrumb(contentContainer);
    this.loadIcons(contentContainer);
    this.renderTableOfContents(contentContainer);
    this.contentLoaded.emit();
  }
  shouldPreserveExistingContent(contentContainer) {
    return this.preserveInitialContent && (contentContainer.childElementCount > 0 || (contentContainer.textContent?.trim() ?? "") !== "");
  }
  async loadExamples() {
    const multifileCodeExamples = Array.from(this.elementRef.nativeElement.querySelectorAll(DOCS_CODE_MUTLIFILE_SELECTOR));
    for (let placeholder of multifileCodeExamples) {
      const path = placeholder.getAttribute("path");
      const snippets = this.getCodeSnippetsFromMultifileWrapper(placeholder);
      await this.renderExampleViewerComponents(placeholder, snippets, path);
    }
    const docsCodeElements = this.elementRef.nativeElement.querySelectorAll(DOCS_CODE_SELECTOR);
    for (const placeholder of docsCodeElements) {
      const snippet = this.getStandaloneCodeSnippet(placeholder);
      if (snippet) {
        await this.renderExampleViewerComponents(placeholder, [snippet], snippet.name);
      }
    }
  }
  renderTableOfContents(element) {
    if (!this.hasToc()) {
      return;
    }
    let firstHeading = element.querySelector("h2,h3[id]");
    if (!firstHeading) {
      return;
    }
    const parentEl = firstHeading.parentElement;
    if (parentEl && parentEl.classList.contains("docs-card-container-header")) {
      firstHeading = parentEl.parentElement;
    }
    let tocHostElement = element.querySelector(TOC_HOST_ELEMENT_NAME);
    if (!tocHostElement) {
      tocHostElement = this.document.createElement(TOC_HOST_ELEMENT_NAME);
      tocHostElement.setAttribute(TOC_SKIP_CONTENT_MARKER, "true");
      firstHeading?.parentNode?.insertBefore(tocHostElement, firstHeading);
    }
    this.renderComponent(TableOfContents, tocHostElement, {
      contentSourceElement: element
    });
  }
  async renderExampleViewerComponents(placeholder, snippets, path) {
    const preview = Boolean(placeholder.getAttribute("preview"));
    const hideCode = Boolean(placeholder.getAttribute("hideCode"));
    const title = placeholder.getAttribute("header") ?? void 0;
    const style = placeholder.getAttribute("style") ?? void 0;
    const firstCodeSnippetTitle = snippets.length > 0 ? snippets[0].title ?? snippets[0].name : void 0;
    const exampleRef = this.viewContainer.createComponent(ExampleViewer);
    this.countOfExamples++;
    exampleRef.setInput("metadata", {
      title: title ?? firstCodeSnippetTitle,
      path,
      files: snippets,
      preview,
      hideCode,
      id: this.countOfExamples,
      style
    });
    exampleRef.setInput("githubUrl", `${GITHUB_CONTENT_URL}/${snippets[0].name}`);
    exampleRef.setInput("stackblitzUrl", null);
    placeholder.parentElement.replaceChild(exampleRef.location.nativeElement, placeholder);
    await exampleRef.instance.renderExample();
  }
  getCodeSnippetsFromMultifileWrapper(element) {
    const tabs = Array.from(element.querySelectorAll(DOCS_CODE_SELECTOR));
    return tabs.map((tab) => ({
      name: tab.getAttribute("path") ?? tab.getAttribute("header") ?? "",
      sanitizedContent: this.sanitizer.bypassSecurityTrustHtml(tab.innerHTML),
      visibleLinesRange: tab.getAttribute("visibleLines") ?? void 0,
      shell: tab.classList.contains("shell"),
      title: tab.getAttribute("header") ?? void 0
    }));
  }
  getStandaloneCodeSnippet(element) {
    const visibleLines = element.getAttribute("visibleLines") ?? void 0;
    const preview = element.getAttribute("preview");
    if (!visibleLines && !preview) {
      return null;
    }
    const content = element.querySelector("pre");
    const path = element.getAttribute("path");
    const title = element.getAttribute("header") ?? void 0;
    return {
      title,
      name: path,
      sanitizedContent: content?.outerHTML ? this.sanitizer.bypassSecurityTrustHtml(content.outerHTML) : "",
      visibleLinesRange: visibleLines,
      shell: element.classList.contains("shell")
    };
  }
  loadCopySourceCodeButtons() {
    const staticCodeSnippets = Array.from(this.elementRef.nativeElement.querySelectorAll(".docs-code:not([mermaid],[hideCopy],.docs-no-copy)"));
    for (let codeSnippet of staticCodeSnippets) {
      const copySourceCodeButton = this.viewContainer.createComponent(CopySourceCodeButton);
      codeSnippet.appendChild(copySourceCodeButton.location.nativeElement);
    }
  }
  loadCopyLinkAnchors(element) {
    const docsAnchors = Array.from(element.querySelectorAll("a.docs-anchor"));
    for (const anchor of docsAnchors) {
      const href = anchor.getAttribute("href");
      const label = anchor.textContent;
      const copyLinkButtonRef = this.viewContainer.createComponent(CopyLinkButton);
      copyLinkButtonRef.setInput("href", href);
      copyLinkButtonRef.setInput("label", label);
      copyLinkButtonRef.setInput("matTooltip", `Copy link to ${label}`);
      anchor.appendChild(copyLinkButtonRef.location.nativeElement);
    }
  }
  loadBreadcrumb(element) {
    const breadcrumbPlaceholder = element.querySelector("docs-breadcrumb");
    const activeNavigationItem = this.navigationState.activeNavigationItem();
    if (breadcrumbPlaceholder && !!activeNavigationItem?.parent) {
      this.renderComponent(Breadcrumb, breadcrumbPlaceholder);
    }
  }
  loadIcons(element) {
    element.querySelectorAll("docs-icon:not([docs-copy-source-code] docs-icon)").forEach((iconsPlaceholder) => {
      this.renderComponent(IconComponent, iconsPlaceholder);
    });
  }
  renderComponent(type, hostElement, inputs) {
    const componentRef = createComponent(type, {
      hostElement,
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector
    });
    if (inputs) {
      for (const [name, value] of Object.entries(inputs)) {
        componentRef.setInput(name, value);
      }
    }
    this.appRef.attachView(componentRef.hostView);
    if (this.isBrowser) {
      this.destroyRef.onDestroy(() => componentRef.destroy());
    }
    return componentRef;
  }
  setupAnchorListeners(element) {
    element.querySelectorAll(`a[href]`).forEach((anchor) => {
      const url = new URL(anchor.href);
      const isExternalLink2 = url.origin !== this.document.location.origin;
      if (isExternalLink2) {
        return;
      }
      fromEvent(anchor, "click").pipe(takeUntilDestroyed(this.destroyRef)).subscribe((e) => {
        const closestAnchor = e.target.closest("a");
        if (closestAnchor?.target && closestAnchor.target !== "self") {
          return;
        }
        const hrefAttr = closestAnchor?.getAttribute?.("href");
        if (!hrefAttr) {
          return;
        }
        let relativeUrl;
        if (hrefAttr.startsWith("http")) {
          const url2 = new URL(hrefAttr);
          relativeUrl = `${url2.pathname}${url2.hash}${url2.search}`;
        } else {
          relativeUrl = hrefAttr;
        }
        const scrollToElementExists = relativeUrl.startsWith(this.location.path() + "#");
        if (!scrollToElementExists) {
          handleHrefClickEventWithRouter(e, this.router, relativeUrl);
        }
      });
    });
  }
  rewriteRelativeAnchors(element) {
    for (const anchor of Array.from(element.querySelectorAll(`a[href^="#"]:not(a[download])`))) {
      const url = new URL(anchor.href);
      anchor.href = this.location.path() + url.hash;
    }
  }
  constructTabs(element) {
    for (const tabGroup of Array.from(element.querySelectorAll(DOCS_CODE_TAB_GROUP_SELECTOR))) {
      const tabs = Array.from(tabGroup.querySelectorAll(DOCS_CODE_TAB_SELECTOR)).map((t) => ({
        label: t.getAttribute("label") ?? "",
        panel: t
      }));
      const tabGroupRef = this.viewContainer.createComponent(TabGroup);
      tabGroupRef.setInput("tabs", tabs);
      tabGroup.parentElement.replaceChild(tabGroupRef.location.nativeElement, tabGroup);
    }
  }
  setupVideoFacades(element) {
    const facades = element.querySelectorAll("a.docs-video-facade");
    for (const facade of Array.from(facades)) {
      const src = facade.getAttribute("data-video-src");
      if (!src) {
        continue;
      }
      if (isFirefox) {
        const thumbnail = facade.querySelector("img.docs-video-thumbnail");
        thumbnail?.addEventListener("error", () => {
          thumbnail.src = thumbnail.src.replace("maxresdefault", "hqdefault");
        }, {
          once: true
        });
        continue;
      }
      const iframe = this.document.createElement("iframe");
      iframe.className = "docs-video";
      iframe.src = src;
      iframe.title = facade.getAttribute("data-video-title") ?? "Video player";
      iframe.setAttribute("allow", "accelerometer; encrypted-media; gyroscope; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("credentialless", "");
      facade.replaceWith(iframe);
    }
  }
  static \u0275fac = function DocViewer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DocViewer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _DocViewer,
    selectors: [["docs-viewer"], ["main", "docsViewer", ""]],
    hostVars: 4,
    hostBindings: function DocViewer_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("docs-animate-content", ctx.animateContent)("docs-with-TOC", ctx.hasToc());
      }
    },
    inputs: {
      docContent: [1, "docContent"],
      hasToc: [1, "hasToc"]
    },
    outputs: {
      contentLoaded: "contentLoaded"
    },
    decls: 0,
    vars: 0,
    template: function DocViewer_Template(rf, ctx) {
    },
    styles: [':host {\n  --%NS%translate-y: clamp(5px, 0.25em, 7px);\n}\n\n.docs-viewer {\n  display: flex;\n  flex-direction: column;\n  padding: 0px;\n  box-sizing: border-box;\n  padding-inline: var(--%NS%layout-padding);\n}\n@media (max-width: 1430px) {\n  .docs-viewer {\n    container: docs-content/inline-size;\n  }\n}\n@media (min-width: 1801px) {\n  .docs-viewer {\n    max-width: var(--%NS%page-width);\n  }\n}\n@media (min-width: 1431px) {\n  .docs-viewer {\n    margin-left: -16rem;\n    width: calc(100% - 16rem);\n  }\n}\n.docs-viewer > *:not(docs-table-of-contents) {\n  max-width: calc(1430px - var(--%NS%secondary-nav-width) - var(--%NS%primary-nav-width) - var(--%NS%layout-padding) * 2);\n}\n.docs-viewer pre {\n  margin-block: 0;\n}\n.docs-viewer h1 .docs-anchor,\n.docs-viewer h2 .docs-anchor,\n.docs-viewer h3 .docs-anchor,\n.docs-viewer h4 .docs-anchor,\n.docs-viewer h5 .docs-anchor,\n.docs-viewer h6 .docs-anchor {\n  margin-block-start: 0.75rem;\n  display: inline-block;\n  color: inherit;\n  max-width: 100%;\n  text-wrap: pretty;\n}\n.docs-viewer h1 .docs-anchor code,\n.docs-viewer h2 .docs-anchor code,\n.docs-viewer h3 .docs-anchor code,\n.docs-viewer h4 .docs-anchor code,\n.docs-viewer h5 .docs-anchor code,\n.docs-viewer h6 .docs-anchor code {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  vertical-align: middle;\n}\n.docs-viewer h1:hover docs-copy-link-button,\n.docs-viewer h2:hover docs-copy-link-button,\n.docs-viewer h3:hover docs-copy-link-button,\n.docs-viewer h4:hover docs-copy-link-button,\n.docs-viewer h5:hover docs-copy-link-button,\n.docs-viewer h6:hover docs-copy-link-button {\n  opacity: 1;\n}\n.docs-viewer h1 {\n  font-size: 2.5rem;\n  margin-block-end: 0;\n}\n.docs-viewer h2 {\n  font-size: 2rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h3 {\n  font-size: 1.5rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h4 {\n  font-size: 1.25rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h5 {\n  font-size: 1rem;\n  margin-block-end: 0;\n}\n.docs-viewer h6 {\n  font-size: 0.875rem;\n  margin-block-end: 0;\n}\n.docs-viewer > :last-child {\n  margin-block-end: 0;\n}\n.docs-viewer a:not(.docs-github-links):not(.docs-card):not(.docs-pill):not(.docs-example-github-link)[href^="http:"]::after, .docs-viewer a:not(.docs-github-links):not(.docs-card):not(.docs-pill):not(.docs-example-github-link)[href^="https:"]::after {\n  display: inline-block;\n  content: "\\e89e";\n  font-family: "Material Symbols Outlined";\n  margin-left: 0.2rem;\n  vertical-align: middle;\n}\n.docs-viewer-scroll-margin-large h2,\n.docs-viewer-scroll-margin-large h3 {\n  scroll-margin: 5em;\n}\n\n.docs-header {\n  margin-block-end: 1rem;\n}\n.docs-header > p:first-child {\n  color: var(--%NS%quaternary-contrast);\n  font-weight: 500;\n  margin: 0;\n}\n\n.docs-page-title {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n}\n.docs-page-title h1 {\n  margin-block: 0;\n  font-size: 2.25rem;\n}\n.docs-page-title a {\n  color: var(--%NS%primary-contrast);\n  height: fit-content;\n}\n.docs-page-title a docs-icon {\n  color: var(--%NS%quaternary-contrast);\n  transition: color 0.3s ease;\n}\n.docs-page-title a:hover docs-icon {\n  color: var(--%NS%primary-contrast);\n}\n\n/*# sourceMappingURL=docs-viewer.component.css.map */\n'],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocViewer, [{
    type: Component,
    args: [{
      selector: DOCS_VIEWER_SELECTOR,
      template: "",
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class.docs-animate-content]": "animateContent",
        "[class.docs-with-TOC]": "hasToc()"
      },
      styles: [':host {\n  --translate-y: clamp(5px, 0.25em, 7px);\n}\n\n.docs-viewer {\n  display: flex;\n  flex-direction: column;\n  padding: 0px;\n  box-sizing: border-box;\n  padding-inline: var(--layout-padding);\n}\n@media (max-width: 1430px) {\n  .docs-viewer {\n    container: docs-content/inline-size;\n  }\n}\n@media (min-width: 1801px) {\n  .docs-viewer {\n    max-width: var(--page-width);\n  }\n}\n@media (min-width: 1431px) {\n  .docs-viewer {\n    margin-left: -16rem;\n    width: calc(100% - 16rem);\n  }\n}\n.docs-viewer > *:not(docs-table-of-contents) {\n  max-width: calc(1430px - var(--secondary-nav-width) - var(--primary-nav-width) - var(--layout-padding) * 2);\n}\n.docs-viewer pre {\n  margin-block: 0;\n}\n.docs-viewer h1 .docs-anchor,\n.docs-viewer h2 .docs-anchor,\n.docs-viewer h3 .docs-anchor,\n.docs-viewer h4 .docs-anchor,\n.docs-viewer h5 .docs-anchor,\n.docs-viewer h6 .docs-anchor {\n  margin-block-start: 0.75rem;\n  display: inline-block;\n  color: inherit;\n  max-width: 100%;\n  text-wrap: pretty;\n}\n.docs-viewer h1 .docs-anchor code,\n.docs-viewer h2 .docs-anchor code,\n.docs-viewer h3 .docs-anchor code,\n.docs-viewer h4 .docs-anchor code,\n.docs-viewer h5 .docs-anchor code,\n.docs-viewer h6 .docs-anchor code {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  vertical-align: middle;\n}\n.docs-viewer h1:hover docs-copy-link-button,\n.docs-viewer h2:hover docs-copy-link-button,\n.docs-viewer h3:hover docs-copy-link-button,\n.docs-viewer h4:hover docs-copy-link-button,\n.docs-viewer h5:hover docs-copy-link-button,\n.docs-viewer h6:hover docs-copy-link-button {\n  opacity: 1;\n}\n.docs-viewer h1 {\n  font-size: 2.5rem;\n  margin-block-end: 0;\n}\n.docs-viewer h2 {\n  font-size: 2rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h3 {\n  font-size: 1.5rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h4 {\n  font-size: 1.25rem;\n  margin-block-end: 0.5rem;\n}\n.docs-viewer h5 {\n  font-size: 1rem;\n  margin-block-end: 0;\n}\n.docs-viewer h6 {\n  font-size: 0.875rem;\n  margin-block-end: 0;\n}\n.docs-viewer > :last-child {\n  margin-block-end: 0;\n}\n.docs-viewer a:not(.docs-github-links):not(.docs-card):not(.docs-pill):not(.docs-example-github-link)[href^="http:"]::after, .docs-viewer a:not(.docs-github-links):not(.docs-card):not(.docs-pill):not(.docs-example-github-link)[href^="https:"]::after {\n  display: inline-block;\n  content: "\\e89e";\n  font-family: "Material Symbols Outlined";\n  margin-left: 0.2rem;\n  vertical-align: middle;\n}\n.docs-viewer-scroll-margin-large h2,\n.docs-viewer-scroll-margin-large h3 {\n  scroll-margin: 5em;\n}\n\n.docs-header {\n  margin-block-end: 1rem;\n}\n.docs-header > p:first-child {\n  color: var(--quaternary-contrast);\n  font-weight: 500;\n  margin: 0;\n}\n\n.docs-page-title {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n}\n.docs-page-title h1 {\n  margin-block: 0;\n  font-size: 2.25rem;\n}\n.docs-page-title a {\n  color: var(--primary-contrast);\n  height: fit-content;\n}\n.docs-page-title a docs-icon {\n  color: var(--quaternary-contrast);\n  transition: color 0.3s ease;\n}\n.docs-page-title a:hover docs-icon {\n  color: var(--primary-contrast);\n}\n\n/*# sourceMappingURL=docs-viewer.component.css.map */\n']
    }]
  }], () => [], {
    docContent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "docContent",
        required: false
      }]
    }],
    hasToc: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hasToc",
        required: false
      }]
    }],
    contentLoaded: [{
      type: Output,
      args: ["contentLoaded"]
    }]
  });
})();
var STORAGE_KEY = "docs-accepts-cookies";
var CookiePopup = class _CookiePopup {
  localStorage = inject(LOCAL_STORAGE);
  hasAccepted = signal(false, ...ngDevMode ? [{
    debugName: "hasAccepted"
  }] : []);
  constructor() {
    try {
      this.hasAccepted.set(this.localStorage?.getItem(STORAGE_KEY) === "true");
    } catch {
      this.hasAccepted.set(false);
    }
  }
  accept() {
    try {
      this.localStorage?.setItem(STORAGE_KEY, "true");
    } catch {
    }
    this.hasAccepted.set(true);
    setCookieConsent("granted");
  }
  static \u0275fac = function CookiePopup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CookiePopup)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    function CookiePopup_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275domElement(2, "img", 2);
        \u0275\u0275domElementStart(3, "p");
        \u0275\u0275text(4, "\u672C\u7AD9\u4F7F\u7528 Google \u7684 Cookie \u6765\u63D0\u4F9B\u670D\u52A1\u5E76\u5206\u6790\u6D41\u91CF\u3002");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElementStart(5, "div", 3)(6, "a", 4);
        \u0275\u0275text(7, "\u4E86\u89E3\u66F4\u591A");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(8, "button", 5);
        \u0275\u0275domListener("click", function CookiePopup_Conditional_0_Template_button_click_8_listener() {
          \u0275\u0275restoreView(_r1);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1.accept());
        });
        \u0275\u0275text(9, "\u597D\u7684\uFF0C\u77E5\u9053\u4E86");
        \u0275\u0275domElementEnd()()();
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _CookiePopup,
      selectors: [["docs-cookie-popup"]],
      decls: 1,
      vars: 1,
      consts: [[1, "docs-cookies-popup", "docs-invert-mode"], [1, "docs-cookies-popup-header"], ["src", "assets/images/angie/greeting.svg", "alt", "", "aria-hidden", "true", 1, "docs-cookies-popup-angie"], [1, "docs-cookies-popup-actions"], ["href", "https://policies.google.com/technologies/cookies", "target", "_blank", "rel", "noopener", "aria-label", "\u4E86\u89E3 Google \u5982\u4F55\u4F7F\u7528 Cookie", "text", "Learn more", 1, "docs-primary-btn"], ["type", "button", "text", "Ok, Got it", "aria-label", "\u597D\uFF0C\u6211\u77E5\u9053\u4E86", 1, "docs-primary-btn", 3, "click"]],
      template: function CookiePopup_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275conditionalCreate(0, CookiePopup_Conditional_0_Template, 10, 0, "div", 0);
        }
        if (rf & 2) {
          \u0275\u0275conditional(!ctx.hasAccepted() ? 0 : -1);
        }
      },
      styles: ["[_nghost-%COMP%] {\n  position: fixed;\n  bottom: 0.5rem;\n  right: 0.5rem;\n  z-index: var(--%NS%z-index-cookie-consent);\n  opacity: 0;\n  visibility: hidden;\n  animation: 1s linear forwards 0.5s _ngcontent-%COMP%_fadeIn;\n}\n\n.docs-cookies-popup[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background-color: var(--%NS%page-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  font-size: 0.875rem;\n  max-width: 265px;\n  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;\n  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);\n}\n.docs-cookies-popup[_ngcontent-%COMP%]   .docs-cookies-popup-header[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n}\n.docs-cookies-popup[_ngcontent-%COMP%]   .docs-cookies-popup-angie[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 52px;\n  height: auto;\n}\n.docs-cookies-popup[_ngcontent-%COMP%]   .docs-cookies-popup-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  width: 100%;\n  margin-block-start: 1rem;\n}\n.docs-cookies-popup[_ngcontent-%COMP%]   .docs-cookies-popup-actions[_ngcontent-%COMP%]   .docs-primary-btn[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.docs-cookies-popup[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-block: 0;\n  color: var(--%NS%primary-contrast);\n}\n\n@keyframes _ngcontent-%COMP%_fadeIn {\n  100% {\n    opacity: 100%;\n    visibility: visible;\n  }\n}\n\n/*# sourceMappingURL=cookie-popup.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CookiePopup, [{
    type: Component,
    args: [{
      selector: "docs-cookie-popup",
      template: '@if (!hasAccepted()) {\n  <div class="docs-cookies-popup docs-invert-mode">\n    <div class="docs-cookies-popup-header">\n      <img\n        class="docs-cookies-popup-angie"\n        src="assets/images/angie/greeting.svg"\n        alt=""\n        aria-hidden="true"\n      />\n      <p>\u672C\u7AD9\u4F7F\u7528 Google \u7684 Cookie \u6765\u63D0\u4F9B\u670D\u52A1\u5E76\u5206\u6790\u6D41\u91CF\u3002</p>\n    </div>\n\n    <div class="docs-cookies-popup-actions">\n      <a\n        href="https://policies.google.com/technologies/cookies"\n        target="_blank"\n        rel="noopener"\n        class="docs-primary-btn"\n        aria-label="\u4E86\u89E3 Google \u5982\u4F55\u4F7F\u7528 Cookie"\n        text="Learn more"\n      >\u4E86\u89E3\u66F4\u591A</a>\n\n      <button\n        type="button"\n        (click)="accept()"\n        class="docs-primary-btn"\n        text="Ok, Got it"\n        aria-label="\u597D\uFF0C\u6211\u77E5\u9053\u4E86"\n      >\u597D\u7684\uFF0C\u77E5\u9053\u4E86</button>\n    </div>\n  </div>\n}\n',
      styles: [":host {\n  position: fixed;\n  bottom: 0.5rem;\n  right: 0.5rem;\n  z-index: var(--z-index-cookie-consent);\n  opacity: 0;\n  visibility: hidden;\n  animation: 1s linear forwards 0.5s fadeIn;\n}\n\n.docs-cookies-popup {\n  padding: 1rem;\n  background-color: var(--page-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  font-size: 0.875rem;\n  max-width: 265px;\n  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;\n  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);\n}\n.docs-cookies-popup .docs-cookies-popup-header {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n}\n.docs-cookies-popup .docs-cookies-popup-angie {\n  flex-shrink: 0;\n  width: 52px;\n  height: auto;\n}\n.docs-cookies-popup .docs-cookies-popup-actions {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  width: 100%;\n  margin-block-start: 1rem;\n}\n.docs-cookies-popup .docs-cookies-popup-actions .docs-primary-btn {\n  flex: 1;\n}\n.docs-cookies-popup p {\n  margin-block: 0;\n  color: var(--primary-contrast);\n}\n\n@keyframes fadeIn {\n  100% {\n    opacity: 100%;\n    visibility: visible;\n  }\n}\n\n/*# sourceMappingURL=cookie-popup.component.css.map */\n"]
    }]
  }], () => [], null);
})();
var IsActiveNavigationItem = class _IsActiveNavigationItem {
  transform(itemToCheck, activeItem) {
    let node = activeItem?.parent;
    while (node) {
      if (node === itemToCheck) {
        return true;
      }
      node = node.parent;
    }
    return false;
  }
  static \u0275fac = function IsActiveNavigationItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IsActiveNavigationItem)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({
    name: "isActiveNavigationItem",
    type: _IsActiveNavigationItem,
    pure: true
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsActiveNavigationItem, [{
    type: Pipe,
    args: [{
      name: "isActiveNavigationItem"
    }]
  }], null, null);
})();
var RelativeLink = class _RelativeLink {
  transform = getRelativeUrl;
  static \u0275fac = function RelativeLink_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelativeLink)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({
    name: "relativeLink",
    type: _RelativeLink,
    pure: true
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelativeLink, [{
    type: Pipe,
    args: [{
      name: "relativeLink"
    }]
  }], null, null);
})();
var NavigationList = class _NavigationList {
  navigationItems = input.required(...ngDevMode ? [{
    debugName: "navigationItems"
  }] : []);
  preserveOtherCategoryOrder = input.required(...ngDevMode ? [{
    debugName: "preserveOtherCategoryOrder"
  }] : []);
  displayItemsToLevel = input(2, ...ngDevMode ? [{
    debugName: "displayItemsToLevel"
  }] : []);
  collapsableLevel = input(...ngDevMode ? [void 0, {
    debugName: "collapsableLevel"
  }] : []);
  expandableLevel = input(2, ...ngDevMode ? [{
    debugName: "expandableLevel"
  }] : []);
  isDropdownView = input(false, ...ngDevMode ? [{
    debugName: "isDropdownView"
  }] : []);
  linkClicked = output();
  labelTruncationThreshold = 27;
  navigationState = inject(NavigationState);
  crossCategoryOrigin = this.navigationState.crossCategoryOrigin;
  activeItem = this.navigationState.activeNavigationItem;
  isMobile = isMobile;
  toggle(item) {
    if (item.level === 1 && item.level !== this.expandableLevel() && item.level !== this.collapsableLevel()) {
      return;
    }
    const prevParentItem = this.crossCategoryOrigin();
    if (prevParentItem) {
      this.crossCategoryOrigin.set(void 0);
      this.navigationState.toggleItem(prevParentItem);
      return;
    }
    this.navigationState.toggleItem(item);
  }
  emitClickOnLink(item) {
    if (item.isCrossReferenced) {
      this.crossCategoryOrigin.set(item.parent);
    }
    this.linkClicked.emit();
  }
  hasCategories(items) {
    return items.some((item) => !!item.category);
  }
  getCategoryStatus(item, category) {
    const categoriesStatus = item.parent?.categoriesStatus;
    if (!categoriesStatus) {
      return void 0;
    }
    return categoriesStatus.find((status) => status[category])?.[category];
  }
  groupItems(items, preserveOtherCategoryOrder) {
    const hasCategories = this.hasCategories(items);
    if (hasCategories) {
      const others = [];
      const categorizedItems = /* @__PURE__ */ new Map();
      for (const item of items) {
        const category = item.category || "Other";
        if (!preserveOtherCategoryOrder && category === "Other") {
          others.push(item);
          continue;
        }
        if (!categorizedItems.has(category)) {
          categorizedItems.set(category, {
            items: [],
            status: this.getCategoryStatus(item, category)
          });
        }
        categorizedItems.get(category).items.push(item);
      }
      if (others.length) {
        categorizedItems.set("Other", {
          items: others,
          status: void 0
        });
      }
      return categorizedItems;
    } else {
      return /* @__PURE__ */ new Map([["", {
        items,
        status: void 0
      }]]);
    }
  }
  static \u0275fac = function NavigationList_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavigationList)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = (a0, a1) => ({
      $implicit: a0,
      preserveOtherCategoryOrder: a1
    });
    const _c1 = (a0) => ({
      status: a0
    });
    const _c2 = (a0) => ({
      $implicit: a0
    });
    const _c3 = () => ({
      paths: "exact",
      queryParams: "ignored",
      matrixParams: "ignored",
      fragment: "ignored"
    });
    const _c4 = (a0, a1, a2) => ({
      $implicit: a0,
      level: a1,
      preserveOtherCategoryOrder: a2
    });
    function NavigationList_ng_template_0_For_2_Conditional_3_ng_container_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_0_For_2_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "li", 4)(1, "span");
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, NavigationList_ng_template_0_For_2_Conditional_3_ng_container_3_Template, 1, 0, "ng-container", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275nextContext();
        const groupLabel_r1 = \u0275\u0275readContextLet(0);
        const group_r2 = \u0275\u0275readContextLet(1);
        \u0275\u0275nextContext(2);
        const itemStatus_r3 = \u0275\u0275reference(4);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(groupLabel_r1);
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", itemStatus_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(5, _c2, \u0275\u0275pureFunction1(3, _c1, group_r2.status)));
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_0_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "docs-icon");
        \u0275\u0275text(1, "chevron_right");
        \u0275\u0275elementEnd();
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 7)(1, "span", 9);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_0_Conditional_3_Template, 2, 0, "docs-icon");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext(2).$implicit;
        const itemLabel_r5 = \u0275\u0275readContextLet(1);
        const ctx_r5 = \u0275\u0275nextContext(3);
        \u0275\u0275property("href", item_r4.path, \u0275\u0275sanitizeUrl)("matTooltip", item_r4.label)("matTooltipDisabled", ctx_r5.isMobile || itemLabel_r5.length < ctx_r5.labelTruncationThreshold)("matTooltipClass", "API-tooltip");
        \u0275\u0275attribute("aria-label", item_r4.label);
        \u0275\u0275advance();
        \u0275\u0275classProp("docs-external-link", item_r4.isExternal);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", item_r4.label, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(item_r4.children && item_r4.level > 1 && !item_r4.isExpanded ? 3 : -1);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_ng_container_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "docs-icon");
        \u0275\u0275text(1, "chevron_right");
        \u0275\u0275elementEnd();
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        const _r7 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "a", 10);
        \u0275\u0275listener("click", function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_Template_a_click_0_listener() {
          \u0275\u0275restoreView(_r7);
          const item_r4 = \u0275\u0275nextContext(2).$implicit;
          const ctx_r5 = \u0275\u0275nextContext(3);
          return \u0275\u0275resetView(ctx_r5.emitClickOnLink(item_r4));
        });
        \u0275\u0275elementStart(1, "span", 9);
        \u0275\u0275text(2);
        \u0275\u0275template(3, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_ng_container_3_Template, 1, 0, "ng-container", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_Conditional_4_Template, 2, 0, "docs-icon");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext(2).$implicit;
        const itemLabel_r5 = \u0275\u0275readContextLet(1);
        const ctx_r5 = \u0275\u0275nextContext(3);
        const itemStatus_r3 = \u0275\u0275reference(4);
        \u0275\u0275property("routerLink", "/" + item_r4.path)("routerLinkActiveOptions", \u0275\u0275pureFunction0(10, _c3))("matTooltip", item_r4.label)("matTooltipDisabled", ctx_r5.isMobile || itemLabel_r5.length < ctx_r5.labelTruncationThreshold)("matTooltipClass", "API-tooltip");
        \u0275\u0275attribute("aria-label", item_r4.label);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", item_r4.label, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", itemStatus_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(11, _c2, item_r4));
        \u0275\u0275advance();
        \u0275\u0275conditional(item_r4.children && !item_r4.isExpanded ? 4 : -1);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_0_Template, 4, 9, "a", 7)(1, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Conditional_1_Template, 5, 13, "a", 8);
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275conditional(item_r4.isExternal ? 0 : 1);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_0_ng_container_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 11)(1, "span", 9);
        \u0275\u0275text(2);
        \u0275\u0275template(3, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_0_ng_container_3_Template, 1, 0, "ng-container", 2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext(2).$implicit;
        const itemLabel_r5 = \u0275\u0275readContextLet(1);
        const ctx_r5 = \u0275\u0275nextContext(3);
        const itemStatus_r3 = \u0275\u0275reference(4);
        \u0275\u0275property("matTooltip", item_r4.label)("matTooltipDisabled", ctx_r5.isMobile || itemLabel_r5.length < ctx_r5.labelTruncationThreshold)("matTooltipClass", "API-tooltip");
        \u0275\u0275attribute("aria-label", item_r4.label);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", item_r4.label, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", itemStatus_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(7, _c2, item_r4));
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "docs-icon");
        \u0275\u0275text(1, "arrow_back");
        \u0275\u0275elementEnd();
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_ng_container_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        const _r8 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 13);
        \u0275\u0275pipe(1, "isActiveNavigationItem");
        \u0275\u0275listener("click", function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r8);
          const item_r4 = \u0275\u0275nextContext(2).$implicit;
          const ctx_r5 = \u0275\u0275nextContext(3);
          return \u0275\u0275resetView(ctx_r5.toggle(item_r4));
        });
        \u0275\u0275conditionalCreate(2, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_Conditional_2_Template, 2, 0, "docs-icon");
        \u0275\u0275elementStart(3, "span", 9);
        \u0275\u0275text(4);
        \u0275\u0275template(5, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_ng_container_5_Template, 1, 0, "ng-container", 2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext(2).$implicit;
        const itemLabel_r5 = \u0275\u0275readContextLet(1);
        const ctx_r5 = \u0275\u0275nextContext(3);
        const itemStatus_r3 = \u0275\u0275reference(4);
        \u0275\u0275classProp("docs-faceted-list-item-active", \u0275\u0275pipeBind2(1, 18, item_r4, ctx_r5.activeItem()))("docs-expanded-button", item_r4.children && item_r4.level == ctx_r5.collapsableLevel())("docs-not-expanded-button", item_r4.children && item_r4.level === ctx_r5.expandableLevel())("docs-nav-item-has-icon", item_r4.children && item_r4.level === ctx_r5.expandableLevel() && !item_r4.isExpanded);
        \u0275\u0275property("matTooltip", item_r4.label)("matTooltipDisabled", ctx_r5.isMobile || itemLabel_r5.length < ctx_r5.labelTruncationThreshold)("matTooltipClass", "API-tooltip");
        \u0275\u0275attribute("aria-label", (item_r4.isExpanded ? "Collapse" : "Expand") + " " + item_r4.label)("aria-expanded", item_r4.isExpanded)("aria-label", item_r4.label);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(item_r4.children && item_r4.level === ctx_r5.collapsableLevel() ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", item_r4.label, " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", itemStatus_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(21, _c2, item_r4));
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_0_Template, 4, 9, "div", 11);
        \u0275\u0275conditionalCreate(1, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Conditional_1_Template, 6, 23, "button", 12);
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext().$implicit;
        const ctx_r5 = \u0275\u0275nextContext(3);
        \u0275\u0275conditional(item_r4.level !== ctx_r5.collapsableLevel() && item_r4.level !== ctx_r5.expandableLevel() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(item_r4.children && item_r4.level === ctx_r5.expandableLevel() || item_r4.level === ctx_r5.collapsableLevel() ? 1 : -1);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_4_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, NavigationList_ng_template_0_For_2_For_5_Conditional_4_ng_container_0_Template, 1, 0, "ng-container", 2);
      }
      if (rf & 2) {
        const item_r4 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275nextContext(3);
        const navigationList_r9 = \u0275\u0275reference(1);
        \u0275\u0275property("ngTemplateOutlet", navigationList_r9)("ngTemplateOutletContext", \u0275\u0275pureFunction3(2, _c4, item_r4.children, item_r4.level, item_r4.preserveOtherCategoryOrder));
      }
    }
    function NavigationList_ng_template_0_For_2_For_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "li", 6);
        \u0275\u0275declareLet(1);
        \u0275\u0275conditionalCreate(2, NavigationList_ng_template_0_For_2_For_5_Conditional_2_Template, 2, 1)(3, NavigationList_ng_template_0_For_2_For_5_Conditional_3_Template, 2, 2);
        \u0275\u0275conditionalCreate(4, NavigationList_ng_template_0_For_2_For_5_Conditional_4_Template, 1, 6, "ng-container");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const item_r4 = ctx.$implicit;
        \u0275\u0275nextContext();
        const items_r10 = \u0275\u0275readContextLet(2);
        const ctx_r5 = \u0275\u0275nextContext(2);
        \u0275\u0275classProp("single-entry", items_r10.length === 1 && item_r4.level !== 1);
        \u0275\u0275advance();
        \u0275\u0275storeLet(item_r4.label);
        \u0275\u0275advance();
        \u0275\u0275conditional(item_r4.path ? 2 : 3);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(item_r4.level && ctx_r5.displayItemsToLevel() > item_r4.level && item_r4.children && item_r4.children.length > 0 ? 4 : -1);
      }
    }
    function NavigationList_ng_template_0_For_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275declareLet(0)(1)(2);
        \u0275\u0275conditionalCreate(3, NavigationList_ng_template_0_For_2_Conditional_3_Template, 4, 7, "li", 4);
        \u0275\u0275repeaterCreate(4, NavigationList_ng_template_0_For_2_For_5_Template, 5, 5, "li", 5, \u0275\u0275repeaterTrackByIndex);
      }
      if (rf & 2) {
        const itemGroup_r11 = ctx.$implicit;
        const ctx_r5 = \u0275\u0275nextContext(2);
        const groupLabel_r12 = \u0275\u0275storeLet(itemGroup_r11[0]);
        \u0275\u0275advance();
        const group_r13 = \u0275\u0275storeLet(itemGroup_r11[1]);
        \u0275\u0275advance();
        const items_r14 = \u0275\u0275storeLet(group_r13.items);
        const firstItem_r15 = items_r14[0];
        \u0275\u0275advance();
        \u0275\u0275conditional(groupLabel_r12 && ctx_r5.collapsableLevel() !== firstItem_r15.level && items_r14.length > 1 ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(items_r14);
      }
    }
    function NavigationList_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "ul", 3);
        \u0275\u0275repeaterCreate(1, NavigationList_ng_template_0_For_2_Template, 6, 4, null, null, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const navigationItems_r16 = ctx.$implicit;
        const preserveOtherCategoryOrder_r17 = ctx.preserveOtherCategoryOrder;
        const ctx_r5 = \u0275\u0275nextContext();
        \u0275\u0275classProp("docs-navigation-list-dropdown", ctx_r5.isDropdownView());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx_r5.groupItems(navigationItems_r16, preserveOtherCategoryOrder_r17));
      }
    }
    function NavigationList_ng_container_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function NavigationList_ng_template_3_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 14);
        \u0275\u0275text(1, "\u65B0\u589E");
        \u0275\u0275elementEnd();
      }
    }
    function NavigationList_ng_template_3_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 15);
        \u0275\u0275text(1, "\u66F4\u65B0");
        \u0275\u0275elementEnd();
      }
    }
    function NavigationList_ng_template_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, NavigationList_ng_template_3_Conditional_0_Template, 2, 0, "span", 14)(1, NavigationList_ng_template_3_Conditional_1_Template, 2, 0, "span", 15);
      }
      if (rf & 2) {
        const item_r18 = ctx.$implicit;
        \u0275\u0275conditional(item_r18.status === "new" ? 0 : item_r18.status === "updated" ? 1 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NavigationList,
      selectors: [["docs-navigation-list"]],
      inputs: {
        navigationItems: [1, "navigationItems"],
        preserveOtherCategoryOrder: [1, "preserveOtherCategoryOrder"],
        displayItemsToLevel: [1, "displayItemsToLevel"],
        collapsableLevel: [1, "collapsableLevel"],
        expandableLevel: [1, "expandableLevel"],
        isDropdownView: [1, "isDropdownView"]
      },
      outputs: {
        linkClicked: "linkClicked"
      },
      decls: 5,
      vars: 5,
      consts: [["navigationList", ""], ["itemStatus", ""], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "docs-navigation-list", "docs-faceted-list"], [1, "docs-navigation-group"], [1, "docs-faceted-list-item", 3, "single-entry"], [1, "docs-faceted-list-item"], ["target", "_blank", "matTooltipPosition", "after", 3, "href", "matTooltip", "matTooltipDisabled", "matTooltipClass"], ["routerLinkActive", "docs-faceted-list-item-active", "matTooltipPosition", "after", 3, "routerLink", "routerLinkActiveOptions", "matTooltip", "matTooltipDisabled", "matTooltipClass"], [1, "docs-faceted-list-item-text"], ["routerLinkActive", "docs-faceted-list-item-active", "matTooltipPosition", "after", 3, "click", "routerLink", "routerLinkActiveOptions", "matTooltip", "matTooltipDisabled", "matTooltipClass"], ["matTooltipPosition", "after", 1, "docs-secondary-nav-header", 3, "matTooltip", "matTooltipDisabled", "matTooltipClass"], ["type", "button", "matTooltipPosition", "after", 1, "docs-secondary-nav-button", 3, "docs-faceted-list-item-active", "docs-expanded-button", "docs-not-expanded-button", "docs-nav-item-has-icon", "matTooltip", "matTooltipDisabled", "matTooltipClass"], ["type", "button", "matTooltipPosition", "after", 1, "docs-secondary-nav-button", 3, "click", "matTooltip", "matTooltipDisabled", "matTooltipClass"], [1, "tag", "docs-new-item"], [1, "tag", "docs-updated-item"]],
      template: function NavigationList_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275template(0, NavigationList_ng_template_0_Template, 3, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(2, NavigationList_ng_container_2_Template, 1, 0, "ng-container", 2)(3, NavigationList_ng_template_3_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        }
        if (rf & 2) {
          const navigationList_r9 = \u0275\u0275reference(1);
          \u0275\u0275advance(2);
          \u0275\u0275property("ngTemplateOutlet", navigationList_r9)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c0, ctx.navigationItems(), ctx.preserveOtherCategoryOrder()));
        }
      },
      dependencies: [RouterLink, RouterLinkActive, IconComponent, NgTemplateOutlet, MatTooltip, IsActiveNavigationItem],
      styles: ['[_nghost-%COMP%] {\n  display: flex;\n  min-width: var(--%NS%secondary-nav-width);\n  list-style: none;\n  overflow-y: auto;\n  overflow-x: hidden;\n  height: 100dvh;\n  padding: 0;\n  margin: 0;\n  padding-block: 1.5rem;\n  font-size: 0.875rem;\n  box-sizing: border-box;\n}\n[_nghost-%COMP%]::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n[_nghost-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb {\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n  background-color: var(--%NS%septenary-contrast);\n}\n@media (max-width: 900px) {\n  [_nghost-%COMP%]::-webkit-scrollbar-thumb {\n    background-color: var(--%NS%quinary-contrast);\n  }\n}\n[_nghost-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background-color: var(--%NS%quinary-contrast);\n}\n.docs-nav-secondary   [_nghost-%COMP%] {\n  padding-block: 2rem;\n}\n[_nghost-%COMP%]    > .docs-faceted-list[_ngcontent-%COMP%] {\n  border: 0;\n}\n[_nghost-%COMP%]   .docs-faceted-list-item-text[_ngcontent-%COMP%] {\n  max-width: calc(100% - 1rem);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-wrap: balance;\n}\n[_nghost-%COMP%]   .docs-nav-item-has-icon[_ngcontent-%COMP%]::after {\n  content: "chevron_right";\n  font-size: 1.25rem;\n  font-family: var(--%NS%icons);\n}\n[_nghost-%COMP%]   .tag[_ngcontent-%COMP%] {\n  --%NS%label-theme: var(--%NS%symbolic-purple);\n  color: var(--%NS%label-theme);\n  background: color-mix(in srgb, var(--%NS%label-theme) 10%, white);\n  margin-inline-start: 0.5rem;\n  border-radius: 0.25rem;\n  font-size: 0.7rem;\n  padding: 0.25rem 0.5rem;\n}\n.docs-dark-mode   [_nghost-%COMP%]   .tag[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%label-theme) 17%, #272727);\n}\n.docs-light-mode   [_nghost-%COMP%]   .tag[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%label-theme) 10%, white);\n}\n[_nghost-%COMP%]   .tag.docs-new-item[_ngcontent-%COMP%] {\n  --%NS%label-theme: var(--%NS%symbolic-green);\n}\n[_nghost-%COMP%]   .tag.docs-updated-item[_ngcontent-%COMP%] {\n  --%NS%label-theme: var(--%NS%symbolic-blue);\n}\n\n.docs-secondary-nav-header[_ngcontent-%COMP%] {\n  padding-block: 1.25rem;\n  font-weight: 500;\n}\n\n.docs-secondary-nav-button[_ngcontent-%COMP%] {\n  width: 15rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border: none;\n  padding-block: 1.25rem;\n  padding-inline-start: 0;\n  color: var(--%NS%primary-contrast);\n  font-size: 0.875rem;\n  font-family: var(--%NS%inter-font);\n  line-height: 160%;\n  letter-spacing: -0.00875rem;\n  transition: color 0.3s ease, background 0.3s ease;\n  text-align: left;\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active[_ngcontent-%COMP%] {\n  background-image: var(--%NS%pink-to-purple-vertical-gradient);\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active[_ngcontent-%COMP%]::before {\n  opacity: 1;\n  transform: scaleY(1);\n  background: var(--%NS%pink-to-purple-vertical-gradient);\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n  transform: scaleY(1.1);\n}\n\n.docs-expanded-button[_ngcontent-%COMP%] {\n  justify-content: start;\n  gap: 0.5rem;\n}\n\na[_ngcontent-%COMP%], \n.docs-not-expanded-button[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 500;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  padding: 0.5rem;\n  padding-inline-start: 1rem;\n  text-align: left;\n}\n\n.docs-navigation-list[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.docs-navigation-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-of-type   ul[_ngcontent-%COMP%]:last-of-type   li[_ngcontent-%COMP%]:last-of-type {\n  padding-block-end: 1rem;\n}\n.docs-navigation-list[_ngcontent-%COMP%]:first-child {\n  margin-inline-start: 1rem;\n}\n\n.docs-external-link.docs-faceted-list-item-text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  max-width: 100%;\n  gap: 0.5rem;\n}\n.docs-external-link.docs-faceted-list-item-text[_ngcontent-%COMP%]::after {\n  content: "open_in_new";\n  font-family: var(--%NS%icons);\n  font-size: 1.1rem;\n  color: var(--%NS%quinary-contrast);\n  transition: color 0.3s ease;\n  margin-inline-end: 0.2rem;\n}\na[_ngcontent-%COMP%]:hover   .docs-external-link.docs-faceted-list-item-text[_ngcontent-%COMP%]::after {\n  color: var(--%NS%primary-contrast);\n}\n\n  .API-tooltip .mat-mdc-tooltip-surface {\n  max-width: unset;\n  width: auto;\n  word-break: keep-all;\n  white-space: pre;\n}\n\n.docs-navigation-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.5rem 0.5rem 1rem;\n  background: var(--%NS%septenary-contrast);\n}\n.docs-navigation-group[_ngcontent-%COMP%]:not(:first-child) {\n  margin-top: 2rem;\n}\n\n.single-entry[_ngcontent-%COMP%]:not(:first-child) {\n  margin-top: 2rem;\n}\n\n/*# sourceMappingURL=navigation-list.component.css.map */']
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavigationList, [{
    type: Component,
    args: [{
      selector: "docs-navigation-list",
      imports: [RouterLink, RouterLinkActive, IconComponent, IsActiveNavigationItem, NgTemplateOutlet, MatTooltip],
      template: `<ng-template
  #navigationList
  let-navigationItems
  let-preserveOtherCategoryOrder="preserveOtherCategoryOrder"
>
  <ul
    class="docs-navigation-list docs-faceted-list"
    [class.docs-navigation-list-dropdown]="isDropdownView()"
  >
    @for (itemGroup of groupItems(navigationItems, preserveOtherCategoryOrder); track $index) {
      @let groupLabel = itemGroup[0];
      @let group = itemGroup[1];
      @let items = group.items;
      @let firstItem = items[0];

      @if (groupLabel && collapsableLevel() !== firstItem.level && items.length > 1) {
        <li class="docs-navigation-group">
          <span>{{ groupLabel }}</span>
          <ng-container
            *ngTemplateOutlet="itemStatus; context: {$implicit: {status: group.status}}"
          />
        </li>
      }
      @for (item of items; track $index) {
        <li
          class="docs-faceted-list-item"
          [class.single-entry]="items.length === 1 && item.level !== 1"
        >
          @let itemLabel = item.label!;
          @if (item.path) {
            @if (item.isExternal) {
              <a
                [href]="item.path"
                target="_blank"
                [matTooltip]="item.label"
                [matTooltipDisabled]="isMobile || itemLabel.length < labelTruncationThreshold"
                matTooltipPosition="after"
                [attr.aria-label]="item.label"
                [matTooltipClass]="'API-tooltip'"
              >
                <span
                  [class.docs-external-link]="item.isExternal"
                  class="docs-faceted-list-item-text"
                >
                  {{ item.label }}
                </span>

                @if (item.children && item.level! > 1 && !item.isExpanded) {
                  <docs-icon>chevron_right</docs-icon>
                }
              </a>
            } @else {
              <a
                [routerLink]="'/' + item.path"
                routerLinkActive="docs-faceted-list-item-active"
                [routerLinkActiveOptions]="{
                  paths: 'exact',
                  queryParams: 'ignored',
                  matrixParams: 'ignored',
                  fragment: 'ignored',
                }"
                (click)="emitClickOnLink(item)"
                [matTooltip]="item.label"
                [matTooltipDisabled]="isMobile || itemLabel.length < labelTruncationThreshold"
                matTooltipPosition="after"
                [attr.aria-label]="item.label"
                [matTooltipClass]="'API-tooltip'"
              >
                <span class="docs-faceted-list-item-text">
                  {{ item.label }}
                  <ng-container *ngTemplateOutlet="itemStatus; context: {$implicit: item}" />
                </span>

                @if (item.children && !item.isExpanded) {
                  <docs-icon>chevron_right</docs-icon>
                }
              </a>
            }
          } @else {
            <!-- Nav Section Header -->
            @if (item.level !== collapsableLevel() && item.level !== expandableLevel()) {
              <div
                class="docs-secondary-nav-header"
                [matTooltip]="item.label"
                [matTooltipDisabled]="isMobile || itemLabel.length < labelTruncationThreshold"
                matTooltipPosition="after"
                [attr.aria-label]="item.label"
                [matTooltipClass]="'API-tooltip'"
              >
                <span class="docs-faceted-list-item-text">
                  {{ item.label }}
                  <ng-container *ngTemplateOutlet="itemStatus; context: {$implicit: item}" />
                </span>
              </div>
            }

            <!-- Nav Button Expand/Collapse -->
            @if (
              (item.children && item.level === expandableLevel()) ||
              item.level === collapsableLevel()
            ) {
              <button
                type="button"
                (click)="toggle(item)"
                [attr.aria-label]="(item.isExpanded ? 'Collapse' : 'Expand') + ' ' + item.label"
                [attr.aria-expanded]="item.isExpanded"
                class="docs-secondary-nav-button"
                [class.docs-faceted-list-item-active]="item | isActiveNavigationItem: activeItem()"
                [class.docs-expanded-button]="item.children && item.level == collapsableLevel()"
                [class.docs-not-expanded-button]="item.children && item.level === expandableLevel()"
                [class.docs-nav-item-has-icon]="
                  item.children && item.level === expandableLevel() && !item.isExpanded
                "
                [matTooltip]="item.label"
                [matTooltipDisabled]="isMobile || itemLabel.length < labelTruncationThreshold"
                matTooltipPosition="after"
                [attr.aria-label]="item.label"
                [matTooltipClass]="'API-tooltip'"
              >
                @if (item.children && item.level === collapsableLevel()) {
                  <docs-icon>arrow_back</docs-icon>
                }
                <span class="docs-faceted-list-item-text">
                  {{ item.label }}
                  <ng-container *ngTemplateOutlet="itemStatus; context: {$implicit: item}" />
                </span>
              </button>
            }
          }
          @if (
            item.level &&
            displayItemsToLevel() > item.level &&
            item.children &&
            item.children.length > 0
          ) {
            <ng-container
              *ngTemplateOutlet="
                navigationList;
                context: {
                  $implicit: item.children,
                  level: item.level,
                  preserveOtherCategoryOrder: item.preserveOtherCategoryOrder,
                }
              "
            />
          }
        </li>
      }
    }
  </ul>
</ng-template>

<ng-container
  *ngTemplateOutlet="
    navigationList;
    context: {
      $implicit: navigationItems(),
      preserveOtherCategoryOrder: preserveOtherCategoryOrder(),
    }
  "
/>

<ng-template let-item #itemStatus>
  @if (item.status === 'new') {
    <span class="tag docs-new-item">\u65B0\u589E</span>
  } @else if (item.status === 'updated') {
    <span class="tag docs-updated-item">\u66F4\u65B0</span>
  }
</ng-template>
`,
      styles: [':host {\n  display: flex;\n  min-width: var(--secondary-nav-width);\n  list-style: none;\n  overflow-y: auto;\n  overflow-x: hidden;\n  height: 100dvh;\n  padding: 0;\n  margin: 0;\n  padding-block: 1.5rem;\n  font-size: 0.875rem;\n  box-sizing: border-box;\n}\n:host::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0);\n  cursor: pointer;\n}\n:host::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n:host::-webkit-scrollbar-thumb {\n  border-radius: 10px;\n  transition: background-color 0.3s ease;\n  background-color: var(--septenary-contrast);\n}\n@media (max-width: 900px) {\n  :host::-webkit-scrollbar-thumb {\n    background-color: var(--quinary-contrast);\n  }\n}\n:host::-webkit-scrollbar-thumb:hover {\n  background-color: var(--quinary-contrast);\n}\n.docs-nav-secondary :host {\n  padding-block: 2rem;\n}\n:host > .docs-faceted-list {\n  border: 0;\n}\n:host .docs-faceted-list-item-text {\n  max-width: calc(100% - 1rem);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-wrap: balance;\n}\n:host .docs-nav-item-has-icon::after {\n  content: "chevron_right";\n  font-size: 1.25rem;\n  font-family: var(--icons);\n}\n:host .tag {\n  --label-theme: var(--symbolic-purple);\n  color: var(--label-theme);\n  background: color-mix(in srgb, var(--label-theme) 10%, white);\n  margin-inline-start: 0.5rem;\n  border-radius: 0.25rem;\n  font-size: 0.7rem;\n  padding: 0.25rem 0.5rem;\n}\n.docs-dark-mode :host .tag {\n  background: color-mix(in srgb, var(--label-theme) 17%, #272727);\n}\n.docs-light-mode :host .tag {\n  background: color-mix(in srgb, var(--label-theme) 10%, white);\n}\n:host .tag.docs-new-item {\n  --label-theme: var(--symbolic-green);\n}\n:host .tag.docs-updated-item {\n  --label-theme: var(--symbolic-blue);\n}\n\n.docs-secondary-nav-header {\n  padding-block: 1.25rem;\n  font-weight: 500;\n}\n\n.docs-secondary-nav-button {\n  width: 15rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border: none;\n  padding-block: 1.25rem;\n  padding-inline-start: 0;\n  color: var(--primary-contrast);\n  font-size: 0.875rem;\n  font-family: var(--inter-font);\n  line-height: 160%;\n  letter-spacing: -0.00875rem;\n  transition: color 0.3s ease, background 0.3s ease;\n  text-align: left;\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active {\n  background-image: var(--pink-to-purple-vertical-gradient);\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active::before {\n  opacity: 1;\n  transform: scaleY(1);\n  background: var(--pink-to-purple-vertical-gradient);\n}\n.docs-secondary-nav-button.docs-secondary-nav-button-active:hover::before {\n  opacity: 1;\n  transform: scaleY(1.1);\n}\n\n.docs-expanded-button {\n  justify-content: start;\n  gap: 0.5rem;\n}\n\na,\n.docs-not-expanded-button {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 500;\n  line-height: 1.4rem;\n  letter-spacing: -0.00875rem;\n  padding: 0.5rem;\n  padding-inline-start: 1rem;\n  text-align: left;\n}\n\n.docs-navigation-list {\n  width: 100%;\n}\n.docs-navigation-list li:last-of-type ul:last-of-type li:last-of-type {\n  padding-block-end: 1rem;\n}\n.docs-navigation-list:first-child {\n  margin-inline-start: 1rem;\n}\n\n.docs-external-link.docs-faceted-list-item-text {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  max-width: 100%;\n  gap: 0.5rem;\n}\n.docs-external-link.docs-faceted-list-item-text::after {\n  content: "open_in_new";\n  font-family: var(--icons);\n  font-size: 1.1rem;\n  color: var(--quinary-contrast);\n  transition: color 0.3s ease;\n  margin-inline-end: 0.2rem;\n}\na:hover .docs-external-link.docs-faceted-list-item-text::after {\n  color: var(--primary-contrast);\n}\n\n::ng-deep .API-tooltip .mat-mdc-tooltip-surface {\n  max-width: unset;\n  width: auto;\n  word-break: keep-all;\n  white-space: pre;\n}\n\n.docs-navigation-group {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 0.5rem 0.5rem 1rem;\n  background: var(--septenary-contrast);\n}\n.docs-navigation-group:not(:first-child) {\n  margin-top: 2rem;\n}\n\n.single-entry:not(:first-child) {\n  margin-top: 2rem;\n}\n\n/*# sourceMappingURL=navigation-list.component.css.map */\n']
    }]
  }], null, {
    navigationItems: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "navigationItems",
        required: true
      }]
    }],
    preserveOtherCategoryOrder: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "preserveOtherCategoryOrder",
        required: true
      }]
    }],
    displayItemsToLevel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "displayItemsToLevel",
        required: false
      }]
    }],
    collapsableLevel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "collapsableLevel",
        required: false
      }]
    }],
    expandableLevel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expandableLevel",
        required: false
      }]
    }],
    isDropdownView: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isDropdownView",
        required: false
      }]
    }],
    linkClicked: [{
      type: Output,
      args: ["linkClicked"]
    }]
  });
})();
var Select = class _Select {
  value = model(null, ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  id = input.required(__spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "id"
  } : {}), {
    alias: "selectId"
  }));
  name = input.required(...ngDevMode ? [{
    debugName: "name"
  }] : []);
  options = input.required(...ngDevMode ? [{
    debugName: "options"
  }] : []);
  listbox = viewChild(Listbox, ...ngDevMode ? [{
    debugName: "listbox"
  }] : []);
  combobox = viewChild(Combobox, ...ngDevMode ? [{
    debugName: "combobox"
  }] : []);
  searchString = signal("", ...ngDevMode ? [{
    debugName: "searchString"
  }] : []);
  popupExpanded = signal(false, ...ngDevMode ? [{
    debugName: "popupExpanded"
  }] : []);
  filteredOptions = computed(() => {
    const search = this.searchString().toLowerCase();
    if (!search) {
      return this.options();
    }
    return this.options().filter((option) => option.label.toLowerCase().includes(search));
  }, ...ngDevMode ? [{
    debugName: "filteredOptions"
  }] : []);
  displayValue = computed(() => {
    const currentValue = this.value();
    if (currentValue === null) {
      return "";
    }
    const option = this.options().find((opt) => opt.value === currentValue);
    return option ? option.label : "";
  }, ...ngDevMode ? [{
    debugName: "displayValue"
  }] : []);
  selectedValues = signal([], ...ngDevMode ? [{
    debugName: "selectedValues"
  }] : []);
  constructor() {
    afterRenderEffect(() => {
      this.listbox()?.scrollActiveItemIntoView();
    });
  }
  onCommit() {
    const values = this.selectedValues();
    if (values.length) {
      this.value.set(values[0]);
      this.popupExpanded.set(false);
    }
  }
  onSearchEscape(event) {
    this.popupExpanded.set(false);
    this.combobox()?.element.focus();
  }
  onKeydown(event) {
    if (event.key === "Enter") {
      this.clear();
      this.popupExpanded.set(false);
      event.stopPropagation();
    }
  }
  clear() {
    this.searchString.set("");
    this.value.set(null);
  }
  static \u0275fac = function Select_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Select)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = (a0) => ({
      origin: a0,
      usePopover: "inline",
      matchWidth: true
    });
    const _forTrack0 = ($index, $item) => $item.value;
    function Select_ng_template_7_ng_template_0_ng_template_11_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 19);
        \u0275\u0275element(1, "img", 22);
        \u0275\u0275elementStart(2, "span");
        \u0275\u0275text(3, "\u672A\u627E\u5230\u7ED3\u679C");
        \u0275\u0275elementEnd()();
      }
    }
    function Select_ng_template_7_ng_template_0_ng_template_11_For_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 21)(1, "span", 23);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const option_r5 = ctx.$implicit;
        \u0275\u0275property("value", option_r5.value)("label", option_r5.label);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(option_r5.label);
      }
    }
    function Select_ng_template_7_ng_template_0_ng_template_11_Template(rf, ctx) {
      if (rf & 1) {
        const _r4 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 18);
        \u0275\u0275conditionalCreate(1, Select_ng_template_7_ng_template_0_ng_template_11_Conditional_1_Template, 4, 0, "div", 19);
        \u0275\u0275elementStart(2, "div", 20, 3);
        \u0275\u0275twoWayListener("valueChange", function Select_ng_template_7_ng_template_0_ng_template_11_Template_div_valueChange_2_listener($event) {
          \u0275\u0275restoreView(_r4);
          const ctx_r2 = \u0275\u0275nextContext(3);
          \u0275\u0275twoWayBindingSet(ctx_r2.selectedValues, $event) || (ctx_r2.selectedValues = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("click", function Select_ng_template_7_ng_template_0_ng_template_11_Template_div_click_2_listener() {
          \u0275\u0275restoreView(_r4);
          const ctx_r2 = \u0275\u0275nextContext(3);
          return \u0275\u0275resetView(ctx_r2.onCommit());
        })("keydown.enter", function Select_ng_template_7_ng_template_0_ng_template_11_Template_div_keydown_enter_2_listener() {
          \u0275\u0275restoreView(_r4);
          const ctx_r2 = \u0275\u0275nextContext(3);
          return \u0275\u0275resetView(ctx_r2.onCommit());
        });
        \u0275\u0275repeaterCreate(4, Select_ng_template_7_ng_template_0_ng_template_11_For_5_Template, 3, 3, "div", 21, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const listbox_r6 = \u0275\u0275reference(3);
        const ctx_r2 = \u0275\u0275nextContext(3);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r2.filteredOptions().length === 0 ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("example-empty", ctx_r2.filteredOptions().length === 0);
        \u0275\u0275twoWayProperty("value", ctx_r2.selectedValues);
        \u0275\u0275property("multi", false)("activeDescendant", listbox_r6.activeDescendant());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx_r2.filteredOptions());
      }
    }
    function Select_ng_template_7_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        const _r2 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "div", 12)(3, "div", 13)(4, "span", 14);
        \u0275\u0275text(5, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "input", 15, 2);
        \u0275\u0275twoWayListener("valueChange", function Select_ng_template_7_ng_template_0_Template_input_valueChange_6_listener($event) {
          \u0275\u0275restoreView(_r2);
          const ctx_r2 = \u0275\u0275nextContext(2);
          \u0275\u0275twoWayBindingSet(ctx_r2.searchString, $event) || (ctx_r2.searchString = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("keydown.escape", function Select_ng_template_7_ng_template_0_Template_input_keydown_escape_6_listener($event) {
          \u0275\u0275restoreView(_r2);
          const ctx_r2 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r2.onSearchEscape($event));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 16);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, Select_ng_template_7_ng_template_0_ng_template_11_Template, 6, 6, "ng-template", 17);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const innerCombobox_r7 = \u0275\u0275reference(7);
        const ctx_r2 = \u0275\u0275nextContext(2);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("value", ctx_r2.searchString);
        \u0275\u0275property("alwaysExpanded", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx_r2.filteredOptions().length === 0 ? "No results found for " + ctx_r2.searchString() : "", " ");
        \u0275\u0275advance();
        \u0275\u0275property("combobox", innerCombobox_r7);
      }
    }
    function Select_ng_template_7_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Select_ng_template_7_ng_template_0_Template, 12, 4, "ng-template", 9);
      }
      if (rf & 2) {
        \u0275\u0275nextContext();
        const combobox_r8 = \u0275\u0275reference(1);
        \u0275\u0275property("combobox", combobox_r8);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _Select,
      selectors: [["docs-select"]],
      viewQuery: function Select_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.listbox, Listbox, 5)(ctx.combobox, Combobox, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(2);
        }
      },
      inputs: {
        value: [1, "value"],
        id: [1, "selectId", "id"],
        name: [1, "name"],
        options: [1, "options"]
      },
      outputs: {
        value: "valueChange"
      },
      decls: 8,
      vars: 10,
      consts: [["combobox", "ngCombobox"], ["origin", ""], ["innerCombobox", "ngCombobox", "searchInput", ""], ["listbox", "ngListbox"], ["ngCombobox", "", 1, "docs-combobox-container", 3, "expandedChange", "expanded"], [1, "docs-select-input-container"], ["placeholder", "\u9009\u62E9\u4E00\u4E2A\u9009\u9879", "readonly", "", 3, "value", "tabindex"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined", "docs-select-arrow"], [3, "overlayOutsideClick", "cdkConnectedOverlay", "cdkConnectedOverlayOpen", "cdkConnectedOverlayDisableClose"], ["ngComboboxPopup", "", "popupType", "dialog", 3, "combobox"], [1, "docs-select-popover"], ["ngComboboxWidget", "", 1, "docs-select-dialog"], [1, "example-combobox-container"], [1, "docs-select-search-container"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined", "docs-select-search-icon"], ["ngCombobox", "", "placeholder", "Search...", 1, "docs-select-search-input", 3, "valueChange", "keydown.escape", "value", "alwaysExpanded"], ["aria-live", "polite", 1, "cdk-visually-hidden"], ["ngComboboxPopup", "", 3, "combobox"], [1, "example-popup", "example-popup-no-margin"], [1, "docs-select-no-results"], ["ngListbox", "", "ngComboboxWidget", "", "focusMode", "activedescendant", "tabindex", "-1", "selectionMode", "explicit", 1, "docs-select-listbox", 3, "valueChange", "click", "keydown.enter", "value", "multi", "activeDescendant"], ["ngOption", "", 1, "docs-select-option", 3, "value", "label"], ["src", "assets/images/angie/question.svg", "aria-hidden", "true", 1, "docs-select-no-results-angie"], [1, "docs-select-option-label"]],
      template: function Select_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = \u0275\u0275getCurrentView();
          \u0275\u0275elementStart(0, "div", 4, 0);
          \u0275\u0275twoWayListener("expandedChange", function Select_Template_div_expandedChange_0_listener($event) {
            \u0275\u0275restoreView(_r1);
            \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
            return \u0275\u0275resetView($event);
          });
          \u0275\u0275elementStart(2, "div", 5, 1);
          \u0275\u0275element(4, "input", 6);
          \u0275\u0275elementStart(5, "span", 7);
          \u0275\u0275text(6, "arrow_drop_down");
          \u0275\u0275elementEnd()();
          \u0275\u0275template(7, Select_ng_template_7_Template, 1, 1, "ng-template", 8);
          \u0275\u0275listener("overlayOutsideClick", function Select_Template_ng_template_overlayOutsideClick_7_listener() {
            return ctx.popupExpanded.set(false);
          });
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          const combobox_r8 = \u0275\u0275reference(1);
          \u0275\u0275twoWayProperty("expanded", ctx.popupExpanded);
          \u0275\u0275advance(4);
          \u0275\u0275property("value", ctx.displayValue())("tabindex", -1);
          \u0275\u0275attribute("id", ctx.id())("name", ctx.name());
          \u0275\u0275advance(3);
          \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(8, _c0, combobox_r8.element))("cdkConnectedOverlayOpen", ctx.popupExpanded())("cdkConnectedOverlayDisableClose", false);
        }
      },
      dependencies: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, CdkConnectedOverlay],
      styles: ["[_nghost-%COMP%] {\n  --%NS%border-color: color-mix(in srgb, var(--%NS%full-contrast) 20%, var(--%NS%page-background));\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\n.docs-combobox-container[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border-color);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n\n.docs-select-input-container[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n.docs-select-input-container[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem;\n  background-color: var(--%NS%septenary-contrast);\n  color: var(--%NS%primary-contrast);\n}\n.docs-select-input-container[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%] {\n  cursor: pointer;\n  padding: 0.7rem 1rem;\n}\n.docs-select-input-container[_ngcontent-%COMP%]   input[aria-expanded=true][_ngcontent-%COMP%]    + .docs-select-arrow[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n\n[ngCombobox][_ngcontent-%COMP%]:focus-within   [ngComboboxInput][_ngcontent-%COMP%]:not(.docs-select-search-input) {\n  outline: 1.5px solid var(--%NS%vivid-pink);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--%NS%vivid-pink) 25%, transparent);\n}\n\n.docs-select-popover[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.docs-select-arrow[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 0;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n\n[ngComboboxInput][_ngcontent-%COMP%]   [ngCombobox][_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem;\n  background-color: var(--%NS%septenary-contrast);\n  color: var(--%NS%primary-contrast);\n}\n\n.docs-select-dialog[_ngcontent-%COMP%] {\n  position: absolute;\n  box-sizing: border-box;\n  width: 100%;\n  left: auto;\n  right: auto;\n  top: auto;\n  bottom: auto;\n  padding: 0;\n  border: 1px solid var(--%NS%border-color);\n  border-radius: 0.25rem;\n  overflow: hidden;\n  background-color: var(--%NS%septenary-contrast);\n  color: inherit;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   .docs-select-input-container[_ngcontent-%COMP%] {\n  border-radius: 0;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   [ngCombobox][_ngcontent-%COMP%], \n.docs-select-dialog[_ngcontent-%COMP%]   .docs-select-input-container[_ngcontent-%COMP%] {\n  border: none;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   [ngComboboxInput][_ngcontent-%COMP%] {\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   [ngCombobox][_ngcontent-%COMP%]:focus-within   [ngComboboxInput][_ngcontent-%COMP%] {\n  outline: none;\n  box-shadow: none;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   .docs-select-search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  box-shadow: none;\n}\n.docs-select-dialog[_ngcontent-%COMP%]   .docs-select-search-container[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--%NS%border-color);\n}\n.docs-select-dialog[_ngcontent-%COMP%]::backdrop {\n  opacity: 0;\n}\n\n.docs-select-search-container[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border-radius: 0;\n}\n\n.docs-select-search-icon[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  position: absolute;\n  padding: 0 0.5rem;\n  opacity: 0.8;\n}\n\n.docs-select-search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.875rem;\n  padding: 0.5rem 0.75rem 0.5rem 2rem;\n  background-color: var(--%NS%septenary-contrast);\n  color: var(--%NS%primary-contrast);\n}\n\n.docs-select-no-results[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.75rem;\n  text-align: center;\n  font-size: 0.875rem;\n  color: var(--%NS%primary-contrast);\n  opacity: 0.7;\n}\n\n.docs-select-no-results-angie[_ngcontent-%COMP%] {\n  width: 88px;\n  height: auto;\n  aspect-ratio: 1;\n}\n\n.docs-select-listbox[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-height: 12rem;\n  overflow: auto;\n  overscroll-behavior: contain;\n  padding: 0.25rem;\n}\n\n.docs-select-option[_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0.5rem 0.75rem;\n  font-size: 0.875rem;\n  border-radius: 0.25rem;\n}\n.docs-select-option[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n.docs-select-option[data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px solid var(--%NS%vivid-pink);\n}\n.docs-select-option[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%vivid-pink);\n  background-color: color-mix(in srgb, var(--%NS%vivid-pink) 5%, transparent);\n}\n\n.docs-select-option-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n/*# sourceMappingURL=select.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Select, [{
    type: Component,
    args: [{
      selector: "docs-select",
      imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule],
      template: `<div ngCombobox #combobox="ngCombobox" class="docs-combobox-container" [(expanded)]="popupExpanded">
  <div #origin class="docs-select-input-container">
    <input
      [attr.id]="id()"
      [attr.name]="name()"
      [value]="displayValue()"
      placeholder="\u9009\u62E9\u4E00\u4E2A\u9009\u9879"
      readonly
      [tabindex]="-1"
    />
    <span class="material-symbols-outlined docs-select-arrow" translate="no" aria-hidden="true"
      >arrow_drop_down</span
    >
  </div>

  <ng-template
    [cdkConnectedOverlay]="{origin: combobox.element, usePopover: 'inline', matchWidth: true}"
    [cdkConnectedOverlayOpen]="popupExpanded()"
    [cdkConnectedOverlayDisableClose]="false"
    (overlayOutsideClick)="popupExpanded.set(false)"
  >
    <ng-template ngComboboxPopup [combobox]="combobox" popupType="dialog">
      <div class="docs-select-popover">
        <div class="docs-select-dialog" ngComboboxWidget>
          <div class="example-combobox-container">
            <div class="docs-select-search-container">
              <span
                class="material-symbols-outlined docs-select-search-icon"
                translate="no"
                aria-hidden="true"
                >search</span
              >
              <input
                ngCombobox
                #innerCombobox="ngCombobox"
                #searchInput
                class="docs-select-search-input"
                placeholder="Search..."
                [(value)]="searchString"
                [alwaysExpanded]="true"
                (keydown.escape)="onSearchEscape($event)"
              />
            </div>

            <div aria-live="polite" class="cdk-visually-hidden">
              {{ filteredOptions().length === 0 ? 'No results found for ' + searchString() : '' }}
            </div>

            <ng-template ngComboboxPopup [combobox]="innerCombobox">
              <div class="example-popup example-popup-no-margin">
                @if (filteredOptions().length === 0) {
                  <div class="docs-select-no-results">
                    <img
                      src="assets/images/angie/question.svg"
                      class="docs-select-no-results-angie"
                      aria-hidden="true"
                    />
                    <span>\u672A\u627E\u5230\u7ED3\u679C</span>
                  </div>
                }
                <div
                  #listbox="ngListbox"
                  ngListbox
                  [(value)]="selectedValues"
                  [multi]="false"
                  ngComboboxWidget
                  class="docs-select-listbox"
                  focusMode="activedescendant"
                  tabindex="-1"
                  selectionMode="explicit"
                  (click)="onCommit()"
                  (keydown.enter)="onCommit()"
                  [activeDescendant]="listbox.activeDescendant()"
                  [class.example-empty]="filteredOptions().length === 0"
                >
                  @for (option of filteredOptions(); track option.value) {
                    <div
                      ngOption
                      [value]="option.value"
                      [label]="option.label"
                      class="docs-select-option"
                    >
                      <span class="docs-select-option-label">{{ option.label }}</span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </ng-template>
  </ng-template>
</div>
`,
      styles: [":host {\n  --border-color: color-mix(in srgb, var(--full-contrast) 20%, var(--page-background));\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\n.docs-combobox-container {\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n\n.docs-select-input-container {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n.docs-select-input-container input {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem;\n  background-color: var(--septenary-contrast);\n  color: var(--primary-contrast);\n}\n.docs-select-input-container input[readonly] {\n  cursor: pointer;\n  padding: 0.7rem 1rem;\n}\n.docs-select-input-container input[aria-expanded=true] + .docs-select-arrow {\n  transform: rotate(180deg);\n}\n\n[ngCombobox]:focus-within [ngComboboxInput]:not(.docs-select-search-input) {\n  outline: 1.5px solid var(--vivid-pink);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--vivid-pink) 25%, transparent);\n}\n\n.docs-select-popover {\n  width: 100%;\n}\n\n.docs-select-arrow {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 0;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n\n[ngComboboxInput] [ngCombobox] {\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem;\n  background-color: var(--septenary-contrast);\n  color: var(--primary-contrast);\n}\n\n.docs-select-dialog {\n  position: absolute;\n  box-sizing: border-box;\n  width: 100%;\n  left: auto;\n  right: auto;\n  top: auto;\n  bottom: auto;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  overflow: hidden;\n  background-color: var(--septenary-contrast);\n  color: inherit;\n}\n.docs-select-dialog .docs-select-input-container {\n  border-radius: 0;\n}\n.docs-select-dialog [ngCombobox],\n.docs-select-dialog .docs-select-input-container {\n  border: none;\n}\n.docs-select-dialog [ngComboboxInput] {\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n.docs-select-dialog [ngCombobox]:focus-within [ngComboboxInput] {\n  outline: none;\n  box-shadow: none;\n}\n.docs-select-dialog .docs-select-search-input:focus {\n  outline: none;\n  box-shadow: none;\n}\n.docs-select-dialog .docs-select-search-container {\n  border-bottom: 1px solid var(--border-color);\n}\n.docs-select-dialog::backdrop {\n  opacity: 0;\n}\n\n.docs-select-search-container {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border-radius: 0;\n}\n\n.docs-select-search-icon {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  position: absolute;\n  padding: 0 0.5rem;\n  opacity: 0.8;\n}\n\n.docs-select-search-input {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.875rem;\n  padding: 0.5rem 0.75rem 0.5rem 2rem;\n  background-color: var(--septenary-contrast);\n  color: var(--primary-contrast);\n}\n\n.docs-select-no-results {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.75rem;\n  text-align: center;\n  font-size: 0.875rem;\n  color: var(--primary-contrast);\n  opacity: 0.7;\n}\n\n.docs-select-no-results-angie {\n  width: 88px;\n  height: auto;\n  aspect-ratio: 1;\n}\n\n.docs-select-listbox {\n  display: flex;\n  flex-direction: column;\n  max-height: 12rem;\n  overflow: auto;\n  overscroll-behavior: contain;\n  padding: 0.25rem;\n}\n\n.docs-select-option {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0.5rem 0.75rem;\n  font-size: 0.875rem;\n  border-radius: 0.25rem;\n}\n.docs-select-option:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n.docs-select-option[data-active=true] {\n  outline-offset: -2px;\n  outline: 2px solid var(--vivid-pink);\n}\n.docs-select-option[aria-selected=true] {\n  color: var(--vivid-pink);\n  background-color: color-mix(in srgb, var(--vivid-pink) 5%, transparent);\n}\n\n.docs-select-option-label {\n  flex: 1;\n}\n\n/*# sourceMappingURL=select.component.css.map */\n"]
    }]
  }], () => [], {
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }, {
      type: Output,
      args: ["valueChange"]
    }],
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectId",
        required: true
      }]
    }],
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: true
      }]
    }],
    options: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "options",
        required: true
      }]
    }],
    listbox: [{
      type: ViewChild,
      args: [forwardRef(() => Listbox), {
        isSignal: true
      }]
    }],
    combobox: [{
      type: ViewChild,
      args: [forwardRef(() => Combobox), {
        isSignal: true
      }]
    }]
  });
})();
var SlideToggle = class _SlideToggle {
  buttonId = input.required(...ngDevMode ? [{
    debugName: "buttonId"
  }] : []);
  label = input.required(...ngDevMode ? [{
    debugName: "label"
  }] : []);
  disabled = model(false, ...ngDevMode ? [{
    debugName: "disabled"
  }] : []);
  checked = model(false, ...ngDevMode ? [{
    debugName: "checked"
  }] : []);
  toggle() {
    if (this.disabled()) {
      return;
    }
    this.checked.update((checked) => !checked);
  }
  static \u0275fac = function SlideToggle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlideToggle)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlideToggle,
    selectors: [["docs-slide-toggle"]],
    inputs: {
      buttonId: [1, "buttonId"],
      label: [1, "label"],
      disabled: [1, "disabled"],
      checked: [1, "checked"]
    },
    outputs: {
      disabled: "disabledChange",
      checked: "checkedChange"
    },
    decls: 6,
    vars: 6,
    consts: [[1, "docs-label"], [1, "docs-toggle"], ["type", "checkbox", "role", "switch", 3, "click", "id", "checked"], [1, "docs-slider"]],
    template: function SlideToggle_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "label")(1, "span", 0);
        \u0275\u0275text(2);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(3, "div", 1)(4, "input", 2);
        \u0275\u0275domListener("click", function SlideToggle_Template_input_click_4_listener() {
          return ctx.toggle();
        });
        \u0275\u0275domElementEnd();
        \u0275\u0275domElement(5, "span", 3);
        \u0275\u0275domElementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275attribute("for", ctx.buttonId());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.label());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("docs-toggle-active", ctx.checked());
        \u0275\u0275domProperty("id", ctx.buttonId())("checked", ctx.checked());
      }
    },
    styles: ['[_nghost-%COMP%], \nlabel[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 0.5em;\n  align-items: center;\n}\n\n.docs-label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 160%;\n  letter-spacing: -0.00875rem;\n  color: var(--%NS%quaternary-contrast);\n}\n\n.docs-toggle[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 3rem;\n  height: 1.5rem;\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 34px;\n}\n.docs-toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.docs-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  border-radius: 34px;\n  inset: 0;\n  background-color: var(--%NS%septenary-contrast);\n  transition: background-color 0.3s ease, border-color 0.3s ease;\n}\n.docs-slider[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border-radius: 34px;\n  background: var(--%NS%pink-to-purple-horizontal-gradient);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n.docs-slider[_ngcontent-%COMP%]::after {\n  position: absolute;\n  content: "";\n  height: 1.25rem;\n  width: 1.25rem;\n  left: 0.125rem;\n  bottom: 0.125rem;\n  background-color: var(--%NS%page-background);\n  transition: transform 0.3s ease, background-color 0.3s ease;\n  border-radius: 50%;\n}\n\ninput[_ngcontent-%COMP%]:checked    + .docs-slider[_ngcontent-%COMP%]::before {\n  opacity: 1;\n}\ninput[_ngcontent-%COMP%]:checked    + .docs-slider[_ngcontent-%COMP%]::after {\n  transform: translateX(1.5rem);\n}\n\n/*# sourceMappingURL=slide-toggle.component.css.map */']
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlideToggle, [{
    type: Component,
    args: [{
      selector: "docs-slide-toggle",
      template: '<label [attr.for]="buttonId()">\n  <span class="docs-label">{{ label() }}</span>\n  <div class="docs-toggle">\n    <input\n      type="checkbox"\n      [id]="buttonId()"\n      role="switch"\n      (click)="toggle()"\n      [class.docs-toggle-active]="checked()"\n      [checked]="checked()"\n    />\n    <span class="docs-slider"></span>\n  </div>\n</label>\n',
      styles: [':host,\nlabel {\n  display: inline-flex;\n  gap: 0.5em;\n  align-items: center;\n}\n\n.docs-label {\n  font-size: 0.875rem;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 160%;\n  letter-spacing: -0.00875rem;\n  color: var(--quaternary-contrast);\n}\n\n.docs-toggle {\n  position: relative;\n  display: inline-block;\n  width: 3rem;\n  height: 1.5rem;\n  border: 1px solid var(--senary-contrast);\n  border-radius: 34px;\n}\n.docs-toggle input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.docs-slider {\n  position: absolute;\n  cursor: pointer;\n  border-radius: 34px;\n  inset: 0;\n  background-color: var(--septenary-contrast);\n  transition: background-color 0.3s ease, border-color 0.3s ease;\n}\n.docs-slider::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border-radius: 34px;\n  background: var(--pink-to-purple-horizontal-gradient);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n.docs-slider::after {\n  position: absolute;\n  content: "";\n  height: 1.25rem;\n  width: 1.25rem;\n  left: 0.125rem;\n  bottom: 0.125rem;\n  background-color: var(--page-background);\n  transition: transform 0.3s ease, background-color 0.3s ease;\n  border-radius: 50%;\n}\n\ninput:checked + .docs-slider::before {\n  opacity: 1;\n}\ninput:checked + .docs-slider::after {\n  transform: translateX(1.5rem);\n}\n\n/*# sourceMappingURL=slide-toggle.component.css.map */\n']
    }]
  }], null, {
    buttonId: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "buttonId",
        required: true
      }]
    }],
    label: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "label",
        required: true
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }, {
      type: Output,
      args: ["disabledChange"]
    }],
    checked: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "checked",
        required: false
      }]
    }, {
      type: Output,
      args: ["checkedChange"]
    }]
  });
})();
var TextField = class _TextField {
  input = viewChild.required("inputRef", ...ngDevMode ? [{
    debugName: "input"
  }] : []);
  name = input("", ...ngDevMode ? [{
    debugName: "name"
  }] : []);
  value = model("", ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  placeholder = input(null, ...ngDevMode ? [{
    debugName: "placeholder"
  }] : []);
  disabled = model(false, ...ngDevMode ? [{
    debugName: "disabled"
  }] : []);
  hideIcon = input(false, ...ngDevMode ? [{
    debugName: "hideIcon"
  }] : []);
  autofocus = input(false, ...ngDevMode ? [{
    debugName: "autofocus"
  }] : []);
  resetLabel = input(null, ...ngDevMode ? [{
    debugName: "resetLabel"
  }] : []);
  constructor() {
    afterNextRender(() => {
      if (this.autofocus()) {
        this.focus();
      }
    });
  }
  setValue(value) {
    if (this.disabled()) {
      return;
    }
    this.value.set(value);
  }
  clearTextField() {
    this.setValue("");
  }
  focus() {
    this.input().nativeElement.focus();
  }
  static \u0275fac = function TextField_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TextField)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["inputRef"];
    function TextField_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "docs-icon", 1);
        \u0275\u0275text(1, "search");
        \u0275\u0275elementEnd();
      }
    }
    function TextField_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        const _r3 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 4);
        \u0275\u0275listener("click", function TextField_Conditional_3_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r3);
          const ctx_r3 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r3.clearTextField());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 5);
        \u0275\u0275element(2, "path", 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r3 = \u0275\u0275nextContext();
        \u0275\u0275property("title", ctx_r3.resetLabel());
        \u0275\u0275attribute("aria-label", ctx_r3.resetLabel());
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _TextField,
      selectors: [["docs-text-field"]],
      viewQuery: function TextField_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.input, _c0, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      hostAttrs: [1, "docs-form-element"],
      inputs: {
        name: [1, "name"],
        value: [1, "value"],
        placeholder: [1, "placeholder"],
        disabled: [1, "disabled"],
        hideIcon: [1, "hideIcon"],
        autofocus: [1, "autofocus"],
        resetLabel: [1, "resetLabel"]
      },
      outputs: {
        value: "valueChange",
        disabled: "disabledChange"
      },
      decls: 4,
      vars: 5,
      consts: [["inputRef", ""], [1, "docs-icon_high-contrast"], ["type", "text", 1, "docs-text-field", 3, "input", "value"], ["type", "reset", 1, "docs-text-reset", 3, "title"], ["type", "reset", 1, "docs-text-reset", 3, "click", "title"], ["width", "20", "height", "20", "viewBox", "0 0 20 20"], ["d", "M10 10l5.09-5.09L10 10l5.09 5.09L10 10zm0 0L4.91 4.91 10 10l-5.09 5.09L10 10z", "stroke", "currentColor", "fill", "none", "fill-rule", "evenodd", "stroke-linecap", "round", "stroke-linejoin", "round"]],
      template: function TextField_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = \u0275\u0275getCurrentView();
          \u0275\u0275conditionalCreate(0, TextField_Conditional_0_Template, 2, 0, "docs-icon", 1);
          \u0275\u0275elementStart(1, "input", 2, 0);
          \u0275\u0275listener("input", function TextField_Template_input_input_1_listener() {
            \u0275\u0275restoreView(_r1);
            const inputRef_r2 = \u0275\u0275reference(2);
            return \u0275\u0275resetView(ctx.setValue(inputRef_r2.value));
          });
          \u0275\u0275elementEnd();
          \u0275\u0275conditionalCreate(3, TextField_Conditional_3_Template, 3, 2, "button", 3);
        }
        if (rf & 2) {
          const inputRef_r2 = \u0275\u0275reference(2);
          \u0275\u0275conditional(!ctx.hideIcon() ? 0 : -1);
          \u0275\u0275advance();
          \u0275\u0275property("value", ctx.value());
          \u0275\u0275attribute("placeholder", ctx.placeholder())("name", ctx.name());
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.resetLabel() && inputRef_r2.value.length > 0 ? 3 : -1);
        }
      },
      dependencies: [IconComponent],
      styles: [".docs-text-field[_ngcontent-%COMP%] {\n  font-size: 1.125rem;\n}\n\ndocs-icon[_ngcontent-%COMP%]    + .docs-text-field[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n\nbutton[_ngcontent-%COMP%] {\n  color: var(--%NS%secondary-contrast);\n}\nbutton[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%vivid-pink);\n}\n\n/*# sourceMappingURL=text-field.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TextField, [{
    type: Component,
    args: [{
      selector: "docs-text-field",
      imports: [IconComponent],
      host: {
        class: "docs-form-element"
      },
      template: '@if (!hideIcon()) {\n  <docs-icon class="docs-icon_high-contrast">search</docs-icon>\n}\n<input\n  #inputRef\n  type="text"\n  [attr.placeholder]="placeholder()"\n  [attr.name]="name()"\n  [value]="value()"\n  (input)="setValue(inputRef.value)"\n  class="docs-text-field"\n/>\n\n@if (resetLabel() && inputRef.value.length > 0) {\n  <button\n    type="reset"\n    [title]="resetLabel()"\n    class="docs-text-reset"\n    [attr.aria-label]="resetLabel()"\n    (click)="clearTextField()"\n  >\n    <svg width="20" height="20" viewBox="0 0 20 20">\n      <path\n        d="M10 10l5.09-5.09L10 10l5.09 5.09L10 10zm0 0L4.91 4.91 10 10l-5.09 5.09L10 10z"\n        stroke="currentColor"\n        fill="none"\n        fill-rule="evenodd"\n        stroke-linecap="round"\n        stroke-linejoin="round"\n      ></path>\n    </svg>\n  </button>\n}\n',
      styles: [".docs-text-field {\n  font-size: 1.125rem;\n}\n\ndocs-icon + .docs-text-field {\n  font-size: 1rem;\n}\n\nbutton {\n  color: var(--secondary-contrast);\n}\nbutton:hover {\n  color: var(--vivid-pink);\n}\n\n/*# sourceMappingURL=text-field.component.css.map */\n"]
    }]
  }], () => [], {
    input: [{
      type: ViewChild,
      args: ["inputRef", {
        isSignal: true
      }]
    }],
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: false
      }]
    }],
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }, {
      type: Output,
      args: ["valueChange"]
    }],
    placeholder: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "placeholder",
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
    }, {
      type: Output,
      args: ["disabledChange"]
    }],
    hideIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hideIcon",
        required: false
      }]
    }],
    autofocus: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "autofocus",
        required: false
      }]
    }],
    resetLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "resetLabel",
        required: false
      }]
    }]
  });
})();
var AlgoliaIcon = class _AlgoliaIcon {
  static \u0275fac = function AlgoliaIcon_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlgoliaIcon)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _AlgoliaIcon,
    selectors: [["docs-algolia-icon"]],
    decls: 13,
    vars: 0,
    consts: [["id", "Layer_1", "xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 2196.2 500", 1, "docs-algolia-logo"], ["d", "M1070.38,275.3V5.91c0-3.63-3.24-6.39-6.82-5.83l-50.46,7.94c-2.87,.45-4.99,2.93-4.99,5.84l.17,273.22c0,12.92,0,92.7,95.97,95.49,3.33,.1,6.09-2.58,6.09-5.91v-40.78c0-2.96-2.19-5.51-5.12-5.84-34.85-4.01-34.85-47.57-34.85-54.72Z", 1, "cls-2"], ["x", "1845.88", "y", "104.73", "width", "62.58", "height", "277.9", "rx", "5.9", "ry", "5.9", 1, "cls-1"], ["d", "M1851.78,71.38h50.77c3.26,0,5.9-2.64,5.9-5.9V5.9c0-3.62-3.24-6.39-6.82-5.83l-50.77,7.95c-2.87,.45-4.99,2.92-4.99,5.83v51.62c0,3.26,2.64,5.9,5.9,5.9Z", 1, "cls-2"], ["d", "M1764.03,275.3V5.91c0-3.63-3.24-6.39-6.82-5.83l-50.46,7.94c-2.87,.45-4.99,2.93-4.99,5.84l.17,273.22c0,12.92,0,92.7,95.97,95.49,3.33,.1,6.09-2.58,6.09-5.91v-40.78c0-2.96-2.19-5.51-5.12-5.84-34.85-4.01-34.85-47.57-34.85-54.72Z", 1, "cls-2"], ["d", "M1631.95,142.72c-11.14-12.25-24.83-21.65-40.78-28.31-15.92-6.53-33.26-9.85-52.07-9.85-18.78,0-36.15,3.17-51.92,9.85-15.59,6.66-29.29,16.05-40.76,28.31-11.47,12.23-20.38,26.87-26.76,44.03-6.38,17.17-9.24,37.37-9.24,58.36,0,20.99,3.19,36.87,9.55,54.21,6.38,17.32,15.14,32.11,26.45,44.36,11.29,12.23,24.83,21.62,40.6,28.46,15.77,6.83,40.12,10.33,52.4,10.48,12.25,0,36.78-3.82,52.7-10.48,15.92-6.68,29.46-16.23,40.78-28.46,11.29-12.25,20.05-27.04,26.25-44.36,6.22-17.34,9.24-33.22,9.24-54.21,0-20.99-3.34-41.19-10.03-58.36-6.38-17.17-15.14-31.8-26.43-44.03Zm-44.43,163.75c-11.47,15.75-27.56,23.7-48.09,23.7-20.55,0-36.63-7.8-48.1-23.7-11.47-15.75-17.21-34.01-17.21-61.2,0-26.89,5.59-49.14,17.06-64.87,11.45-15.75,27.54-23.52,48.07-23.52,20.55,0,36.63,7.78,48.09,23.52,11.47,15.57,17.36,37.98,17.36,64.87,0,27.19-5.72,45.3-17.19,61.2Z", 1, "cls-2"], ["d", "M894.42,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-14.52,22.58-22.99,49.63-22.99,78.73,0,44.89,20.13,84.92,51.59,111.1,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47,1.23,0,2.46-.03,3.68-.09,.36-.02,.71-.05,1.07-.07,.87-.05,1.75-.11,2.62-.2,.34-.03,.68-.08,1.02-.12,.91-.1,1.82-.21,2.73-.34,.21-.03,.42-.07,.63-.1,32.89-5.07,61.56-30.82,70.9-62.81v57.83c0,3.26,2.64,5.9,5.9,5.9h50.42c3.26,0,5.9-2.64,5.9-5.9V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,206.92c-12.2,10.16-27.97,13.98-44.84,15.12-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-42.24,0-77.12-35.89-77.12-79.37,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33v142.83Z", 1, "cls-2"], ["d", "M2133.97,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-14.52,22.58-22.99,49.63-22.99,78.73,0,44.89,20.13,84.92,51.59,111.1,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47,1.23,0,2.46-.03,3.68-.09,.36-.02,.71-.05,1.07-.07,.87-.05,1.75-.11,2.62-.2,.34-.03,.68-.08,1.02-.12,.91-.1,1.82-.21,2.73-.34,.21-.03,.42-.07,.63-.1,32.89-5.07,61.56-30.82,70.9-62.81v57.83c0,3.26,2.64,5.9,5.9,5.9h50.42c3.26,0,5.9-2.64,5.9-5.9V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,206.92c-12.2,10.16-27.97,13.98-44.84,15.12-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-42.24,0-77.12-35.89-77.12-79.37,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33v142.83Z", 1, "cls-2"], ["d", "M1314.05,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-11.79,18.34-19.6,39.64-22.11,62.59-.58,5.3-.88,10.68-.88,16.14s.31,11.15,.93,16.59c4.28,38.09,23.14,71.61,50.66,94.52,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47h0c17.99,0,34.61-5.93,48.16-15.97,16.29-11.58,28.88-28.54,34.48-47.75v50.26h-.11v11.08c0,21.84-5.71,38.27-17.34,49.36-11.61,11.08-31.04,16.63-58.25,16.63-11.12,0-28.79-.59-46.6-2.41-2.83-.29-5.46,1.5-6.27,4.22l-12.78,43.11c-1.02,3.46,1.27,7.02,4.83,7.53,21.52,3.08,42.52,4.68,54.65,4.68,48.91,0,85.16-10.75,108.89-32.21,21.48-19.41,33.15-48.89,35.2-88.52V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,64.1s.65,139.13,0,143.36c-12.08,9.77-27.11,13.59-43.49,14.7-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-1.32,0-2.63-.03-3.94-.1-40.41-2.11-74.52-37.26-74.52-79.38,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33Z", 1, "cls-2"], ["d", "M249.83,0C113.3,0,2,110.09,.03,246.16c-2,138.19,110.12,252.7,248.33,253.5,42.68,.25,83.79-10.19,120.3-30.03,3.56-1.93,4.11-6.83,1.08-9.51l-23.38-20.72c-4.75-4.21-11.51-5.4-17.36-2.92-25.48,10.84-53.17,16.38-81.71,16.03-111.68-1.37-201.91-94.29-200.13-205.96,1.76-110.26,92-199.41,202.67-199.41h202.69V407.41l-115-102.18c-3.72-3.31-9.42-2.66-12.42,1.31-18.46,24.44-48.53,39.64-81.93,37.34-46.33-3.2-83.87-40.5-87.34-86.81-4.15-55.24,39.63-101.52,94-101.52,49.18,0,89.68,37.85,93.91,85.95,.38,4.28,2.31,8.27,5.52,11.12l29.95,26.55c3.4,3.01,8.79,1.17,9.63-3.3,2.16-11.55,2.92-23.58,2.07-35.92-4.82-70.34-61.8-126.93-132.17-131.26-80.68-4.97-148.13,58.14-150.27,137.25-2.09,77.1,61.08,143.56,138.19,145.26,32.19,.71,62.03-9.41,86.14-26.95l150.26,133.2c6.44,5.71,16.61,1.14,16.61-7.47V9.48C499.66,4.25,495.42,0,490.18,0H249.83Z", 1, "cls-1"]],
    template: function AlgoliaIcon_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElementStart(0, "svg", 0)(1, "defs")(2, "style");
        \u0275\u0275text(3, " .cls-1, .cls-2 { fill: #003dff; } .cls-2 { fill-rule: evenodd; } ");
        \u0275\u0275domElementEnd()();
        \u0275\u0275domElement(4, "path", 1)(5, "rect", 2)(6, "path", 3)(7, "path", 4)(8, "path", 5)(9, "path", 6)(10, "path", 7)(11, "path", 8)(12, "path", 9);
        \u0275\u0275domElementEnd();
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlgoliaIcon, [{
    type: Component,
    args: [{
      selector: "docs-algolia-icon",
      template: '<!-- Algolia logo -->\n<svg\n  id="Layer_1"\n  class="docs-algolia-logo"\n  xmlns="http://www.w3.org/2000/svg"\n  viewBox="0 0 2196.2 500"\n>\n  <defs>\n    <style>\n      .cls-1,\n      .cls-2 {\n        fill: #003dff;\n      }\n      .cls-2 {\n        fill-rule: evenodd;\n      }\n    </style>\n  </defs>\n  <path\n    class="cls-2"\n    d="M1070.38,275.3V5.91c0-3.63-3.24-6.39-6.82-5.83l-50.46,7.94c-2.87,.45-4.99,2.93-4.99,5.84l.17,273.22c0,12.92,0,92.7,95.97,95.49,3.33,.1,6.09-2.58,6.09-5.91v-40.78c0-2.96-2.19-5.51-5.12-5.84-34.85-4.01-34.85-47.57-34.85-54.72Z"\n  />\n  <rect class="cls-1" x="1845.88" y="104.73" width="62.58" height="277.9" rx="5.9" ry="5.9" />\n  <path\n    class="cls-2"\n    d="M1851.78,71.38h50.77c3.26,0,5.9-2.64,5.9-5.9V5.9c0-3.62-3.24-6.39-6.82-5.83l-50.77,7.95c-2.87,.45-4.99,2.92-4.99,5.83v51.62c0,3.26,2.64,5.9,5.9,5.9Z"\n  />\n  <path\n    class="cls-2"\n    d="M1764.03,275.3V5.91c0-3.63-3.24-6.39-6.82-5.83l-50.46,7.94c-2.87,.45-4.99,2.93-4.99,5.84l.17,273.22c0,12.92,0,92.7,95.97,95.49,3.33,.1,6.09-2.58,6.09-5.91v-40.78c0-2.96-2.19-5.51-5.12-5.84-34.85-4.01-34.85-47.57-34.85-54.72Z"\n  />\n  <path\n    class="cls-2"\n    d="M1631.95,142.72c-11.14-12.25-24.83-21.65-40.78-28.31-15.92-6.53-33.26-9.85-52.07-9.85-18.78,0-36.15,3.17-51.92,9.85-15.59,6.66-29.29,16.05-40.76,28.31-11.47,12.23-20.38,26.87-26.76,44.03-6.38,17.17-9.24,37.37-9.24,58.36,0,20.99,3.19,36.87,9.55,54.21,6.38,17.32,15.14,32.11,26.45,44.36,11.29,12.23,24.83,21.62,40.6,28.46,15.77,6.83,40.12,10.33,52.4,10.48,12.25,0,36.78-3.82,52.7-10.48,15.92-6.68,29.46-16.23,40.78-28.46,11.29-12.25,20.05-27.04,26.25-44.36,6.22-17.34,9.24-33.22,9.24-54.21,0-20.99-3.34-41.19-10.03-58.36-6.38-17.17-15.14-31.8-26.43-44.03Zm-44.43,163.75c-11.47,15.75-27.56,23.7-48.09,23.7-20.55,0-36.63-7.8-48.1-23.7-11.47-15.75-17.21-34.01-17.21-61.2,0-26.89,5.59-49.14,17.06-64.87,11.45-15.75,27.54-23.52,48.07-23.52,20.55,0,36.63,7.78,48.09,23.52,11.47,15.57,17.36,37.98,17.36,64.87,0,27.19-5.72,45.3-17.19,61.2Z"\n  />\n  <path\n    class="cls-2"\n    d="M894.42,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-14.52,22.58-22.99,49.63-22.99,78.73,0,44.89,20.13,84.92,51.59,111.1,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47,1.23,0,2.46-.03,3.68-.09,.36-.02,.71-.05,1.07-.07,.87-.05,1.75-.11,2.62-.2,.34-.03,.68-.08,1.02-.12,.91-.1,1.82-.21,2.73-.34,.21-.03,.42-.07,.63-.1,32.89-5.07,61.56-30.82,70.9-62.81v57.83c0,3.26,2.64,5.9,5.9,5.9h50.42c3.26,0,5.9-2.64,5.9-5.9V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,206.92c-12.2,10.16-27.97,13.98-44.84,15.12-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-42.24,0-77.12-35.89-77.12-79.37,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33v142.83Z"\n  />\n  <path\n    class="cls-2"\n    d="M2133.97,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-14.52,22.58-22.99,49.63-22.99,78.73,0,44.89,20.13,84.92,51.59,111.1,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47,1.23,0,2.46-.03,3.68-.09,.36-.02,.71-.05,1.07-.07,.87-.05,1.75-.11,2.62-.2,.34-.03,.68-.08,1.02-.12,.91-.1,1.82-.21,2.73-.34,.21-.03,.42-.07,.63-.1,32.89-5.07,61.56-30.82,70.9-62.81v57.83c0,3.26,2.64,5.9,5.9,5.9h50.42c3.26,0,5.9-2.64,5.9-5.9V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,206.92c-12.2,10.16-27.97,13.98-44.84,15.12-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-42.24,0-77.12-35.89-77.12-79.37,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33v142.83Z"\n  />\n  <path\n    class="cls-2"\n    d="M1314.05,104.73h-49.33c-48.36,0-90.91,25.48-115.75,64.1-11.79,18.34-19.6,39.64-22.11,62.59-.58,5.3-.88,10.68-.88,16.14s.31,11.15,.93,16.59c4.28,38.09,23.14,71.61,50.66,94.52,2.93,2.6,6.05,4.98,9.31,7.14,12.86,8.49,28.11,13.47,44.52,13.47h0c17.99,0,34.61-5.93,48.16-15.97,16.29-11.58,28.88-28.54,34.48-47.75v50.26h-.11v11.08c0,21.84-5.71,38.27-17.34,49.36-11.61,11.08-31.04,16.63-58.25,16.63-11.12,0-28.79-.59-46.6-2.41-2.83-.29-5.46,1.5-6.27,4.22l-12.78,43.11c-1.02,3.46,1.27,7.02,4.83,7.53,21.52,3.08,42.52,4.68,54.65,4.68,48.91,0,85.16-10.75,108.89-32.21,21.48-19.41,33.15-48.89,35.2-88.52V110.63c0-3.26-2.64-5.9-5.9-5.9h-56.32Zm0,64.1s.65,139.13,0,143.36c-12.08,9.77-27.11,13.59-43.49,14.7-.16,.01-.33,.03-.49,.04-1.12,.07-2.24,.1-3.36,.1-1.32,0-2.63-.03-3.94-.1-40.41-2.11-74.52-37.26-74.52-79.38,0-10.25,1.96-20.01,5.42-28.98,11.22-29.12,38.77-49.74,71.06-49.74h49.33Z"\n  />\n  <path\n    class="cls-1"\n    d="M249.83,0C113.3,0,2,110.09,.03,246.16c-2,138.19,110.12,252.7,248.33,253.5,42.68,.25,83.79-10.19,120.3-30.03,3.56-1.93,4.11-6.83,1.08-9.51l-23.38-20.72c-4.75-4.21-11.51-5.4-17.36-2.92-25.48,10.84-53.17,16.38-81.71,16.03-111.68-1.37-201.91-94.29-200.13-205.96,1.76-110.26,92-199.41,202.67-199.41h202.69V407.41l-115-102.18c-3.72-3.31-9.42-2.66-12.42,1.31-18.46,24.44-48.53,39.64-81.93,37.34-46.33-3.2-83.87-40.5-87.34-86.81-4.15-55.24,39.63-101.52,94-101.52,49.18,0,89.68,37.85,93.91,85.95,.38,4.28,2.31,8.27,5.52,11.12l29.95,26.55c3.4,3.01,8.79,1.17,9.63-3.3,2.16-11.55,2.92-23.58,2.07-35.92-4.82-70.34-61.8-126.93-132.17-131.26-80.68-4.97-148.13,58.14-150.27,137.25-2.09,77.1,61.08,143.56,138.19,145.26,32.19,.71,62.03-9.41,86.14-26.95l150.26,133.2c6.44,5.71,16.61,1.14,16.61-7.47V9.48C499.66,4.25,495.42,0,490.18,0H249.83Z"\n  />\n</svg>\n'
    }]
  }], null, null);
})();
var SearchHistoryComponent = class _SearchHistoryComponent {
  items = viewChildren(SearchItem, ...ngDevMode ? [{
    debugName: "items"
  }] : []);
  history = inject(SearchHistory);
  injector = inject(Injector);
  router = inject(Router);
  keyManager = new ActiveDescendantKeyManager(this.items, this.injector).withWrap();
  lastMouseCoor = {
    x: 0,
    y: 0
  };
  constructor() {
    inject(DestroyRef).onDestroy(() => this.keyManager.destroy());
    afterNextRender({
      write: () => {
        if (this.items().length) {
          this.keyManager.setFirstItemActive();
        }
      }
    });
    const keyManagerActive = toSignal(this.keyManager.change);
    effect(() => {
      if (keyManagerActive() !== void 0) {
        this.keyManager.activeItem?.scrollIntoView();
      }
    });
  }
  onKeydown(e) {
    if (e.key === "Enter") {
      this.navigateToTheActiveItem();
    } else {
      this.keyManager.onKeydown(e);
    }
  }
  onMouseMove(e) {
    this.lastMouseCoor = {
      x: e.clientX,
      y: e.clientY
    };
  }
  onMouseEnter(e, idx) {
    const {
      x,
      y
    } = this.lastMouseCoor;
    if (e.clientX === x && e.clientY === y) {
      return;
    }
    this.keyManager.setActiveItem(idx);
  }
  navigateToTheActiveItem() {
    const activeItemLink = this.keyManager.activeItem?.item()?.url;
    if (activeItemLink) {
      const url = getRelativeUrl(activeItemLink);
      this.router.navigateByUrl(url);
    }
  }
  static \u0275fac = function SearchHistoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchHistoryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = (a0) => ({
      item: a0,
      type: "recent"
    });
    const _c1 = (a0) => ({
      item: a0,
      type: "favorite"
    });
    const _forTrack0 = ($index, $item) => $item.id;
    function SearchHistoryComponent_ng_template_0_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "i", 3);
        \u0275\u0275text(1, " arrow_right ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(2, "span", 4);
      }
      if (rf & 2) {
        const item_r1 = \u0275\u0275nextContext().item;
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHTML", item_r1.subLabelHtml, \u0275\u0275sanitizeHtml);
      }
    }
    function SearchHistoryComponent_ng_template_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "i", 1);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
        \u0275\u0275element(2, "span", 2);
        \u0275\u0275conditionalCreate(3, SearchHistoryComponent_ng_template_0_Conditional_3_Template, 3, 1);
      }
      if (rf & 2) {
        const item_r1 = ctx.item;
        const type_r2 = ctx.type;
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", type_r2 === "recent" ? "history" : "star", " ");
        \u0275\u0275advance();
        \u0275\u0275property("innerHTML", item_r1.labelHtml, \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional(item_r1.subLabelHtml ? 3 : -1);
      }
    }
    function SearchHistoryComponent_Conditional_3_For_4_Template(rf, ctx) {
      if (rf & 1) {
        const _r3 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "li", 8);
        \u0275\u0275listener("mouseenter", function SearchHistoryComponent_Conditional_3_For_4_Template_li_mouseenter_0_listener($event) {
          const \u0275$index_21_r4 = \u0275\u0275restoreView(_r3).$index;
          const ctx_r4 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r4.onMouseEnter($event, \u0275$index_21_r4));
        });
        \u0275\u0275elementStart(1, "a", 9);
        \u0275\u0275pipe(2, "relativeLink");
        \u0275\u0275pipe(3, "relativeLink");
        \u0275\u0275listener("click", function SearchHistoryComponent_Conditional_3_For_4_Template_a_click_1_listener() {
          const item_r6 = \u0275\u0275restoreView(_r3).$implicit;
          const ctx_r4 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r4.history.addItem(item_r6));
        });
        \u0275\u0275elementContainer(4, 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 11);
        \u0275\u0275listener("click", function SearchHistoryComponent_Conditional_3_For_4_Template_button_click_5_listener() {
          const item_r6 = \u0275\u0275restoreView(_r3).$implicit;
          const ctx_r4 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r4.history.makeFavorite(item_r6));
        });
        \u0275\u0275elementStart(6, "i", 1);
        \u0275\u0275text(7, " star ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "button", 12);
        \u0275\u0275listener("click", function SearchHistoryComponent_Conditional_3_For_4_Template_button_click_8_listener() {
          const item_r6 = \u0275\u0275restoreView(_r3).$implicit;
          const ctx_r4 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r4.history.removeItem(item_r6));
        });
        \u0275\u0275elementStart(9, "i", 3);
        \u0275\u0275text(10, " close ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const item_r6 = ctx.$implicit;
        \u0275\u0275nextContext(2);
        const searchItem_r7 = \u0275\u0275reference(1);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pipeBind2(2, 4, "/" + item_r6.url, "pathname"))("fragment", \u0275\u0275pipeBind2(3, 7, item_r6.url, "hash"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngTemplateOutlet", searchItem_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(10, _c0, item_r6));
      }
    }
    function SearchHistoryComponent_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "p", 5);
        \u0275\u0275text(1, "\u6700\u8FD1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "ul", 6);
        \u0275\u0275repeaterCreate(3, SearchHistoryComponent_Conditional_3_For_4_Template, 11, 12, "li", 7, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275nextContext();
        const items_r8 = \u0275\u0275readContextLet(2);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(items_r8.recent);
      }
    }
    function SearchHistoryComponent_Conditional_4_For_4_Template(rf, ctx) {
      if (rf & 1) {
        const _r9 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "li", 8);
        \u0275\u0275listener("mouseenter", function SearchHistoryComponent_Conditional_4_For_4_Template_li_mouseenter_0_listener($event) {
          const \u0275$index_46_r10 = \u0275\u0275restoreView(_r9).$index;
          const ctx_r4 = \u0275\u0275nextContext(2);
          const items_r8 = \u0275\u0275readContextLet(2);
          return \u0275\u0275resetView(ctx_r4.onMouseEnter($event, items_r8.recent.length + \u0275$index_46_r10));
        });
        \u0275\u0275elementStart(1, "a", 14);
        \u0275\u0275pipe(2, "relativeLink");
        \u0275\u0275pipe(3, "relativeLink");
        \u0275\u0275elementContainer(4, 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "button", 12);
        \u0275\u0275listener("click", function SearchHistoryComponent_Conditional_4_For_4_Template_button_click_5_listener() {
          const item_r11 = \u0275\u0275restoreView(_r9).$implicit;
          const ctx_r4 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r4.history.removeItem(item_r11));
        });
        \u0275\u0275elementStart(6, "i", 3);
        \u0275\u0275text(7, " close ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const item_r11 = ctx.$implicit;
        \u0275\u0275nextContext(2);
        const searchItem_r7 = \u0275\u0275reference(1);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pipeBind2(2, 4, "/" + item_r11.url, "pathname"))("fragment", \u0275\u0275pipeBind2(3, 7, item_r11.url, "hash"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngTemplateOutlet", searchItem_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(10, _c1, item_r11));
      }
    }
    function SearchHistoryComponent_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "p", 5);
        \u0275\u0275text(1, "\u6536\u85CF");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "ul", 13);
        \u0275\u0275repeaterCreate(3, SearchHistoryComponent_Conditional_4_For_4_Template, 8, 12, "li", 7, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275nextContext();
        const items_r8 = \u0275\u0275readContextLet(2);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(items_r8.favorite);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _SearchHistoryComponent,
      selectors: [["docs-search-history"]],
      viewQuery: function SearchHistoryComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.items, SearchItem, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      hostBindings: function SearchHistoryComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("keydown", function SearchHistoryComponent_keydown_HostBindingHandler($event) {
            return ctx.onKeydown($event);
          }, \u0275\u0275resolveDocument)("mousemove", function SearchHistoryComponent_mousemove_HostBindingHandler($event) {
            return ctx.onMouseMove($event);
          }, \u0275\u0275resolveDocument);
        }
      },
      decls: 5,
      vars: 3,
      consts: [["searchItem", ""], ["role", "presentation", "aria-hidden", "true", 1, "material-symbols-outlined", "type-icon"], [1, "label", 3, "innerHTML"], ["role", "presentation", "aria-hidden", "true", 1, "material-symbols-outlined"], [1, "sub-label", 3, "innerHTML"], [1, "title"], [1, "history-results", "recent"], ["docsSearchItem", ""], ["docsSearchItem", "", 3, "mouseenter"], [3, "click", "routerLink", "fragment"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["type", "button", "title", "\u8BBE\u4E3A\u6536\u85CF", 1, "fav-btn", 3, "click"], ["type", "button", "title", "\u79FB\u9664\u6761\u76EE", 1, "remove-btn", 3, "click"], [1, "history-results", "favorite"], [3, "routerLink", "fragment"]],
      template: function SearchHistoryComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275template(0, SearchHistoryComponent_ng_template_0_Template, 4, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
          \u0275\u0275declareLet(2);
          \u0275\u0275conditionalCreate(3, SearchHistoryComponent_Conditional_3_Template, 5, 0);
          \u0275\u0275conditionalCreate(4, SearchHistoryComponent_Conditional_4_Template, 5, 0);
        }
        if (rf & 2) {
          \u0275\u0275advance(2);
          const items_r12 = \u0275\u0275storeLet(ctx.history.items());
          \u0275\u0275advance();
          \u0275\u0275conditional(items_r12.recent.length ? 3 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(items_r12.favorite.length ? 4 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, RouterLink, SearchItem, RelativeLink],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  max-height: 50vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n[_nghost-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n[_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  margin-inline: 1rem;\n  margin-block-start: 1rem;\n  margin-block-end: 0;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%] {\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block: 0.75rem;\n  margin: 0;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  border-inline-start: 2px solid var(--%NS%senary-contrast);\n  margin-inline-start: 1rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding-inline-end: 1rem;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li.active[_ngcontent-%COMP%] {\n  background-color: var(--%NS%octonary-contrast);\n  border-inline-start: 2px solid var(--%NS%primary-contrast);\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding-inline: 0.75rem;\n  padding-block: 1rem;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  color: var(--%NS%secondary-contrast);\n  transition: color 0.3s ease;\n  white-space: nowrap;\n  overflow: hidden;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n  margin-inline-end: 0.75rem;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span.sub-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%primary-contrast);\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: var(--%NS%secondary-contrast);\n  transition: color 0.3s ease;\n}\n[_nghost-%COMP%]   .history-results[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%vivid-pink);\n}\n\n/*# sourceMappingURL=search-history.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchHistoryComponent, [{
    type: Component,
    args: [{
      selector: "docs-search-history",
      imports: [NgTemplateOutlet, RelativeLink, RouterLink, SearchItem],
      host: {
        "(document:keydown)": "onKeydown($event)",
        "(document:mousemove)": "onMouseMove($event)"
      },
      template: `<ng-template #searchItem let-item="item" let-type="type">
  <i role="presentation" class="material-symbols-outlined type-icon" aria-hidden="true">
    {{ type === 'recent' ? 'history' : 'star' }}
  </i>
  <span [innerHTML]="item.labelHtml" class="label"></span>

  @if (item.subLabelHtml) {
    <i role="presentation" class="material-symbols-outlined" aria-hidden="true"> arrow_right </i>
    <span [innerHTML]="item.subLabelHtml" class="sub-label"></span>
  }
</ng-template>

@let items = history.items();

@if (items.recent.length) {
  <p class="title">\u6700\u8FD1</p>
  <ul class="history-results recent">
    @for (item of items.recent; track item.id; let idx = $index) {
      <li docsSearchItem (mouseenter)="onMouseEnter($event, idx)">
        <a
          [routerLink]="'/' + item.url | relativeLink: 'pathname'"
          [fragment]="item.url | relativeLink: 'hash'"
          (click)="history.addItem(item)"
        >
          <ng-container
            [ngTemplateOutlet]="searchItem"
            [ngTemplateOutletContext]="{item, type: 'recent'}"
          />
        </a>

        <button
          type="button"
          class="fav-btn"
          (click)="history.makeFavorite(item)"
          title="\u8BBE\u4E3A\u6536\u85CF"
        >
          <i role="presentation" class="material-symbols-outlined type-icon" aria-hidden="true">
            star
          </i>
        </button>
        <button
          type="button"
          class="remove-btn"
          (click)="history.removeItem(item)"
          title="\u79FB\u9664\u6761\u76EE"
        >
          <i role="presentation" class="material-symbols-outlined" aria-hidden="true"> close </i>
        </button>
      </li>
    }
  </ul>
}

@if (items.favorite.length) {
  <p class="title">\u6536\u85CF</p>
  <ul class="history-results favorite">
    @for (item of items.favorite; track item.id; let idx = $index) {
      <li docsSearchItem (mouseenter)="onMouseEnter($event, items.recent.length + idx)">
        <a
          [routerLink]="'/' + item.url | relativeLink: 'pathname'"
          [fragment]="item.url | relativeLink: 'hash'"
        >
          <ng-container
            [ngTemplateOutlet]="searchItem"
            [ngTemplateOutletContext]="{item, type: 'favorite'}"
          />
        </a>

        <button
          type="button"
          class="remove-btn"
          (click)="history.removeItem(item)"
          title="\u79FB\u9664\u6761\u76EE"
        >
          <i role="presentation" class="material-symbols-outlined" aria-hidden="true"> close </i>
        </button>
      </li>
    }
  </ul>
}
`,
      styles: [":host {\n  display: block;\n  max-height: 50vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n:host i {\n  font-size: 1.2rem;\n}\n:host .title {\n  margin-inline: 1rem;\n  margin-block-start: 1rem;\n  margin-block-end: 0;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n:host .history-results {\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block: 0.75rem;\n  margin: 0;\n}\n:host .history-results li {\n  border-inline-start: 2px solid var(--senary-contrast);\n  margin-inline-start: 1rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding-inline-end: 1rem;\n}\n:host .history-results li.active {\n  background-color: var(--octonary-contrast);\n  border-inline-start: 2px solid var(--primary-contrast);\n}\n:host .history-results li a {\n  padding-inline: 0.75rem;\n  padding-block: 1rem;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  color: var(--secondary-contrast);\n  transition: color 0.3s ease;\n  white-space: nowrap;\n  overflow: hidden;\n}\n:host .history-results li a .type-icon {\n  margin-inline-end: 0.75rem;\n}\n:host .history-results li a span {\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n:host .history-results li a span.sub-label {\n  flex: 1;\n}\n:host .history-results li a:hover {\n  color: var(--primary-contrast);\n}\n:host .history-results li button {\n  color: var(--secondary-contrast);\n  transition: color 0.3s ease;\n}\n:host .history-results li button:hover {\n  color: var(--vivid-pink);\n}\n\n/*# sourceMappingURL=search-history.component.css.map */\n"]
    }]
  }], () => [], {
    items: [{
      type: ViewChildren,
      args: [forwardRef(() => SearchItem), {
        isSignal: true
      }]
    }]
  });
})();
var SearchDialog = class _SearchDialog {
  onClose = output();
  dialog = viewChild.required("searchDialog", ...ngDevMode ? [{
    debugName: "dialog"
  }] : []);
  items = viewChildren(SearchItem, ...ngDevMode ? [{
    debugName: "items"
  }] : []);
  history = inject(SearchHistory);
  search = inject(Search);
  router = inject(Router);
  window = inject(WINDOW);
  injector = inject(Injector);
  keyManager = new ActiveDescendantKeyManager(this.items, this.injector).withWrap();
  resultsResource = this.search.resultsResource;
  searchResults = this.search.searchResults;
  emptyState = this.search.emptyState;
  searchForm = form(this.search.searchQuery);
  constructor() {
    inject(DestroyRef).onDestroy(() => this.keyManager.destroy());
    effect(() => {
      this.items();
      afterNextRender({
        write: () => this.keyManager.setFirstItemActive()
      }, {
        injector: this.injector
      });
    });
    this.keyManager.change.pipe(takeUntilDestroyed()).subscribe(() => {
      this.keyManager.activeItem?.scrollIntoView();
    });
    afterNextRender({
      write: () => {
        if (!this.dialog().nativeElement.open) {
          this.dialog().nativeElement.showModal?.();
        }
      }
    });
    fromEvent(this.window, "keydown").pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event.key === "Enter") {
        this.navigateToTheActiveItem();
      } else {
        this.keyManager.onKeydown(event);
      }
    });
  }
  closeSearchDialog() {
    this.dialog().nativeElement.close();
    this.onClose.emit();
  }
  activateItem(index) {
    this.keyManager.setActiveItem(index);
  }
  navigateToTheActiveItem() {
    const activeItemLink = this.keyManager.activeItem?.item()?.url;
    if (!activeItemLink) {
      return;
    }
    this.router.navigateByUrl(getRelativeUrl(activeItemLink));
    this.onClose.emit();
  }
  static \u0275fac = function SearchDialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchDialog)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["searchDialog"];
    const _forTrack0 = ($index, $item) => $item.id;
    function SearchDialog_Conditional_4_For_2_Conditional_11_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "span", 27);
      }
      if (rf & 2) {
        const result_r4 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275property("innerHTML", result_r4.package, \u0275\u0275sanitizeHtml);
      }
    }
    function SearchDialog_Conditional_4_For_2_Conditional_12_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "p", 28)(1, "span", 23)(2, "i", 24);
        \u0275\u0275text(3, " grid_3x3 ");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(4, "span", 26);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const result_r4 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275advance(4);
        \u0275\u0275property("innerHtml", result_r4.subLabelHtml, \u0275\u0275sanitizeHtml);
      }
    }
    function SearchDialog_Conditional_4_For_2_Conditional_13_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "p", 29);
      }
      if (rf & 2) {
        const result_r4 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275property("innerHtml", result_r4.contentHtml, \u0275\u0275sanitizeHtml);
      }
    }
    function SearchDialog_Conditional_4_For_2_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "li", 20);
        \u0275\u0275listener("mousemove", function SearchDialog_Conditional_4_For_2_Template_li_mousemove_0_listener() {
          const \u0275$index_10_r2 = \u0275\u0275restoreView(_r1).$index;
          const ctx_r2 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r2.activateItem(\u0275$index_10_r2));
        });
        \u0275\u0275elementStart(1, "a", 21);
        \u0275\u0275pipe(2, "relativeLink");
        \u0275\u0275pipe(3, "relativeLink");
        \u0275\u0275listener("click", function SearchDialog_Conditional_4_For_2_Template_a_click_1_listener() {
          const result_r4 = \u0275\u0275restoreView(_r1).$implicit;
          const ctx_r2 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r2.history.addItem(result_r4));
        });
        \u0275\u0275elementStart(4, "div")(5, "p", 22)(6, "span", 23)(7, "i", 24);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "span", 25);
        \u0275\u0275element(10, "span", 26);
        \u0275\u0275conditionalCreate(11, SearchDialog_Conditional_4_For_2_Conditional_11_Template, 1, 1, "span", 27);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(12, SearchDialog_Conditional_4_For_2_Conditional_12_Template, 5, 1, "p", 28);
        \u0275\u0275conditionalCreate(13, SearchDialog_Conditional_4_For_2_Conditional_13_Template, 1, 1, "p", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 30);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const result_r4 = ctx.$implicit;
        \u0275\u0275property("item", result_r4);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pipeBind2(2, 9, "/" + result_r4.url, "pathname"))("fragment", \u0275\u0275pipeBind2(3, 12, result_r4.url, "hash"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", result_r4.type === "code" ? "code" : "description", " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("innerHtml", result_r4.labelHtml, \u0275\u0275sanitizeHtml);
        \u0275\u0275advance();
        \u0275\u0275conditional(result_r4.package ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(result_r4.subLabelHtml ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(result_r4.contentHtml ? 13 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", result_r4.category, " ");
      }
    }
    function SearchDialog_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "ul", 4);
        \u0275\u0275repeaterCreate(1, SearchDialog_Conditional_4_For_2_Template, 16, 15, "li", 19, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r2 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx_r2.searchResults());
      }
    }
    function SearchDialog_Conditional_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "docs-search-history");
      }
    }
    function SearchDialog_Conditional_6_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 31);
        \u0275\u0275element(1, "img", 33);
        \u0275\u0275elementStart(2, "span");
        \u0275\u0275text(3, "\u5F00\u59CB\u8F93\u5165\u4EE5\u67E5\u770B\u7ED3\u679C");
        \u0275\u0275elementEnd()();
      }
    }
    function SearchDialog_Conditional_6_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 32);
        \u0275\u0275element(1, "img", 34);
        \u0275\u0275elementStart(2, "span");
        \u0275\u0275text(3, "\u672A\u627E\u5230\u7ED3\u679C");
        \u0275\u0275elementEnd()();
      }
    }
    function SearchDialog_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4);
        \u0275\u0275conditionalCreate(1, SearchDialog_Conditional_6_Conditional_1_Template, 4, 0, "div", 31)(2, SearchDialog_Conditional_6_Conditional_2_Template, 4, 0, "div", 32);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r2 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r2.emptyState() === "start" ? 1 : 2);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _SearchDialog,
      selectors: [["docs-search-dialog"]],
      viewQuery: function SearchDialog_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.dialog, _c0, 5)(ctx.items, SearchItem, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(2);
        }
      },
      outputs: {
        onClose: "onClose"
      },
      decls: 39,
      vars: 5,
      consts: [["searchDialog", ""], ["id", "docsSearchDialog"], [1, "docs-search-container", 3, "docsClickOutside"], ["placeholder", "\u641C\u7D22\u6587\u6863", 1, "docs-search-input", 3, "autofocus", "hideIcon", "formField", "resetLabel"], [1, "docs-search-results", "docs-mini-scroll-track"], [1, "docs-search-footer"], [1, "docs-search-commands"], [1, "docs-search-commands-key"], ["width", "15", "height", "15", "aria-label", "\u56DE\u8F66\u952E", "role", "img"], ["fill", "none", "stroke", "currentColor", "stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "1.2"], ["d", "M12 3.53088v3c0 1-1 2-2 2H4M7 11.53088l-3-3 3-3"], ["width", "15", "height", "15", "aria-label", "\u4E0B\u7BAD\u5934\u952E", "role", "img"], ["d", "M7.5 3.5v8M10.5 8.5l-3 3-3-3"], ["width", "15", "height", "15", "aria-label", "\u4E0A\u7BAD\u5934\u952E", "role", "img"], ["d", "M7.5 11.5v-8M10.5 6.5l-3-3-3 3"], ["width", "15", "height", "15", "aria-label", "Esc \u952E", "role", "img"], ["d", "M13.6167 8.936c-.1065.3583-.6883.962-1.4875.962-.7993 0-1.653-.9165-1.653-2.1258v-.5678c0-1.2548.7896-2.1016 1.653-2.1016.8634 0 1.3601.4778 1.4875 1.0724M9 6c-.1352-.4735-.7506-.9219-1.46-.8972-.7092.0246-1.344.57-1.344 1.2166s.4198.8812 1.3445.9805C8.465 7.3992 8.968 7.9337 9 8.5c.032.5663-.454 1.398-1.4595 1.398C6.6593 9.898 6 9 5.963 8.4851m-1.4748.5368c-.2635.5941-.8099.876-1.5443.876s-1.7073-.6248-1.7073-2.204v-.4603c0-1.0416.721-2.131 1.7073-2.131.9864 0 1.6425 1.031 1.5443 2.2492h-2.956"], [1, "docs-algolia"], ["target", "_blank", "rel", "noopener", "href", "https://www.algolia.com/developers/?utm_source=angular.dev&utm_medium=referral&utm_content=powered_by&utm_campaign=docsearch"], ["docsSearchItem", "", 1, "docs-search-result", 3, "item"], ["docsSearchItem", "", 1, "docs-search-result", 3, "mousemove", "item"], [3, "click", "routerLink", "fragment"], [1, "docs-search-result__label"], ["aria-hidden", "true", 1, "docs-search-result-icon"], ["role", "presentation", 1, "material-symbols-outlined", "docs-icon-small"], [1, "docs-search-result__label__text"], [3, "innerHtml"], [1, "docs-search-result__label__package", 3, "innerHTML"], [1, "docs-search-result__sub-label"], [1, "docs-search-result__content", 3, "innerHtml"], [1, "docs-search-result__category"], [1, "docs-search-results__start-typing"], [1, "docs-search-results__no-results"], ["src", "assets/images/angie/magnifying-glass.svg", "aria-hidden", "true", 1, "docs-search-angie"], ["src", "assets/images/angie/question.svg", "aria-hidden", "true", 1, "docs-search-angie"]],
      template: function SearchDialog_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "dialog", 1, 0)(2, "div", 2);
          \u0275\u0275listener("docsClickOutside", function SearchDialog_Template_div_docsClickOutside_2_listener() {
            return ctx.closeSearchDialog();
          });
          \u0275\u0275elementStart(3, "docs-text-field", 3);
          \u0275\u0275controlCreate();
          \u0275\u0275elementEnd();
          \u0275\u0275conditionalCreate(4, SearchDialog_Conditional_4_Template, 3, 0, "ul", 4)(5, SearchDialog_Conditional_5_Template, 1, 0, "docs-search-history")(6, SearchDialog_Conditional_6_Template, 3, 1, "div", 4);
          \u0275\u0275elementStart(7, "div", 5)(8, "ul", 6)(9, "li")(10, "kbd", 7);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(11, "svg", 8)(12, "g", 9);
          \u0275\u0275element(13, "path", 10);
          \u0275\u0275elementEnd()()();
          \u0275\u0275namespaceHTML();
          \u0275\u0275elementStart(14, "span");
          \u0275\u0275text(15, "\u9009\u62E9");
          \u0275\u0275elementEnd()();
          \u0275\u0275elementStart(16, "li")(17, "kbd", 7);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(18, "svg", 11)(19, "g", 9);
          \u0275\u0275element(20, "path", 12);
          \u0275\u0275elementEnd()()();
          \u0275\u0275namespaceHTML();
          \u0275\u0275elementStart(21, "kbd", 7);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(22, "svg", 13)(23, "g", 9);
          \u0275\u0275element(24, "path", 14);
          \u0275\u0275elementEnd()()();
          \u0275\u0275namespaceHTML();
          \u0275\u0275elementStart(25, "span");
          \u0275\u0275text(26, "\u5BFC\u822A");
          \u0275\u0275elementEnd()();
          \u0275\u0275elementStart(27, "li")(28, "kbd", 7);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(29, "svg", 15)(30, "g", 9);
          \u0275\u0275element(31, "path", 16);
          \u0275\u0275elementEnd()()();
          \u0275\u0275namespaceHTML();
          \u0275\u0275elementStart(32, "span");
          \u0275\u0275text(33, "\u5173\u95ED");
          \u0275\u0275elementEnd()()();
          \u0275\u0275elementStart(34, "div", 17)(35, "span");
          \u0275\u0275text(36, "\u641C\u7D22\u65B9\u5F0F");
          \u0275\u0275elementEnd();
          \u0275\u0275elementStart(37, "a", 18);
          \u0275\u0275element(38, "docs-algolia-icon");
          \u0275\u0275elementEnd()()()()();
        }
        if (rf & 2) {
          \u0275\u0275advance(3);
          \u0275\u0275property("autofocus", true)("hideIcon", true)("formField", ctx.searchForm)("resetLabel", "Clear the search");
          \u0275\u0275control();
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.searchResults().length ? 4 : ctx.history.hasItems() && !ctx.searchForm().value().length ? 5 : 6);
        }
      },
      dependencies: [ClickOutside, TextField, FormField, SearchItem, AlgoliaIcon, RouterLink, SearchHistoryComponent, RelativeLink],
      styles: ["dialog[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border: none;\n  padding-block-end: 3rem;\n  margin: 0 auto;\n  top: 15vh;\n}\ndialog[_ngcontent-%COMP%]::backdrop {\n  backdrop-filter: blur(5px);\n}\n\n.docs-search-container[_ngcontent-%COMP%] {\n  width: 750px;\n  max-width: 90vw;\n  background-color: var(--%NS%page-background);\n  border: 1px solid var(--%NS%senary-contrast);\n  border-radius: 0.25rem;\n  box-sizing: border-box;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-input[_ngcontent-%COMP%] {\n  border-radius: 0.25rem 0.25rem 0 0;\n  border: none;\n  border-block-end: 1px solid var(--%NS%senary-contrast);\n  height: 2.6875rem;\n  padding-inline-start: 1rem;\n  position: relative;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%] {\n  max-height: 50vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block-start: 1rem;\n  padding-block-end: 1rem;\n  margin: 0;\n  border-block-end: 1px solid var(--%NS%senary-contrast);\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%] {\n  border-inline-start: 2px solid var(--%NS%senary-contrast);\n  margin-inline-start: 1rem;\n  display: block;\n  font-size: 0.875rem;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   .docs-search-result-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n  flex-shrink: 0;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   .docs-search-result-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 1.2rem;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%] {\n  \n\n\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]     mark {\n  background: #e62600;\n  background: var(--%NS%red-to-orange-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--%NS%secondary-contrast);\n  display: flex;\n  justify-content: space-between;\n  padding: 1rem;\n  gap: 0.5rem;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], .docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], .docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  transition: color 0.3s ease;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], .docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin: 0;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 0.25rem 0.5rem;\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: break-word;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label__text[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label__package[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%], .docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__category[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], .docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  margin-block-start: 0.375rem;\n  margin-inline-start: 2rem;\n  color: var(--%NS%quaternary-contrast);\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result__category[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--%NS%quaternary-contrast);\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%] {\n  background-color: var(--%NS%octonary-contrast);\n  border-inline-start: 2px solid var(--%NS%primary-contrast);\n}\n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], \n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], \n.docs-search-container[_ngcontent-%COMP%]   .docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-contrast);\n}\n\n.docs-search-results__start-typing[_ngcontent-%COMP%], \n.docs-search-results__no-results[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  color: var(--%NS%quaternary-contrast);\n}\n\n.docs-search-angie[_ngcontent-%COMP%] {\n  width: 210px;\n  height: auto;\n  aspect-ratio: 1;\n  margin-block: -1rem -0.5rem;\n}\n\n.docs-search-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  color: var(--%NS%quaternary-contrast);\n  padding: 1rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  background-color: var(--%NS%page-background);\n  border-radius: 0 0 0.25rem 0.25rem;\n  container-type: inline-size;\n  container-name: footer;\n}\n.docs-search-footer[_ngcontent-%COMP%]   .docs-search-commands[_ngcontent-%COMP%] {\n  display: flex;\n  list-style: none;\n  gap: 1rem;\n  margin: 0;\n  padding: 0;\n}\n.docs-search-footer[_ngcontent-%COMP%]   .docs-search-commands[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n}\n.docs-search-footer[_ngcontent-%COMP%]   .docs-search-commands[_ngcontent-%COMP%]   .docs-search-commands-key[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n@container footer (max-width: 600px) {\n  .docs-search-footer[_ngcontent-%COMP%]   .docs-search-commands[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.docs-search-footer[_ngcontent-%COMP%]   .docs-algolia[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n  align-items: center;\n}\n.docs-search-footer[_ngcontent-%COMP%]   docs-algolia-icon[_ngcontent-%COMP%] {\n  display: block;\n  margin-block-start: 5px;\n  margin-inline-start: 0.15rem;\n  width: 4rem;\n}\n\n/*# sourceMappingURL=search-dialog.component.css.map */"]
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchDialog, [{
    type: Component,
    args: [{
      selector: "docs-search-dialog",
      imports: [ClickOutside, TextField, FormField, SearchItem, AlgoliaIcon, RelativeLink, RouterLink, SearchHistoryComponent],
      template: `<dialog #searchDialog id="docsSearchDialog">
  <div class="docs-search-container" (docsClickOutside)="closeSearchDialog()">
    <docs-text-field
      [autofocus]="true"
      [hideIcon]="true"
      [formField]="searchForm"
      [resetLabel]="'Clear the search'"
      class="docs-search-input"
      placeholder="\u641C\u7D22\u6587\u6863"
    />

    @if (searchResults().length) {
      <ul class="docs-search-results docs-mini-scroll-track">
        @for (result of searchResults(); track result.id; let i = $index) {
          <li
            docsSearchItem
            [item]="result"
            class="docs-search-result"
            (mousemove)="activateItem(i)"
          >
            <a
              [routerLink]="'/' + result.url | relativeLink: 'pathname'"
              [fragment]="result.url | relativeLink: 'hash'"
              (click)="history.addItem(result)"
            >
              <div>
                <p class="docs-search-result__label">
                  <!-- Icon -->
                  <span class="docs-search-result-icon" aria-hidden="true">
                    <i role="presentation" class="material-symbols-outlined docs-icon-small">
                      {{ result.type === 'code' ? 'code' : 'description' }}
                    </i>
                  </span>

                  <!-- Page title and package badge -->
                  <span class="docs-search-result__label__text">
                    <span [innerHtml]="result.labelHtml"></span>
                    @if (result.package) {
                      <span
                        [innerHTML]="result.package"
                        class="docs-search-result__label__package"
                      ></span>
                    }
                  </span>
                </p>

                @if (result.subLabelHtml) {
                  <p class="docs-search-result__sub-label">
                    <span class="docs-search-result-icon" aria-hidden="true">
                      <i role="presentation" class="material-symbols-outlined docs-icon-small">
                        grid_3x3
                      </i>
                    </span>
                    <span [innerHtml]="result.subLabelHtml"></span>
                  </p>
                }

                @if (result.contentHtml) {
                  <p class="docs-search-result__content" [innerHtml]="result.contentHtml"></p>
                }
              </div>
              <p class="docs-search-result__category">
                {{ result.category }}
              </p>
            </a>
          </li>
        }
      </ul>
    } @else if (history.hasItems() && !this.searchForm().value().length) {
      <docs-search-history />
    } @else {
      <div class="docs-search-results docs-mini-scroll-track">
        @if (emptyState() === 'start') {
          <div class="docs-search-results__start-typing">
            <img
              src="assets/images/angie/magnifying-glass.svg"
              class="docs-search-angie"
              aria-hidden="true"
            />
            <span>\u5F00\u59CB\u8F93\u5165\u4EE5\u67E5\u770B\u7ED3\u679C</span>
          </div>
        } @else {
          <div class="docs-search-results__no-results">
            <img
              src="assets/images/angie/question.svg"
              class="docs-search-angie"
              aria-hidden="true"
            />
            <span>\u672A\u627E\u5230\u7ED3\u679C</span>
          </div>
        }
      </div>
    }

    <div class="docs-search-footer">
      <ul class="docs-search-commands">
        <li>
          <kbd class="docs-search-commands-key">
            <svg width="15" height="15" aria-label="\u56DE\u8F66\u952E" role="img">
              <g
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.2"
              >
                <path d="M12 3.53088v3c0 1-1 2-2 2H4M7 11.53088l-3-3 3-3"></path>
              </g>
            </svg>
          </kbd>
          <span>\u9009\u62E9</span>
        </li>
        <li>
          <kbd class="docs-search-commands-key">
            <svg width="15" height="15" aria-label="\u4E0B\u7BAD\u5934\u952E" role="img">
              <g
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.2"
              >
                <path d="M7.5 3.5v8M10.5 8.5l-3 3-3-3"></path>
              </g>
            </svg>
          </kbd>
          <kbd class="docs-search-commands-key">
            <svg width="15" height="15" aria-label="\u4E0A\u7BAD\u5934\u952E" role="img">
              <g
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.2"
              >
                <path d="M7.5 11.5v-8M10.5 6.5l-3-3-3 3"></path>
              </g>
            </svg>
          </kbd>
          <span>\u5BFC\u822A</span>
        </li>
        <li>
          <kbd class="docs-search-commands-key"
            ><svg width="15" height="15" aria-label="Esc \u952E" role="img">
              <g
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.2"
              >
                <path
                  d="M13.6167 8.936c-.1065.3583-.6883.962-1.4875.962-.7993 0-1.653-.9165-1.653-2.1258v-.5678c0-1.2548.7896-2.1016 1.653-2.1016.8634 0 1.3601.4778 1.4875 1.0724M9 6c-.1352-.4735-.7506-.9219-1.46-.8972-.7092.0246-1.344.57-1.344 1.2166s.4198.8812 1.3445.9805C8.465 7.3992 8.968 7.9337 9 8.5c.032.5663-.454 1.398-1.4595 1.398C6.6593 9.898 6 9 5.963 8.4851m-1.4748.5368c-.2635.5941-.8099.876-1.5443.876s-1.7073-.6248-1.7073-2.204v-.4603c0-1.0416.721-2.131 1.7073-2.131.9864 0 1.6425 1.031 1.5443 2.2492h-2.956"
                ></path>
              </g>
            </svg>
          </kbd>
          <span>\u5173\u95ED</span>
        </li>
      </ul>
      <div class="docs-algolia">
        <span>\u641C\u7D22\u65B9\u5F0F</span>
        <a
          target="_blank"
          rel="noopener"
          href="https://www.algolia.com/developers/?utm_source=angular.dev&utm_medium=referral&utm_content=powered_by&utm_campaign=docsearch"
        >
          <docs-algolia-icon />
        </a>
      </div>
    </div>
  </div>
</dialog>
`,
      styles: ["dialog {\n  background-color: transparent;\n  border: none;\n  padding-block-end: 3rem;\n  margin: 0 auto;\n  top: 15vh;\n}\ndialog::backdrop {\n  backdrop-filter: blur(5px);\n}\n\n.docs-search-container {\n  width: 750px;\n  max-width: 90vw;\n  background-color: var(--page-background);\n  border: 1px solid var(--senary-contrast);\n  border-radius: 0.25rem;\n  box-sizing: border-box;\n}\n.docs-search-container .docs-search-input {\n  border-radius: 0.25rem 0.25rem 0 0;\n  border: none;\n  border-block-end: 1px solid var(--senary-contrast);\n  height: 2.6875rem;\n  padding-inline-start: 1rem;\n  position: relative;\n}\n.docs-search-container .docs-search-results {\n  max-height: 50vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block-start: 1rem;\n  padding-block-end: 1rem;\n  margin: 0;\n  border-block-end: 1px solid var(--senary-contrast);\n}\n.docs-search-container .docs-search-results .docs-search-result {\n  border-inline-start: 2px solid var(--senary-contrast);\n  margin-inline-start: 1rem;\n  display: block;\n  font-size: 0.875rem;\n}\n.docs-search-container .docs-search-results .docs-search-result .docs-search-result-icon {\n  display: inline-block;\n  flex-shrink: 0;\n}\n.docs-search-container .docs-search-results .docs-search-result .docs-search-result-icon i {\n  display: flex;\n  align-items: center;\n  font-size: 1.2rem;\n}\n.docs-search-container .docs-search-results .docs-search-result {\n  /**\n  * This rule needs ng-deep to be applied to elements that are created via a [innerHTML] binding\n  */\n}\n.docs-search-container .docs-search-results .docs-search-result ::ng-deep mark {\n  background: #e62600;\n  background: var(--red-to-orange-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.docs-search-container .docs-search-results .docs-search-result a {\n  color: var(--secondary-contrast);\n  display: flex;\n  justify-content: space-between;\n  padding: 1rem;\n  gap: 0.5rem;\n}\n.docs-search-container .docs-search-results .docs-search-result__label, .docs-search-container .docs-search-results .docs-search-result__sub-label, .docs-search-container .docs-search-results .docs-search-result__content {\n  transition: color 0.3s ease;\n}\n.docs-search-container .docs-search-results .docs-search-result__label, .docs-search-container .docs-search-results .docs-search-result__sub-label {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin: 0;\n}\n.docs-search-container .docs-search-results .docs-search-result__label {\n  font-weight: 600;\n}\n.docs-search-container .docs-search-results .docs-search-result__label__text {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 0.25rem 0.5rem;\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: break-word;\n}\n.docs-search-container .docs-search-results .docs-search-result__label__text > * {\n  min-width: 0;\n}\n.docs-search-container .docs-search-results .docs-search-result__label__package {\n  font-size: 0.75rem;\n}\n.docs-search-container .docs-search-results .docs-search-result__content, .docs-search-container .docs-search-results .docs-search-result__category {\n  margin: 0;\n}\n.docs-search-container .docs-search-results .docs-search-result__sub-label, .docs-search-container .docs-search-results .docs-search-result__content {\n  margin-block-start: 0.375rem;\n  margin-inline-start: 2rem;\n  color: var(--quaternary-contrast);\n}\n.docs-search-container .docs-search-results .docs-search-result__category {\n  font-weight: 400;\n  color: var(--quaternary-contrast);\n}\n.docs-search-container .docs-search-results .docs-search-result.active {\n  background-color: var(--octonary-contrast);\n  border-inline-start: 2px solid var(--primary-contrast);\n}\n.docs-search-container .docs-search-results .docs-search-result.active .docs-search-result__label,\n.docs-search-container .docs-search-results .docs-search-result.active .docs-search-result__sub-label,\n.docs-search-container .docs-search-results .docs-search-result.active .docs-search-result__content {\n  color: var(--primary-contrast);\n}\n\n.docs-search-results__start-typing,\n.docs-search-results__no-results {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  color: var(--quaternary-contrast);\n}\n\n.docs-search-angie {\n  width: 210px;\n  height: auto;\n  aspect-ratio: 1;\n  margin-block: -1rem -0.5rem;\n}\n\n.docs-search-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  color: var(--quaternary-contrast);\n  padding: 1rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  background-color: var(--page-background);\n  border-radius: 0 0 0.25rem 0.25rem;\n  container-type: inline-size;\n  container-name: footer;\n}\n.docs-search-footer .docs-search-commands {\n  display: flex;\n  list-style: none;\n  gap: 1rem;\n  margin: 0;\n  padding: 0;\n}\n.docs-search-footer .docs-search-commands li {\n  display: flex;\n  gap: 0.25rem;\n}\n.docs-search-footer .docs-search-commands .docs-search-commands-key {\n  display: flex;\n  align-items: center;\n}\n@container footer (max-width: 600px) {\n  .docs-search-footer .docs-search-commands li {\n    display: none;\n  }\n}\n.docs-search-footer .docs-algolia {\n  display: flex;\n  gap: 0.25rem;\n  align-items: center;\n}\n.docs-search-footer docs-algolia-icon {\n  display: block;\n  margin-block-start: 5px;\n  margin-inline-start: 0.15rem;\n  width: 4rem;\n}\n\n/*# sourceMappingURL=search-dialog.component.css.map */\n"]
    }]
  }], () => [], {
    onClose: [{
      type: Output,
      args: ["onClose"]
    }],
    dialog: [{
      type: ViewChild,
      args: ["searchDialog", {
        isSignal: true
      }]
    }],
    items: [{
      type: ViewChildren,
      args: [forwardRef(() => SearchItem), {
        isSignal: true
      }]
    }]
  });
})();
var STORAGE_KEY_PREFIX = "docs-was-closed-top-banner-";
var TopLevelBannerComponent = class _TopLevelBannerComponent {
  localStorage = inject(LOCAL_STORAGE);
  id = input.required(...ngDevMode ? [{
    debugName: "id"
  }] : []);
  link = input(...ngDevMode ? [void 0, {
    debugName: "link"
  }] : []);
  text = input.required(...ngDevMode ? [{
    debugName: "text"
  }] : []);
  expiry = input(/* @__PURE__ */ new Date("3000-01-01"), __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "expiry"
  } : {}), {
    transform: parseDate
  }));
  hasClosed = linkedSignal(() => {
    const expired = Date.now() > this.expiry().getTime();
    try {
      return this.localStorage?.getItem(this.getBannerStorageKey()) === "true" || expired;
    } catch {
      return false;
    }
  }, ...ngDevMode ? [{
    debugName: "hasClosed"
  }] : []);
  close() {
    this.localStorage?.setItem(this.getBannerStorageKey(), "true");
    this.hasClosed.set(true);
  }
  getBannerStorageKey() {
    return `${STORAGE_KEY_PREFIX}${this.id()}`;
  }
  static \u0275fac = function TopLevelBannerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopLevelBannerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    function TopLevelBannerComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "a", 1)(1, "h1", 5);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "h1", 6)(4, "span", 7);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275property("href", ctx_r1.link(), \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx_r1.text());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx_r1.text());
      }
    }
    function TopLevelBannerComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "h1", 5);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "h1", 6)(4, "span", 7);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx_r1.text());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx_r1.text());
      }
    }
    function TopLevelBannerComponent_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275element(0, "span", 0);
        \u0275\u0275conditionalCreate(1, TopLevelBannerComponent_Conditional_0_Conditional_1_Template, 6, 3, "a", 1)(2, TopLevelBannerComponent_Conditional_0_Conditional_2_Template, 6, 2, "div", 2);
        \u0275\u0275element(3, "span", 0);
        \u0275\u0275elementStart(4, "button", 3);
        \u0275\u0275listener("click", function TopLevelBannerComponent_Conditional_0_Template_button_click_4_listener() {
          \u0275\u0275restoreView(_r1);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1.close());
        });
        \u0275\u0275elementStart(5, "docs-icon", 4);
        \u0275\u0275text(6, "close");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.link() ? 1 : 2);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _TopLevelBannerComponent,
      selectors: [["docs-top-level-banner"]],
      inputs: {
        id: [1, "id"],
        link: [1, "link"],
        text: [1, "text"],
        expiry: [1, "expiry"]
      },
      decls: 1,
      vars: 1,
      consts: [[1, "spacer"], [1, "docs-top-level-banner", 3, "href"], [1, "docs-top-level-banner"], ["type", "button", 1, "docs-top-level-banner-close", 3, "click"], [1, "docs-icon_high-contrast"], ["tabindex", "-1", 1, "docs-top-level-banner-cta", "shimmer"], ["tabindex", "0", 1, "docs-top-level-banner-cta", "background"], [1, "docs-top-level-banner-cta__text"]],
      template: function TopLevelBannerComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275conditionalCreate(0, TopLevelBannerComponent_Conditional_0_Template, 7, 1);
        }
        if (rf & 2) {
          \u0275\u0275conditional(!ctx.hasClosed() ? 0 : -1);
        }
      },
      dependencies: [ExternalLink, IconComponent],
      styles: ['[_nghost-%COMP%]:not(:empty) {\n  z-index: var(--%NS%z-index-top-level-banner);\n  position: fixed;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: auto;\n  width: 100vw;\n  border-bottom: 1px solid var(--%NS%septenary-contrast);\n  text-align: center;\n  align-content: center;\n  backdrop-filter: blur(16px);\n  background-color: color-mix(in srgb, var(--%NS%page-background) 70%, transparent);\n}\n@media (max-width: 900px) {\n  [_nghost-%COMP%]:not(:empty) {\n    position: initial;\n  }\n}\n[_nghost-%COMP%]   .spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n[_nghost-%COMP%]   a.docs-top-level-banner[_ngcontent-%COMP%] {\n  display: grid;\n  width: auto;\n  margin: 0.5rem 2.5rem;\n}\n[_nghost-%COMP%]   a.docs-top-level-banner[_ngcontent-%COMP%]:hover   h1.docs-top-level-banner-cta.background[_ngcontent-%COMP%]   span.docs-top-level-banner-cta__text[_ngcontent-%COMP%]::after {\n  transform: scaleX(1);\n  transform-origin: bottom left;\n}\n[_nghost-%COMP%]   h1.docs-top-level-banner-cta[_ngcontent-%COMP%] {\n  grid-row-start: 1;\n  grid-column-start: 1;\n  font-size: 0.875rem;\n  margin: 0;\n  width: fit-content;\n  font-weight: 500;\n}\n[_nghost-%COMP%]   h1.docs-top-level-banner-cta.background[_ngcontent-%COMP%] {\n  color: var(--%NS%tertiary-contrast);\n}\n[_nghost-%COMP%]   h1.docs-top-level-banner-cta.background[_ngcontent-%COMP%]   .docs-top-level-banner-cta__text[_ngcontent-%COMP%] {\n  position: relative;\n}\n[_nghost-%COMP%]   h1.docs-top-level-banner-cta.background[_ngcontent-%COMP%]   .docs-top-level-banner-cta__text[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: calc(100% + 2rem);\n  height: 1px;\n  bottom: -2px;\n  left: -1rem;\n  background: var(--%NS%tertiary-contrast);\n  transform: scaleX(0);\n  transform-origin: bottom right;\n}\n@media (prefers-reduced-motion: no-preference) {\n  [_nghost-%COMP%]   h1.docs-top-level-banner-cta.background[_ngcontent-%COMP%]   .docs-top-level-banner-cta__text[_ngcontent-%COMP%]::after {\n    transition: transform 0.3s ease;\n  }\n}\n[_nghost-%COMP%]   h1.docs-top-level-banner-cta[_ngcontent-%COMP%]:not(.background) {\n  color: transparent;\n}\n[_nghost-%COMP%]   .docs-top-level-banner-close[_ngcontent-%COMP%] {\n  margin: 0 1rem;\n  color: var(--%NS%tertiary-contrast);\n}\n\n.shimmer[_ngcontent-%COMP%] {\n  background: var(--%NS%red-to-pink-to-purple-horizontal-gradient);\n  z-index: 1;\n}\n@media (prefers-reduced-motion: no-preference) {\n  .shimmer[_ngcontent-%COMP%] {\n    background-repeat: no-repeat;\n    -webkit-background-size: 125px 100%;\n    -moz-background-size: 125px 100%;\n    background-size: 125px 100%;\n    -webkit-background-clip: text;\n    -moz-background-clip: text;\n    background-clip: text;\n    -webkit-animation-name: _ngcontent-%COMP%_shimmer;\n    -moz-animation-name: shimmer;\n    animation-name: _ngcontent-%COMP%_shimmer;\n    -webkit-animation-duration: 10s;\n    -moz-animation-duration: 10s;\n    animation-duration: 10s;\n    -webkit-animation-iteration-count: infinite;\n    -moz-animation-iteration-count: infinite;\n    animation-iteration-count: infinite;\n  }\n}\n\n@-moz-keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@-webkit-keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@-o-keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n\n/*# sourceMappingURL=top-level-banner.component.css.map */']
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopLevelBannerComponent, [{
    type: Component,
    args: [{
      selector: "docs-top-level-banner",
      imports: [ExternalLink, IconComponent],
      template: '@if (!hasClosed()) {\n  <span class="spacer"></span>\n  @if (link()) {\n    <a [href]="link()" class="docs-top-level-banner">\n      <h1 tabindex="-1" class="docs-top-level-banner-cta shimmer">{{ text() }}</h1>\n      <h1 tabindex="0" class="docs-top-level-banner-cta background">\n        <span class="docs-top-level-banner-cta__text">{{ text() }}</span>\n      </h1>\n    </a>\n  } @else {\n    <div class="docs-top-level-banner">\n      <h1 tabindex="-1" class="docs-top-level-banner-cta shimmer">{{ text() }}</h1>\n      <h1 tabindex="0" class="docs-top-level-banner-cta background">\n        <span class="docs-top-level-banner-cta__text">{{ text() }}</span>\n      </h1>\n    </div>\n  }\n  <span class="spacer"></span>\n  <button class="docs-top-level-banner-close" type="button" (click)="close()">\n    <docs-icon class="docs-icon_high-contrast">close</docs-icon>\n  </button>\n}\n',
      styles: [':host:not(:empty) {\n  z-index: var(--z-index-top-level-banner);\n  position: fixed;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: auto;\n  width: 100vw;\n  border-bottom: 1px solid var(--septenary-contrast);\n  text-align: center;\n  align-content: center;\n  backdrop-filter: blur(16px);\n  background-color: color-mix(in srgb, var(--page-background) 70%, transparent);\n}\n@media (max-width: 900px) {\n  :host:not(:empty) {\n    position: initial;\n  }\n}\n:host .spacer {\n  flex: 1;\n}\n:host a.docs-top-level-banner {\n  display: grid;\n  width: auto;\n  margin: 0.5rem 2.5rem;\n}\n:host a.docs-top-level-banner:hover h1.docs-top-level-banner-cta.background span.docs-top-level-banner-cta__text::after {\n  transform: scaleX(1);\n  transform-origin: bottom left;\n}\n:host h1.docs-top-level-banner-cta {\n  grid-row-start: 1;\n  grid-column-start: 1;\n  font-size: 0.875rem;\n  margin: 0;\n  width: fit-content;\n  font-weight: 500;\n}\n:host h1.docs-top-level-banner-cta.background {\n  color: var(--tertiary-contrast);\n}\n:host h1.docs-top-level-banner-cta.background .docs-top-level-banner-cta__text {\n  position: relative;\n}\n:host h1.docs-top-level-banner-cta.background .docs-top-level-banner-cta__text::after {\n  content: "";\n  position: absolute;\n  width: calc(100% + 2rem);\n  height: 1px;\n  bottom: -2px;\n  left: -1rem;\n  background: var(--tertiary-contrast);\n  transform: scaleX(0);\n  transform-origin: bottom right;\n}\n@media (prefers-reduced-motion: no-preference) {\n  :host h1.docs-top-level-banner-cta.background .docs-top-level-banner-cta__text::after {\n    transition: transform 0.3s ease;\n  }\n}\n:host h1.docs-top-level-banner-cta:not(.background) {\n  color: transparent;\n}\n:host .docs-top-level-banner-close {\n  margin: 0 1rem;\n  color: var(--tertiary-contrast);\n}\n\n.shimmer {\n  background: var(--red-to-pink-to-purple-horizontal-gradient);\n  z-index: 1;\n}\n@media (prefers-reduced-motion: no-preference) {\n  .shimmer {\n    background-repeat: no-repeat;\n    -webkit-background-size: 125px 100%;\n    -moz-background-size: 125px 100%;\n    background-size: 125px 100%;\n    -webkit-background-clip: text;\n    -moz-background-clip: text;\n    background-clip: text;\n    -webkit-animation-name: shimmer;\n    -moz-animation-name: shimmer;\n    animation-name: shimmer;\n    -webkit-animation-duration: 10s;\n    -moz-animation-duration: 10s;\n    animation-duration: 10s;\n    -webkit-animation-iteration-count: infinite;\n    -moz-animation-iteration-count: infinite;\n    animation-iteration-count: infinite;\n  }\n}\n\n@-moz-keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@-webkit-keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@-o-keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n@keyframes shimmer {\n  0% {\n    background-position: top left;\n    background-position-x: -150px;\n  }\n  100% {\n    background-position: top right;\n    background-position-x: 500px;\n  }\n}\n\n/*# sourceMappingURL=top-level-banner.component.css.map */\n']
    }]
  }], null, {
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: true
      }]
    }],
    link: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "link",
        required: false
      }]
    }],
    text: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "text",
        required: true
      }]
    }],
    expiry: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expiry",
        required: false
      }]
    }]
  });
})();
var parseDate = (inputDate) => {
  if (inputDate instanceof Date) {
    return inputDate;
  }
  const outputDate = new Date(inputDate);
  if (isNaN(outputDate.getTime())) {
    throw new Error(`Invalid date string: ${inputDate}`);
  }
  return outputDate;
};

export {
  Clipboard,
  MatTooltip,
  SharedResizeObserver,
  MatTabLabel,
  MatTab,
  MatTabGroup,
  WebContainer,
  ClickOutside,
  setCookieConsent,
  shouldReduceMotion,
  isMobile,
  isApple,
  isIos,
  isFirefox,
  DOCS_CONTENT_LOADER,
  contentResolver,
  ENVIRONMENT,
  EXAMPLE_VIEWER_CONTENT_LOADER,
  IS_SEARCH_DIALOG_OPEN,
  LOCAL_STORAGE,
  PREVIEWS_COMPONENTS,
  WINDOW,
  windowProvider,
  flatNavigationData,
  getNavigationItemsTree,
  findNavigationItem,
  markExternalLinks,
  mapNavigationItemsToRoutes,
  getBaseUrlAfterRedirects,
  getActivatedRouteSnapshotFromRouter,
  checkFilesInDirectory,
  generateZip,
  ExternalLink,
  SearchItem,
  NavigationState,
  provideAlgoliaSearchClient,
  Search,
  IconComponent,
  DocViewer,
  STORAGE_KEY,
  CookiePopup,
  RelativeLink,
  NavigationList,
  Select,
  TextField,
  SearchDialog,
  TopLevelBannerComponent
};
//# debugId=177e2424-57a4-5a78-9727-33397e9719cb
//# sourceMappingURL=chunk-KO4AI7EC.js.map
