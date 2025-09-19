html,body{margin:0;background:#F5F3EF;color:#222;font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,'Helvetica Neue',Arial}
a{color:#5A0D0D;text-decoration:none}
.container{max-width:980px;margin:0 auto;padding:16px}
.navwrap{display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:8px}
.brand-logo{height:36px}
.brand-title{color:#FFF8E7;font-weight:600;letter-spacing:.5px}
.navlinks a{color:#fff;margin-right:10px;padding:6px 10px;border-radius:8px}
.navlinks a.active,.navlinks a:hover{background:rgba(255,255,255,.15)}
.navright{display:flex;gap:8px}
.row{display:flex;gap:12px;flex-wrap:wrap;margin:10px 0}
.col1{flex:1 0 180px}.col2{flex:2 0 280px}
.card{background:#fff;border-radius:10px;padding:14px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
.btn{background:#5A0D0D;color:#fff;border:none;padding:12px 16px;border-radius:12px;cursor:pointer;min-height:44px}
.btn.outline{background:transparent;color:#5A0D0D;border:1px solid #5A0D0D}
input,select{padding:12px;border-radius:12px;border:1px solid #ddd;width:100%;min-height:44px}
label{font-size:13px;color:#333}
.muted{color:#666;font-size:12px}
nav{position:sticky;top:0;background:#5A0D0D;color:#fff;padding:10px 0;z-index:5}
.kpi{display:flex;gap:12px;flex-wrap:wrap}
.kpi .box{flex:1 0 160px;background:#FFF8E7;color:#5A0D0D;padding:14px;border-radius:10px}
.kpiVal{font-size:24px}.kpiVal.small{font-size:18px}
.hero{display:block;margin:18px auto 0;max-height:120px}
.right{text-align:right}
.footer{text-align:center;padding:30px 0;color:#777;font-size:12px}
.hidden{display:none}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center}
.modal{background:#fff;padding:16px;border-radius:10px;width:640px;max-width:92vw}
.skeleton{background:linear-gradient(90deg,#eee,#ddd,#eee);background-size:200% 100%;animation:skeleton 1.2s infinite linear;color:transparent}
@keyframes skeleton{100%{background-position:-200% 0}}
