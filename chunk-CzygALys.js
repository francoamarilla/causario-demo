import{t as r}from"./chunk-zSsmmLLa.js";import{A as JT,Ar as xi,At as Vf,B as Kq,Cn as hD,Ct as US,D as Ie,Dn as iD,Dt as Uv,E as Ic,Er as ve,Et as Ui,F as Jv,Fn as kE,Fr as y_,Gt as Zl,Hn as mc,Hr as ze$1,It as XA,Jt as _h,Lr as yc,Lt as XI,Nr as xz,Nt as Ws,P as Jt,Pn as k,Pt as Wv,Q as Nn,Qn as pe,Qt as af,Rr as ye,Sn as gr,Tr as vc,Ut as Yv,Wt as ZT,Yt as _n$1,Z as Ng,ar as r0,br as ue,c as Bf,ct as P,d as Cc,dn as e_,dt as Pi,fn as ec,fr as s_,ft as Pv,gr as te,gt as QT,h as En,hn as f_,i as At,in as co,it as Of,j as Jb,jt as Vg,k as JI,kr as xe,kt as VS,l as Bn,m as E,mt as Q,o as B,p as Dc,pr as sa,pt as Pz,r as $v,s as B_,st as Oz,ur as sM,vt as Rg,wn as h_,wr as v_,wt as Uf,xn as g_,xt as Th,yn as g,zn as kz}from"./chunk-DAV6dyTE.js";import{C as Zn,D as lr,E as kr,F as wt,I as ye$1,N as tr,O as lt,Q as _e,T as ei,V as Ge$1,_ as Rr,b as Vr,c as Ji,d as Mt,gt as y,h as Qi,i as G,j as sa$1,k as mn$1,lt as re,m as Q$1,n as Di,nt as en$1,r as Fi,st as me,t as Ar,u as Lr,ut as rt,w as dr,x as Wi,y as Vn,yt as b}from"./main-ZCWEB3OB.js";import{c as zn,i as Mt$1,l as zt,o as Qt,s as Xt,t as En$1}from"./chunk-NvyguTZu.js";import{n as ve$1,t as ce}from"./chunk-Dau7zD4g.js";import{i as qe,r as je$1,t as J}from"./chunk-D07sbqfL.js";import{n as d}from"./chunk-BdSUEwxO.js";import{O as z,c as Mt$2,d as Pt,n as At$1,v as bt}from"./chunk-CRZB2b5T.js";import{a as K,c as Wn,i as Hn,l as Yn,n as Gn,r as Gt,u as je$2}from"./chunk-BbIKdNUt.js";import{t as _}from"./chunk-C37KHVHy.js";import{d as lt$1,f as oe,n as Rn,p as q,r as ae,t as An}from"./chunk-D8oszcd7.js";import{n as je$3,r as vt,t as gt}from"./chunk-DeXaOEar.js";import{a as m,i as f,o as w,r as c}from"./chunk-xrg-biRQ.js";import{a as Nn$1,c as Tn$1,d as vn$1,i as Fn,l as ua,n as Dn,o as Rn$1,r as En$2,s as Sa,t as B$1,u as v}from"./chunk-BjMEk2B-.js";import{t as o}from"./chunk-WxnNCvsN.js";import{a as s,n as l}from"./chunk-zzCvw9mx.js";import{t as a}from"./chunk-Xk7V0-SP.js";import{t as p}from"./chunk-kUg4Uz4D.js";import{n as T,r as U,t as F}from"./chunk-SoovERYp.js";import{t as ut}from"./chunk-B3kM8vRh.js";var wa=new E(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var Oa=new E(`MatButtonToggleGroup`);var Ya={provide:Q$1,useExisting:sa(()=>Qa),multi:!0};var ke=class{source;value;constructor(a,e){this.source=a,this.value=e}};var Qa=(()=>{class n{_changeDetector=g(co);_dir=g(r0,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=g(_e).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(t=>t.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new ye;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new ye;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=g(wa,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new q(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||rt(e))return;let i=e.target.id,o=this._buttonToggles.toArray().findIndex(l=>l.buttonId===i),r=null;switch(e.keyCode){case 32:case 13:r=this._buttonToggles.get(o)||null;break;case 38:r=this._getNextButton(o,-1);break;case 37:r=this._getNextButton(o,this.dir===`ltr`?-1:1);break;case 40:r=this._getNextButton(o,1);break;case 39:r=this._getNextButton(o,this.dir===`ltr`?1:-1);break;default:return}r&&(e.preventDefault(),r._onButtonClick(),r.focus())}_emitChangeEvent(e){let t=new ke(e,this.value);this._rawValue=t.value,this._controlValueAccessorChangeFn(t.value),this.change.emit(t)}_syncButtonToggle(e,t,i=!1,o=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?t?this._selectionModel.select(e):this._selectionModel.deselect(e):o=!0,o?Promise.resolve().then(()=>this._updateModelValue(e,i)):this._updateModelValue(e,i)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(t=>e.value!=null&&t===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let t=this._buttonToggles.get(e);if(!t.disabled){t.tabIndex=0;break}}}_getNextButton(e,t){let i=this._buttonToggles;for(let o=1;o<=i.length;o++){let r=(e+t*o+i.length)%i.length,l=i.get(r);if(l&&!l.disabled)return l}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let t=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(i=>this._selectValue(i,t))):(this._clearSelection(),this._selectValue(e,t)),!this.multiple&&t.every(i=>i.tabIndex===-1)){for(let i of t)if(!i.disabled){i.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,t){for(let i of t)if(i.value===e){i.checked=!0,this._selectionModel.select(i),this.multiple||(i.tabIndex=0);break}}_updateModelValue(e,t){t&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(t){return new(t||n)};static ɵdir=Jt({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(t,i,o){if(t&1&&vc(o,Ra,5),t&2){let r;Uf(r=Bf())&&(i._buttonToggles=r)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(t,i){t&1&&yc(`keydown`,function(r){return i._keydown(r)}),t&2&&(Pi(`role`,i.multiple?`group`:`radiogroup`)(`aria-disabled`,i.disabled),Jv(`mat-button-toggle-vertical`,i.vertical)(`mat-button-toggle-group-appearance-standard`,i.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,Ui],value:`value`,multiple:[2,`multiple`,`multiple`,Ui],disabled:[2,`disabled`,`disabled`,Ui],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Ui],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Ui],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,Ui]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[hD([Ya,{provide:Oa,useExisting:n}])]})}return n})();var Ra=(()=>{class n{_changeDetectorRef=g(co);_elementRef=g(At);_focusMonitor=g(Ge$1);_idGenerator=g(_e);_animationDisabled=en$1();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ye;constructor(){g(XA).load(zt);let e=g(Oa,{optional:!0}),t=g(new Ic(`tabindex`),{optional:!0})||``,i=g(wa,{optional:!0});this._tabIndex=te(parseInt(t)||0),this.buttonToggleGroup=e,this._appearance=i&&i.appearance?i.appearance:`standard`,this._disabledInteractive=i?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let t=this.buttonToggleGroup._buttonToggles.find(i=>i.tabIndex===0);t&&(t.tabIndex=-1),this.tabIndex=0}this.change.emit(new ke(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`button`],t=[`*`];function i(o,r){if(o&1&&(ec(0,`div`,2),mc(1,`mat-pseudo-checkbox`,6),Of()),o&2){let l=f_();Jb(),Uv(`disabled`,l.disabled)}}return xi({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(r,l){if(r&1&&Wv(e,5),r&2){let u;Uf(u=Bf())&&(l._buttonElement=u.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(r,l){r&1&&yc(`focus`,function(){return l.focus()}),r&2&&(Pi(`aria-label`,null)(`aria-labelledby`,null)(`id`,l.id)(`name`,null),Jv(`mat-button-toggle-standalone`,!l.buttonToggleGroup)(`mat-button-toggle-checked`,l.checked)(`mat-button-toggle-disabled`,l.disabled)(`mat-button-toggle-disabled-interactive`,l.disabledInteractive)(`mat-button-toggle-appearance-standard`,l.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,Ui],appearance:`appearance`,checked:[2,`checked`,`checked`,Ui],disabled:[2,`disabled`,`disabled`,Ui],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Ui]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:t,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(r,l){if(r&1&&(h_(),ec(0,`button`,1,0),yc(`click`,function(){return l._onButtonClick()}),ZT(2,i,2,1,`div`,2),ec(3,`span`,3),g_(4),Of()(),mc(5,`span`,4)(6,`span`,5)),r&2){let u=v_(1);Uv(`id`,l.buttonId)(`disabled`,l.disabled&&!l.disabledInteractive||null),Pi(`role`,l.isSingleSelector()?`radio`:`button`)(`tabindex`,l.disabled&&!l.disabledInteractive?-1:l.tabIndex)(`aria-pressed`,l.isSingleSelector()?null:l.checked)(`aria-checked`,l.isSingleSelector()?l.checked:null)(`name`,l._getButtonName())(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby)(`aria-disabled`,l.disabled&&l.disabledInteractive?`true`:null),Jb(2),QT(l.buttonToggleGroup&&(!l.buttonToggleGroup.multiple&&!l.buttonToggleGroup.hideSingleSelectionIndicator||l.buttonToggleGroup.multiple&&!l.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),Jb(4),Uv(`matRippleTrigger`,u)(`matRippleDisabled`,l.disableRipple||l.disabled)}},dependencies:[Qt,lt$1],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})();var Kn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=gr({type:n});static ɵinj=En({imports:[Mt$1,Ra,Kq]})}return n})();var Se=class n{http=g(kE);base=`/api/v1/vencimientos`;listar(a$1){return this.http.get(this.base,{params:a(r({},a$1))})}crear(a){return this.http.post(this.base,a)}modificar(a,e){return this.http.put(`${this.base}/${a}`,e)}cambiarEstado(a,e){return this.http.put(`${this.base}/${a}/estado`,{estado:e})}eliminar(a){return this.http.delete(`${this.base}/${a}`)}static ɵfac=function(e){return new(e||n)};static ɵprov=P({token:n,factory:n.ɵfac,providedIn:`root`})};var Me=`23:59`;function Fa(n,a){let[e,t,i]=n.split(`-`).map(Number),[o,r]=(a||Me).split(`:`).map(Number);return new Date(e,t-1,i,o,r).toISOString()}function ee(n){let a=new Date(n),e=t=>String(t).padStart(2,`0`);return{fecha:`${a.getFullYear()}-${e(a.getMonth()+1)}-${e(a.getDate())}`,hora:`${e(a.getHours())}:${e(a.getMinutes())}`}}function ti(n){return ee(n).hora!==Me}function Wa(n,a=new Date){return n.estado===`pendiente`&&new Date(n.fechaVencimiento).getTime()<a.getTime()}function ai(n,a=new Date){if(n.estado!==`pendiente`||Wa(n,a))return null;let e=new Date(n.fechaVencimiento),t=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=new Date(a.getFullYear(),a.getMonth(),a.getDate()+1);return t(e)===t(a)?`hoy`:t(e)===t(i)?`manana`:null}function O(n){return n.split(`-`).reverse().join(`/`)}var ni=[{valor:`pendientes`,etiqueta:`Pendientes`},{valor:`vencidos`,etiqueta:`Vencidos`},{valor:`semana`,etiqueta:`Próximos 7 días`},{valor:`cumplidos`,etiqueta:`Cumplidos`}];function ii(n,a=new Date){switch(n){case`pendientes`:return{estado:`pendiente`};case`vencidos`:return{estado:`pendiente`,hasta:a.toISOString()};case`semana`:{let e=new Date(a.getFullYear(),a.getMonth(),a.getDate()),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+8);return{estado:`pendiente`,desde:e.toISOString(),hasta:t.toISOString()}}case`cumplidos`:return{estado:`cumplido`};case`todos`:return{}}}var Za=/^(\d*\.?\d+)\s*(h|hour|hours|m|min|minute|minutes|s|second|seconds)?$/i;var qa=new E(`MAT_TIMEPICKER_CONFIG`);function La(n){let a;if(n===null)return null;if(typeof n==`number`)a=n;else{if(n.trim().length===0)return null;let e=n.match(Za),t=e?parseFloat(e[1]):null,i=e?.[2]?.toLowerCase()||null;if(!e||t===null||isNaN(t))return null;i===`h`||i===`hour`||i===`hours`?a=t*3600:i===`m`||i===`min`||i===`minute`||i===`minutes`?a=t*60:a=t}return a}function Xa(n,a,e,t,i){i=Math.max(i,1);let o=[],r=n.compareTime(e,t)<1?e:t;for(;n.sameDate(r,e)&&n.compareTime(r,t)<1&&n.isValid(r);)o.push({value:r,label:n.format(r,a.display.timeOptionLabel)}),r=n.addSeconds(r,i);return o}var en=new E(`MAT_TIMEPICKER_SCROLL_STRATEGY`,{providedIn:`root`,factory:()=>{let n=g(ue);return()=>Pt(n)}});var Ge=(()=>{class n{_dir=g(r0,{optional:!0});_viewContainerRef=g(Nn);_injector=g(ue);_defaultConfig=g(qa,{optional:!0});_dateAdapter=g(v,{optional:!0});_dateFormats=g(B$1,{optional:!0});_scrollStrategyFactory=g(en);_animationsDisabled=en$1();_isOpen=te(!1);_activeDescendant=te(null);_input=te(null);_overlayRef=null;_portal=null;_optionsCacheKey=null;_localeChanges;_onOpenRender=null;_panelTemplate=kz.required(`panelTemplate`);_timeOptions=[];_options=Pz(oe);_keyManager=new me(this._options,this._injector).withHomeAndEnd(!0).withPageUpDown(!0).withVerticalOrientation(!0);interval=Cc(La(this._defaultConfig?.interval||null),{transform:La});options=Cc(null);isOpen=this._isOpen.asReadonly();selected=xz();opened=xz();closed=xz();activeDescendant=this._activeDescendant.asReadonly();panelId=g(_e).getId(`mat-timepicker-panel-`);disableRipple=Cc(this._defaultConfig?.disableRipple??!1,{transform:Ui});ariaLabel=Cc(null,{alias:`aria-label`});ariaLabelledby=Cc(null,{alias:`aria-labelledby`});disabled=Dc(()=>!!this._input()?.disabled());panelClass=Cc();constructor(){g(At).nativeElement.setAttribute(`mat-timepicker-panel-id`,this.panelId),this._handleLocaleChanges(),this._handleInputStateChanges(),this._keyManager.change.subscribe(()=>this._activeDescendant.set(this._keyManager.activeItem?.id||null))}open(){let e=this._input();if(!e||(e.focus(),this._isOpen()))return;this._isOpen.set(!0),this._generateOptions();let t=this._getOverlayRef();t.updateSize({width:e.getOverlayOrigin().nativeElement.offsetWidth}),this._portal??=new z(this._panelTemplate(),this._viewContainerRef),t.hasAttached()||t.attach(this._portal),this._onOpenRender?.destroy(),this._onOpenRender=af(()=>{let i=this._options();this._syncSelectedState(e.value(),i,i[0]),this._onOpenRender=null},{injector:this._injector}),this.opened.emit()}close(){this._isOpen()&&(this._isOpen.set(!1),this.closed.emit(),this._animationsDisabled&&this._overlayRef?.detach())}registerInput(e){this._input();this._input.set(e)}ngOnDestroy(){this._keyManager.destroy(),this._localeChanges?.unsubscribe(),this._onOpenRender?.destroy(),this._overlayRef?.dispose()}_getOverlayHost(){return this._overlayRef?.hostElement}_selectValue(e){this.close(),this._keyManager.setActiveItem(e),this._options().forEach(t=>{t!==e&&t.deselect(!1)}),this._input()?.timepickerValueAssigned(e.value),this.selected.emit({value:e.value,source:this}),this._input()?.focus()}_getAriaLabelledby(){return this.ariaLabel()?null:this.ariaLabelledby()||this._input()?.getLabelId()||null}_handleAnimationEnd(e){e.animationName===`_mat-timepicker-exit`&&this._overlayRef?.detach()}_getOverlayRef(){if(this._overlayRef)return this._overlayRef;let e=Mt$2(this._injector,this._input().getOverlayOrigin()).withFlexibleDimensions(!1).withPush(!1).withTransformOriginOn(`.mat-timepicker-panel`).withPopoverLocation(`inline`).withPositions([{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-timepicker-above`}]);return this._overlayRef=At$1(this._injector,{positionStrategy:e,scrollStrategy:this._scrollStrategyFactory(),direction:this._dir||`ltr`,hasBackdrop:!1,disableAnimations:this._animationsDisabled,panelClass:this.panelClass()}),this._overlayRef.detachments().subscribe(()=>this.close()),this._overlayRef.keydownEvents().subscribe(t=>this._handleKeydown(t)),this._overlayRef.outsidePointerEvents().subscribe(t=>{let i=y(t),o=this._input()?.getOverlayOrigin().nativeElement;i&&o&&i!==o&&!o.contains(i)&&this.close()}),this._overlayRef}_generateOptions(){let e=this.interval()??1800,t=this.options();if(t!==null)this._timeOptions=t;else{let i=this._input(),o=this._dateAdapter,r=this._dateFormats.display.timeInput,l=i?.min()||o.setTime(o.today(),0,0,0),u=i?.max()||o.setTime(o.today(),23,59,0),_=e+`/`+o.format(l,r)+`/`+o.format(u,r);_!==this._optionsCacheKey&&(this._optionsCacheKey=_,this._timeOptions=Xa(o,this._dateFormats,l,u,e))}}_syncSelectedState(e,t,i){let o=!1;for(let r of t)e&&this._dateAdapter.sameTime(r.value,e)?(r.select(!1),Pe(r,`center`),Q(()=>this._keyManager.setActiveItem(r)),o=!0):r.deselect(!1);o||(i?(Q(()=>this._keyManager.setActiveItem(i)),Pe(i,`center`)):Q(()=>this._keyManager.setActiveItem(-1)))}_handleKeydown(e){let t=e.keyCode;if(t===9)this.close();else if(t===27&&!rt(e))e.preventDefault(),this.close();else if(t===13)e.preventDefault(),this._keyManager.activeItem?this._selectValue(this._keyManager.activeItem):this.close();else{let i=this._keyManager.activeItem;this._keyManager.onKeydown(e);let o=this._keyManager.activeItem;o&&o!==i&&Pe(o,`nearest`)}}_handleLocaleChanges(){this._localeChanges=this._dateAdapter.localeChanges.subscribe(()=>{this._optionsCacheKey=null,this.isOpen()&&this._generateOptions()})}_handleInputStateChanges(){Zl(()=>{let e=this._input(),t=this._options();this._isOpen()&&e&&this._syncSelectedState(e.value(),t,null)})}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`panelTemplate`],t=(r,l)=>l.value;function i(r,l){if(r&1){let u=s_();ec(0,`mat-option`,3),yc(`onSelectionChange`,function(j){Ng(u);let Ie=f_(2);return Rg(Ie._selectValue(j.source))}),B_(1),Of()}if(r&2){let u=l.$implicit;Uv(`value`,u.value),Jb(),iD(u.label)}}function o(r,l){if(r&1){let u=s_();ec(0,`div`,1),yc(`animationend`,function(j){Ng(u);let Ie=f_();return Rg(Ie._handleAnimationEnd(j))}),JT(1,i,2,2,`mat-option`,2,t),Of()}if(r&2){let u=f_();Jv(`mat-timepicker-panel-animations-enabled`,!u._animationsDisabled)(`mat-timepicker-panel-exit`,!u.isOpen()),Uv(`id`,u.panelId),Pi(`aria-label`,u.ariaLabel()||null)(`aria-labelledby`,u._getAriaLabelledby()),Jb(),e_(u._timeOptions)}}return xi({type:n,selectors:[[`mat-timepicker`]],viewQuery:function(l,u){l&1&&Yv(u._panelTemplate,e,5)(u._options,oe,5),l&2&&y_(2)},inputs:{interval:[1,`interval`],options:[1,`options`],disableRipple:[1,`disableRipple`],ariaLabel:[1,`aria-label`,`ariaLabel`],ariaLabelledby:[1,`aria-labelledby`,`ariaLabelledby`],panelClass:[1,`panelClass`]},outputs:{selected:`selected`,opened:`opened`,closed:`closed`},exportAs:[`matTimepicker`],features:[hD([{provide:ae,useExisting:n}])],decls:2,vars:0,consts:[[`panelTemplate`,``],[`role`,`listbox`,1,`mat-timepicker-panel`,3,`animationend`,`id`],[3,`value`],[3,`onSelectionChange`,`value`]],template:function(l,u){l&1&&Pv(0,o,3,7,`ng-template`,null,0,sM)},dependencies:[oe],styles:[`@keyframes _mat-timepicker-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-timepicker-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
mat-timepicker {
  display: none;
}

.mat-timepicker-panel {
  width: 100%;
  max-height: 256px;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-bottom-left-radius: var(--%NS%mat-timepicker-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-timepicker-container-shape, var(--%NS%mat-sys-corner-extra-small));
  box-shadow: var(--%NS%mat-timepicker-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--%NS%mat-timepicker-container-background-color, var(--%NS%mat-sys-surface-container));
}
@media (forced-colors: active) {
  .mat-timepicker-panel {
    outline: solid 1px;
  }
}
.mat-timepicker-above .mat-timepicker-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-timepicker-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-timepicker-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mat-timepicker-panel-animations-enabled {
  animation: _mat-timepicker-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-timepicker-panel-animations-enabled.mat-timepicker-panel-exit {
  animation: _mat-timepicker-exit 100ms linear;
}

.mat-timepicker-input[readonly] {
  cursor: pointer;
}

@media (forced-colors: active) {
  .mat-timepicker-toggle-default-icon {
    color: CanvasText;
  }
}
`],encapsulation:2})})()}return n})();function Pe(n,a){n._getHostElement().scrollIntoView({block:a,inline:a})}var Pa=(()=>{class n{_elementRef=g(At);_dateAdapter=g(v,{optional:!0});_dateFormats=g(B$1,{optional:!0});_formField=g(Zn,{optional:!0});_onChange;_onTouched;_validatorOnChange;_cleanupClick;_accessorDisabled=te(!1);_localeSubscription;_timepickerSubscription;_validator;_lastValueValid=!0;_minValid=!0;_maxValid=!0;_lastValidDate=null;_ariaActiveDescendant=Dc(()=>{let e=this.timepicker(),t=e.isOpen(),i=e.activeDescendant();return t&&i?i:null});_ariaExpanded=Dc(()=>this.timepicker().isOpen()+``);_ariaControls=Dc(()=>{let e=this.timepicker();return e.isOpen()?e.panelId:null});value=Oz(null);timepicker=Cc.required({alias:`matTimepicker`});min=Cc(null,{alias:`matTimepickerMin`,transform:e=>this._transformDateInput(e)});max=Cc(null,{alias:`matTimepickerMax`,transform:e=>this._transformDateInput(e)});openOnClick=Cc(!0,{alias:`matTimepickerOpenOnClick`,transform:Ui});disabled=Dc(()=>this.disabledInput()||this._accessorDisabled());disabledInput=Cc(!1,{transform:Ui,alias:`disabled`});constructor(){let e=g(_n$1);this._validator=this._getValidator(),this._updateFormsState(),this._registerTimepicker(),this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._hasFocus()||this._formatValue(this.value())}),this._cleanupClick=e.listen(this.getOverlayOrigin().nativeElement,`click`,this._handleClick)}writeValue(e){let t=this._dateAdapter.deserialize(e);this.value.set(this._dateAdapter.getValidDateOrNull(t))}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this._accessorDisabled.set(e)}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._validatorOnChange=e}getOverlayOrigin(){return this._formField?.getConnectedOverlayOrigin()||this._elementRef}focus(){this._elementRef.nativeElement.focus()}ngOnDestroy(){this._cleanupClick(),this._timepickerSubscription?.unsubscribe(),this._localeSubscription.unsubscribe()}getLabelId(){return this._formField?.getLabelId()||null}_handleClick=e=>{if(this.disabled()||!this.openOnClick())return;let t=y(e),i=this.timepicker()._getOverlayHost();(!t||!i||!i.contains(t))&&this.timepicker().open()};_handleInput(e){let t=e.target.value,i=this.value(),o=this._dateAdapter.parseTime(t,this._dateFormats.parse.timeInput),r=!this._dateAdapter.sameTime(o,i);!o||r||t&&!i?this._assignUserSelection(o,!0):this._validatorOnChange?.()}_handleBlur(){let e=this.value();e&&this._isValid(e)&&this._formatValue(e),this.timepicker().isOpen()||this._onTouched?.()}_handleKeydown(e){this.timepicker().isOpen()||this.disabled()||(e.keyCode===27&&!rt(e)&&this.value()!==null?(e.preventDefault(),this.value.set(null),this._formatValue(null)):(e.keyCode===40||e.keyCode===38)&&(e.preventDefault(),this.timepicker().open()))}timepickerValueAssigned(e){this._dateAdapter.sameTime(e,this.value())||(this._assignUserSelection(e,!0),this._formatValue(e))}_updateFormsState(){Zl(()=>{let{_dateAdapter:e,_lastValueValid:t,_minValid:i,_maxValid:o}=this,r=e.deserialize(this.value()),l=this.min(),u=this.max(),_=this._lastValueValid=this._isValid(r);this._minValid=!l||!r||!_||e.compareTime(l,r)<=0,this._maxValid=!u||!r||!_||e.compareTime(u,r)>=0;let j=t!==_||i!==this._minValid||o!==this._maxValid;this._hasFocus()||this._formatValue(r),r&&_&&(this._lastValidDate=r),j&&this._validatorOnChange?.()})}_registerTimepicker(){Zl(()=>{let e=this.timepicker();e.registerInput(this),e.closed.subscribe(()=>this._onTouched?.())})}_assignUserSelection(e,t){let i;if(e==null||!this._isValid(e))i=e;else{let o=this._dateAdapter,r=o.getValidDateOrNull(this._lastValidDate||this.value()),l=o.getHours(e),u=o.getMinutes(e),_=o.getSeconds(e);i=r?o.setTime(r,l,u,_):e}t&&this._onChange?.(i),this.value.set(i)}_formatValue(e){e=this._dateAdapter.getValidDateOrNull(e),this._elementRef.nativeElement.value=e==null?``:this._dateAdapter.format(e,this._dateFormats.display.timeInput)}_isValid(e){return!e||this._dateAdapter.isValid(e)}_transformDateInput(e){let t=typeof e==`string`?this._dateAdapter.parseTime(e,this._dateFormats.parse.timeInput):this._dateAdapter.deserialize(e);return t&&this._dateAdapter.isValid(t)?t:null}_hasFocus(){return re()===this._elementRef.nativeElement}_getValidator(){return lt.compose([()=>this._lastValueValid?null:{matTimepickerParse:{text:this._elementRef.nativeElement.value}},e=>this._minValid?null:{matTimepickerMin:{min:this.min(),actual:this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value))}},e=>this._maxValid?null:{matTimepickerMax:{max:this.max(),actual:this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value))}}])}static ɵfac=function(t){return new(t||n)};static ɵdir=Jt({type:n,selectors:[[`input`,`matTimepicker`,``]],hostAttrs:[`role`,`combobox`,`type`,`text`,`aria-haspopup`,`listbox`,1,`mat-timepicker-input`],hostVars:5,hostBindings:function(t,i){t&1&&yc(`blur`,function(){return i._handleBlur()})(`input`,function(r){return i._handleInput(r)})(`keydown`,function(r){return i._handleKeydown(r)}),t&2&&($v(`disabled`,i.disabled()),Pi(`aria-activedescendant`,i._ariaActiveDescendant())(`aria-expanded`,i._ariaExpanded())(`aria-controls`,i._ariaControls())(`mat-timepicker-id`,i.timepicker()?.panelId))},inputs:{value:[1,`value`],timepicker:[1,`matTimepicker`,`timepicker`],min:[1,`matTimepickerMin`,`min`],max:[1,`matTimepickerMax`,`max`],openOnClick:[1,`matTimepickerOpenOnClick`,`openOnClick`],disabledInput:[1,`disabled`,`disabledInput`]},outputs:{value:`valueChange`},exportAs:[`matTimepickerInput`],features:[hD([{provide:Q$1,useExisting:n,multi:!0},{provide:G,useExisting:n,multi:!0},{provide:J,useExisting:n}])]})}return n})();var ze=(()=>{class n{_defaultConfig=g(qa,{optional:!0});_defaultTabIndex=(()=>{let e=g(new Ic(`tabindex`),{optional:!0}),t=Number(e);return isNaN(t)?null:t})();_isDisabled=Dc(()=>{let e=this.timepicker();return this.disabled()||e.disabled()});timepicker=Cc.required({alias:`for`});ariaLabel=Cc(void 0,{alias:`aria-label`});ariaLabelledby=Cc(void 0,{alias:`aria-labelledby`});_defaultAriaLabel=`Open timepicker options`;disabled=Cc(!1,{transform:Ui,alias:`disabled`});tabIndex=Cc(this._defaultTabIndex);disableRipple=Cc(this._defaultConfig?.disableRipple??!1,{transform:Ui});_open(e){this.timepicker()&&!this._isDisabled()&&(this.timepicker().open(),e.stopPropagation())}getAriaLabel(){return this.ariaLabelledby()?null:this.ariaLabel()||this._defaultAriaLabel}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[``,`matTimepickerToggleIcon`,``]]],t=[`[matTimepickerToggleIcon]`];function i(o,r){o&1&&(Vg(),ec(0,`svg`,1),mc(1,`path`,2),Of())}return xi({type:n,selectors:[[`mat-timepicker-toggle`]],hostAttrs:[1,`mat-timepicker-toggle`],hostVars:1,hostBindings:function(r,l){r&1&&yc(`click`,function(_){return l._open(_)}),r&2&&Pi(`tabindex`,null)},inputs:{timepicker:[1,`for`,`timepicker`],ariaLabel:[1,`aria-label`,`ariaLabel`],ariaLabelledby:[1,`aria-labelledby`,`ariaLabelledby`],disabled:[1,`disabled`],tabIndex:[1,`tabIndex`],disableRipple:[1,`disableRipple`]},exportAs:[`matTimepickerToggle`],ngContentSelectors:t,decls:3,vars:6,consts:[[`matIconButton`,``,`type`,`button`,`aria-haspopup`,`listbox`,3,`tabIndex`,`disabled`,`disableRipple`],[`height`,`24px`,`width`,`24px`,`viewBox`,`0 -960 960 960`,`fill`,`currentColor`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-timepicker-toggle-default-icon`],[`d`,`m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z`]],template:function(r,l){r&1&&(h_(e),ec(0,`button`,0),g_(1,0,null,i,2,0),Of()),r&2&&(Uv(`tabIndex`,l._isDisabled()?-1:l.tabIndex())(`disabled`,l._isDisabled())(`disableRipple`,l.disableRipple()),Pi(`aria-label`,l.getAriaLabel())(`aria-labelledby`,l.ariaLabelledby())(`aria-expanded`,l.timepicker().isOpen()))},dependencies:[Xt],encapsulation:2})})()}return n})();var Ga=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=gr({type:n});static ɵinj=En({imports:[Ge,ze,bt]})}return n})();var an=(n,a)=>a.valor;var za=(n,a)=>a.id;function nn(n,a){if(n&1&&(ec(0,`mat-option`,8),B_(1),Of()),n&2){let e=a.$implicit;Uv(`value`,e.valor),Jb(),iD(e.etiqueta)}}function on(n,a){if(n&1&&(ec(0,`mat-option`,8),B_(1),Of()),n&2){let e=a.$implicit,t=f_();Uv(`value`,e.id),Jb(),iD(t.nombreCompleto(e))}}function rn(n,a){n&1&&(ec(0,`mat-error`),B_(1,`Ingresá un título`),Of())}function ln(n,a){if(n&1&&(ec(0,`p`,13),B_(1),Of()),n&2){let e=f_();Jb(),Vf(`Expediente: `,e.mostrarExpediente(e.expedienteFijo))}}function sn(n,a){if(n&1&&(ec(0,`mat-option`,8),B_(1),Of()),n&2){let e=a.$implicit,t=f_(2);Uv(`value`,e),Jb(),iD(t.mostrarExpediente(e))}}function dn(n,a){if(n&1){let e=s_();ec(0,`mat-form-field`)(1,`mat-label`),B_(2,`Expediente (opcional)`),Of(),ec(3,`input`,19),US(),Of(),ec(4,`mat-autocomplete`,20,0),yc(`optionSelected`,function(i){Ng(e);let o=f_();return Rg(o.elegirExpediente(i))}),JT(6,sn,2,2,`mat-option`,8,za),Of(),ec(8,`mat-hint`),B_(9,`Buscá por número o carátula. Define el calendario de días inhábiles`),Of()()}if(n&2){let e=v_(5),t=f_();Jb(3),Uv(`formControl`,t.busquedaExpediente)(`matAutocomplete`,e),VS(),Jb(),Uv(`displayWith`,t.mostrarExpediente),Jb(2),e_(t.sugerencias())}}function cn(n,a){n&1&&(ec(0,`mat-error`),B_(1,`Entre 1 y 400 días`),Of())}function pn(n,a){n&1&&(ec(0,`p`,24),B_(1),Of()),n&2&&(Jb(),iD(a))}function un(n,a){n&1&&(ec(0,`p`,25),B_(1,` Esas fechas están fuera del calendario sincronizado: cargá "Vence el" a mano. `),Of())}function mn(n,a){if(n&1&&(ec(0,`div`,6)(1,`mat-form-field`)(2,`mat-label`),B_(3,`Fecha de notificación`),Of(),ec(4,`input`,21),US(),Of(),mc(5,`mat-datepicker-toggle`,22)(6,`mat-datepicker`,null,1),Of(),ec(8,`mat-form-field`)(9,`mat-label`),B_(10,`Plazo (días hábiles)`),Of(),ec(11,`input`,23),US(),Of(),ZT(12,cn,2,0,`mat-error`),Of()(),ZT(13,pn,2,1,`p`,24),ZT(14,un,2,0,`p`,25)),n&2){let e,t=v_(7),i=f_();Jb(4),Uv(`matDatepicker`,t),VS(),Jb(),Uv(`for`,t),Jb(6),VS(),Jb(),QT(i.form.controls.plazo.invalid?12:-1),Jb(),QT((e=i.notaCedula())?13:-1,e),Jb(),QT(i.sinCalculo()?14:-1)}}function gn(n,a){n&1&&(ec(0,`mat-checkbox`,14),US(),B_(1,`Sin fecha (va a la lista de tareas de la Agenda)`),Of()),n&2&&VS()}function bn(n,a){n&1&&(ec(0,`mat-hint`),B_(1,`Se calcula con la notificación y el plazo; se puede corregir`),Of())}function hn(n,a){n&1&&(ec(0,`mat-error`),B_(1,`Fecha inválida: usá dd/mm/aaaa`),Of())}function fn(n,a){n&1&&(ec(0,`mat-error`),B_(1,`Ingresá la fecha`),Of())}function vn(n,a){n&1&&(ec(0,`mat-error`),B_(1,`Ingresá la hora de la audiencia`),Of())}function _n(n,a){n&1&&(ec(0,`mat-hint`),B_(1,`Sin hora, al final del día`),Of())}function yn(n,a){if(n&1&&(ec(0,`mat-form-field`)(1,`mat-label`),B_(2),Of(),ec(3,`input`,27),US(),Of(),mc(4,`mat-timepicker-toggle`,22)(5,`mat-timepicker`,28,3),ZT(7,vn,2,0,`mat-error`)(8,_n,2,0,`mat-hint`),Of()),n&2){let e=v_(6),t=f_(2);Jb(2),iD(t.tipo()===`audiencia`?`Hora`:`Hora (opcional)`),Jb(),Uv(`matTimepicker`,e),VS(),Jb(),Uv(`for`,e),Jb(3),QT(t.form.controls.hora.hasError(`required`)?7:t.tipo()===`tarea`?8:-1)}}function xn(n,a){n&1&&(ec(0,`p`,25),B_(1),Of()),n&2&&(Jb(),iD(a))}function kn(n,a){n&1&&(ec(0,`p`,25),B_(1),Of()),n&2&&(Jb(),iD(a))}function Tn(n,a){if(n&1&&(ec(0,`div`,6)(1,`mat-form-field`)(2,`mat-label`),B_(3),Of(),ec(4,`input`,26),US(),Of(),mc(5,`mat-datepicker-toggle`,22)(6,`mat-datepicker`,null,2),ZT(8,bn,2,0,`mat-hint`),ZT(9,hn,2,0,`mat-error`)(10,fn,2,0,`mat-error`),Of(),ZT(11,yn,9,4,`mat-form-field`),Of(),ZT(12,xn,2,1,`p`,25),ZT(13,kn,2,1,`p`,25)),n&2){let e,t,i=v_(7),o=f_();Jb(3),iD(o.tipo()===`vencimiento`?`Vence el`:`Fecha`),Jb(),Uv(`matDatepicker`,i),VS(),Jb(),Uv(`for`,i),Jb(3),QT(o.calculaPlazo()?8:-1),Jb(),QT(o.form.controls.fecha.hasError(`matDatepickerParse`)?9:o.form.controls.fecha.hasError(`required`)?10:-1),Jb(2),QT(o.tipo()!==`vencimiento`?11:-1),Jb(),QT((e=o.avisoPasado())?12:-1,e),Jb(),QT((t=o.avisoFecha())?13:-1,t)}}var Sn=3;var je=`equipo`;var Ce=class n{datos=g(Gt);ref=g(K);dialog=g(je$2);expedientesApi=g(p);equipoApi=g(o);calendarioApi=g(m);destroyRef=g(ve);fb=g(kr);auth=g(b);tipos=s;nombreCompleto=l;fechaPortal=O;titulo=this.datos.vencimiento?`Editar evento`:`Nuevo evento`;esAlta=!this.datos.vencimiento;expedienteFijo=this.datos.expediente??null;inicial=this.datos.vencimiento;partes=this.inicial?.fechaVencimiento?ee(this.inicial.fechaVencimiento):null;form=this.fb.group({tipo:[this.inicial?.tipo??this.datos.inicial?.tipo??`vencimiento`],titulo:[this.inicial?.titulo??this.datos.inicial?.titulo??``,[lt.required,lt.maxLength(300)]],fecha:[Nn$1(this.partes?.fecha??this.datos.inicial?.fecha),lt.required],hora:[Fn(this.partes&&this.partes.hora!==Me?this.partes.hora:null)],responsableId:[(this.inicial?.todoElEquipo?je:this.inicial?.responsableId)??(this.esAlta&&!this.expedienteFijo?this.auth.me()?.id??``:``)],descripcion:[this.inicial?.descripcion??this.datos.inicial?.descripcion??``,lt.maxLength(4e3)],sinFecha:[this.inicial?!this.inicial.fechaVencimiento:!!this.datos.inicial?.sinFecha],notificada:[null],plazo:[null,[lt.min(1),lt.max(400)]]});tipo=F(this.form.controls.tipo.valueChanges,{initialValue:this.form.controls.tipo.value});sinFechaMarcado=F(this.form.controls.sinFecha.valueChanges,{initialValue:this.form.controls.sinFecha.value});sinFecha=Dc(()=>this.tipo()===`tarea`&&this.sinFechaMarcado());calculaPlazo=Dc(()=>this.esAlta&&this.tipo()===`vencimiento`);busquedaExpediente=new ye$1(this.inicial?.expediente??``,{nonNullable:!0});expedienteElegido=te(this.expedienteFijo??this.inicial?.expediente??null);sugerencias=te([]);equipo=te([]);sede=Dc(()=>this.expedienteElegido()?.sede??`01001`);nombreSede=F(T(this.sede).pipe(xe(a=>this.calendarioApi.sedes().pipe(B(e=>e[a]??a)))),{initialValue:``});calendario=F(T(this.sede).pipe(xe(a=>this.calendarioApi.cercano(a))),{initialValue:null});fecha=F(this.form.controls.fecha.valueChanges.pipe(B(Tn$1)),{initialValue:Tn$1(this.form.controls.fecha.value)});notificada=F(this.form.controls.notificada.valueChanges.pipe(Ws(this.form.controls.notificada.value),B(Tn$1)),{initialValue:``});plazo=F(this.form.controls.plazo.valueChanges,{initialValue:null});avisoFecha=Dc(()=>Mn(this.fecha(),this.calendario(),this.nombreSede()));avisoPasado=Dc(()=>{let a=this.fecha();return this.esAlta&&a&&a<w()?`Esta fecha ya pasó: se va a cargar como vencido.`:null});notaCedula=te(null);sinCalculo=te(!1);constructor(){this.ref.disableClose=!0,JI(this.ref.keydownEvents().pipe(Ie(a=>a.key===`Escape`)),this.ref.backdropClick()).pipe(U(this.destroyRef)).subscribe(()=>this.intentarCerrar()),Zl(()=>this.ajustarFecha()),Zl(()=>{let a=this.datos.inicial?.cedula,e=this.calendario();if(!a||!e||this.form.controls.notificada.value)return;let t=e.sumarHabiles(a,Sn);t&&(this.form.controls.notificada.setValue(Nn$1(t)),this.notaCedula.set(`C\xE9dula del ${O(a)}: notificada el ${O(t)} (3er d\xEDa h\xE1bil).`))}),Zl(()=>{let a=this.notificada(),e=this.plazo(),t=this.calendario();if(!this.calculaPlazo()||!a||!e||e<1||!t)return;let i=t.sumarHabiles(a,e);this.sinCalculo.set(!i),i&&this.form.controls.fecha.setValue(Nn$1(i))})}ngOnInit(){this.equipoApi.listar().subscribe({next:a=>this.equipo.set(a),error:()=>this.equipo.set([])}),!this.expedienteFijo&&this.busquedaExpediente.valueChanges.pipe(Ie(a=>typeof a==`string`),Th(250),_h(),xe(a=>(this.expedienteElegido.set(null),a.trim().length<2?k([]):this.expedientesApi.listar({q:a,size:10}).pipe(B(e=>e.contenido)))),U(this.destroyRef)).subscribe({next:a=>this.sugerencias.set(a.map(e=>({id:e.id,numeroExpediente:e.numeroExpediente,caratula:e.caratula,sede:e.sede}))),error:()=>this.sugerencias.set([])})}mostrarExpediente(a){return!a||typeof a==`string`?a??``:a.caratula?`${a.numeroExpediente} \xB7 ${a.caratula}`:a.numeroExpediente}elegirExpediente(a){this.expedienteElegido.set(a.option.value)}intentarCerrar(){if(!this.form.dirty){this.ref.close();return}_(this.dialog,{titulo:`Descartar los cambios`,mensaje:`Lo que cargaste en este evento se pierde.`,aceptar:`Descartar`}).pipe(Ie(Boolean)).subscribe(()=>this.ref.close())}ajustarFecha(){let a=this.form.controls.fecha;this.sinFecha()?a.disable({emitEvent:!1}):a.enable({emitEvent:!1})}aceptar(){this.ajustarFecha();let a=this.form.getRawValue(),e=a.tipo===`audiencia`&&!a.hora;if(this.form.invalid||e){e&&this.form.controls.hora.setErrors({required:!0}),this.form.markAllAsTouched();return}this.ref.close({vencimiento:{tipo:a.tipo,titulo:a.titulo.trim(),descripcion:a.descripcion.trim()||null,fechaVencimiento:this.sinFecha()?null:Fa(Tn$1(a.fecha),a.tipo===`vencimiento`?null:Rn$1(a.hora)),expedienteId:this.expedienteElegido()?.id??null,responsableId:a.responsableId===je?null:a.responsableId||null,todoElEquipo:a.responsableId===je,estado:this.inicial?.estado}})}static ɵfac=function(e){return new(e||n)};static ɵcmp=xi({type:n,selectors:[[`app-vencimiento-dialog`]],features:[hD([En$2])],decls:40,vars:8,consts:[[`auto`,`matAutocomplete`],[`pickerNotificada`,``],[`pickerFecha`,``],[`pickerHora`,``],[`mat-dialog-title`,``],[`novalidate`,``,3,`ngSubmit`,`formGroup`],[1,`fila-2`],[`formControlName`,`tipo`],[3,`value`],[`formControlName`,`responsableId`],[`value`,``],[`value`,`equipo`],[`matInput`,``,`formControlName`,`titulo`,`required`,``,3,`placeholder`],[1,`fijo`],[`formControlName`,`sinFecha`],[`matInput`,``,`formControlName`,`descripcion`,`rows`,`2`],[`align`,`end`],[`mat-button`,``,`type`,`button`,3,`click`],[`mat-flat-button`,``,`type`,`submit`],[`matInput`,``,3,`formControl`,`matAutocomplete`],[3,`optionSelected`,`displayWith`],[`matInput`,``,`formControlName`,`notificada`,`placeholder`,`dd/mm/aaaa`,3,`matDatepicker`],[`matIconSuffix`,``,3,`for`],[`matInput`,``,`type`,`number`,`min`,`1`,`max`,`400`,`formControlName`,`plazo`],[1,`nota`],[`role`,`status`,1,`aviso`],[`matInput`,``,`formControlName`,`fecha`,`required`,``,`placeholder`,`dd/mm/aaaa`,3,`matDatepicker`],[`matInput`,``,`formControlName`,`hora`,`placeholder`,`hh:mm`,3,`matTimepicker`],[`interval`,`15min`]],template:function(e,t){e&1&&(ec(0,`h2`,4),B_(1),Of(),ec(2,`form`,5),yc(`ngSubmit`,function(){return t.aceptar()}),ec(3,`mat-dialog-content`)(4,`div`,6)(5,`mat-form-field`)(6,`mat-label`),B_(7,`Tipo`),Of(),ec(8,`mat-select`,7),US(),JT(9,nn,2,2,`mat-option`,8,an),Of()(),ec(11,`mat-form-field`)(12,`mat-label`),B_(13,`Responsable`),Of(),ec(14,`mat-select`,9),US(),ec(15,`mat-option`,10),B_(16,`Sin responsable`),Of(),ec(17,`mat-option`,11),B_(18,`Todo el equipo`),Of(),JT(19,on,2,2,`mat-option`,8,za),Of()()(),ec(21,`mat-form-field`)(22,`mat-label`),B_(23,`Título`),Of(),ec(24,`input`,12),US(),Of(),ZT(25,rn,2,0,`mat-error`),Of(),ZT(26,ln,2,1,`p`,13)(27,dn,10,3,`mat-form-field`),ZT(28,mn,15,5),ZT(29,gn,2,0,`mat-checkbox`,14),ZT(30,Tn,14,8),ec(31,`mat-form-field`)(32,`mat-label`),B_(33,`Descripción (opcional)`),Of(),ec(34,`textarea`,15),US(),Of()()(),ec(35,`mat-dialog-actions`,16)(36,`button`,17),yc(`click`,function(){return t.intentarCerrar()}),B_(37,`Cancelar`),Of(),ec(38,`button`,18),B_(39,`Guardar`),Of()()()),e&2&&(Jb(),iD(t.titulo),Jb(),Uv(`formGroup`,t.form),Jb(6),VS(),Jb(),e_(t.tipos),Jb(5),VS(),Jb(5),e_(t.equipo()),Jb(5),Uv(`placeholder`,t.tipo()===`audiencia`?`Audiencia preliminar...`:t.tipo()===`tarea`?`Llamar al cliente...`:`Contestar traslado...`),VS(),Jb(),QT(t.form.controls.titulo.hasError(`required`)?25:-1),Jb(),QT(t.expedienteFijo?26:27),Jb(2),QT(t.calculaPlazo()?28:-1),Jb(),QT(t.tipo()===`tarea`&&!t.expedienteFijo?29:-1),Jb(),QT(t.sinFecha()?-1:30),Jb(4),VS())},dependencies:[Lr,Rr,mn$1,Qi,Ar,Vr,Vn,Fi,Di,Ji,Wi,tr,Wn,Hn,Gn,Yn,sa$1,ei,Mt,wt,lr,dr,je$1,qe,Rn,An,oe,vt,gt,je$3,zn,En$1,Dn,vn$1,ua,Sa,Ga,Ge,Pa,ze,ve$1,ce],styles:[`form[_ngcontent-%COMP%]{min-width:min(560px,80vw)}mat-dialog-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding-top:8px;max-height:calc(100dvh - 140px)}.fila-2[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0 16px}.aviso[_ngcontent-%COMP%]{margin:-4px 0 12px;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-error)}.nota[_ngcontent-%COMP%]{margin:0 0 12px;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.fijo[_ngcontent-%COMP%]{margin:0 0 12px;font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant)}`]})};function Mn(n,a,e=`Córdoba`){if(!n)return null;let t=O(n),i=a?.del(n)??[];return i.length?`El ${t} es inh\xE1bil en ${e||`la sede`}: ${i.map(o=>o.descripcion).join(` · `)}`:c.finDeSemana(n)?`El ${t} es ${new Date(n+`T12:00`).getDay()===0?`domingo`:`sábado`}.`:null}var ja=class n{api=g(Se);dialog=g(je$2);notificaciones=g(ut);crear(a,e){return this.abrir({expediente:a,inicial:e}).pipe(xe(t=>this.api.crear(t.vencimiento)),ze$1(()=>this.notificaciones.ok(`Agendado`)),Bn(t=>this.fallo(t)))}agendar(a,e=a.expediente){let t=`leidaPortal`in a,i=t?`Cédula`:`Movimiento`,o=[a.fecha?`${i} del ${O(a.fecha)}`:i];return t&&!e&&a.numeroExpediente&&o.push(`Expte. ${a.numeroExpediente} (no est\xE1 cargado en el sistema)`),this.crear(e??void 0,{titulo:(a.tipoOperacion||i).slice(0,300),descripcion:o.join(` · `),cedula:t&&a.fecha?a.fecha:void 0})}agendarActuacion(a,e){return this.crear(e,{titulo:a.titulo.slice(0,300),descripcion:`${d(a.tipo)} del ${O(a.fecha)}`})}editar(a){return this.abrir({vencimiento:a}).pipe(xe(e=>this.api.modificar(a.id,e.vencimiento)),ze$1(()=>this.notificaciones.ok(`Cambios guardados`)),Bn(e=>this.fallo(e)))}cambiarEstado(a,e){return this.api.cambiarEstado(a.id,e).pipe(Bn(t=>this.fallo(t)))}eliminar(a){return _(this.dialog,{titulo:`Eliminar de la agenda`,mensaje:`Se borra definitivamente. Si ya no corre pero querés dejar constancia, usá "Cancelar".`,aceptar:`Eliminar`,destructivo:!0}).pipe(Ie(Boolean),xe(()=>this.api.eliminar(a.id)),B(()=>{}),ze$1(()=>this.notificaciones.ok(`Eliminado de la agenda`)),Bn(e=>this.fallo(e)))}abrir(a){return this.dialog.open(Ce,{data:a}).afterClosed().pipe(Ie(e=>!!e))}fallo(a){return this.notificaciones.error(a),pe}static ɵfac=function(e){return new(e||n)};static ɵprov=P({token:n,factory:n.ɵfac,providedIn:`root`})};function Cn(n){return n.expediente?.sede??`01001`}function Bo(n,a,e=w()){let t=ee(n.fechaVencimiento).fecha,i=a?.contarHabiles(e,t)??null;if(i!==null)return{dias:i,habiles:!0};let o=r=>{let[l,u,_]=r.split(`-`).map(Number);return Date.UTC(l,u-1,_)};return{dias:Math.round((o(t)-o(e))/864e5),habiles:!1}}function qo(n){return`En ${n.dias} ${n.dias===1?`día`:`días`}${n.habiles?` hábil`+(n.dias===1?``:`es`):``}`}function Po(n){let a=g(m),e=Dc(()=>[...new Set(n().map(Cn))].sort().join(`,`));return F(T(e).pipe(xe(t=>t?XI(t.split(`,`).map(i=>a.cercano(i).pipe(B(o=>[i,o])))).pipe(B(i=>new Map(i))):k(new Map))),{initialValue:new Map})}export{Po as a,Se as c,ee as d,ii as f,ti as g,qo as h,Mn as i,Wa as l,ni as m,Cn as n,Qa as o,ja as p,Kn as r,Ra as s,Bo as t,ai as u};