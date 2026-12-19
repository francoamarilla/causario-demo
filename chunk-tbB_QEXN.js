import"./chunk-zSsmmLLa.js";import{A as JT,Ar as xi,B as Kq,Ct as US,Dn as iD,Dt as Uv,F as Jv,Hn as mc,Ln as kf,Lr as yc,P as Jt,Sn as gr,St as Tr,Wt as ZT,Z as Ng,dn as e_,fn as ec,fr as s_,gr as te,gt as QT,h as En,hn as f_,it as Of,j as Jb,kr as xe,kt as VS,m as E,s as B_,ut as Pf,vt as Rg,wn as h_,xn as g_,yn as g}from"./chunk-DAV6dyTE.js";import{D as lr,E as kr,N as tr,O as lt,T as ei,_ as Rr,b as Vr,d as Mt$1,j as sa,k as mn,t as Ar,u as Lr,vt as a,x as Wi,y as Vn,yt as b}from"./main-ZCWEB3OB.js";import"./chunk-DK6JIK8H.js";import{a as On,c as zn,n as Fn,r as Ln,t as En$1}from"./chunk-NvyguTZu.js";import{n as ve,t as ce}from"./chunk-Dau7zD4g.js";import{i as qe,r as je}from"./chunk-D07sbqfL.js";var yt=new E(`MAT_CARD_CONFIG`);var st=(()=>{class t{appearance;constructor(){let e=g(yt,{optional:!0});this.appearance=e?.appearance||`raised`}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){return xi({type:t,selectors:[[`mat-card`]],hostAttrs:[1,`mat-mdc-card`,`mdc-card`],hostVars:8,hostBindings:function(c,m){c&2&&Jv(`mat-mdc-card-outlined`,m.appearance===`outlined`)(`mdc-card--outlined`,m.appearance===`outlined`)(`mat-mdc-card-filled`,m.appearance===`filled`)(`mdc-card--filled`,m.appearance===`filled`)},inputs:{appearance:`appearance`},exportAs:[`matCard`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(c,m){c&1&&(h_(),g_(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return t})();var ut=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵdir=Jt({type:t,selectors:[[`mat-card-title`],[``,`mat-card-title`,``],[``,`matCardTitle`,``]],hostAttrs:[1,`mat-mdc-card-title`]})}return t})();var pt=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵdir=Jt({type:t,selectors:[[`mat-card-content`]],hostAttrs:[1,`mat-mdc-card-content`]})}return t})();var gt=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵdir=Jt({type:t,selectors:[[`mat-card-subtitle`],[``,`mat-card-subtitle`,``],[``,`matCardSubtitle`,``]],hostAttrs:[1,`mat-mdc-card-subtitle`]})}return t})();var ft=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[[[``,`mat-card-avatar`,``],[``,`matCardAvatar`,``]],[[`mat-card-title`],[`mat-card-subtitle`],[``,`mat-card-title`,``],[``,`mat-card-subtitle`,``],[``,`matCardTitle`,``],[``,`matCardSubtitle`,``]],`*`];return xi({type:t,selectors:[[`mat-card-header`]],hostAttrs:[1,`mat-mdc-card-header`],ngContentSelectors:[`[mat-card-avatar], [matCardAvatar]`,`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,`*`],decls:4,vars:0,consts:[[1,`mat-mdc-card-header-text`]],template:function(m,Tt){m&1&&(h_(e),g_(0),kf(1,`div`,0),g_(2,1),Pf(),g_(3,2))},encapsulation:2})})()}return t})();var vt=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=gr({type:t});static ɵinj=En({imports:[Kq]})}return t})();var Ct=(t,i)=>i.email;function Mt(t,i){t&1&&mc(0,`mat-progress-bar`,4)}function _t(t,i){if(t&1){let e=s_();ec(0,`button`,10),yc(`click`,function(){let c=Ng(e).$implicit,m=f_(2);return Rg(m.entrarDemo(c.email))}),ec(1,`span`,11),B_(2),Of(),ec(3,`span`,12),B_(4),Of()()}if(t&2){let e=i.$implicit,a=f_(2);Uv(`disabled`,a.enviando()),Jb(2),iD(e.titulo),Jb(2),iD(e.detalle)}}function St(t,i){t&1&&(ec(0,`p`,9),B_(1),Of()),t&2&&(Jb(),iD(i))}function wt(t,i){if(t&1&&(ec(0,`p`,6),B_(1,` Esto es una demostración con datos ficticios: no hay ningún estudio real ni se guarda nada. Elegí con qué rol querés recorrerla. `),Of(),ec(2,`div`,7),JT(3,_t,5,3,`button`,8,Ct),Of(),ZT(5,St,2,1,`p`,9)),t&2){let e,a=f_();Jb(3),e_(a.rolesDemo),Jb(2),QT((e=a.error())?5:-1,e)}}function Dt(t,i){t&1&&(ec(0,`mat-error`),B_(1,`Email inválido`),Of())}function Nt(t,i){t&1&&(ec(0,`mat-error`),B_(1,`Ingresá tu email`),Of())}function It(t,i){t&1&&(ec(0,`mat-error`),B_(1,`Ingresá tu contraseña`),Of())}function Et(t,i){t&1&&(ec(0,`mat-checkbox`,17),US(),B_(1,`Recordarme en esta PC`),Of()),t&2&&VS()}function kt(t,i){t&1&&(ec(0,`p`,9),B_(1),Of()),t&2&&(Jb(),iD(i))}function At(t,i){if(t&1){let e=s_();ec(0,`form`,13),yc(`ngSubmit`,function(){Ng(e);let c=f_();return Rg(c.ingresar())}),ec(1,`mat-form-field`,14)(2,`mat-label`),B_(3,`Email`),Of(),ec(4,`input`,15),US(),Of(),ZT(5,Dt,2,0,`mat-error`)(6,Nt,2,0,`mat-error`),Of(),ec(7,`mat-form-field`,14)(8,`mat-label`),B_(9,`Contraseña`),Of(),ec(10,`input`,16),US(),Of(),ZT(11,It,2,0,`mat-error`),Of(),ZT(12,Et,2,0,`mat-checkbox`,17),ZT(13,kt,2,1,`p`,9),ec(14,`button`,18),B_(15,`Ingresar`),Of()()}if(t&2){let e,a=f_();Uv(`formGroup`,a.form),Jb(4),VS(),Jb(),QT(a.form.controls.email.hasError(`email`)?5:a.form.controls.email.hasError(`required`)?6:-1),Jb(5),VS(),Jb(),QT(a.form.controls.password.hasError(`required`)?11:-1),Jb(),QT(a.puedeRecordar?12:-1),Jb(),QT((e=a.error())?13:-1,e),Jb(),Uv(`disabled`,a.enviando())}}var ht=class t{auth=g(b);router=g(Tr);form=g(kr).group({email:[``,[lt.required,lt.email]],password:[``,lt.required],recordar:[!1]});puedeRecordar=g(a).puedeRecordar;enviando=te(!1);error=te(null);demo=true;rolesDemo=[{email:`admin@demo.test`,titulo:`Administradora`,detalle:`Ve todo: usuarios, cuentas del portal y PCs`},{email:`abogado@demo.test`,titulo:`Abogado`,detalle:`Expedientes, clientes, agenda y modelos`},{email:`asistente@demo.test`,titulo:`Asistente`,detalle:`Expedientes, clientes, agenda y modelos`}];entrarDemo(i){this.form.setValue({email:i,password:`demo`,recordar:!1}),this.ingresar()}ingresar(){if(this.form.invalid||this.enviando()){this.form.markAllAsTouched();return}let{email:i,password:e,recordar:a}=this.form.getRawValue();this.enviando.set(!0),this.error.set(null),this.auth.login(i,e,this.puedeRecordar&&a).pipe(xe(()=>this.auth.cargarMe())).subscribe({next:()=>{this.router.navigate([`/inicio`])},error:c=>{this.enviando.set(!1),this.form.controls.password.reset(),this.error.set(Ln(c))}})}static ɵfac=function(e){return new(e||t)};static ɵcmp=xi({type:t,selectors:[[`app-login`]],decls:15,vars:2,consts:[[1,`contenedor`],[`appearance`,`outlined`,1,`tarjeta`],[1,`marca`],[`src`,`causario-icono.svg`,`alt`,``],[`mode`,`indeterminate`],[`novalidate`,``,3,`formGroup`],[1,`demo-aviso`],[1,`demo-roles`],[`mat-stroked-button`,``,`type`,`button`,3,`disabled`],[`role`,`alert`,1,`error`],[`mat-stroked-button`,``,`type`,`button`,3,`click`,`disabled`],[1,`demo-rol`],[1,`demo-detalle`],[`novalidate`,``,3,`ngSubmit`,`formGroup`],[`appearance`,`outline`],[`matInput`,``,`type`,`email`,`formControlName`,`email`,`autocomplete`,`username`,`required`,``],[`matInput`,``,`type`,`password`,`formControlName`,`password`,`autocomplete`,`current-password`,`required`,``],[`formControlName`,`recordar`],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`]],template:function(e,a){e&1&&(ec(0,`main`,0)(1,`mat-card`,1)(2,`div`,2),mc(3,`img`,3),ec(4,`span`),B_(5,`Causario`),Of()(),ec(6,`mat-card-header`)(7,`mat-card-title`),B_(8,`Ingresar`),Of(),ec(9,`mat-card-subtitle`),B_(10,`Ingresá a tu estudio`),Of()(),ZT(11,Mt,1,0,`mat-progress-bar`,4),ec(12,`mat-card-content`),ZT(13,wt,6,1)(14,At,16,6,`form`,5),Of()()()),e&2&&(Jb(11),QT(a.enviando()?11:-1),Jb(2),QT(a.demo?13:14))},dependencies:[Lr,Rr,mn,Ar,Vr,Vn,Wi,tr,vt,st,pt,ft,gt,ut,sa,ei,Mt$1,lr,je,qe,zn,En$1,ve,ce,On,Fn],styles:[`.contenedor[_ngcontent-%COMP%]{min-height:100%;display:grid;place-items:center;padding:16px;box-sizing:border-box}.tarjeta[_ngcontent-%COMP%]{width:100%;max-width:400px}.marca[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:24px 16px 0;font:var(--%NS%mat-sys-title-large);font-family:"Instrument Sans",var(--%NS%mat-sys-title-large-font),sans-serif;font-weight:600;letter-spacing:-.02em;color:var(--%NS%mat-sys-primary)}.marca[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:32px}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;margin-top:16px}.error[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);margin:0 0 8px}.demo-aviso[_ngcontent-%COMP%]{margin:16px 0 12px;padding:12px 16px;border-radius:8px;background:var(--%NS%app-info-container);color:var(--%NS%app-on-info-container)}.demo-roles[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.demo-roles[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{height:auto;padding:10px 16px;justify-content:flex-start;text-align:left}.demo-roles[_ngcontent-%COMP%]   .demo-rol[_ngcontent-%COMP%], .demo-roles[_ngcontent-%COMP%]   .demo-detalle[_ngcontent-%COMP%]{display:block}.demo-roles[_ngcontent-%COMP%]   .demo-detalle[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}`]})};export{ht as Login};