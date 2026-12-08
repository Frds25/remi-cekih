<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Remi Cekih — VIP Lounge</title>
<style>
  :root {
    --latar:#060f0c; --obsidian:#0b1410; --obsidian2:#13211a;
    --kain1:#195e4c; --kain2:#104235; --kain3:#08261e;
    --kayu:#4e2b14; --kayu-terang:#6d3e1e; --kayu-gelap:#231107;
    --kertas:#fcf8ee; --tinta:#1a1e22; --emas:#deb056; --emas-gelap:#9b7024; --rubi:#a62129; --teks:#f2efe6;
    --mint:#52e390; --cyan:#38bdf8; --ungu:#a855f7;
    --cw:clamp(32px, min(5.6vw, 7.6vh), 68px);
    --hcw:var(--cw);
    --dw:var(--cw);
    --mw:calc(var(--cw) * 0.56);
  }
  * { box-sizing:border-box; }
  html, body {
    margin:0; padding:0;
    width:100%; height:100vh; height:100dvh;
    overflow:hidden;
    color:var(--teks); font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    background:
      radial-gradient(circle at 50% 18%, rgba(222,176,86,.09) 0%, transparent 52%),
      radial-gradient(circle at 50% 55%, rgba(82,227,144,.06) 0%, transparent 60%),
      radial-gradient(ellipse at 50% 50%, #0c1f19 0%, #040a08 100%);
  }
  html, body { touch-action:manipulation; }
  button { font:inherit; cursor:pointer; touch-action:manipulation; }
  button:focus-visible,input:focus-visible,[role="listbox"]:focus-visible,[role="button"]:focus-visible { outline:2px solid var(--mint); outline-offset:2px; }

  #app {
    width:100%; max-width:1360px; height:100%;
    margin:0 auto;
    padding:clamp(4px, 0.8vh, 9px) clamp(6px, 1.2vw, 14px);
    display:flex; flex-direction:column; justify-content:space-between;
    gap:clamp(3px, 0.55vh, 6px);
    position:relative; z-index:1; overflow:hidden;
  }

  /* Top VIP Header Bar */
  header {
    flex:0 0 auto;
    display:flex; align-items:center; justify-content:space-between; gap:8px;
    padding:clamp(5px, 0.8vh, 9px) clamp(10px, 1.4vw, 16px);
    border-radius:14px;
    background:linear-gradient(180deg, rgba(18,28,22,.92) 0%, rgba(10,17,13,.92) 100%);
    border:1px solid rgba(222,176,86,.28);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.07), 0 8px 22px rgba(0,0,0,.5);
    position:relative; min-width:0;
  }
  .brand { display:flex; align-items:center; gap:7px; flex:0 0 auto; }
  .brand-emblem {
    width:clamp(24px, 3.4vh, 30px); height:clamp(24px, 3.4vh, 30px);
    border-radius:8px; display:grid; place-items:center;
    background:linear-gradient(135deg, rgba(217,164,65,.22), rgba(84,233,138,.18));
    border:1px solid rgba(217,164,65,.5); color:var(--emas);
    font-size:clamp(.85rem, 1.7vh, 1rem);
    box-shadow:inset 0 0 10px rgba(217,164,65,.2);
  }
  h1 {
    margin:0; font:bold clamp(.92rem, 2vh, 1.25rem) Georgia,serif; letter-spacing:.4px; white-space:nowrap;
    background:linear-gradient(90deg, #fbf8ef 0%, var(--emas) 60%, var(--mint) 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  .brand-sub { font-size:.58rem; text-transform:uppercase; letter-spacing:1.3px; color:rgba(238,240,230,.55); display:block; margin-top:-2px; }
  #log {
    flex:1 1 auto; min-width:0; text-align:center;
    font-size:clamp(.72rem, 1.5vh, .86rem); font-weight:600; line-height:1.25;
    padding:4px 10px; border-radius:9px; background:rgba(255,255,255,.035);
    border:1px solid rgba(255,255,255,.06); color:#f3f6ee;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
  }
  .kanan-atas { display:flex; align-items:center; gap:6px; flex:0 0 auto; }
  #waktu {
    min-width:62px; text-align:center; font-variant-numeric:tabular-nums; font-weight:bold;
    font-size:clamp(.72rem, 1.45vh, .84rem); padding:3px 8px; border-radius:999px;
    background:rgba(84,233,138,.1); border:1px solid rgba(84,233,138,.25); color:var(--mint);
    white-space:nowrap;
  }
  #waktu:empty { display:none; }
  #waktu.kritis { background:rgba(179,38,46,.25); border-color:var(--rubi); color:#ff8a90; animation:pulse 1s infinite; }
  #bBantuan, #bKeluar {
    height:clamp(26px, 3.4vh, 30px);
    border-radius:999px; border:1px solid rgba(84,233,138,.45);
    background:var(--obsidian); color:var(--mint); font-weight:bold; font-size:.82rem;
    display:grid; place-items:center; transition:all .15s ease;
  }
  #bBantuan { width:clamp(26px, 3.4vh, 30px); font-size:.9rem; }
  #bKeluar { padding:0 10px; border-color:rgba(255,255,255,.22); color:var(--teks); font-size:.72rem; }
  #bBantuan:hover { background:var(--mint); color:var(--obsidian); transform:scale(1.06); }
  #bKeluar:hover { background:rgba(179,38,46,.3); border-color:var(--rubi); color:#fff; }

  /* Popover Listbox Tips & Peraturan */
  #bantuanPopover {
    position:fixed; top:52px; right:14px; width:min(410px, calc(100vw - 24px));
    max-height:calc(100dvh - 68px); overflow-y:auto;
    background:var(--obsidian); border:1px solid rgba(84,233,138,.35); border-radius:14px;
    box-shadow:0 18px 42px rgba(0,0,0,.78); padding:12px; z-index:155; display:none;
  }
  #bantuanPopover.buka { display:block; animation:munculPop .18s ease-out; }
  @keyframes munculPop {
    0% { opacity:0; transform:translateY(-6px) scale(.97); }
    100% { opacity:1; transform:translateY(0) scale(1); }
  }
  .pop-kepala { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; padding-bottom:6px; border-bottom:1px solid rgba(255,255,255,.1); }
  .pop-kepala b { font-size:.88rem; color:var(--mint); }
  .pop-tutup { background:none; border:none; color:var(--teks); font-size:1rem; padding:2px 6px; border-radius:6px; opacity:.75; }
  .pop-tutup:hover { opacity:1; background:rgba(255,255,255,.08); }
  [role="listbox"] {
    max-height:210px; overflow-y:auto; display:flex; flex-direction:column; gap:5px;
    background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.08); border-radius:10px; padding:6px;
  }
  [role="option"] {
    padding:7px 9px; border-radius:8px; font-size:.8rem; line-height:1.38;
    background:rgba(255,255,255,.04); border:1px solid transparent; cursor:pointer;
  }
  [role="option"]:hover, [role="option"][aria-selected="true"] {
    background:rgba(84,233,138,.14); border-color:rgba(84,233,138,.45); color:#fff;
  }
  .opt-tag { display:inline-block; font-size:.66rem; font-weight:bold; text-transform:uppercase; letter-spacing:.4px; padding:1px 6px; border-radius:999px; margin-right:6px; background:rgba(217,164,65,.22); color:var(--emas); }
  .opt-tag.aturan { background:rgba(56,189,248,.2); color:var(--cyan); }
  #detailInfo {
    margin-top:8px; padding:8px 10px; border-radius:10px; background:rgba(255,255,255,.06);
    border-left:3px solid var(--mint); font-size:.8rem; line-height:1.42; min-height:42px;
  }

  #bar { flex:0 0 auto; height:3px; background:rgba(255,255,255,.09); border-radius:999px; overflow:hidden; }
  #bar i { display:block; height:100%; width:0; background:linear-gradient(90deg, var(--mint), var(--emas)); transition:width .25s linear; }

  /* Scoreboard Strip */
  #skor {
    flex:0 0 auto;
    display:flex; gap:6px; flex-wrap:nowrap; justify-content:center; align-items:center;
    overflow-x:auto; scrollbar-width:none; -ms-overflow-style:none;
  }
  #skor::-webkit-scrollbar { display:none; }
  .chip {
    display:inline-flex; align-items:center; gap:5px; flex:0 1 auto; min-width:0;
    padding:2px 9px; border-radius:999px; background:rgba(14,21,15,.82);
    font-size:clamp(.68rem, 1.4vh, .8rem); white-space:nowrap;
    border:1px solid rgba(255,255,255,.1); transition:all .2s ease;
  }
  .chip .dot { width:7px; height:7px; border-radius:50%; flex:none; }
  .chip.giliran {
    border-color:var(--mint); background:rgba(84,233,138,.12);
    box-shadow:0 0 12px rgba(84,233,138,.28);
  }

  /* Meja Kasino VIP */
  #felt {
    flex:1 1 auto; min-height:0; min-width:0; width:100%;
    position:relative; z-index:1; overflow:hidden;
    display:grid;
    gap:clamp(4px, 0.7vh, 8px) clamp(5px, 0.9vw, 10px);
    padding:clamp(8px, 1.3vh, 16px) clamp(9px, 1.5vw, 20px);
    border:clamp(6px, min(1.1vw, 1.4vh), 12px) solid var(--kayu);
    border-radius:clamp(22px, min(5.5vw, 7.5vh), 88px);
    grid-template-columns:minmax(94px, 0.74fr) minmax(0, 3.1fr) minmax(94px, 0.74fr);
    grid-template-rows:auto minmax(0, 1fr) auto;
    grid-template-areas:". atas ." "kiri pusat kanan" "saya saya saya";
    background-color:var(--kain2);
    background-image:
      radial-gradient(rgba(255,255,255,.028) 1px, transparent 0),
      radial-gradient(ellipse at 50% 42%, var(--kain1) 0%, var(--kain2) 55%, var(--kain3) 100%);
    background-size:12px 12px, 100% 100%;
    box-shadow:
      0 0 0 2px var(--kayu-gelap),
      0 0 0 4px rgba(222,176,86,.42),
      inset 0 0 0 2px rgba(222,176,86,.35),
      inset 0 0 75px rgba(0,0,0,.68),
      0 18px 44px rgba(0,0,0,.78);
  }
  #felt::before {
    content:'♠  ♥   REMI CEKIH • SALON PRIVÉ   ♦  ♣';
    position:absolute; top:50%; left:50%; transform:translate(-50%, -50%);
    font:bold clamp(.68rem, 1.2vw, 1rem) Georgia,"Times New Roman",serif; letter-spacing:3px;
    color:rgba(222,176,86,.12); pointer-events:none; white-space:nowrap; z-index:0;
  }
  #felt::after {
    content:''; position:absolute; inset:10px; pointer-events:none; z-index:0;
    border-radius:clamp(16px, min(4.2vw, 6vh), 72px);
    border:1px solid rgba(222,176,86,.16);
  }

  #seat1 { grid-area:kiri; align-self:center; }
  #seat2 {
    grid-area:atas; justify-self:center; max-width:100%;
    flex-direction:row; flex-wrap:wrap; justify-content:center; gap:6px 10px;
    padding:clamp(4px, 0.65vh, 7px) clamp(8px, 1.2vw, 14px);
  }
  #seat3 { grid-area:kanan; align-self:center; }
  .seat {
    position:relative; z-index:2; min-width:0; min-height:0;
    display:flex; flex-direction:column; align-items:center; gap:clamp(2px, 0.4vh, 4px); text-align:center;
    padding:clamp(4px, 0.7vh, 8px) clamp(5px, 0.8vw, 9px);
    border-radius:clamp(11px, 1.6vh, 16px);
    background:rgba(10,20,16,.84); contain:layout style;
    border:1px solid rgba(255,255,255,.1);
    box-shadow:0 6px 16px rgba(0,0,0,.35);
    transition:all .25s ease;
  }
  .seat-ident { display:flex; flex-direction:column; align-items:center; gap:2px; min-width:0; }
  #seat2 .seat-ident { flex-direction:row; gap:6px; }
  .seat.giliran,#saya.giliran {
    border-color:var(--mint);
    background:rgba(14,28,21,.78);
    box-shadow:0 0 0 2px var(--mint), 0 0 22px rgba(84,233,138,.45);
    animation:nyalaGiliran 1.8s ease-in-out infinite;
  }
  @keyframes nyalaGiliran {
    0%,100% { border-color:var(--mint); }
    50% { border-color:#a7f3d0; }
  }
  .giliran-tag {
    position:absolute; top:-8px; right:8px;
    background:var(--mint); color:var(--obsidian); font-size:.56rem; font-weight:800;
    letter-spacing:.6px; padding:1px 6px; border-radius:999px;
    box-shadow:0 2px 6px rgba(84,233,138,.5);
  }
  .avatar {
    width:clamp(24px, min(3.8vw, 4.2vh), 36px); height:clamp(24px, min(3.8vw, 4.2vh), 36px);
    border-radius:50%; display:grid; place-items:center; flex:none;
    font:bold clamp(.78rem, 1.7vh, 1.02rem) Georgia,serif; color:var(--tinta);
    border:1.5px solid var(--kertas); box-shadow:0 0 0 1.5px rgba(217,164,65,.45), 0 3px 8px rgba(0,0,0,.45);
    transition:transform .2s ease;
  }
  .seat.giliran .avatar, #saya.giliran .avatar { transform:scale(1.06); }
  .avatar.speaking {
    box-shadow:0 0 0 2.5px var(--mint), 0 0 14px rgba(82,227,144,.9) !important;
    border-color:#fff !important;
    transform:scale(1.08);
  }
  .settings-row { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .settings-row select {
    font:inherit; padding:8px 10px; border-radius:9px;
    border:1.5px solid rgba(255,255,255,.16); background:#101c16; color:#fff;
    font-size:.82rem; font-weight:600;
  }
  .settings-row select:focus { border-color:var(--mint); outline:none; }
  .placard-settings {
    display:flex; gap:6px; flex-wrap:wrap; justify-content:center; align-items:center;
    padding:4px 8px; border-radius:9px; background:rgba(0,0,0,.28); border:1px solid rgba(222,176,86,.22);
    font-size:.7rem;
  }
  .placard-settings select {
    font:inherit; font-size:.7rem; font-weight:700; padding:2px 6px; border-radius:6px;
    background:#101c16; color:var(--emas); border:1px solid rgba(222,176,86,.4);
  }
  .avatar.kosong { background:rgba(255,255,255,.04); border:1.5px dashed rgba(255,255,255,.32); color:rgba(255,255,255,.5); box-shadow:none; }
  .nama { font-weight:bold; font-size:clamp(.68rem, 1.45vh, .84rem); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .skor {
    font-size:clamp(.6rem, 1.25vh, .73rem); color:var(--emas); font-weight:600;
    background:rgba(217,164,65,.12); padding:1px 6px; border-radius:999px;
    border:1px solid rgba(217,164,65,.22); white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis;
  }
  .status-row { display:flex; align-items:center; gap:5px; justify-content:center; }
  .badge { background:var(--rubi); color:#fff; font-size:.62rem; font-weight:bold; padding:1px 6px; border-radius:999px; animation:pulse 1.2s infinite; }
  @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.08); } }
  .tutupan-slot { width:15px; height:21px; border-radius:3px; border:1px solid var(--emas); background:repeating-linear-gradient(45deg,#7a1f2b 0 3px,#962c3b 3px 6px); box-shadow:0 2px 5px rgba(0,0,0,.5); }
  .kipas { display:flex; justify-content:center; min-height:calc(var(--cw)*.58); max-width:100%; overflow:hidden; }
  .mb {
    width:calc(var(--cw)*.44); height:calc(var(--cw)*.62); border-radius:5px; flex:none;
    border:1.5px solid var(--kertas); box-shadow:0 3px 6px rgba(0,0,0,.5), inset 0 0 0 1px rgba(222,176,86,.45);
    background-color:#721924;
    background-image:
      repeating-linear-gradient(45deg, rgba(222,176,86,.14) 0 1px, transparent 1px 6px),
      repeating-linear-gradient(-45deg, rgba(222,176,86,.14) 0 1px, transparent 1px 6px),
      radial-gradient(circle at 50% 50%, #982433 0%, #5c121b 100%);
    transition:transform .2s ease, box-shadow .2s ease;
  }
  .kipas .mb + .mb { margin-left:calc(var(--cw)*-.30); }
  .meld-row {
    display:flex; gap:5px; flex-wrap:wrap; justify-content:center; align-items:center;
    max-width:100%; max-height:calc(var(--mw)*2.4); overflow-y:auto; scrollbar-width:thin;
  }
  .grup {
    display:flex; padding:2px 3px; border-radius:6px; flex:none;
    background:rgba(6,15,12,.55); border:1px solid rgba(217,164,65,.28);
    cursor:pointer; transition:box-shadow .16s ease, transform .14s ease, border-color .16s ease;
  }
  .grup:hover { box-shadow:0 0 0 2px var(--mint); transform:translateY(-2px); }
  .grup.bisa-sambung {
    border-color:var(--mint);
    box-shadow:0 0 0 2px var(--mint), 0 0 14px rgba(84,233,138,.65);
    animation:tombolSiap 1.2s ease-in-out infinite;
  }
  .grup .card + .card { margin-left:calc(var(--mw)*-.22); }

  /* Kartu */
  .card {
    width:var(--cw); height:calc(var(--cw)*1.42); border-radius:5px; background:#fff; border:1px solid #cfc8b4; color:var(--tinta);
    box-shadow:0 2px 5px rgba(0,0,0,.45); display:block; padding:0; line-height:0; overflow:hidden; position:relative; flex:none;
    user-select:none; -webkit-user-select:none; touch-action:pan-y;
  }
  .card svg { width:100%; height:100%; display:block; pointer-events:none; }
  .card.mini { width:var(--mw); height:calc(var(--mw)*1.42); cursor:default; }
  .card.ambil { box-shadow:0 0 0 2.5px var(--emas),0 4px 10px rgba(217,164,65,.55); transform:translateY(-4px); }
  .card.sedang-terbang { opacity:0 !important; pointer-events:none; }
  .card.baru-tarik { animation:kilauMasuk .85s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes kilauMasuk {
    0% { box-shadow:0 0 0 4px var(--mint), 0 0 26px rgba(84,233,138,.95); }
    100% { box-shadow:-2px 3px 8px rgba(0,0,0,.45); }
  }
  .card.ungu-cekih {
    box-shadow:0 0 0 3px var(--ungu), 0 0 16px rgba(168,85,247,.95) !important;
    border:2px solid var(--ungu);
    transform:translateY(-6px) scale(1.05);
  }
  .card.ungu-cekih.pilih-ungu {
    box-shadow:0 0 0 3.5px #fff, 0 0 20px var(--ungu) !important;
    transform:translateY(-11px) scale(1.08);
  }
  .card.cekih-buangan-info {
    box-shadow:0 0 0 2px var(--cyan), 0 0 10px rgba(56,189,248,.6);
  }
  .card.cekih-buangan-info::after {
    content:'TERBUANG'; position:absolute; bottom:2px; left:2px; right:2px;
    font:bold 6px Verdana,sans-serif; text-align:center; padding:1px 2px; border-radius:3px;
    background:rgba(56,189,248,.92); color:#061218; pointer-events:none;
  }
  .card.tertutup-overflow {
    border:2px solid var(--emas);
    background:repeating-linear-gradient(45deg,#7a1f2b 0 5px,#962c3b 5px 10px);
    box-shadow:0 4px 12px rgba(217,164,65,.4);
  }
  .card.tertutup-overflow::after {
    content:'?'; position:absolute; inset:0; display:grid; place-items:center;
    font:bold 1.15rem Georgia,serif; color:var(--kertas); text-shadow:0 2px 4px rgba(0,0,0,.75);
  }

  /* Tengah Meja */
  #pusat {
    grid-area:pusat; position:relative; z-index:2; min-width:0; min-height:0; overflow:hidden;
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:clamp(4px, 0.65vh, 7px); text-align:center;
  }
  .deckrow { order:2; align-self:flex-end; display:flex; gap:6px; align-items:center; justify-content:flex-end; flex-wrap:nowrap; max-width:100%; flex:0 0 auto; margin-top:2px; }
  .ular-wrap { order:1; }
  .tumpuk { position:relative; width:calc(var(--mw)*1.18 + 6px); height:calc(var(--mw)*1.55); margin-bottom:10px; flex:none; transition:transform .18s cubic-bezier(0.22, 1, 0.36, 1); }
  .tumpuk.bisa-tarik { cursor:pointer; }
  .tumpuk.bisa-tarik:hover { transform:translateY(-4px) scale(1.04); }
  .tumpuk.bisa-tarik .mb:nth-child(3) { box-shadow:0 0 0 2px var(--mint), 0 5px 14px rgba(84,233,138,.6); }
  .tumpuk.menarik .mb:nth-child(3) { transform:translateY(-10px) rotate(-6deg) scale(1.05); box-shadow:0 10px 20px rgba(0,0,0,.6); }
  .tumpuk .mb { position:absolute; width:calc(var(--mw)*1.08); height:calc(var(--mw)*1.52); }
  .tumpuk .mb:nth-child(1) { left:0; top:4px; } .tumpuk .mb:nth-child(2) { left:3px; top:2px; } .tumpuk .mb:nth-child(3) { left:6px; top:0; }
  .tumpuk b {
    position:absolute; inset:auto -6px -16px -6px; font-size:clamp(.6rem, 1.2vh, .72rem); font-weight:bold;
    background:rgba(14,21,15,.88); border:1px solid rgba(255,255,255,.15);
    border-radius:999px; padding:1px 5px; color:var(--teks); white-space:nowrap;
  }

  /* Tray Kartu Mati Menjajar */
  .kartu-mati-box {
    display:flex; flex-direction:column; align-items:center; gap:3px; min-width:0; flex:0 1 auto;
    padding:4px 8px; border-radius:10px; cursor:pointer;
    background:rgba(14,21,15,.72); border:1px solid rgba(179,38,46,.38);
    box-shadow:inset 0 0 12px rgba(0,0,0,.45);
    max-width:100%; overflow:hidden; transition:border-color .15s ease, transform .15s ease;
  }
  .kartu-mati-box:hover { border-color:#ff8a90; transform:translateY(-1px); }
  .inspek-grid { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; padding:4px 0; }
  .inspek-meld-group {
    display:flex; gap:4px; flex-wrap:wrap; padding:6px 8px; border-radius:10px;
    background:rgba(255,255,255,.04); border:1px solid rgba(217,164,65,.3);
  }
  .inspek-card-wrap { display:flex; flex-direction:column; align-items:center; gap:3px; }
  .inspek-card { width:clamp(46px, 9vw, 60px) !important; height:calc(clamp(46px, 9vw, 60px) * 1.42) !important; cursor:default !important; }
  .inspek-idx { font-size:.64rem; color:rgba(238,240,230,.7); }
  .inspek-idx.aktif { color:var(--emas); font-weight:bold; }
  .kartu-mati-header {
    display:flex; align-items:center; gap:5px;
    font-size:clamp(.58rem, 1.15vh, .7rem); font-weight:bold; letter-spacing:.5px; text-transform:uppercase;
    color:#ff8a90; white-space:nowrap;
  }
  .kartu-mati-header span {
    background:rgba(179,38,46,.3); border:1px solid rgba(179,38,46,.6);
    padding:0 5px; border-radius:999px; color:#fff;
  }
  .kartu-mati-row {
    display:flex; flex-wrap:nowrap; align-items:center; justify-content:flex-start; gap:3px;
    min-height:calc(var(--mw)*1.42); max-width:100%; overflow-x:auto; scrollbar-width:thin;
  }
  .kartu-mati-row.padat .card + .card { margin-left:calc(var(--mw) * -0.32); }
  .kartu-mati-row .card {
    cursor:default; pointer-events:none;
    border-color:rgba(179,38,46,.75);
    box-shadow:0 2px 5px rgba(0,0,0,.6);
    filter:saturate(.85) brightness(.95);
  }
  .kartu-mati-row .card::after {
    content:'MATI'; position:absolute; bottom:1px; right:1px;
    font:bold 6px Verdana,sans-serif; padding:1px 2px; border-radius:2px;
    background:rgba(179,38,46,.9); color:#fff; letter-spacing:.2px;
  }
  .kartu-mati-kosong { font-size:clamp(.62rem, 1.2vh, .74rem); opacity:.62; padding:4px 6px; white-space:nowrap; }

  .kecil { font-size:clamp(.65rem, 1.28vh, .77rem); opacity:.88; }

  /* Waiting Room Placard di Meja */
  .lobby-placard {
    display:flex; flex-direction:column; align-items:center; gap:8px;
    padding:clamp(10px, 1.8vh, 18px) clamp(12px, 2vw, 24px); border-radius:18px;
    background:rgba(14,21,15,.84); backdrop-filter:blur(8px);
    border:1px solid rgba(217,164,65,.42);
    box-shadow:0 14px 32px rgba(0,0,0,.55); max-width:100%;
  }
  .kode {
    font:bold clamp(1.2rem, 2.8vh, 1.75rem) Georgia,serif; letter-spacing:3px;
    padding:4px 14px; border-radius:10px;
    background:rgba(84,233,138,.1); border:1px dashed var(--mint); color:var(--mint);
  }
  .seat-pills { display:flex; gap:5px; flex-wrap:wrap; justify-content:center; }
  .seat-pill {
    font-size:.7rem; padding:2px 8px; border-radius:999px;
    background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12);
  }
  .seat-pill.ok { background:rgba(84,233,138,.14); border-color:rgba(84,233,138,.45); color:var(--mint); }

  /* Saya & Kipas Melengkung */
  #saya {
    grid-area:saya; position:relative; z-index:3; min-width:0; min-height:0;
    display:flex; flex-direction:column; align-items:center;
    gap:clamp(2px, 0.45vh, 4px);
    padding:clamp(4px, 0.7vh, 8px) clamp(6px, 1.1vw, 12px);
    border-radius:clamp(12px, 1.8vh, 18px);
    background:rgba(10,20,16,.55); border:1px solid rgba(255,255,255,.08);
  }
  .saya-top-bar {
    display:flex; align-items:center; justify-content:center; gap:8px 12px;
    flex-wrap:wrap; width:100%; min-width:0;
  }
  .saya-kepala { display:flex; align-items:center; gap:7px; flex:0 0 auto; }
  #melds { min-height:0; max-height:calc(var(--mw)*2.9); flex-wrap:wrap; justify-content:center; overflow-y:auto; scrollbar-width:thin; }
  #tangan {
    --overlap: calc(var(--cw) * -0.32);
    --gap: 12px;
    display:flex; justify-content:center; align-items:flex-end; width:100%;
    padding:clamp(10px, 1.7vh, 18px) 6px clamp(4px, 0.7vh, 8px);
    min-height:calc(var(--hcw)*1.42 + clamp(14px, 2.2vh, 24px));
    max-width:100%; overflow:visible;
  }
  #tangan .card {
    width:var(--hcw); height:calc(var(--hcw)*1.42);
    cursor:grab; transform-origin:50% 150%;
    transform:rotate(var(--rot, 0deg)) translateY(var(--arc, 0px));
    box-shadow:-2px 3px 8px rgba(0,0,0,.45);
    transition:transform .2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow .18s ease, opacity .15s ease;
  }
  #tangan .card:active { cursor:grabbing; }
  #tangan .card + .card { margin-left:var(--overlap); }
  #tangan .card:hover { transform:rotate(var(--rot, 0deg)) translateY(calc(var(--arc, 0px) - 10px)) scale(1.04); z-index:25 !important; }
  #tangan .card.pilih { transform:rotate(var(--rot, 0deg)) translateY(calc(var(--arc, 0px) - 18px)) scale(1.06); box-shadow:0 0 0 2.5px var(--emas),0 8px 16px rgba(0,0,0,.6); z-index:28 !important; }
  #tangan .card.dragging { opacity:.38; transform:rotate(0deg) translateY(-8px) scale(.94); }
  #tangan .card.drop-before { box-shadow:-4px 0 0 2.5px var(--mint), 0 8px 16px rgba(84,233,138,.45) !important; }
  #tangan .card.drop-after { box-shadow:4px 0 0 2.5px var(--mint), 0 8px 16px rgba(84,233,138,.45) !important; }
  .ular-wrap.drop-zone-aktif {
    border-color:var(--emas) !important; border-style:solid !important;
    background:rgba(222,176,86,.16) !important;
    box-shadow:0 0 0 2px var(--emas), inset 0 0 18px rgba(222,176,86,.28);
  }
  .grup.drop-zone-aktif {
    border-color:var(--mint) !important;
    box-shadow:0 0 0 2.5px var(--mint), 0 0 16px rgba(82,227,144,.85) !important;
    transform:scale(1.06);
  }
  #dragGhost {
    position:fixed; left:0; top:0; pointer-events:none; z-index:150;
    width:var(--hcw); height:calc(var(--hcw)*1.42);
    border-radius:6px; overflow:hidden; opacity:.94;
    box-shadow:0 16px 32px rgba(0,0,0,.7), 0 0 0 2px var(--emas);
    will-change:transform; display:none;
  }
  #dragGhost svg { width:100%; height:100%; display:block; }
  #tangan .card.grup-0 { box-shadow:0 0 0 2px var(--mint), 0 4px 10px rgba(84,233,138,.35); border-bottom:4px solid var(--mint); }
  #tangan .card.grup-1 { box-shadow:0 0 0 2px var(--cyan), 0 4px 10px rgba(56,189,248,.35); border-bottom:4px solid var(--cyan); }
  #tangan .card.grup-tunggu { box-shadow:0 0 0 2px var(--emas), 0 4px 10px rgba(217,164,65,.35); border-bottom:4px dashed var(--emas); }
  #tangan .card.grup-0.pilih, #tangan .card.grup-1.pilih, #tangan .card.grup-tunggu.pilih { box-shadow:0 0 0 2.5px var(--emas), 0 8px 16px rgba(0,0,0,.6); }
  #tangan .card { overflow:visible; }
  #tangan .card svg { border-radius:4px; }
  #tangan .card.cekih-buang-kandidat::before {
    content:'CEKIH'; position:absolute; top:-10px; left:50%; transform:translateX(-50%); z-index:4;
    font:bold 7px Verdana,sans-serif; text-align:center; padding:1px 5px; border-radius:999px;
    background:var(--rubi); color:#fff; border:1px solid rgba(255,255,255,.45);
    box-shadow:0 2px 6px rgba(0,0,0,.55); pointer-events:none; white-space:nowrap;
  }
  .status-pill {
    font-size:.64rem; font-weight:700; padding:2px 7px; border-radius:999px;
    background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.15);
    color:var(--teks); white-space:nowrap;
  }
  .status-pill.ok { background:rgba(84,233,138,.14); border-color:rgba(84,233,138,.45); color:var(--mint); }
  .status-pill.warn { background:rgba(217,164,65,.14); border-color:rgba(217,164,65,.45); color:var(--emas); }
  .btn-mini {
    font-size:.66rem; font-weight:700; padding:2px 8px; border-radius:999px;
    border:1px solid rgba(255,255,255,.22); background:rgba(255,255,255,.08); color:var(--teks);
  }
  .btn-mini:hover { background:rgba(255,255,255,.18); }
  .btn-mini.emas { background:var(--emas); border-color:var(--emas); color:#16120a; }
  .round-progress { width:100%; height:4px; border-radius:999px; background:rgba(255,255,255,.1); overflow:hidden; margin-top:2px; }
  .round-progress i { display:block; height:100%; width:100%; background:linear-gradient(90deg, var(--mint), var(--emas)); animation:roundCount 4.5s linear forwards; }
  @keyframes roundCount { from { width:100%; } to { width:0%; } }
  #tangan .card.gap { margin-left:var(--gap) !important; }

  /* Floating Action Dock Minimalis */
  #aksi {
    flex:0 0 auto;
    display:flex; align-items:center; justify-content:center;
    gap:clamp(4px, 0.7vw, 7px); flex-wrap:wrap;
    width:fit-content; max-width:100%; margin:0 auto;
    padding:clamp(5px, 0.75vh, 8px) clamp(8px, 1.2vw, 14px);
    background:linear-gradient(180deg, rgba(18,28,22,.95) 0%, rgba(10,16,13,.96) 100%);
    border:1px solid rgba(222,176,86,.32); border-radius:16px;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.08), 0 10px 26px rgba(0,0,0,.62);
  }
  .btn {
    padding:clamp(5px, 0.8vh, 8px) clamp(8px, 1.2vw, 14px);
    border-radius:9px; border:1px solid rgba(255,255,255,.16);
    background:linear-gradient(180deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.04) 100%);
    color:var(--teks); box-shadow:inset 0 1px 0 rgba(255,255,255,.12), 0 2px 6px rgba(0,0,0,.35);
    font-size:clamp(.7rem, 1.45vh, .82rem); font-weight:600;
    letter-spacing:.25px; white-space:nowrap; transition:all .14s ease;
  }
  .btn:hover:not(:disabled) { background:rgba(255,255,255,.13); border-color:rgba(255,255,255,.32); transform:translateY(-1px); }
  .btn:active:not(:disabled) { transform:scale(.96); }
  .btn.utama { background:var(--mint); border-color:var(--mint); color:var(--obsidian); font-weight:700; }
  .btn.utama:hover:not(:disabled) { filter:brightness(1.07); }
  .btn.emas { background:linear-gradient(135deg, #e5b452, #c9912b); border-color:var(--emas); color:#16120a; font-weight:700; }
  .btn.cekih { background:rgba(179,38,46,.22); border-color:var(--rubi); color:#ff7b82; }
  .btn.cekih:not(:disabled) { background:var(--rubi); color:#fff; }
  .btn.util { padding:clamp(4px, 0.7vh, 7px) clamp(6px, 1vw, 10px); font-size:clamp(.66rem, 1.35vh, .78rem); opacity:.92; }
  .btn.mic-on { background:rgba(82,227,144,.22); border-color:var(--mint); color:var(--mint); box-shadow:0 0 12px rgba(82,227,144,.35); }
  .mic-badge {
    display:inline-flex; align-items:center; gap:2px; font-size:.66rem; font-weight:700;
    padding:1px 6px; border-radius:999px; cursor:pointer;
    background:rgba(82,227,144,.18); border:1px solid rgba(82,227,144,.5); color:var(--mint);
  }
  .mic-badge.muted { background:rgba(179,38,46,.22); border-color:rgba(179,38,46,.6); color:#ff8a90; }
  .sep { width:1px; height:18px; background:rgba(255,255,255,.14); margin:0 1px; }
  .btn:disabled { opacity:.28; cursor:default; transform:none; }
  .btn.siap { box-shadow:0 0 0 2px var(--teks),0 0 14px var(--mint); animation:tombolSiap 1.2s ease-in-out infinite; }
  @keyframes tombolSiap {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:.88; transform:scale(1.03); }
  }

  #petunjuk {
    flex:0 0 auto; text-align:center;
    font-size:clamp(.64rem, 1.28vh, .76rem); line-height:1.25;
    min-height:1.25em; max-height:2.6em; overflow:hidden; text-overflow:ellipsis;
    padding:0 6px;
  }

  /* Layer Animasi Kartu 3D Realistis */
  #terbangLayer { position:fixed; inset:0; pointer-events:none; z-index:95; overflow:hidden; }
  .kartu-anim {
    position:fixed; left:0; top:0; width:var(--cw); height:calc(var(--cw)*1.42);
    perspective:900px;
    will-change:transform, opacity; transform-origin:center center;
  }
  .kartu-inner {
    position:relative; width:100%; height:100%;
    transform-style:preserve-3d;
    will-change:transform;
  }
  .kartu-sisi {
    position:absolute; inset:0; border-radius:6px; overflow:hidden;
    backface-visibility:hidden; -webkit-backface-visibility:hidden;
    box-shadow:0 14px 28px rgba(0,0,0,.68);
  }
  .kartu-sisi.belakang {
    border:1.5px solid var(--kertas);
    background-color:#721924;
    background-image:
      repeating-linear-gradient(45deg, rgba(222,176,86,.16) 0 1px, transparent 1px 6px),
      repeating-linear-gradient(-45deg, rgba(222,176,86,.16) 0 1px, transparent 1px 6px),
      radial-gradient(circle at 50% 50%, #982433 0%, #5c121b 100%);
    box-shadow:inset 0 0 0 2px rgba(222,176,86,.4), 0 14px 28px rgba(0,0,0,.68);
    transform:rotateY(0deg);
  }
  .kartu-sisi.depan {
    background:#fff; border:1.5px solid #cfc8b4;
    transform:rotateY(180deg);
  }
  .kartu-sisi.depan svg { width:100%; height:100%; display:block; }
  .kartu-anim.tutup-highlight .kartu-sisi {
    box-shadow:0 0 0 3px var(--emas), 0 0 32px rgba(217,164,65,.88), 0 18px 36px rgba(0,0,0,.78);
  }

  #bannerRonde {
    position:fixed; top:14%; left:50%; transform:translate(-50%, -50%) scale(.9);
    background:rgba(14,21,15,.96); border:2px solid var(--emas); color:var(--teks);
    padding:10px 20px; border-radius:16px; font-family:Georgia,serif; font-size:clamp(.86rem, 1.9vh, 1.04rem); font-weight:bold;
    box-shadow:0 16px 40px rgba(0,0,0,.75), 0 0 26px rgba(217,164,65,.35);
    z-index:110; opacity:0; pointer-events:none; transition:all .24s ease-out; text-align:center; max-width:90vw;
  }
  #bannerRonde.tampil { opacity:1; transform:translate(-50%, -50%) scale(1); }

  #pesan {
    position:fixed; left:50%; top:54px; transform:translateX(-50%);
    background:var(--rubi); color:#fff; padding:7px 14px; border-radius:999px;
    border:1px solid rgba(255,255,255,.28); box-shadow:0 8px 22px rgba(0,0,0,.65);
    display:none; z-index:160; max-width:92vw; font-size:.8rem; font-weight:600;
    text-align:center; pointer-events:none;
  }

  /* VIP Lounge Lobby Screen (Modern Classic Salon Privé) */
  #masuk {
    position:fixed; inset:0; z-index:140; padding:16px;
    display:grid; place-items:center;
    background:
      radial-gradient(circle at 50% 28%, rgba(222,176,86,.13) 0%, transparent 50%),
      radial-gradient(circle at 50% 60%, rgba(25,94,76,.35) 0%, rgba(5,12,9,.98) 72%);
    overflow-y:auto;
  }
  .lobby-deco {
    position:absolute; font:bold clamp(6rem, 16vw, 11rem) Georgia,serif; color:rgba(222,176,86,.045);
    user-select:none; pointer-events:none;
  }
  .lobby-deco.d1 { top:-16px; left:5%; transform:rotate(-16deg); }
  .lobby-deco.d2 { bottom:-24px; right:5%; transform:rotate(14deg); }
  .panel {
    position:relative; z-index:1;
    background:linear-gradient(170deg, #13221b 0%, #0a120e 100%);
    color:var(--teks); border-radius:22px; padding:clamp(18px, 3vh, 26px) clamp(18px, 3vw, 26px);
    width:min(450px, 100%);
    display:flex; flex-direction:column; gap:12px;
    border:1.5px solid rgba(222,176,86,.52);
    box-shadow:
      inset 0 0 0 1px rgba(222,176,86,.16),
      0 0 0 5px rgba(8,15,12,.85),
      0 28px 64px rgba(0,0,0,.88);
  }
  .lobby-crest {
    display:flex; justify-content:center; align-items:center; gap:0; margin-bottom:2px;
  }
  .mini-hero-card {
    width:36px; height:50px; border-radius:6px; background:var(--kertas); color:var(--tinta);
    border:1.5px solid rgba(222,176,86,.85); box-shadow:0 6px 16px rgba(0,0,0,.6);
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    font:bold .85rem Georgia,serif; line-height:1;
  }
  .mini-hero-card.red { color:#c0272d; }
  .mini-hero-card.c1 { transform:rotate(-12deg) translateY(3px); margin-right:-10px; }
  .mini-hero-card.c2 { transform:translateY(-3px); z-index:2; background:linear-gradient(160deg,#fffdf5,#f5ebd0); }
  .mini-hero-card.c3 { transform:rotate(12deg) translateY(3px); margin-left:-10px; }
  .lobby-badge {
    align-self:center; font-size:.62rem; font-weight:800; letter-spacing:1.8px;
    text-transform:uppercase; padding:3px 12px; border-radius:999px;
    background:rgba(222,176,86,.14); border:1px solid rgba(222,176,86,.42); color:var(--emas);
  }
  .panel h2 {
    margin:0; text-align:center; font:bold clamp(1.65rem, 3.8vh, 2.2rem) Georgia,serif; letter-spacing:.6px;
    background:linear-gradient(90deg, #fcf8ee 10%, var(--emas) 55%, var(--mint) 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  .panel p { margin:0; text-align:center; font-size:.82rem; line-height:1.42; color:rgba(242,239,230,.76); }
  .panel label { font-size:.75rem; font-weight:700; letter-spacing:.4px; color:rgba(242,239,230,.88); display:flex; flex-direction:column; gap:5px; }
  .panel input {
    font:inherit; padding:10px 12px; border-radius:10px;
    border:1.5px solid rgba(255,255,255,.16); background:rgba(255,255,255,.06);
    color:#fff; transition:border-color .16s ease, background .16s ease;
  }
  .panel input:focus { border-color:var(--mint); background:rgba(82,227,144,.07); outline:none; }
  .lobby-topbar {
    position:fixed; top:14px; right:14px; z-index:145;
    display:flex; align-items:center; gap:8px; flex-wrap:wrap; justify-content:flex-end;
  }
  .lobby-top-btn {
    display:inline-flex; align-items:center; gap:5px;
    padding:7px 12px; border-radius:999px;
    background:rgba(12,22,17,.92); color:var(--emas);
    border:1px solid rgba(222,176,86,.48); font-size:.76rem; font-weight:700;
    box-shadow:0 6px 18px rgba(0,0,0,.55); transition:all .15s ease;
  }
  .lobby-top-btn:hover { background:rgba(222,176,86,.2); border-color:var(--emas); transform:translateY(-1px); }
  .lobby-top-btn.mint { color:var(--mint); border-color:rgba(82,227,144,.45); }
  .lobby-top-btn.mint:hover { background:rgba(82,227,144,.16); border-color:var(--mint); }
  @media (max-width:640px) {
    #masuk { padding-top:56px; }
    .lobby-topbar { top:10px; right:10px; gap:6px; }
    .lobby-top-btn { padding:6px 10px; font-size:.72rem; }
  }
  .lobby-tabs {
    display:grid; grid-template-columns:1fr 1fr; gap:6px; padding:4px;
    border-radius:12px; background:rgba(0,0,0,.35); border:1px solid rgba(255,255,255,.08);
  }
  .lobby-tab {
    padding:8px 10px; border-radius:9px; border:1px solid transparent;
    background:transparent; color:rgba(242,239,230,.68); font-size:.8rem; font-weight:700;
    transition:all .15s ease;
  }
  .lobby-tab.aktif {
    background:linear-gradient(180deg, rgba(222,176,86,.22), rgba(222,176,86,.1));
    border-color:rgba(222,176,86,.5); color:var(--emas);
    box-shadow:0 2px 8px rgba(0,0,0,.4);
  }
  .lobby-mode-box { display:flex; flex-direction:column; gap:10px; }
  .online-row { display:flex; gap:8px; align-items:flex-end; }
  .online-row label { flex:1; min-width:0; }
  .online-row input { text-transform:uppercase; font-family:monospace; font-size:1rem; letter-spacing:2px; font-weight:bold; width:100%; }
  .panel .btn { padding:10px 14px; border-radius:10px; font-size:.86rem; }
  .lobby-features {
    display:flex; justify-content:center; flex-wrap:wrap; gap:6px 10px;
    padding-top:6px; border-top:1px solid rgba(255,255,255,.08);
    font-size:.68rem; color:rgba(242,239,230,.62);
  }
  .lobby-features span { display:inline-flex; align-items:center; gap:4px; }

  /* Area Buangan */
  .ular-wrap {
    flex:1 1 auto; min-height:0; width:100%;
    padding:clamp(4px, 0.65vh, 7px) 6px; border-radius:12px;
    background:rgba(6,16,13,.4); border:1px dashed rgba(255,255,255,.16);
    display:flex; flex-direction:column; justify-content:flex-start; align-items:center;
    overflow-y:auto; overflow-x:hidden; scrollbar-width:thin;
  }
  .ular-head {
    width:100%; display:flex; align-items:center; justify-content:space-between; gap:6px;
    margin-bottom:3px; padding:0 2px; flex:0 0 auto;
  }
  .ular-history-bar {
    width:100%; display:flex; align-items:center; gap:6px;
    padding:3px 6px; margin-bottom:4px; border-radius:8px;
    background:rgba(0,0,0,.28); border:1px solid rgba(255,255,255,.08);
    overflow-x:auto; scrollbar-width:thin; flex:0 0 auto;
  }
  .ular-history-label {
    font-size:.62rem; font-weight:bold; color:rgba(238,240,230,.65);
    white-space:nowrap; flex:none;
  }
  .ular-history-cards { display:flex; align-items:center; flex-wrap:nowrap; }
  .ular-history-cards .card {
    width:calc(var(--mw) * 0.92); height:calc(var(--mw) * 0.92 * 1.42);
    cursor:pointer; filter:brightness(.82);
  }
  .ular-history-cards .card + .card { margin-left:calc(var(--mw) * -0.36); }
  .ular {
    position:relative; width:100%; flex:1 1 auto; min-height:calc(var(--dw)*1.42 + 14px);
    display:flex; align-items:center; justify-content:center; flex-wrap:nowrap;
    padding:8px 4px 4px; overflow:visible;
  }
  .ular .card {
    position:relative; flex:none; width:var(--dw); height:calc(var(--dw)*1.42);
    cursor:pointer; transition:transform .18s ease, box-shadow .18s ease, margin-left .2s ease;
  }
  .ular .card + .card { margin-left:var(--d-overlap, -8px); }
  .ular .card.lama { filter:brightness(.82); }
  .ular .card.baru { box-shadow:0 0 0 2px rgba(217,164,65,.75), 0 3px 8px rgba(0,0,0,.55); }
  .ular .card.baru::after { content:''; position:absolute; top:2px; right:2px; width:9px; height:9px; border-radius:50%; background:var(--emas); border:1.5px solid var(--kertas); }
  .ular .card.awal::before { content:'awal'; position:absolute; bottom:2px; left:2px; z-index:2; font:bold 8px Verdana,sans-serif; line-height:11px; padding:0 3px; border-radius:5px; background:#6fc3b2; color:#0a2420; }

  /* Modals (Ambil Buangan, Konfirmasi, Rincian Skor Ronde & Match) */
  .modal-backdrop {
    position:fixed; inset:0; z-index:135; padding:12px;
    display:none; place-items:center;
    background:rgba(5,12,9,.78); backdrop-filter:blur(6px);
  }
  .modal-backdrop.buka { display:grid; animation:munculPop .16s ease-out; }
  .modal-panel {
    width:min(440px, 100%); max-height:calc(100dvh - 24px); overflow-y:auto;
    background:linear-gradient(165deg, #131d16 0%, var(--obsidian) 100%);
    border:1.5px solid rgba(217,164,65,.5); border-radius:16px;
    padding:14px 16px; display:flex; flex-direction:column; gap:10px;
    box-shadow:0 18px 46px rgba(0,0,0,.85);
  }
  .modal-panel.wide { width:min(580px, 100%); }
  .ambil-head { display:flex; align-items:center; justify-content:space-between; gap:8px; border-bottom:1px solid rgba(255,255,255,.1); padding-bottom:6px; }
  .ambil-head b { font-size:.92rem; color:var(--emas); }
  .ambil-opsi-list { display:flex; flex-direction:column; gap:6px; max-height:55dvh; overflow-y:auto; }
  .ambil-opsi {
    display:flex; flex-direction:column; gap:5px; text-align:left;
    padding:8px 10px; border-radius:10px; color:var(--teks);
    background:rgba(255,255,255,.05); border:1.5px solid rgba(84,233,138,.3);
    transition:all .14s ease;
  }
  .ambil-opsi.tutup-opsi { border-color:var(--emas); background:rgba(217,164,65,.12); }
  .ambil-opsi:hover { background:rgba(84,233,138,.16); border-color:var(--mint); transform:translateY(-1px); }
  .ambil-opsi-top { display:flex; align-items:center; justify-content:space-between; gap:6px; }
  .ambil-tag { font-size:.64rem; font-weight:800; letter-spacing:.5px; padding:1px 7px; border-radius:999px; background:rgba(84,233,138,.2); color:var(--mint); }
  .ambil-tag.tris { background:rgba(56,189,248,.2); color:var(--cyan); }
  .ambil-tag.tutup { background:var(--emas); color:#16120a; }
  .ambil-sisa-txt { font-size:.7rem; color:rgba(238,240,230,.75); }
  .ambil-cards-row { display:flex; align-items:center; gap:4px; flex-wrap:wrap; }
  .ambil-card-mini { width:38px !important; height:54px !important; cursor:default !important; }

  .skor-tabel { width:100%; border-collapse:collapse; font-size:.78rem; }
  .skor-tabel th, .skor-tabel td { padding:6px 6px; border-bottom:1px solid rgba(255,255,255,.09); text-align:right; }
  .skor-tabel th:first-child, .skor-tabel td:first-child { text-align:left; }
  .skor-tabel th { color:rgba(238,240,230,.65); font-size:.7rem; text-transform:uppercase; }
  .skor-tabel tr.pemenang { background:rgba(84,233,138,.1); }
  .skor-tabel tr.tercekih { background:rgba(179,38,46,.14); }
  .pos { color:var(--mint); font-weight:bold; }
  .neg { color:#ff7b82; font-weight:bold; }
  .overtake-tag { display:inline-block; font-size:.62rem; background:var(--rubi); color:#fff; padding:1px 5px; border-radius:999px; margin-left:4px; }
  .modal-actions { display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap; }

  @media (max-width:640px) {
    .brand-sub { display:none; }
    .sep { display:none; }
    #app { padding:4px 5px; gap:3px; }
    header { padding:5px 8px; gap:4px 6px; border-radius:10px; flex-wrap:wrap; }
    .brand { order:1; }
    .kanan-atas { order:2; margin-left:auto; }
    #log { order:3; flex:1 0 100%; font-size:.73rem; padding:3px 7px; -webkit-line-clamp:1; }
    h1 { font-size:.96rem; }
    #skor { justify-content:flex-start; padding:0 2px; gap:4px; }
    .chip { font-size:.7rem; padding:2px 7px; }
    #felt {
      padding:6px 6px;
      gap:4px 4px;
      border-width:4px;
      border-radius:18px;
      grid-template-columns:repeat(3, minmax(0, 1fr));
      grid-template-rows:auto minmax(0, 1fr) auto;
      grid-template-areas:
        "kiri atas kanan"
        "pusat pusat pusat"
        "saya saya saya";
    }
    #felt::after { inset:4px; border-radius:13px; }
    #seat1, #seat2, #seat3 {
      align-self:start;
      justify-self:stretch;
      flex-direction:column;
      flex-wrap:nowrap;
      justify-content:flex-start;
      padding:4px 4px;
      gap:2px;
      border-radius:10px;
    }
    #seat2 .seat-ident { flex-direction:column; gap:1px; }
    .avatar { width:20px; height:20px; font-size:.7rem; }
    .nama { font-size:.68rem; }
    .skor { font-size:.62rem; padding:1px 5px; }
    .kipas { min-height:18px; }
    .kipas .mb { width:14px; height:20px; }
    .kipas .mb + .mb { margin-left:-9px; }
    .meld-row { max-height:36px; gap:3px; }
    .meld-row .card.mini { width:22px; height:31px; }
    .meld-row .grup .card + .card { margin-left:-6px; }
    .deckrow { gap:5px; }
    .tumpuk { width:36px; height:48px; margin-bottom:9px; }
    .tumpuk .mb { width:32px; height:44px; }
    .tumpuk b { font-size:.54rem; bottom:-11px; padding:0 4px; }
    .kartu-mati-box { padding:2px 6px; border-radius:8px; }
    .kartu-mati-header { font-size:.54rem; }
    .kartu-mati-row { min-height:28px; }
    .kartu-mati-row .card.mini { width:20px; height:28px; }
    .ular-wrap { padding:4px 5px; }
    .ular-history-bar { padding:2px 5px; margin-bottom:3px; }
    .ular-history-cards .card { width:22px; height:31px; }
    .ular-history-cards .card + .card { margin-left:-8px; }
    .saya-kepala .avatar { display:none; }
    #saya { padding:5px 8px; border-radius:12px; gap:2px; overflow:visible; }
    #tangan { padding:14px 6px 3px; min-height:calc(var(--hcw)*1.42 + 18px); }
    #aksi {
      width:100%;
      padding:5px 5px;
      gap:4px;
      border-radius:11px;
    }
    .btn {
      padding:6px 9px;
      font-size:.75rem;
      min-height:32px;
      border-radius:8px;
    }
    .btn.util { padding:5px 8px; font-size:.71rem; }
    #petunjuk { font-size:.7rem; max-height:2.8em; }
  }

  @media (max-height:480px) {
    .brand-sub, #skor, #petunjuk { display:none; }
    header { padding:3px 10px; }
    #felt { border-width:4px; border-radius:20px; padding:4px 8px; gap:3px 6px; }
    .seat { flex-direction:row; flex-wrap:wrap; justify-content:center; padding:3px 6px; gap:4px; }
    .seat .avatar { width:22px; height:22px; font-size:.75rem; }
    .seat .kipas { display:none; }
    #tangan { padding-top:8px; padding-bottom:2px; }
    #aksi { padding:3px 8px; border-radius:10px; }
  }
</style>
</head>
<body>
<div id="terbangLayer"></div>
<div id="dragGhost"></div>
<div id="rtcAudioContainer" style="display:none"></div>
<div id="bannerRonde"></div>

<div id="app">
  <header>
    <div class="brand">
      <div class="brand-emblem">♠</div>
      <div>
        <h1>Remi Cekih</h1>
        <span class="brand-sub">VIP Card Lounge</span>
      </div>
    </div>
    <div id="log"></div>
    <div class="kanan-atas">
      <div id="waktu"></div>
      <button type="button" id="bKeluar" title="Keluar ke Lobi" style="display:none">Keluar</button>
      <button type="button" id="bBantuan" title="Tips & Peraturan" aria-expanded="false" aria-controls="bantuanPopover">?</button>
    </div>
  </header>

  <div id="bar"><i></i></div>
  <div id="skor"></div>

  <div id="felt">
    <div class="seat" id="seat2"></div>
    <div class="seat" id="seat1"></div>
    <div id="pusat"></div>
    <div class="seat" id="seat3"></div>
    <div id="saya">
      <div class="saya-top-bar">
        <div class="saya-kepala" id="sayaInfo"></div>
        <div class="meld-row" id="melds"></div>
      </div>
      <div id="tangan"></div>
    </div>
  </div>

  <div id="aksi">
    <button class="btn util" id="bUrut" title="Rapikan kartu dengan prioritas Seri">⇅ Seri</button>
    <button class="btn util" id="bSuara" title="Aktifkan/Matikan suara">🔊 Suara</button>
    <button class="btn util" id="bMic" title="Nyalakan/Matikan Mikrofon (Online)">🎤 Mic</button>
    <span class="sep"></span>
    <button class="btn utama" id="bDeck">Deck</button>
    <button class="btn utama" id="bBuang">Buangan</button>
    <button class="btn" id="bTurun">Turun</button>
    <button class="btn" id="bDiscard">Buang</button>
    <span class="sep"></span>
    <button class="btn emas" id="bToom">Tutup</button>
    <button class="btn cekih" id="bCekih">CEKIH!</button>
  </div>
  <div id="petunjuk" class="kecil"></div>
</div>

<div id="ambilModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Pilih Kombinasi Kartu Buangan"></div>
<div id="konfirmModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Konfirmasi Aksi"></div>
<div id="hasilModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Ringkasan Skor Ronde"></div>
<div id="inspekModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Detail Kartu"></div>
<div id="pesan" role="alert"></div>

<div id="bantuanPopover" role="dialog" aria-label="Tips dan Peraturan Remi Cekih">
    <div class="pop-kepala">
      <b>Tips &amp; Peraturan Remi Cekih</b>
      <button type="button" class="pop-tutup" id="bTutupPop" aria-label="Tutup">✕</button>
    </div>
    <div id="listboxInfo" role="listbox" tabindex="0" aria-label="Daftar tips dan peraturan"></div>
    <div id="detailInfo">Pilih salah satu item di atas untuk membaca penjelasan lengkap.</div>
  </div>

<div id="topModal" class="modal-backdrop" style="z-index:156" role="dialog" aria-modal="true" aria-label="Top Pemain Non-Bot"></div>

<div id="masuk">
  <div class="lobby-topbar">
    <button type="button" class="lobby-top-btn" id="bTopLobby">🏆 Top Pemain</button>
    <button type="button" class="lobby-top-btn mint" id="bAturanLobby">? Panduan Aturan</button>
  </div>
  <div class="lobby-deco d1">♠♥</div>
  <div class="lobby-deco d2">♦♣</div>
  <form class="panel" id="gabung">
    <div class="lobby-crest" aria-hidden="true">
      <div class="mini-hero-card c1"><span>A</span><span>♠</span></div>
      <div class="mini-hero-card c2 red"><span>K</span><span>♥</span></div>
      <div class="mini-hero-card c3"><span>★</span><span style="font-size:.55rem">JOKER</span></div>
    </div>
    <div class="lobby-badge">SALON PRIVÉ • ONLINE EDITION</div>
    <h2>Remi Cekih</h2>
    <p>Susun Seri &amp; Tris dengan presisi. Mabar online bersama teman dengan Voice Mic atau tantang 3 Bot cerdas.</p>

    <label>Nama Pemain
      <input id="nama" maxlength="12" placeholder="Masukkan namamu..." autocomplete="off">
    </label>

    <div class="settings-row">
      <label>Target Menang
        <select id="setTarget">
          <option value="350">350 Poin (Cepat)</option>
          <option value="400" selected>400 Poin (Standar)</option>
          <option value="450">450 Poin (Panjang)</option>
        </select>
      </label>
      <label>Timer Giliran
        <select id="setTimer">
          <option value="15">15 Detik (Kilat)</option>
          <option value="30" selected>30 Detik (Normal)</option>
          <option value="45">45 Detik (Santai)</option>
        </select>
      </label>
    </div>

    <div class="lobby-tabs" role="tablist">
      <button type="button" class="lobby-tab aktif" id="tabOnline" role="tab" aria-selected="true">🌐 Main Online</button>
      <button type="button" class="lobby-tab" id="tabSolo" role="tab" aria-selected="false">🤖 Solo vs 3 Bot</button>
    </div>

    <div id="paneOnline" class="lobby-mode-box">
      <div class="online-row">
        <label>Kode Meja
          <input id="kode" maxlength="8" value="MEJA1" autocomplete="off">
        </label>
        <button type="button" class="btn" id="bAcakKode" title="Buat kode meja acak">🎲 Acak</button>
      </div>
      <button type="submit" class="btn emas" style="width:100%">Masuk / Buat Meja Online</button>
    </div>

    <div id="paneSolo" class="lobby-mode-box" style="display:none">
      <p style="font-size:.78rem">Langsung mulai permainan 4 kursi melawan 3 Bot AI tanpa menunggu pemain lain.</p>
      <button type="button" class="btn utama" id="bBot" style="width:100%">Mulai Solo vs 3 Bot</button>
    </div>

    <div class="lobby-features">
      <span>♠ 4 Pemain</span>
      <span>•</span>
      <span>🎤 Voice Mic</span>
      <span>•</span>
      <span>⚡ Drag &amp; Drop</span>

    </div>
  </form>
</div>

<script>
const SIM = { S:'♠', H:'♥', D:'♦', C:'♣' }, PAL = ['#d9a441', '#6fc3b2', '#e58a8a', '#a99be6'], TURN_MS = 30000;
const LBL = (r) => r===0?'JK':r===14?'A':r===13?'K':r===12?'Q':r===11?'J':String(r);
const NAMA_SUIT = { S:'Sekop', H:'Hati', D:'Wajik', C:'Keriting' };
const fmtCard = (cOrId) => { const id = typeof cOrId === 'string' ? cOrId : (cOrId && cOrId.id); if (!id) return ''; if (id.startsWith('JK')) return 'Joker'; const s = id.slice(-1); return NAMA_SUIT[s] ? `${id.slice(0, -1)} ${NAMA_SUIT[s]}` : id; };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

let _lastScaleKey = '', _cachedScale = null;
function setCssVarIfChanged(name, val) {
  const root = document.documentElement;
  if (root.style.getPropertyValue(name) !== val) root.style.setProperty(name, val);
}
function syncViewportScale() {
  const vw = window.innerWidth || 1024;
  const vh = window.innerHeight || 768;
  const key = vw + 'x' + vh;
  if (key === _lastScaleKey && _cachedScale) return _cachedScale;
  const isPortraitMobile = vw <= 640 && vh > 480;
  const byW = vw * (isPortraitMobile ? 0.155 : (vw < 520 ? 0.105 : 0.056));
  const byH = vh * (isPortraitMobile ? 0.092 : (vh < 500 ? 0.082 : 0.078));
  const minCw = isPortraitMobile ? 52 : 34;
  const cw = Math.max(minCw, Math.min(72, Math.min(byW, byH)));
  const hcw = isPortraitMobile ? Math.max(48, Math.min(60, Math.round(vw * 0.145))) : cw;
  const mw = Math.max(isPortraitMobile ? 34 : 23, Math.round(cw * 0.62));
  setCssVarIfChanged('--cw', cw.toFixed(1) + 'px');
  setCssVarIfChanged('--hcw', hcw.toFixed(1) + 'px');
  setCssVarIfChanged('--mw', mw + 'px');
  _lastScaleKey = key;
  _cachedScale = { cw, hcw, mw, vw, vh };
  return _cachedScale;
}

function getCardMetrics() {
  const cw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cw')) || 48;
  return { cw, ch: cw * 1.42 };
}

const INFO_ITEMS = [
  { tag:'tips', label:'Prioritas Seri & geser kartu secara manual', detail:'Sistem otomatis menyusun seluruh Seri di atas Tris/Four serta mengelompokkan pasangan kartu tunggu di tangan. Kamu bebas menggeser (drag) kartu dengan mouse, jari di layar HP, atau tombol Panah Kiri/Kanan.' },
  { tag:'tips', label:'Info Sinkronisasi CEKIH & Tutup via Buangan', detail:'Saat siap atau berstatus CEKIH, sistem memberi tahu jika kartu tunggu sudah ada di buangan dan mana yang masih tersedia. Jika sisa kartumu tinggal melengkapi kombinasi dari buangan + 1 kartu penutup (mis. ambil J lalu tutup dengan K), pilih opsi "Ambil & Tutup".' },
  { tag:'aturan', label:'Seri Angka, Seri Raja & Tris (Maks 1 Joker)', detail:'Seri Angka khusus 2–10 satu simbol; Seri Raja khusus J–Q–K satu simbol (As tidak masuk seri). Tris/Four minimal 3 kartu angka sama beda simbol. Maksimal 1 Joker per kombinasi.' },
  { tag:'aturan', label:'Wajib punya Seri sebelum kombinasi dihitung positif', detail:'Seri/Tris/Four yang di tangan maupun di meja tetap dihitung positif (2–10 = +5, J/Q/K = +10, AS = +15) selama punya Seri. Jika tidak punya Seri sama sekali, seluruh kartu dihitung minus.' },
  { tag:'aturan', label:'Nge-toom (+250 flat) vs Tutup Biasa & Tercekih', detail:'Nge-toom (tanpa ambil buangan & belum turun meja) memberi +250 poin flat saja. Tutup Biasa/CEKIH menghitung kombinasi + Kartu Tutupan (2–10 = +50, J/Q/K = +100, AS = +150, Joker = +500). Pemain yang membuang kartu penutup CEKIH terkena penalti minus sebesar Kartu Tutupan.' },
  { tag:'aturan', label:'Kartu Mati & Overtake Point (Target Skor Tamat)', detail:'Kartu kelebihan (> 7) didenda: 2–10 = -50, J/Q/K = -100, AS = -150, Joker = -250. Jika poin lawan yang positif tersalip pemenang ronde, poin lawan di-reset ke 0. Match berakhir saat ada pemain mencapai target ±350 / ±400 / ±450 poin.' }
];

// ---------- Efek Suara Interaksi (Web Audio API) ----------
let audioCtx = null, suaraAktif = true;
function ensureAudio() {
  if (!suaraAktif) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}
function bunyi(jenis) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (jenis === 'klik') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.start(now); osc.stop(now + 0.05);
  } else if (jenis === 'tarik') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.11);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.start(now); osc.stop(now + 0.12);
  } else if (jenis === 'buang') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.13);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.start(now); osc.stop(now + 0.14);
  } else if (jenis === 'turun') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(587.33, now + 0.06);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.start(now); osc.stop(now + 0.18);
  } else if (jenis === 'tutup') {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, now + idx * 0.07);
      g.gain.setValueAtTime(0.12, now + idx * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.24);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + idx * 0.07); o.stop(now + idx * 0.07 + 0.25);
    });
  } else if (jenis === 'giliran') {
    [587.33, 880].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, now + idx * 0.08);
      g.gain.setValueAtTime(0.07, now + idx * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.16);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + idx * 0.08); o.stop(now + idx * 0.08 + 0.17);
    });
  } else if (jenis === 'cekih') {
    [440, 554.37, 659.25].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, now + idx * 0.05);
      g.gain.setValueAtTime(0.1, now + idx * 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.2);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + idx * 0.05); o.stop(now + idx * 0.05 + 0.21);
    });
  }
}

// ---------- Listbox Bantuan (?) ----------
let selectedInfoIdx = 0;
function initListbox() {
  const lb = $('listboxInfo');
  lb.innerHTML = INFO_ITEMS.map((item, idx) => `
    <div role="option" id="opt-${idx}" aria-selected="${idx === selectedInfoIdx}" data-idx="${idx}">
      <span class="opt-tag ${item.tag === 'aturan' ? 'aturan' : ''}">${item.tag}</span>${esc(item.label)}
    </div>`).join('');
  $('detailInfo').textContent = INFO_ITEMS[selectedInfoIdx].detail;
}
function pilihInfo(idx) {
  if (idx < 0 || idx >= INFO_ITEMS.length) return;
  selectedInfoIdx = idx;
  document.querySelectorAll('#listboxInfo [role="option"]').forEach((el, i) => {
    el.setAttribute('aria-selected', String(i === idx));
  });
  const active = document.getElementById('opt-' + idx);
  if (active) {
    $('listboxInfo').setAttribute('aria-activedescendant', active.id);
    active.scrollIntoView({ block: 'nearest' });
  }
  $('detailInfo').textContent = INFO_ITEMS[idx].detail;
  bunyi('klik');
}
$('bBantuan').onclick = (e) => {
  e.stopPropagation();
  $('bantuanPopover').classList.toggle('buka');
  bunyi('klik');
  if (!$('bantuanPopover').classList.contains('buka')) $('bBantuan').setAttribute('aria-expanded', 'false');
  else {
    $('bBantuan').setAttribute('aria-expanded', 'true');
    $('listboxInfo').focus();
  }
};
$('bTutupPop').onclick = () => {
  $('bantuanPopover').classList.remove('buka');
  $('bBantuan').setAttribute('aria-expanded', 'false');
};
$('listboxInfo').addEventListener('click', (e) => {
  const opt = e.target.closest('[role="option"]');
  if (opt) pilihInfo(+opt.dataset.idx);
});
$('listboxInfo').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); pilihInfo((selectedInfoIdx + 1) % INFO_ITEMS.length); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); pilihInfo((selectedInfoIdx - 1 + INFO_ITEMS.length) % INFO_ITEMS.length); }
  else if (e.key === 'Escape') { $('bantuanPopover').classList.remove('buka'); $('bBantuan').setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if ($('ambilModal').classList.contains('buka')) tutupModalAmbil();
    if ($('konfirmModal').classList.contains('buka')) tutupModalKonfirm();
    if ($('hasilModal').classList.contains('buka')) tutupModalHasil();
    if ($('inspekModal').classList.contains('buka')) tutupModalInspek();
    if ($('topModal').classList.contains('buka')) tutupTopModal();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#bantuanPopover') && !e.target.closest('#bBantuan') && !e.target.closest('#bAturanLobby')) {
    $('bantuanPopover').classList.remove('buka');
    $('bBantuan').setAttribute('aria-expanded', 'false');
  }
});
initListbox();

// ---------- Logika Lokal, Prioritas Seri & Susunan ----------
let ws, sel = new Set(), depth = 0, selectedPurpleId = null, toast, bannerTimer, autoDir = 'seri', manualOrder = [], dragId = null, dropPlan = null;
let prevHandIds = new Set(), lastDeckCount = 0, lastRound = 0, myPendingDiscard = null, myPendingMelds = [];
let sessionInfo = null, manualLeave = false, hasilDismissedRound = 0, revealTimer = null, revealInterval = null, pendingClearSel = false;
const hiddenHandIds = new Set();
let hideAllHandsForDeal = false;
const SO = { S:0, H:1, D:2, C:3 };

function sortMeldCardsLokal(cards) {
  if (!Array.isArray(cards) || cards.length <= 1) return cards;
  const jokers = cards.filter(c => c.rank === 0);
  const reg = cards.filter(c => c.rank !== 0);
  if (reg.length < 2) return [...reg, ...jokers];

  if (reg.every(c => c.rank === reg[0].rank)) {
    reg.sort((a, b) => (SO[a.suit] ?? 9) - (SO[b.suit] ?? 9));
    return [...reg, ...jokers];
  }

  reg.sort((a, b) => a.rank - b.rank);
  if (!jokers.length) return reg;

  const jk = jokers[0];
  const out = [];
  let usedJk = false;
  for (let i = 0; i < reg.length; i++) {
    if (i > 0 && !usedJk && reg[i].rank - reg[i - 1].rank > 1) {
      out.push(jk);
      usedJk = true;
    }
    out.push(reg[i]);
  }
  if (!usedJk) {
    const maxR = reg[reg.length - 1].rank;
    const isRoyal = maxR >= 11;
    const ceiling = isRoyal ? 13 : 10;
    if (maxR < ceiling) out.push(jk);
    else out.unshift(jk);
  }
  return out;
}

function cekMeldLokal(cards) {
  if (cards.length < 3 || cards.length > 9) return false;
  const reg = cards.filter(c => c.rank !== 0), jk = cards.length - reg.length;
  if (jk > 1 || reg.length < 2) return false;
  if (cards.length <= 4 && reg.every(c => c.rank === reg[0].rank) && new Set(reg.map(c => c.suit)).size === reg.length) return true;
  if (!reg.every(c => c.suit === reg[0].suit)) return false;

  const isNumberGroup = reg.every(c => c.rank >= 2 && c.rank <= 10);
  const isRoyalGroup = reg.every(c => c.rank >= 11 && c.rank <= 13);
  if (!isNumberGroup && !isRoyalGroup) return false;

  const r = reg.map(c => c.rank).sort((a, b) => a - b);
  for (let i = 1; i < r.length; i++) if (r[i] === r[i - 1]) return false;
  if ((r[r.length - 1] - r[0] + 1 - r.length) > jk) return false;
  return isNumberGroup ? cards.length <= 9 : cards.length === 3;
}

function isSeriLokal(cards) {
  const reg = cards.filter(c => c.rank !== 0), jk = cards.length - reg.length;
  if (jk > 1 || reg.length < 2) return false;
  const isNumberGroup = reg.every(c => c.rank >= 2 && c.rank <= 10);
  const isRoyalGroup = reg.every(c => c.rank >= 11 && c.rank <= 13);
  if (!isNumberGroup && !isRoyalGroup) return false;
  return reg.every(c => c.suit === reg[0].suit) && reg[0].rank !== reg[1].rank;
}

function validHandForDiscardTakeLokal(handCards) {
  const nonJk = handCards.filter(c => c.rank !== 0);
  if (nonJk.length < 2) return false;
  return true;
}

function cariMeldSeriPrioritas(cards) {
  const n = cards.length;
  if (n < 3 || n > 14) return [];
  const candidates = [];
  const maxLen = Math.min(9, n);
  function gen(start, mask, chosen) {
    if (chosen.length >= 3 && chosen.length <= maxLen) {
      if (cekMeldLokal(chosen)) {
        const isSeri = isSeriLokal(chosen);
        const weight = isSeri
          ? 100000 + chosen.length * 2000
          : 200 + chosen.length * 30;
        candidates.push({ mask, cards: [...chosen], isSeri, weight });
      }
    }
    if (chosen.length === maxLen) return;
    for (let i = start; i < n; i++) {
      chosen.push(cards[i]);
      gen(i + 1, mask | (1 << i), chosen);
      chosen.pop();
    }
  }
  gen(0, 0, []);

  const memo = new Map();
  function solve(usedMask) {
    if (memo.has(usedMask)) return memo.get(usedMask);
    let best = { score: 0, list: [] };
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if ((usedMask & c.mask) !== 0) continue;
      const sub = solve(usedMask | c.mask);
      const total = c.weight + sub.score;
      if (total > best.score) {
        best = { score: total, list: [c, ...sub.list] };
      }
    }
    memo.set(usedMask, best);
    return best;
  }
  return solve(0).list;
}

function isNearPairLokal(a, b) {
  if (!a || !b || a.rank === 0 || b.rank === 0) return false;
  if (a.rank === b.rank && a.suit !== b.suit) return true;
  if (a.suit === b.suit) {
    const isNum = a.rank >= 2 && a.rank <= 10 && b.rank >= 2 && b.rank <= 10;
    if (isNum && Math.abs(a.rank - b.rank) <= 2) return true;
    const isRoyal = a.rank >= 11 && a.rank <= 13 && b.rank >= 11 && b.rank <= 13;
    if (isRoyal && a.rank !== b.rank) return true;
  }
  return false;
}

function rapikanSeriPrioritas(h) {
  const melds = cariMeldSeriPrioritas(h);
  let usedMask = 0;
  for (const m of melds) usedMask |= m.mask;

  const sortedMelds = melds
    .slice()
    .sort((a, b) => {
      if (a.isSeri !== b.isSeri) return a.isSeri ? -1 : 1;
      const ra = a.cards.find(c => c.rank !== 0) || a.cards[0];
      const rb = b.cards.find(c => c.rank !== 0) || b.cards[0];
      return (SO[ra.suit] ?? 9) - (SO[rb.suit] ?? 9) || ra.rank - rb.rank;
    })
    .map(m => sortMeldCardsLokal(m.cards));

  const rest = [];
  for (let i = 0; i < h.length; i++) {
    if ((usedMask & (1 << i)) === 0) rest.push(h[i]);
  }
  rest.sort((a, b) => {
    if (a.rank === 0 && b.rank === 0) return 0;
    if (a.rank === 0) return 1;
    if (b.rank === 0) return -1;
    return (SO[a.suit] ?? 9) - (SO[b.suit] ?? 9) || a.rank - b.rank;
  });

  // Kelompokkan pasangan 2 kartu calon seri/tris berdampingan sebelum kartu lepas
  const paired = [];
  const usedRest = new Set();
  for (let i = 0; i < rest.length; i++) {
    if (usedRest.has(i)) continue;
    for (let j = i + 1; j < rest.length; j++) {
      if (usedRest.has(j)) continue;
      if (isNearPairLokal(rest[i], rest[j])) {
        usedRest.add(i);
        usedRest.add(j);
        paired.push(rest[i], rest[j]);
        break;
      }
    }
  }
  const singletons = rest.filter((_, idx) => !usedRest.has(idx));

  const out = [];
  for (const m of sortedMelds) out.push(...m);
  out.push(...paired, ...singletons);
  return out;
}

function urutan(h) {
  if (S.step === 'overflow') return h;
  const map = new Map(h.map(c => [c.id, c]));
  manualOrder = manualOrder.filter(id => map.has(id));
  for (const c of h) if (!manualOrder.includes(c.id)) manualOrder.push(c.id);
  return manualOrder.map(id => map.get(id));
}

function cardBaseVal(rank) {
  if (rank === 0) return 250;
  if (rank === 14) return 15;
  if (rank >= 11) return 10;
  return 5;
}

function hitungEstimasiTangan(cards, tableMelds = []) {
  if (S.step === 'overflow') return { tags: new Array(cards.length).fill(-1), gaps: new Set(), nearIdx: new Set(), hasSeri: false, netScore: 0 };
  const tags = new Array(cards.length).fill(-1);
  const gaps = new Set();
  const nearIdx = new Set();
  const groups = [];

  const chosenMelds = cariMeldSeriPrioritas(cards).sort((a, b) => {
    if (a.isSeri !== b.isSeri) return a.isSeri ? -1 : 1;
    return a.mask - b.mask;
  });

  const hasSeri = tableMelds.some(m => isSeriLokal(m)) || chosenMelds.some(g => g.isSeri);

  chosenMelds.forEach((m, gIdx) => {
    groups.push(m.cards);
    if (hasSeri) {
      for (let i = 0; i < cards.length; i++) {
        if ((m.mask & (1 << i)) !== 0) tags[i] = gIdx % 2;
      }
    }
  });

  // Tandai pasangan calon seri/tris di sisa kartu yang bersebelahan
  for (let i = 0; i < cards.length - 1; i++) {
    if (tags[i] === -1 && tags[i + 1] === -1 && isNearPairLokal(cards[i], cards[i + 1])) {
      nearIdx.add(i);
      nearIdx.add(i + 1);
    }
  }

  for (let i = 1; i < cards.length; i++) {
    if (tags[i] !== -1 && tags[i] !== tags[i - 1]) gaps.add(i);
    else if (tags[i] === -1 && tags[i - 1] !== -1) gaps.add(i);
  }

  let netScore = 0;
  for (const m of tableMelds) {
    if (hasSeri) {
      const nonJk = m.filter(c => c.rank !== 0);
      const refVal = nonJk.length ? cardBaseVal(nonJk[0].rank) : 5;
      for (const c of m) netScore += c.rank === 0 ? refVal : cardBaseVal(c.rank);
    } else {
      for (const c of m) netScore -= cardBaseVal(c.rank);
    }
  }

  if (hasSeri) {
    for (const g of groups) {
      const nonJk = g.filter(c => c.rank !== 0);
      const refVal = nonJk.length ? cardBaseVal(nonJk[0].rank) : 5;
      for (const c of g) netScore += c.rank === 0 ? refVal : cardBaseVal(c.rank);
    }
    for (let k = 0; k < cards.length; k++) {
      if (tags[k] === -1) netScore -= cardBaseVal(cards[k].rank);
    }
  } else {
    for (let k = 0; k < cards.length; k++) netScore -= cardBaseVal(cards[k].rank);
  }

  return { tags, gaps, nearIdx, hasSeri, netScore };
}

let S = { phase:'lobby', players:[], me:0, hand:[], discard:[], deadCards:[], purpleIds:[], cekihInfo:null, deck:0, log:'Pilih cara bermain.', turn:0, code:'', took:false };

const PIPS = {2:[[50,32],[50,108]],3:[[50,30],[50,70],[50,110]],4:[[34,32],[66,32],[34,108],[66,108]],5:[[34,32],[66,32],[50,70],[34,108],[66,108]],
  6:[[34,32],[66,32],[34,70],[66,70],[34,108],[66,108]],7:[[34,30],[66,30],[50,50],[34,70],[66,70],[34,110],[66,110]],
  8:[[34,30],[66,30],[50,50],[34,70],[66,70],[50,90],[34,110],[66,110]],9:[[34,29],[66,29],[34,56],[66,56],[50,70],[34,84],[66,84],[34,111],[66,111]],
  10:[[34,29],[66,29],[50,43],[34,56],[66,56],[34,84],[66,84],[50,97],[34,111],[66,111]]};
const tx = (x, y, z, txt, ex = '') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" dominant-baseline="central" ${ex}>${txt}</text>`;
const SUIT_PATHS = {
  S: 'M0,-10 C-3,-5 -10,-1 -10,4 C-10,7.5 -7,9.5 -4,9.5 C-2.2,9.5 -1,8.5 -0.5,7.5 L-2.5,11 L2.5,11 L0.5,7.5 C1,8.5 2.2,9.5 4,9.5 C7,9.5 10,7.5 10,4 C10,-1 3,-5 0,-10 Z',
  H: 'M0,10 C-2,8 -10,2.5 -10,-3.5 C-10,-7 -7,-9.5 -4,-9.5 C-1.8,-9.5 -0.4,-8.2 0,-6.8 C0.4,-8.2 1.8,-9.5 4,-9.5 C7,-9.5 10,-7 10,-3.5 C10,2.5 2,8 0,10 Z',
  D: 'M0,-10.5 L8.5,0 L0,10.5 L-8.5,0 Z',
  C: 'M0,-10 C-2.8,-10 -5,-7.8 -5,-5 C-5,-3.6 -4.4,-2.4 -3.5,-1.5 C-4.2,-1.8 -5,-2 -5.8,-2 C-8.4,-2 -10.5,0.1 -10.5,2.7 C-10.5,5.3 -8.4,7.4 -5.8,7.4 C-3.8,7.4 -2,6.2 -1.2,4.5 L-2.6,10.5 L2.6,10.5 L1.2,4.5 C2,6.2 3.8,7.4 5.8,7.4 C8.4,7.4 10.5,5.3 10.5,2.7 C10.5,0.1 8.4,-2 5.8,-2 C5,-2 4.2,-1.8 3.5,-1.5 C4.4,-2.4 5,-3.6 5,-5 C5,-7.8 2.8,-10 0,-10 Z'
};
const suitGlyph = (s, x, y, size, col, rot180 = false) => {
  const sc = (size / 20).toFixed(3);
  const tr = `translate(${x} ${y})${rot180 ? ' rotate(180)' : ''} scale(${sc})`;
  return `<path d="${SUIT_PATHS[s]}" fill="${col}" transform="${tr}"/>`;
};
const _artCache = new Map();
function art(c) {
  if (!c || c.hidden) return '';
  if (c.id && _artCache.has(c.id)) return _artCache.get(c.id);
  if (c.rank === 0) {
    const k = `<text x="16" y="23" font-size="20" fill="#b3262e" text-anchor="middle">★</text>`;
    const jkSvg = `<svg viewBox="0 0 100 140"><rect x="4" y="4" width="92" height="132" rx="6" fill="#fff8e6" stroke="#b3262e" stroke-width="2.2"/>${k}<g transform="rotate(180 50 70)">${k}</g>
      <path d="M50 26 L59 51 L86 51 L64 67 L72 93 L50 77 L28 93 L36 67 L14 51 L41 51 Z" fill="#b3262e"/><circle cx="50" cy="62" r="7.5" fill="#d9a441"/>
      ${tx(50,113,14,'JOKER','font-family="Georgia,serif" font-weight="bold" fill="#1d2326" letter-spacing="2"')}</svg>`;
    if (c.id) _artCache.set(c.id, jkSvg);
    return jkSvg;
  }
  const col = c.suit === 'H' || c.suit === 'D' ? '#c81e27' : '#14181c', r = LBL(c.rank);
  const idx = tx(18, 21, r.length > 1 ? 22 : 26, r, `font-family="Georgia,serif" font-weight="bold" fill="${col}"`) + suitGlyph(c.suit, 18, 44, 19, col);
  let body;
  if (c.rank === 14) body = suitGlyph(c.suit, 50, 70, 56, col);
  else if (c.rank >= 11) {
    const crown = c.rank === 11 ? `<path d="M38 44 Q40 30 56 32 L64 37 L62 44 Z" fill="${col}"/><path d="M56 32 Q66 24 68 30" stroke="#d9a441" stroke-width="2" fill="none"/>`
      : `<path d="${c.rank === 13 ? 'M37 44 L39 32 L45 38 L50 30 L55 38 L61 32 L63 44 Z' : 'M39 44 L40 34 L46 40 L50 33 L54 40 L60 34 L61 44 Z'}" fill="#d9a441" stroke="#7a5a10" stroke-width="1"/>`;
    const half = `${crown}<circle cx="50" cy="52" r="8" fill="#f2d4b0" stroke="#7a5a3a"/><path d="M32 70 Q34 60 50 60 Q66 60 68 70 Z" fill="${col}"/>${suitGlyph(c.suit, 65, 31, 11, col)}`;
    body = `<rect x="25" y="22" width="50" height="96" rx="4" fill="#fdf3d8" stroke="${col}" stroke-width="1.6"/>${half}<g transform="rotate(180 50 70)">${half}</g>`;
  } else body = PIPS[c.rank].map(([x, y]) => suitGlyph(c.suit, x, y, 22, col, y > 70)).join('');
  const svg = `<svg viewBox="0 0 100 140">${idx}<g transform="rotate(180 50 70)">${idx}</g>${body}</svg>`;
  if (c.id) _artCache.set(c.id, svg);
  return svg;
}
const face = (c, x = '', ex = '') => `<div role="button" tabindex="0" class="card ${c.hidden ? 'tertutup-overflow ' : ''}${x}" data-id="${c.id}" ${ex}>${art(c)}</div>`;
const kirim = (o) => ws && ws.readyState === 1 && ws.send(JSON.stringify(o));
function pesan(t, isInfo = false) { const el = $('pesan'); el.textContent = t; el.style.background = isInfo ? 'rgba(14,26,20,.96)' : 'var(--rubi)'; el.style.borderColor = isInfo ? 'var(--emas)' : 'rgba(255,255,255,.25)'; el.style.display = 'block'; clearTimeout(toast); toast = setTimeout(() => { el.style.display = 'none'; }, 2800); }

// ---------- Mesin Animasi Kartu 3D Smooth (60fps) ----------
const SYM_TO_SUIT = { '♠':'S', '♥':'H', '♦':'D', '♣':'C' };
function parseCardId(id) {
  if (!id) return null;
  if (id.startsWith('JK') || id === 'Joker') return { id: id === 'Joker' ? 'JK1' : id, rank: 0, suit: null };
  const last = id.slice(-1);
  const suit = SYM_TO_SUIT[last] || last;
  const r = id.slice(0, -1);
  const map = { J: 11, Q: 12, K: 13, A: 14 };
  const rank = map[r] || parseInt(r, 10);
  if (!rank || !SIM[suit]) return null;
  return { id, rank, suit };
}

function getSeatEl(seatIdx) {
  if (seatIdx === S.me) return $('tangan') || $('saya');
  const rel = (seatIdx - S.me + 4) % 4;
  return $('seat' + rel) || $('pusat');
}

function pusatRect(el, w = 54, h = 76) {
  if (!el) return { x: innerWidth / 2 - w / 2, y: innerHeight / 2 - h / 2 };
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return { x: innerWidth / 2 - w / 2, y: innerHeight / 2 - h / 2 };
  return { x: r.left + (r.width - w) / 2, y: r.top + (r.height - h) / 2 };
}

function easeOutQuint(t) { return 1 - Math.pow(1 - t, 5); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

function terbangKartu(cardObj, fromPt, toPt, opts = {}) {
  const { cw, ch } = getCardMetrics();
  const flipCard = opts.flipToCard && !opts.flipToCard.hidden ? opts.flipToCard : null;
  const frontCard = flipCard || (cardObj && !cardObj.hidden ? cardObj : null);
  const startFaceUp = !!(cardObj && !cardObj.hidden && !flipCard);

  const el = document.createElement('div');
  el.className = 'kartu-anim' + (opts.highlight ? ' tutup-highlight' : '');
  el.style.width = `${cw}px`;
  el.style.height = `${ch}px`;
  el.style.transform = `translate3d(${fromPt.x}px, ${fromPt.y}px, 0) rotate(${opts.rot0 || 0}deg) scale(${opts.scale0 || 1})`;

  const inner = document.createElement('div');
  inner.className = 'kartu-inner';
  inner.style.transform = `rotateY(${startFaceUp ? 180 : 0}deg)`;

  const backFace = document.createElement('div');
  backFace.className = 'kartu-sisi belakang';
  const frontFace = document.createElement('div');
  frontFace.className = 'kartu-sisi depan';
  if (frontCard) frontFace.innerHTML = art(frontCard);

  inner.appendChild(backFace);
  inner.appendChild(frontFace);
  el.appendChild(inner);
  $('terbangLayer').appendChild(el);

  const dur = opts.duration || 560;
  const rot0 = opts.rot0 || 0;
  const rot1 = opts.rot1 || 0;
  const s0 = opts.scale0 || 1;
  const s1 = opts.scale1 || 1;
  const arc = opts.arc != null ? opts.arc : 36;
  const t0 = performance.now();

  function step(now) {
    const raw = Math.min(1, (now - t0) / dur);
    const posE = easeOutQuint(raw);
    const flipE = easeInOutCubic(Math.min(1, Math.max(0, (raw - 0.12) / 0.76)));

    const x = fromPt.x + (toPt.x - fromPt.x) * posE;
    const baseY = fromPt.y + (toPt.y - fromPt.y) * posE;
    const liftY = Math.sin(raw * Math.PI) * arc;
    const y = baseY - liftY;
    const rot = rot0 + (rot1 - rot0) * posE;
    const sc = (s0 + (s1 - s0) * posE) * (1 + Math.sin(raw * Math.PI) * 0.14);

    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    if (flipCard) inner.style.transform = `rotateY(${(flipE * 180).toFixed(1)}deg)`;

    if (raw < 1) {
      requestAnimationFrame(step);
    } else {
      if (opts.onLand) opts.onLand();
      if (opts.holdMs) {
        setTimeout(() => {
          el.style.transition = 'opacity .26s ease';
          el.style.opacity = '0';
          setTimeout(() => el.remove(), 270);
        }, opts.holdMs);
      } else {
        el.remove();
      }
    }
  }
  requestAnimationFrame(step);
}

function animasiBagiKartu(extraCardForMe = null) {
  const deckEl = document.querySelector('#pusat .tumpuk') || $('pusat');
  const { cw, ch } = getCardMetrics();
  const fromPt = pusatRect(deckEl, cw, ch);
  const myCardEls = [...document.querySelectorAll('#tangan .card')];

  const seatCards = [0, 1, 2, 3].map((s) => {
    if (s === S.me) return myCardEls;
    const rel = (s - S.me + 4) % 4;
    const backs = [...document.querySelectorAll(`#seat${rel} .kipas .mb`)];
    backs.forEach((b) => { b.style.opacity = '0'; });
    return backs;
  });

  let idx = 0;
  for (let putaran = 0; putaran < 7; putaran++) {
    for (let s = 0; s < 4; s++) {
      const delay = idx * 42;
      idx++;
      setTimeout(() => {
        const targetCard = seatCards[s][putaran] || getSeatEl(s);
        const toPt = pusatRect(targetCard, cw, ch);
        const targetRot = s === S.me && targetCard.style
          ? parseFloat(targetCard.style.getPropertyValue('--rot')) || 0
          : (s - 1.5) * 10;
        const cardData = s === S.me ? S.hand.find((c) => c.id === targetCard.dataset?.id) : null;
        terbangKartu(null, fromPt, toPt, {
          duration: 420,
          rot0: -12,
          rot1: targetRot,
          scale0: 0.94,
          scale1: s === S.me ? 1 : 0.65,
          arc: 24,
          flipToCard: s === S.me ? cardData : null,
          onLand: () => {
            if (s === S.me && targetCard?.dataset?.id) {
              hiddenHandIds.delete(targetCard.dataset.id);
              targetCard.classList.remove('sedang-terbang');
              targetCard.classList.add('baru-tarik');
            } else if (targetCard) {
              targetCard.style.opacity = '';
            }
          }
        });
        if (s === S.me) bunyi('klik');
      }, delay);
    }
  }

  setTimeout(() => {
    hideAllHandsForDeal = false;
    document.querySelectorAll('#tangan .card.sedang-terbang').forEach((el) => {
      if (!hiddenHandIds.has(el.dataset.id)) el.classList.remove('sedang-terbang');
    });
  }, 28 * 42 + 460);

  if (extraCardForMe) {
    setTimeout(() => {
      const deckNowPt = pusatRect(document.querySelector('#pusat .tumpuk') || $('pusat'), cw, ch);
      const extraEl = document.querySelector(`#tangan .card[data-id="${extraCardForMe.id}"]`);
      const targetRot = extraEl ? (parseFloat(extraEl.style.getPropertyValue('--rot')) || 0) : 0;
      terbangKartu(null, deckNowPt, pusatRect(extraEl || getSeatEl(S.me), cw, ch), {
        duration: 600,
        rot0: -10,
        rot1: targetRot,
        arc: 34,
        flipToCard: extraCardForMe,
        onLand: () => {
          hiddenHandIds.delete(extraCardForMe.id);
          const landed = document.querySelector(`#tangan .card[data-id="${extraCardForMe.id}"]`);
          if (landed) {
            landed.classList.remove('sedang-terbang');
            landed.classList.add('baru-tarik');
          }
        }
      });
      bunyi('tarik');
    }, 1260);
  }
}

function animasiKocokBalikTangan() {
  const cards = [...document.querySelectorAll('#tangan .card')];
  cards.forEach((c, idx) => {
    c.animate([
      { transform: 'translateY(-16px) rotateY(180deg) scale(0.9)', opacity: 0.3 },
      { transform: 'translateY(0px) rotateY(0deg) scale(1)', opacity: 1 }
    ], { duration: 380, delay: idx * 38, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
    if (idx === 0) bunyi('tarik');
  });
}

function animasiTutupKartu(cardObj, winnerIdx) {
  if (!cardObj) return;
  const { cw, ch } = getCardMetrics();
  const fromEl = winnerIdx != null ? getSeatEl(winnerIdx) : $('saya');
  const fromPt = pusatRect(fromEl, cw, ch);
  const discardTarget = document.querySelector('#pusat .ular') || document.querySelector('#pusat .ular-wrap') || $('pusat');
  const toPt = pusatRect(discardTarget, cw, ch);

  const el = document.createElement('div');
  el.className = 'kartu-anim tutup-highlight';
  el.style.width = `${cw}px`;
  el.style.height = `${ch}px`;
  el.style.transform = `translate3d(${fromPt.x}px, ${fromPt.y}px, 0) rotate(-16deg) scale(0.9)`;

  const inner = document.createElement('div');
  inner.className = 'kartu-inner';
  inner.style.transform = 'rotateY(180deg)';

  const backFace = document.createElement('div');
  backFace.className = 'kartu-sisi belakang';
  const frontFace = document.createElement('div');
  frontFace.className = 'kartu-sisi depan';
  frontFace.innerHTML = art(cardObj);

  inner.appendChild(backFace);
  inner.appendChild(frontFace);
  el.appendChild(inner);
  $('terbangLayer').appendChild(el);

  const dur = 620;
  const t0 = performance.now();
  function stepFly(now) {
    const raw = Math.min(1, (now - t0) / dur);
    const posE = easeOutQuint(raw);
    const x = fromPt.x + (toPt.x - fromPt.x) * posE;
    const y = fromPt.y + (toPt.y - fromPt.y) * posE - Math.sin(raw * Math.PI) * 44;
    const rot = -16 + 19 * posE;
    const sc = 0.9 + 0.32 * posE;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    if (raw < 1) {
      requestAnimationFrame(stepFly);
    } else {
      setTimeout(() => {
        const flipT0 = performance.now();
        const flipDur = 520;
        function stepFlip(nowF) {
          const rF = Math.min(1, (nowF - flipT0) / flipDur);
          const eF = easeInOutCubic(rF);
          const deg = 180 - eF * 180;
          const liftScale = 1.22 + Math.sin(rF * Math.PI) * 0.14;
          el.style.transform = `translate3d(${toPt.x.toFixed(1)}px, ${toPt.y.toFixed(1)}px, 0) rotate(3deg) scale(${liftScale.toFixed(3)})`;
          inner.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
          if (rF < 1) {
            requestAnimationFrame(stepFlip);
          } else {
            setTimeout(() => {
              el.style.transition = 'opacity .3s ease';
              el.style.opacity = '0';
              setTimeout(() => el.remove(), 310);
            }, 1200);
          }
        }
        requestAnimationFrame(stepFlip);
      }, 1200);
    }
  }
  requestAnimationFrame(stepFly);
  bunyi('tutup');
}

function tampilBanner(teks) {
  const el = $('bannerRonde');
  el.textContent = teks;
  el.classList.add('tampil');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => el.classList.remove('tampil'), 3600);
}


// ---------- Voice Chat Online (WebRTC Perfect Negotiation) ----------
const RTC_CFG = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };
const rtcPeers = new Map(); // peerIdx -> { pc, makingOffer, ignoreOffer, audioEl, analyser, source }
const mutedPeers = new Set();
const speakingPeers = new Set();
let localMicStream = null, localMicAnalyser = null, localMicSource = null, voiceMeterTimer = null;
let micActive = false;

function ensureVoiceMeterRunning() {
  if (voiceMeterTimer) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  voiceMeterTimer = setInterval(() => {
    let changed = false;
    const checkAnalyser = (analyser, idx) => {
      if (!analyser) return false;
      if (!window._vBuf || window._vBuf.length !== analyser.frequencyBinCount) window._vBuf = new Uint8Array(analyser.frequencyBinCount);
      const data = window._vBuf;
      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const avg = sum / data.length;
      const isSpk = avg > 16;
      const wasSpk = speakingPeers.has(idx);
      if (isSpk && !wasSpk) { speakingPeers.add(idx); changed = true; }
      else if (!isSpk && wasSpk) { speakingPeers.delete(idx); changed = true; }
      return isSpk;
    };

    if (micActive && localMicAnalyser) {
      checkAnalyser(localMicAnalyser, S.me);
    } else if (speakingPeers.has(S.me)) {
      speakingPeers.delete(S.me); changed = true;
    }

    for (const [idx, entry] of rtcPeers.entries()) {
      const pl = (S.players || [])[idx];
      if (!pl || !pl.micOn || mutedPeers.has(idx)) {
        if (speakingPeers.has(idx)) { speakingPeers.delete(idx); changed = true; }
      } else {
        checkAnalyser(entry.analyser, idx);
      }
    }

    if (changed) syncSpeakingUI();
  }, 110);
}

function syncSpeakingUI() {
  const myAv = document.querySelector('#sayaInfo .avatar');
  if (myAv) myAv.classList.toggle('speaking', speakingPeers.has(S.me));
  for (let i = 0; i < 4; i++) {
    if (i === S.me) continue;
    const rel = (i - S.me + 4) % 4;
    const av = document.querySelector(`#seat${rel} .avatar`);
    if (av) av.classList.toggle('speaking', speakingPeers.has(i));
  }
}

function attachAnalyserToStream(stream) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.5;
    source.connect(analyser); // JANGAN sambung ke destination agar tidak feedback/echo
    ensureVoiceMeterRunning();
    return { source, analyser };
  } catch {
    return null;
  }
}

function cleanupAllRTC() {
  clearInterval(voiceMeterTimer);
  voiceMeterTimer = null;
  speakingPeers.clear();
  for (const [idx, entry] of rtcPeers.entries()) {
    try { if (entry.source) entry.source.disconnect(); } catch {}
    try { entry.pc.close(); } catch {}
    if (entry.audioEl) entry.audioEl.remove();
  }
  rtcPeers.clear();
  mutedPeers.clear();
  try { if (localMicSource) localMicSource.disconnect(); } catch {}
  localMicSource = null;
  localMicAnalyser = null;
  if (localMicStream) {
    localMicStream.getTracks().forEach(t => t.stop());
    localMicStream = null;
  }
  micActive = false;
  syncSpeakingUI();
  updateMicButtonUI();
}

function updateMicButtonUI() {
  const btn = $('bMic');
  if (!btn) return;
  const hasHumanPeers = (S.players || []).some((pl, i) => i !== S.me && !pl.isBot);
  btn.disabled = !ws || !S.players.length;
  btn.style.opacity = hasHumanPeers ? '' : '0.55';
  btn.classList.toggle('mic-on', micActive);
  btn.textContent = micActive ? '🎤 Mic ON' : '🎤 Mic';
  btn.title = hasHumanPeers ? 'Nyalakan/Matikan Mikrofon' : 'Mic aktif saat ada teman manusia di meja online';
}

function syncRtcPeers() {
  if (!S.players || !S.players.length) return;
  // Tutup peer yang sudah jadi bot atau keluar
  for (const [idx, entry] of [...rtcPeers.entries()]) {
    const pl = S.players[idx];
    if (!pl || pl.isBot || idx === S.me) {
      try { if (entry.source) entry.source.disconnect(); } catch {}
      try { entry.pc.close(); } catch {}
      if (entry.audioEl) entry.audioEl.remove();
      speakingPeers.delete(idx);
      rtcPeers.delete(idx);
    }
  }
  // Jika mic kita sedang aktif, pastikan semua teman manusia baru terhubung
  if (micActive && localMicStream) {
    S.players.forEach((pl, idx) => {
      if (idx === S.me || pl.isBot) return;
      const entry = getOrCreatePeer(idx);
      const senders = entry.pc.getSenders();
      for (const track of localMicStream.getTracks()) {
        if (!senders.some(s => s.track === track)) {
          entry.pc.addTrack(track, localMicStream);
        }
      }
    });
  }
}

function getOrCreatePeer(peerIdx) {
  if (rtcPeers.has(peerIdx)) return rtcPeers.get(peerIdx);
  const pc = new RTCPeerConnection(RTC_CFG);
  const entry = { pc, makingOffer: false, ignoreOffer: false, audioEl: null };
  rtcPeers.set(peerIdx, entry);

  const polite = S.me > peerIdx;

  pc.onicecandidate = ({ candidate }) => {
    if (candidate) kirim({ t: 'rtc_signal', target: peerIdx, data: { candidate } });
  };

  pc.onnegotiationneeded = async () => {
    try {
      entry.makingOffer = true;
      await pc.setLocalDescription();
      kirim({ t: 'rtc_signal', target: peerIdx, data: { description: pc.localDescription } });
    } catch (e) {
      console.warn('RTC negotiation error:', e);
    } finally {
      entry.makingOffer = false;
    }
  };

  pc.ontrack = ({ track, streams }) => {
    if (!entry.audioEl) {
      const aud = document.createElement('audio');
      aud.autoplay = true;
      aud.playsInline = true;
      aud.dataset.peer = String(peerIdx);
      $('rtcAudioContainer').appendChild(aud);
      entry.audioEl = aud;
    }
    const stream = (streams && streams[0]) ? streams[0] : (track ? new MediaStream([track]) : null);
    if (stream) {
      entry.audioEl.srcObject = stream;
      entry.audioEl.muted = mutedPeers.has(peerIdx);
      entry.audioEl.play().catch(() => {});
      if (!entry.analyser) {
        const res = attachAnalyserToStream(stream);
        if (res) { entry.source = res.source; entry.analyser = res.analyser; }
      }
    }
  };

  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed') {
      try { pc.restartIce(); } catch {}
    }
  };

  if (localMicStream) {
    for (const track of localMicStream.getTracks()) {
      pc.addTrack(track, localMicStream);
    }
  }

  return entry;
}

async function handleRtcSignal(fromIdx, data) {
  if (!Number.isInteger(fromIdx) || fromIdx === S.me || !data) return;
  const entry = getOrCreatePeer(fromIdx);
  const pc = entry.pc;
  const polite = S.me > fromIdx;

  try {
    if (data.description) {
      const offerCollision = data.description.type === 'offer' && (entry.makingOffer || pc.signalingState !== 'stable');
      entry.ignoreOffer = !polite && offerCollision;
      if (entry.ignoreOffer) return;

      await pc.setRemoteDescription(data.description);
      if (data.description.type === 'offer') {
        await pc.setLocalDescription();
        kirim({ t: 'rtc_signal', target: fromIdx, data: { description: pc.localDescription } });
      }
    } else if (data.candidate) {
      try {
        await pc.addIceCandidate(data.candidate);
      } catch (errIce) {
        if (!entry.ignoreOffer) console.warn('ICE error:', errIce);
      }
    }
  } catch (e) {
    console.warn('RTC signal error:', e);
  }
}

async function toggleMic() {
  if (!ws || !S.players.length) return;
  const hasHumanPeers = S.players.some((pl, i) => i !== S.me && !pl.isBot);
  if (!hasHumanPeers) return pesan('Mic hanya tersedia saat ada pemain manusia lain di meja.');

  if (!micActive) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return pesan('Mikrofon membutuhkan koneksi HTTPS atau localhost.');
    }
    try {
      if (!localMicStream) {
        localMicStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        const resLocal = attachAnalyserToStream(localMicStream);
        if (resLocal) { localMicSource = resLocal.source; localMicAnalyser = resLocal.analyser; }
        // Attach track ke semua peer manusia yang ada
        S.players.forEach((pl, idx) => {
          if (idx === S.me || pl.isBot) return;
          const entry = getOrCreatePeer(idx);
          const senders = entry.pc.getSenders();
          for (const track of localMicStream.getTracks()) {
            if (!senders.some(s => s.track === track)) {
              entry.pc.addTrack(track, localMicStream);
            }
          }
        });
      } else {
        localMicStream.getAudioTracks().forEach(t => { t.enabled = true; });
      }
      micActive = true;
      kirim({ t: 'mic_state', on: true });
      bunyi('klik');
      updateMicButtonUI();
    } catch (errMic) {
      pesan('Izin mikrofon ditolak atau perangkat mic tidak ditemukan.');
    }
  } else {
    if (localMicStream) {
      localMicStream.getAudioTracks().forEach(t => { t.enabled = false; });
    }
    micActive = false;
    kirim({ t: 'mic_state', on: false });
    bunyi('klik');
    updateMicButtonUI();
  }
}

// ---------- Koneksi WebSocket & Reconnect ----------
function keluarKeLobi() {
  cleanupAllRTC();
  manualLeave = true;
  sessionInfo = null;
  try { sessionStorage.removeItem('remi_session'); } catch {}
  if (ws) {
    try { kirim({ t: 'leave' }); } catch {}
    try { ws.close(); } catch {}
    ws = null;
  }
  S = { phase:'lobby', players:[], me:0, hand:[], discard:[], deadCards:[], purpleIds:[], cekihInfo:null, deck:0, log:'Pilih cara bermain.', turn:0, code:'', took:false };
  sel.clear();
  depth = 0;
  selectedPurpleId = null;
  tutupModalAmbil();
  tutupModalKonfirm();
  tutupModalHasil();
  $('bKeluar').style.display = 'none';
  $('masuk').style.display = 'grid';
  render();
}

function sambungWS(onOpenFn) {
  if (ws) return;
  ws = new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${location.host}`);
  ws.onopen = onOpenFn;
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.t === 'rtc_signal') {
      handleRtcSignal(m.from, m.data);
      return;
    }
    if (m.t === 'session') {
      sessionInfo = { token: m.token, room: m.room };
      try { sessionStorage.setItem('remi_session', JSON.stringify(sessionInfo)); } catch {}
      return;
    }
    if (m.t === 'notice') {
      pesan(m.msg, true);
      return;
    }
    if (m.t === 'err') {
      pendingClearSel = false;
      pesan(m.msg);
      const tumpukEl = document.querySelector('#pusat .tumpuk');
      if (tumpukEl) tumpukEl.classList.remove('menarik');
      if (!S.players.length) {
        try { ws.close(); } catch {}
        ws = null;
      }
      return;
    }
    if (m.t === 'state') {
      const { cw, ch } = getCardMetrics();
      const oldHandIds = new Set(prevHandIds);
      const oldDiscard = S.discard ? [...S.discard] : [];
      const oldDead = S.deadCards ? [...S.deadCards] : [];
      const oldStep = S.step;
      const oldTurn = S.turn;
      const oldDeck = lastDeckCount;
      const oldRound = lastRound;
      const wasPlay = S.phase === 'play';
      const wasMyTurn = wasPlay && S.turn === S.me;

      const oldMeldsCount = (S.players || []).map((p) => (p.melds || []).reduce((a, g) => a + g.length, 0));
      const oldSeatPts = [0, 1, 2, 3].map((i) => pusatRect(getSeatEl(i), cw, ch));
      const oldDeckPt = pusatRect(document.querySelector('#pusat .tumpuk') || $('pusat'), cw, ch);
      const oldDiscardCardPts = oldDiscard.map((c) => {
        const el = document.querySelector(`#pusat .ular .card[data-id="${c.id}"]`) || document.querySelector(`#pusat .ular-history-cards .card[data-id="${c.id}"]`);
        return { card: c, pt: pusatRect(el || $('pusat'), cw, ch) };
      });

      const prevCardRects = new Map();
      document.querySelectorAll('#tangan .card').forEach((el) => {
        prevCardRects.set(el.dataset.id, el.getBoundingClientRect());
      });

      S = m;
      if (pendingClearSel) { sel.clear(); pendingClearSel = false; }
      const validIds = new Set(S.hand.map(c => c.id));
      for (const id of [...sel]) if (!validIds.has(id)) sel.delete(id);
      if (selectedPurpleId && !(S.purpleIds || []).includes(selectedPurpleId)) selectedPurpleId = null;
      if (S.step !== 'draw') depth = 0;
      $('masuk').style.display = 'none';
      $('bKeluar').style.display = 'grid';

      const newDiscard = S.discard || [];
      const newDead = S.deadCards || [];
      const roundChanged = S.phase === 'play' && S.round !== oldRound;
      const isDeckDraw = !roundChanged && S.round === oldRound && S.phase === 'play' && newDiscard.length === oldDiscard.length && newDead.length === oldDead.length && S.deck < oldDeck;
      const drawerIdx = isDeckDraw ? S.turn : -1;
      const addedCard = (isDeckDraw && drawerIdx === S.me)
        ? (S.hand.find((c) => !oldHandIds.has(c.id)) || null)
        : null;

      let extraDealCard = null;
      if (roundChanged) {
        clearTimeout(revealTimer);
        clearInterval(revealInterval);
        tutupModalHasil();
        hasilDismissedRound = 0;
        $('terbangLayer').innerHTML = '';
        hiddenHandIds.clear();
        manualOrder = rapikanSeriPrioritas(S.hand).map(c => c.id);
        hideAllHandsForDeal = true;
        if (S.step === 'act' && S.turn === S.me && S.hand.length === 8) {
          extraDealCard = S.hand[S.hand.length - 1];
          hiddenHandIds.add(extraDealCard.id);
        }
      } else if (addedCard) {
        hiddenHandIds.add(addedCard.id);
      }

      prevHandIds = new Set(S.hand.map(c => c.id));
      lastDeckCount = S.deck;
      lastRound = S.round;

      render();
      syncRtcPeers();
      if (!wasMyTurn && S.phase === 'play' && S.turn === S.me && !roundChanged) {
        bunyi('giliran');
      }

      if (prevCardRects.size > 0 && !roundChanged && S.step !== 'overflow') {
        document.querySelectorAll('#tangan .card').forEach((el) => {
          const id = el.dataset.id;
          if (hiddenHandIds.has(id)) return;
          const oldR = prevCardRects.get(id);
          if (!oldR) return;
          const newR = el.getBoundingClientRect();
          const dx = oldR.left - newR.left;
          const dy = oldR.top - newR.top;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            el.animate([
              { transform: `translate(${dx}px, ${dy}px) rotate(var(--rot, 0deg)) translateY(var(--arc, 0px))` },
              { transform: `translate(0px, 0px) rotate(var(--rot, 0deg)) translateY(var(--arc, 0px))` }
            ], { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          }
        });
      }

      const newMeldsCount = (S.players || []).map((p) => (p.melds || []).reduce((a, g) => a + g.length, 0));

      requestAnimationFrame(() => {
        if (roundChanged) {
          animasiBagiKartu(extraDealCard);
        } else if (S.phase === 'play') {
          if (oldStep !== 'overflow' && S.step === 'overflow' && S.turn === S.me) {
            animasiKocokBalikTangan();
          }

          if (newDead.length > oldDead.length) {
            const killedCard = newDead[newDead.length - 1];
            const throwerIdx = oldStep === 'overflow' ? oldTurn : (S.turn + 3) % 4;
            const targetDeadEl = document.querySelector(`#pusat .kartu-mati-row .card[data-id="${killedCard.id}"]`) || document.querySelector('#pusat .kartu-mati-box') || $('pusat');
            const toPt = pusatRect(targetDeadEl, cw, ch);
            let fromPt = oldSeatPts[throwerIdx] || oldDeckPt;
            if (throwerIdx === S.me && myPendingDiscard && myPendingDiscard.isOverflow) fromPt = myPendingDiscard.pt;
            myPendingDiscard = null;
            if (targetDeadEl && targetDeadEl.classList.contains('card')) targetDeadEl.style.opacity = '0';
            terbangKartu(null, fromPt, toPt, {
              duration: 540, rot0: -12, rot1: 0, scale0: 1.06, scale1: 0.65, arc: 34, flipToCard: killedCard,
              onLand: () => { if (targetDeadEl && targetDeadEl.classList.contains('card')) targetDeadEl.style.opacity = ''; }
            });
            bunyi('buang');
          } else if (newDiscard.length > oldDiscard.length) {
            const thrownCard = newDiscard[newDiscard.length - 1];
            const throwerIdx = oldStep === 'overflow' ? oldTurn : (S.step === 'overflow' ? S.turn : (S.turn + 3) % 4);
            const targetDiscardEl = document.querySelector(`#pusat .ular .card[data-id="${thrownCard.id}"]`);
            const toPt = pusatRect(targetDiscardEl || $('pusat'), cw, ch);
            let fromPt = oldSeatPts[throwerIdx] || oldDeckPt;
            if (throwerIdx === S.me && myPendingDiscard && (myPendingDiscard.cardId === thrownCard.id || myPendingDiscard.isOverflow)) {
              fromPt = myPendingDiscard.pt;
            }
            myPendingDiscard = null;
            if (targetDiscardEl) targetDiscardEl.style.opacity = '0';
            terbangKartu(thrownCard, fromPt, toPt, {
              duration: 500, rot0: throwerIdx === S.me ? -10 : 16, rot1: 0, scale0: 1.08, scale1: 1, arc: 32,
              onLand: () => { if (targetDiscardEl) targetDiscardEl.style.opacity = ''; }
            });
            bunyi('buang');
          } else if (newDiscard.length < oldDiscard.length) {
            const takerIdx = S.turn;
            const takenItems = oldDiscardCardPts.slice(newDiscard.length);
            const targetEl = takerIdx === S.me
              ? (document.querySelector('#melds .grup:last-child') || getSeatEl(takerIdx))
              : getSeatEl(takerIdx);
            const toPt = pusatRect(targetEl, cw, ch);
            takenItems.forEach((item, idx) => {
              setTimeout(() => {
                terbangKartu(item.card, item.pt, toPt, {
                  duration: 500, rot0: (idx - 1) * 8, rot1: 0, scale0: 1, scale1: takerIdx === S.me ? 0.9 : 0.72, arc: 28
                });
              }, idx * 60);
            });
            bunyi('tarik');
          } else if (isDeckDraw) {
            const deckNowPt = pusatRect(document.querySelector('#pusat .tumpuk') || $('pusat'), cw, ch);
            const revealCardEl = (drawerIdx === S.me && addedCard)
              ? document.querySelector(`#tangan .card[data-id="${addedCard.id}"]`)
              : null;
            const toPt = pusatRect(revealCardEl || getSeatEl(drawerIdx), cw, ch);
            const targetRot = revealCardEl ? (parseFloat(revealCardEl.style.getPropertyValue('--rot')) || 0) : 0;

            terbangKartu(null, deckNowPt, toPt, {
              duration: drawerIdx === S.me ? 620 : 460,
              rot0: -10, rot1: targetRot, scale0: 0.96, scale1: drawerIdx === S.me ? 1 : 0.72, arc: 36,
              flipToCard: drawerIdx === S.me ? addedCard : null,
              onLand: () => {
                if (addedCard) {
                  hiddenHandIds.delete(addedCard.id);
                  const landedEl = document.querySelector(`#tangan .card[data-id="${addedCard.id}"]`);
                  if (landedEl) {
                    landedEl.classList.remove('sedang-terbang');
                    landedEl.classList.add('baru-tarik');
                  }
                }
              }
            });
            bunyi('tarik');
          } else {
            const melderIdx = newMeldsCount.findIndex((cnt, idx) => cnt > (oldMeldsCount[idx] || 0));
            if (melderIdx !== -1) {
              const melds = S.players[melderIdx].melds || [];
              const lastGrup = melds[melds.length - 1] || [];
              const seatSel = melderIdx === S.me ? '#melds .grup:last-child' : `#seat${(melderIdx - S.me + 4) % 4} .grup:last-child`;
              const targetGrupEl = document.querySelector(seatSel);
              const toPt = pusatRect(targetGrupEl || getSeatEl(melderIdx), cw, ch);
              const cardsToFly = lastGrup.slice(-3);
              cardsToFly.forEach((c, idx) => {
                const srcPt = (melderIdx === S.me && myPendingMelds[idx]) ? myPendingMelds[idx] : oldSeatPts[melderIdx];
                setTimeout(() => {
                  terbangKartu(c, srcPt, toPt, {
                    duration: 460, rot0: (idx - 1) * 7, rot1: 0, scale0: 1, scale1: 0.72, arc: 24
                  });
                }, idx * 50);
              });
              myPendingMelds = [];
              bunyi('turun');
            }
          }
        }

        if (wasPlay && S.phase !== 'play') {
          const tutupMatch = S.log.match(/Kartu Tutupan:\s*([^\s]+)/i);
          const tutupCard = (S.roundSummary && S.roundSummary.tutupanCard) || (tutupMatch ? parseCardId(tutupMatch[1]) : null);
          if (!tutupCard) $('terbangLayer').innerHTML = '';
          if (tutupCard) animasiTutupKartu(tutupCard, S.turn);
          tampilBanner(S.log);
        }

        if (wasPlay && (S.phase === 'round_end' || S.phase === 'match_end') && S.roundSummary && hasilDismissedRound !== S.round) {
          clearTimeout(revealTimer);
          clearInterval(revealInterval);
          let sisaDtk = 10;
          const updateRevealMsg = () => {
            $('petunjuk').innerHTML = `<span style="color:var(--emas);font-weight:bold">Membuka seluruh kartu pemain... Perhitungan skor dalam ${sisaDtk} dtk</span> <button type="button" class="btn-mini emas" id="bLihatSkorNow">Lihat Skor Sekarang</button>`;
            const btnSkip = $('bLihatSkorNow');
            if (btnSkip) btnSkip.onclick = () => {
              clearTimeout(revealTimer);
              clearInterval(revealInterval);
              tampilModalHasil();
            };
          };
          updateRevealMsg();
          revealInterval = setInterval(() => {
            sisaDtk--;
            if (sisaDtk > 0) updateRevealMsg();
            else clearInterval(revealInterval);
          }, 1000);
          revealTimer = setTimeout(() => {
            clearInterval(revealInterval);
            if ((S.phase === 'round_end' || S.phase === 'match_end') && S.roundSummary && hasilDismissedRound !== S.round) {
              tampilModalHasil();
            }
          }, 10000);
        }
      });
    }
  };
  ws.onclose = () => {
    ws = null;
    if (manualLeave) { manualLeave = false; return; }
    if (sessionInfo && S.players.length) {
      pesan('Koneksi terputus — mencoba menyambung ulang...');
      setTimeout(() => {
        if (!ws && sessionInfo) {
          sambungWS(() => kirim({ t: 'rejoin', token: sessionInfo.token, room: sessionInfo.room }));
        }
      }, 1200);
    } else {
      pesan('Koneksi terputus. Muat ulang halaman.');
    }
  };
}

let _inviteRoom = '';
try {
  const savedNama = localStorage.getItem('remi_nama');
  if (savedNama && !$('nama').value) $('nama').value = savedNama;
} catch {}
try {
  const urlRoom = new URLSearchParams(location.search).get('room');
  if (urlRoom) {
    _inviteRoom = urlRoom.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (_inviteRoom) $('kode').value = _inviteRoom;
  }
} catch {}

function gabung(bots) {
  ensureAudio();
  manualLeave = false;
  try { if ($('nama').value.trim()) localStorage.setItem('remi_nama', $('nama').value.trim()); } catch {}
  sambungWS(() => kirim({ t:'join', name:$('nama').value, room:$('kode').value, bots, targetScore:+($('setTarget')?.value || 400), turnSec:+($('setTimer')?.value || 30) }));
}
function tutupTopModal() {
  const modal = $('topModal');
  modal.classList.remove('buka');
  modal.innerHTML = '';
}

async function bukaTopModal() {
  const modal = $('topModal');
  modal.innerHTML = `<div class="modal-panel wide">
    <div class="ambil-head">
      <b>🏆 Top Pemain (Non-Bot)</b>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn-mini" id="bRefreshTop">🔄 Refresh</button>
        <button type="button" class="pop-tutup" id="bTutupTop" aria-label="Tutup">✕</button>
      </div>
    </div>
    <div class="kecil" style="color:rgba(238,240,230,.78)">Peringkat pemain manusia dengan kemenangan ronde terbanyak (Bot tidak dihitung).</div>
    <div id="topPemainBox" style="max-height:52dvh;overflow-y:auto;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:rgba(0,0,0,.28);padding:6px 8px">
      <p class="kecil" style="padding:14px;text-align:center">Memuat data...</p>
    </div>
  </div>`;
  modal.classList.add('buka');
  $('bTutupTop').onclick = () => { bunyi('klik'); tutupTopModal(); };
  $('bRefreshTop').onclick = () => { bunyi('klik'); muatTopPemain(); };
  muatTopPemain();
}

$('topModal').addEventListener('click', (e) => {
  if (e.target === $('topModal')) { bunyi('klik'); tutupTopModal(); }
});

async function muatTopPemain() {
  const box = $('topPemainBox');
  if (!box) return;
  try {
    const res = await fetch('/api/leaderboard');
    const data = await res.json();
    const list = Array.isArray(data.list) ? data.list : [];
    if (!list.length) {
      box.innerHTML = '<p class="kecil" style="padding:14px;text-align:center">Belum ada pemenang ronde tercatat (Bot tidak dihitung).</p>';
      return;
    }
    box.innerHTML = `<table class="skor-tabel" style="font-size:.78rem">
      <thead><tr><th>#</th><th>Pemain</th><th>Menang</th><th>Cekih / Toom</th><th>Rekor Skor</th></tr></thead>
      <tbody>${list.map((p, i) => `<tr>
        <td><b>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</b></td>
        <td><b>${esc(p.name)}</b></td>
        <td class="pos">${p.wins}×</td>
        <td>${p.cekih || 0} / ${p.ngetoom || 0}</td>
        <td>${p.bestScore}</td>
      </tr>`).join('')}</tbody>
    </table>`;
  } catch {
    box.innerHTML = '<p class="kecil" style="padding:14px;text-align:center">Gagal memuat data peringkat.</p>';
  }
}

$('tabOnline').onclick = () => {
  $('tabOnline').classList.add('aktif'); $('tabSolo').classList.remove('aktif');
  $('paneOnline').style.display = 'flex'; $('paneSolo').style.display = 'none';
  bunyi('klik');
};
$('tabSolo').onclick = () => {
  $('tabSolo').classList.add('aktif'); $('tabOnline').classList.remove('aktif');
  $('paneSolo').style.display = 'flex'; $('paneOnline').style.display = 'none';
  bunyi('klik');
};
$('bTopLobby').onclick = () => { $('bantuanPopover').classList.remove('buka'); bunyi('klik'); bukaTopModal(); };
$('bAcakKode').onclick = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'VIP';
  for (let i = 0; i < 3; i++) code += chars[Math.floor(Math.random() * chars.length)];
  $('kode').value = code;
  bunyi('klik');
};
$('bAturanLobby').onclick = (e) => {
  e.stopPropagation();
  tutupTopModal();
  $('bantuanPopover').style.zIndex = '155';
  $('bantuanPopover').classList.toggle('buka');
  bunyi('klik');
};
$('gabung').addEventListener('submit', (e) => { e.preventDefault(); gabung(false); });
$('bBot').onclick = () => gabung(true);
if (_inviteRoom) {
  if ($('nama').value.trim()) {
    setTimeout(() => gabung(false), 120);
  } else {
    $('tabOnline').click();
    const badge = document.querySelector('#masuk .lobby-badge');
    if (badge) badge.textContent = `UNDANGAN MEJA • ${_inviteRoom}`;
    $('nama').focus();
  }
}
$('bKeluar').onclick = () => { bunyi('klik'); keluarKeLobi(); };

function cekBisaSambungMeja(meldCards, selectedCard, playerMelds) {
  if (!selectedCard || !meldCards) return false;
  const playerHasSeri = (playerMelds || []).some(m => isSeriLokal(m));
  if (!playerHasSeri && !isSeriLokal(meldCards)) return false;
  return cekMeldLokal([...meldCards, selectedCard]);
}

function gruppHTML(m, i, owner, selectedCard, playerMelds) {
  const canExt = selectedCard && cekBisaSambungMeja(m, selectedCard, playerMelds);
  return `<span class="grup ${canExt ? 'bisa-sambung' : ''}" data-owner="${owner}" data-meld="${i}">${sortMeldCardsLokal(m).map((c) => face(c,'mini')).join('')}</span>`;
}

function kursi(p, i, isTurn, selectedCard, myMelds) {
  if (!p) return '<div class="avatar kosong">+</div><div class="nama">Kursi kosong</div><div class="skor">menunggu</div>';
  const turnBadge = isTurn ? '<span class="giliran-tag">GILIRAN</span>' : '';
  const isMuted = mutedPeers.has(i);
  const micBadge = !p.isBot && p.micOn
    ? `<button type="button" class="mic-badge ${isMuted ? 'muted' : ''}" data-mute-peer="${i}" title="${isMuted ? 'Klik untuk buka suara' : 'Klik untuk bisukan pemain ini'}">${isMuted ? '🔇' : '🎤'}</button>`
    : '';
  const cekihUI = (p.cekih || micBadge) ? `<div class="status-row">${p.cekih ? '<span class="badge">CEKIH!</span><span class="tutupan-slot" title="Kartu Tutupan"></span>' : ''}${micBadge}</div>` : '';
  return `${turnBadge}<div class="seat-ident"><div class="avatar ${speakingPeers.has(i) ? 'speaking' : ''}" style="background:${PAL[i]}">${esc([...p.name.replace(/^Bot /, '')][0] || '?')}</div>
    <div><div class="nama">P${i + 1} • ${esc(p.name)}</div><div class="skor">${p.score} • ${p.n} kartu${p.deadPenalty ? ` • mati -${p.deadPenalty}` : ''}</div></div>${cekihUI}</div>
    <div class="kipas">${Array.isArray(p.openHand) && p.openHand.length
      ? p.openHand.map(c => face(c, 'mini')).join('')
      : (Array.isArray(p.openHand) ? '<span class="kecil" style="opacity:.7">Tutup</span>' : '<i class="mb"></i>'.repeat(Math.min(p.n, 8)))}</div>
    <div class="meld-row">${p.melds.map((m, idx) => gruppHTML(m, idx, i, selectedCard, myMelds)).join('')}</div>
    ${p.melds.length ? `<button type="button" class="btn-mini" data-inspek-seat="${i}" title="Lihat jelas kartu turun ${esc(p.name)}">🔍 Lihat Turun</button>` : ''}`;
}

const _lastHtml = new WeakMap();
function setHtmlIfChanged(el, html) {
  if (!el) return false;
  if (_lastHtml.get(el) === html) return false;
  _lastHtml.set(el, html);
  el.innerHTML = html;
  return true;
}

function render() {
  const { cw, hcw, mw, vw, vh } = syncViewportScale();
  const ch = cw * 1.42;

  const P = S.players, me = S.me, play = S.phase === 'play', lobby = S.phase === 'lobby';
  const mine = play && S.turn === me;
  const isOverflow = mine && S.step === 'overflow';
  const mp = P[me];
  const myMelds = mp ? mp.melds : [];
  const selectedSingleCard = (mine && S.step === 'act' && sel.size === 1) ? S.hand.find(c => c.id === [...sel][0]) : null;

  $('log').textContent = S.code ? `Meja ${S.code} • Ronde ${S.round || 0} — ${S.log}` : S.log;
  setHtmlIfChanged($('skor'), P.map((p, i) => `<span class="chip ${play && S.turn===i ? 'giliran' : ''}"><i class="dot" style="background:${PAL[i]}"></i><b>P${i + 1}</b> ${esc(p.name)} <b>${p.score}</b></span>`).join(''));

  for (let i = 0; i < 4; i++) {
    const rel = (i - me + 4) % 4; if (!rel) continue;
    const el = $('seat' + rel);
    const isTurn = play && S.turn === i;
    setHtmlIfChanged(el, kursi(P[i], i, isTurn, selectedSingleCard, myMelds));
    el.classList.toggle('giliran', isTurn);
  }
  $('saya').classList.toggle('giliran', mine);
  const myTurnBadge = mine ? '<span class="giliran-tag">GILIRANMU</span>' : '';
  const myCekihUI = mp && mp.cekih ? '<span class="badge">CEKIH!</span><span class="tutupan-slot" title="Kartu Tutupan"></span>' : '';
  const handSortedTmp = urutan(S.hand);
  const estTmp = hitungEstimasiTangan(handSortedTmp, myMelds);
  const deadPenTmp = (mp && mp.deadPenalty) || 0;
  const estValTmp = estTmp.netScore - deadPenTmp;
  const seriPill = play && mp ? `<span class="status-pill ${estTmp.hasSeri ? 'ok' : 'warn'}">${estTmp.hasSeri ? 'Seri ✓' : 'Belum Seri'} • ${estValTmp >= 0 ? '+' + estValTmp : estValTmp}</span>` : '';
  const clearSelBtn = sel.size > 0 ? `<button type="button" class="btn-mini" id="bBatalPilih" title="Batalkan pilihan kartu">Batal (${sel.size})</button>` : '';
  $('sayaInfo').innerHTML = mp ? `${myTurnBadge}<div class="avatar ${speakingPeers.has(me) ? 'speaking' : ''}" style="background:${PAL[me]}">${esc([...mp.name][0] || '?')}</div>
    <div><div class="nama">P${me + 1} • ${esc(mp.name)} (kamu) • ${mp.score} poin${mp.deadPenalty ? ` • mati -${mp.deadPenalty}` : ''}</div></div>${seriPill}${clearSelBtn}${myCekihUI}`
    : '<div class="avatar kosong">+</div><div class="nama">Kamu</div>';
  const bBatal = $('bBatalPilih');
  if (bBatal) bBatal.onclick = () => { sel.clear(); bunyi('klik'); render(); };
  setHtmlIfChanged($('melds'), mp ? mp.melds.map((m, i) => gruppHTML(m, i, me, selectedSingleCard, myMelds)).join('') : '');

  const handSorted = urutan(S.hand);
  const { tags: grupTags, gaps, nearIdx, hasSeri, netScore } = hitungEstimasiTangan(handSorted, myMelds);
  const mid = (handSorted.length - 1) / 2;

  const cekihCandSet = new Set((mine && S.step === 'act' && S.cekihInfo && Array.isArray(S.cekihInfo.cekihDiscardIds)) ? S.cekihInfo.cekihDiscardIds : []);
  const cekihInDiscardSet = new Set((S.cekihInfo && Array.isArray(S.cekihInfo.inDiscard)) ? S.cekihInfo.inDiscard.map(x => x.id) : []);

  const tanganEl = $('tangan');
  const rawTanganW = tanganEl.clientWidth || ($('saya').clientWidth ? $('saya').clientWidth - 14 : 0) || (vw - 34);
  const rotMargin = vw <= 640 ? 28 : 24;
  const handBoxW = Math.max(180, rawTanganW - rotMargin);
  const gapPx = vw < 520 ? 5 : 10;
  const gapCount = isOverflow ? 0 : gaps.size;

  let actualHcw = hcw;
  const nHand = handSorted.length;
  if (nHand > 1) {
    // Jika kartu banyak sehingga step terlalu sempit, kecilkan hcw secara dinamis agar tetap muat rapi
    const minComfortStep = vw <= 640 ? 24 : 26;
    const maxCardForAll = Math.floor((handBoxW - gapCount * gapPx - (nHand - 1) * minComfortStep));
    if (maxCardForAll < actualHcw) {
      actualHcw = Math.max(38, maxCardForAll);
    }
  }
  setCssVarIfChanged('--hcw', actualHcw.toFixed(1) + 'px');

  let overlapPx = -(actualHcw * 0.28);
  if (nHand > 1) {
    const defaultStep = actualHcw * 0.72;
    const defaultNeeded = actualHcw + (nHand - 1) * defaultStep + gapCount * gapPx;
    if (defaultNeeded > handBoxW) {
      const fitStep = Math.max(14, (handBoxW - actualHcw - gapCount * gapPx) / (nHand - 1));
      overlapPx = fitStep - actualHcw;
    }
  }
  tanganEl.style.setProperty('--overlap', overlapPx.toFixed(1) + 'px');
  tanganEl.style.setProperty('--gap', gapPx + 'px');

  const maxSpreadDeg = vw <= 640 ? 8 : 24;
  const rotStep = handSorted.length > 1
    ? Math.min(vw < 520 ? 2.8 : 3.6, maxSpreadDeg / (handSorted.length - 1))
    : 0;
  const maxArcPx = vw <= 640 ? 4 : (vh < 560 ? 6 : 13);
  const normMid = Math.max(1, mid);

  tanganEl.innerHTML = handSorted.map((c, i) => {
    const offset = i - mid;
    const rot = (offset * rotStep).toFixed(2);
    const arc = (Math.pow(offset / normMid, 2) * maxArcPx).toFixed(1);
    let gCls = (!isOverflow && grupTags[i] >= 0) ? `grup-${grupTags[i]} ` : '';
    if (!isOverflow && grupTags[i] === -1 && nearIdx.has(i)) gCls += 'grup-tunggu ';
    if (!isOverflow && cekihCandSet.has(c.id)) gCls += 'cekih-buang-kandidat ';
    const flyCls = (hideAllHandsForDeal || hiddenHandIds.has(c.id)) ? 'sedang-terbang ' : '';
    return face(c, flyCls + gCls + (sel.has(c.id) ? 'pilih ' : '') + (!isOverflow && gaps.has(i) ? 'gap' : ''), `${isOverflow ? '' : 'draggable="true" '}style="--rot:${rot}deg;--arc:${arc}px;z-index:${i + 1}"`);
  }).join('');

  const purpleSet = new Set(S.purpleIds || []);

  if (lobby) {
    const readyCount = P.filter(pl => pl.ready).length;
    const amReady = !!(mp && mp.ready);
    const seatPills = [0, 1, 2, 3].map((idx) => {
      const pl = P[idx];
      if (!pl) return `<span class="seat-pill">Kursi ${idx + 1} kosong</span>`;
      return pl.ready
        ? `<span class="seat-pill ok">✓ P${idx + 1} ${esc(pl.name)} (Siap)</span>`
        : `<span class="seat-pill" style="border-color:rgba(222,176,86,.5);color:var(--emas)">⏳ P${idx + 1} ${esc(pl.name)}</span>`;
    }).join('');
    $('pusat').innerHTML = `<div class="lobby-placard">
      <div class="kecil">Kode Meja Online</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">
        <div class="kode">${esc(S.code || '-')}</div>
        <button type="button" class="btn-mini" id="bSalinKode">Salin Kode</button> <button type="button" class="btn-mini emas" id="bSalinLink">Salin Link Undangan</button>
      </div>
      <div class="seat-pills">${seatPills}</div>
      <div class="placard-settings">
        <span>🎯 Target: ${S.isHost
          ? `<select id="hostTarget"><option value="350" ${S.targetScore===350?'selected':''}>350</option><option value="400" ${(S.targetScore||400)===400?'selected':''}>400</option><option value="450" ${S.targetScore===450?'selected':''}>450</option></select>`
          : `<b>${S.targetScore || 400}</b>`} poin</span>
        <span>•</span>
        <span>⏱ Timer: ${S.isHost
          ? `<select id="hostTimer"><option value="15" ${S.turnMs===15000?'selected':''}>15 dtk</option><option value="30" ${(S.turnMs||30000)===30000?'selected':''}>30 dtk</option><option value="45" ${S.turnMs===45000?'selected':''}>45 dtk</option></select>`
          : `<b>${(S.turnMs || 30000) / 1000} dtk</b>`}</span>
      </div>
      <div class="kecil">${P.length}/4 pemain di meja • ${readyCount}/4 sudah Siap</div>
      ${P.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
        <button type="button" class="btn ${amReady ? 'emas' : 'utama'}" id="bSiapLobby">${amReady ? '✓ Sudah Siap (Klik untuk Batal)' : '✓ Konfirmasi Siap'}</button>
        ${P.length < 4 ? '<button type="button" class="btn" id="bIsi">Isi Kursi Kosong dgn Bot</button>' : ''}
      </div>` : ''}
    </div>`;
  } else {
    const L = S.discard.length, idx = depth ? L - depth : L;
    const pusatEl = $('pusat');
    const pusatW = pusatEl.clientWidth || (vw <= 640 ? vw - 24 : vw * 0.62);
    const pusatH = pusatEl.clientHeight || (vh * 0.36);
    const W = Math.max(150, pusatW - 20);

    // Selalu tampilkan maksimal 7 kartu aktif di .ular agar ukuran kartu 100% konsisten dari awal hingga akhir ronde;
    // kartu buangan yang lebih lama otomatis masuk ke bar Riwayat di atasnya.
    const splitHistory = L > 7;
    const activeStart = splitHistory ? L - 7 : 0;
    const historyCards = splitHistory ? S.discard.slice(0, activeStart) : [];
    const displayCards = S.discard.slice(activeStart);
    const D = displayCards.length;

    const historyHTML = historyCards.length
      ? `<div class="ular-history-bar" title="Riwayat buangan lama (klik untuk lihat semua)">
          <span class="ular-history-label">Riwayat (${historyCards.length}):</span>
          <div class="ular-history-cards">
            ${historyCards.map((c, hi) => {
              const d = L - hi;
              const isPurple = purpleSet.has(c.id);
              const isInfo = !isPurple && cekihInDiscardSet.has(c.id);
              const cls = ['lama', hi === 0 ? 'awal' : '', isPurple ? 'ungu-cekih' : '', isInfo ? 'cekih-buangan-info' : '', selectedPurpleId === c.id ? 'pilih-ungu' : ''].filter(Boolean).join(' ');
              return face(c, cls, `data-d="${d}" data-purple="${isPurple ? '1' : '0'}"`);
            }).join('')}
          </div>
        </div>`
      : '';

    const deckH = (document.querySelector('#pusat .deckrow')?.offsetHeight || (vw <= 640 ? 58 : 72));
    const headH = 24;
    const histH = historyCards.length ? (mw * 0.92 * 1.42 + 14) : 0;
    const availH = Math.max(64, pusatH - deckH - headH - histH - 22);

    // Ukuran kartu buangan konsisten (berdasarkan ruang meja, bukan berubah-ubah tiap 1 kartu masuk)
    const maxDwByHeight = Math.floor((availH - 12) / 1.42);
    const maxDwByWidth = Math.floor((W - 6 * 18) / 1.1);
    const targetDw = vw <= 640 ? Math.min(54, maxDwByHeight) : Math.min(cw * 0.92, maxDwByHeight);
    const dw = Math.max(34, Math.min(targetDw, maxDwByWidth > 34 ? targetDw : 48));
    setCssVarIfChanged('--dw', dw.toFixed(1) + 'px');

    let dOverlap = 4;
    if (D > 1) {
      const naturalW = D * dw + (D - 1) * 4;
      if (naturalW > W) {
        const step = Math.max(18, (W - dw) / (D - 1));
        dOverlap = step - dw;
      }
    }
    const ularStyle = `--d-overlap:${dOverlap.toFixed(1)}px`;

    const ular = displayCards.map((c, j) => {
      const globalIdx = activeStart + j;
      const d = L - globalIdx;
      const isPurple = purpleSet.has(c.id);
      const isInfo = !isPurple && cekihInDiscardSet.has(c.id);
      const cls = [
        depth && globalIdx >= idx ? 'ambil' : '',
        globalIdx === L - 1 ? 'baru' : '',
        globalIdx === 0 ? 'awal' : '',
        d > 7 ? 'lama' : '',
        isPurple ? 'ungu-cekih' : '',
        isInfo ? 'cekih-buangan-info' : '',
        selectedPurpleId === c.id ? 'pilih-ungu' : ''
      ].filter(Boolean).join(' ');
      return face(c, cls, `data-d="${d}" data-purple="${isPurple ? '1' : '0'}" style="z-index:${j + 1}"`);
    }).join('');

    const bisaTarikDeck = mine && S.step === 'draw';
    const deadList = S.deadCards || [];
    const deadCardsHTML = deadList.length
      ? deadList.map((c) => face(c, 'mini', `title="Kartu Mati: ${fmtCard(c)}"`)).join('')
      : '<span class="kartu-mati-kosong">Kosong</span>';
    const deadHTML = `<div class="kartu-mati-box" title="Kartu Mati — tidak dapat digunakan oleh seluruh pemain">
      <div class="kartu-mati-header">Kartu Mati <span>${deadList.length}</span></div>
      <div class="kartu-mati-row ${deadList.length > 4 ? 'padat' : ''}">${deadCardsHTML}</div>
    </div>`;
    $('pusat').innerHTML = `<div class="deckrow">
        <div class="tumpuk ${bisaTarikDeck ? 'bisa-tarik' : ''}" title="${bisaTarikDeck ? 'Klik untuk ambil kartu dari Deck' : 'Tumpukan Deck'}"><i class="mb"></i><i class="mb"></i><i class="mb"></i><b>DECK • ${S.deck}</b></div>
        ${deadHTML}
      </div>
      <div class="ular-wrap">
        <div class="ular-head">
          <span style="display:flex;align-items:center;gap:6px"><span class="kecil">Buangan (${L} • 7 aktif)</span>${L ? `<button type="button" class="btn-mini" id="bLihatBuangan" title="Lihat semua kartu buangan secara jelas">🔍 Lihat</button>` : ''}</span>
          ${depth ? `<span style="display:flex;align-items:center;gap:6px"><span class="kecil" style="color:var(--emas);font-weight:bold">Dipilih: ${depth}</span>${mine && S.step === 'draw' ? `<button type="button" class="btn-mini emas" id="bAmbilCepat">Ambil (${depth})</button>` : ''}</span>` : ''}
        </div>
        ${historyHTML}
        <div class="ular" style="${ularStyle}">${ular || '<span class="kecil">Buangan masih kosong</span>'}</div>
      </div>`;
  }

  const draw = mine && S.step === 'draw', act = mine && S.step === 'act';
  if (ambilModalState && !draw) tutupModalAmbil();

  const onlyJokersLeft = act && S.hand.length > 0 && S.hand.every((c) => c.rank === 0);
  const sp = S.siap || {};
  $('bUrut').disabled = isOverflow;
  $('bDeck').disabled = !draw;
  $('bBuang').disabled = !(draw && S.discard.length > 0);
  $('bBuang').textContent = depth ? `Buangan (${depth})` : 'Buangan';
  $('bTurun').disabled = !(draw || act);
  $('bDiscard').disabled = !(act || isOverflow);
  $('bDiscard').textContent = isOverflow ? 'Buang Kelebihan' : (onlyJokersLeft ? 'Lewati (Joker)' : 'Buang');
  $('bToom').disabled = !((act && sp.toom) || (mp && mp.cekih && purpleSet.size > 0));
  $('bCekih').disabled = !(act && mp && !mp.cekih && sp.cekih && !isOverflow);

  $('bTurun').classList.toggle('siap', !!(act && S.hand.length > 7));
  $('bToom').classList.toggle('siap', !!(sp.toom || purpleSet.size > 0));
  $('bCekih').classList.toggle('siap', !!(act && mp && !mp.cekih && sp.cekih && !isOverflow));
  updateMicButtonUI();

  if (isOverflow) {
    $('petunjuk').textContent = `Kartu > 7 (${S.hand.length} kartu)! Pilih 1 kartu tertutup lalu klik "Buang Kelebihan" ke Kartu Mati (sisa ${S.hand.length - 7}).`;
  } else if (onlyJokersLeft) {
    $('petunjuk').textContent = 'Hanya tersisa Joker di tangan. Klik "Lewati (Joker)" untuk mengakhiri giliran.';
  } else if (act && S.hand.length > 7) {
    $('petunjuk').textContent = `Kartu di tangan ${S.hand.length} (> 7)! Turunkan kombinasi dulu (Turun) sebelum Buang agar tidak kena denda.`;
  } else {
    const seriStatus = hasSeri ? 'Seri OK' : 'Belum Seri';
    const deadPen = (mp && mp.deadPenalty) || 0;
    const estNet = netScore - deadPen;
    const estStr = play && S.hand.length ? ` | Estimasi: ${estNet >= 0 ? '+' + estNet : estNet} (${seriStatus}${deadPen ? `, Kartu Mati -${deadPen}` : ''})` : '';
    const purpleHint = purpleSet.size > 0 ? ' [CEKIH! Klik kartu UNGU lalu TUTUP!]' : '';

    let cekihSyncHint = '';
    if (S.cekihInfo && (mp?.cekih || (act && sp.cekih))) {
      const inD = S.cekihInfo.inDiscard || [];
      const alv = S.cekihInfo.aliveIds || [];
      if (inD.length > 0) {
        const dStr = inD.slice(0, 3).map(x => `${fmtCard(x.id)}(#${x.pos})`).join(', ');
        cekihSyncHint = ` | Info CEKIH: ${dStr} di buangan` + (alv.length ? `, sisa tersedia: ${alv.slice(0, 4).map(fmtCard).join(', ')}` : ' (tunggu Joker!)');
      } else if (alv.length > 0 && mp?.cekih) {
        cekihSyncHint = ` | Tunggu CEKIH: ${alv.slice(0, 5).map(fmtCard).join(', ')}`;
      }
    }

    $('petunjuk').textContent = (S.lock ? 'Penalti: belum bisa CEKIH/menutup di giliran ini.'
      : (sp.tersusun ? `Tersusun ${sp.tersusun}/8 kartu.${sp.toom ? ' Siap TUTUP!' : ''}${sp.cekih ? ' Klik kartu bertanda CEKIH lalu tekan CEKIH!' : ''}` : '')) + purpleHint + cekihSyncHint + estStr;
  }
}

function syncSelectionUI() {
  // Update hand card highlight without rebuilding DOM/SVGs
  document.querySelectorAll('#tangan .card').forEach(el => {
    el.classList.toggle('pilih', sel.has(el.dataset.id));
  });
  // Update discard highlight without rebuilding DOM/SVGs
  const L = (S.discard || []).length;
  const cutoff = depth ? L - depth : L;
  document.querySelectorAll('#pusat .ular .card').forEach(el => {
    const d = +el.dataset.d;
    const globalIdx = d ? L - d : -1;
    el.classList.toggle('ambil', !!(depth && globalIdx >= cutoff));
    el.classList.toggle('pilih-ungu', selectedPurpleId === el.dataset.id);
  });
  document.querySelectorAll('#pusat .ular-history-cards .card').forEach(el => {
    el.classList.toggle('pilih-ungu', selectedPurpleId === el.dataset.id);
  });
  // Update meld extend highlights when 1 card is selected
  const mp = (S.players || [])[S.me];
  const myMelds = mp ? mp.melds : [];
  const mine = S.phase === 'play' && S.turn === S.me;
  const selectedSingleCard = (mine && S.step === 'act' && sel.size === 1) ? S.hand.find(c => c.id === [...sel][0]) : null;
  document.querySelectorAll('#felt .grup[data-owner][data-meld]').forEach(gEl => {
    const oIdx = +gEl.dataset.owner, mIdx = +gEl.dataset.meld;
    const mCards = S.players[oIdx] && S.players[oIdx].melds && S.players[oIdx].melds[mIdx];
    gEl.classList.toggle('bisa-sambung', !!(selectedSingleCard && mCards && cekBisaSambungMeja(mCards, selectedSingleCard, myMelds)));
  });
  // Update Buangan button count & Batal Pilih pill
  const bBuang = $('bBuang');
  if (bBuang) bBuang.textContent = depth ? `Buangan (${depth})` : 'Buangan';
  const bBatal = $('bBatalPilih');
  if (bBatal) {
    bBatal.textContent = `Batal (${sel.size})`;
    bBatal.style.display = sel.size > 0 ? '' : 'none';
  } else if (sel.size > 0) {
    render();
  }
}

function tarikDariDeck() {
  if (S.phase !== 'play' || S.turn !== S.me || S.step !== 'draw') return;
  const tumpukEl = document.querySelector('#pusat .tumpuk');
  if (tumpukEl) tumpukEl.classList.add('menarik');
  bunyi('klik');
  kirim({ t:'draw' });
}

// ---------- Interaksi Tangan & Drag ----------
$('tangan').addEventListener('click', (e) => {
  const b = e.target.closest('.card'); if (!b) return;
  if (S.step === 'overflow') {
    const id = b.dataset.id;
    const wasSelected = sel.has(id);
    sel.clear();
    if (!wasSelected) sel.add(id);
  } else {
    sel.has(b.dataset.id) ? sel.delete(b.dataset.id) : sel.add(b.dataset.id);
  }
  bunyi('klik');
  syncSelectionUI();
});

$('tangan').addEventListener('keydown', (e) => {
  if (S.step === 'overflow') return;
  const b = e.target.closest('.card'); if (!b) return;
  const id = b.dataset.id;
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    sel.has(id) ? sel.delete(id) : sel.add(id);
    bunyi('klik');
    render();
    const nextEl = document.querySelector(`#tangan .card[data-id="${id}"]`);
    if (nextEl) nextEl.focus();
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const idx = manualOrder.indexOf(id);
    if (idx === -1) return;
    const swapIdx = e.key === 'ArrowLeft' ? idx - 1 : idx + 1;
    if (swapIdx >= 0 && swapIdx < manualOrder.length) {
      [manualOrder[idx], manualOrder[swapIdx]] = [manualOrder[swapIdx], manualOrder[idx]];
      bunyi('klik');
      render();
      const movedEl = document.querySelector(`#tangan .card[data-id="${id}"]`);
      if (movedEl) movedEl.focus();
    }
  }
});

function clearDropZones() {
  document.querySelectorAll('.drop-zone-aktif').forEach(el => el.classList.remove('drop-zone-aktif'));
  const g = $('dragGhost');
  if (g) { g.style.display = 'none'; g.innerHTML = ''; }
}

function sambungKartuById(cardId, ownerIdx, meldIdx, srcPt = null) {
  if (S.phase !== 'play' || S.turn !== S.me) return;
  if (S.step === 'overflow') return pesan('Buang dulu kartu kelebihan yang tertutup.');
  if (S.step !== 'act') return pesan('Tarik kartu terlebih dahulu sebelum menyambung.');
  const { cw, ch } = getCardMetrics();
  if (!srcPt) {
    const srcEl = document.querySelector(`#tangan .card[data-id="${cardId}"]`);
    srcPt = pusatRect(srcEl || $('tangan'), cw, ch);
  }
  myPendingMelds = [srcPt];
  pendingClearSel = true;
  kirim({ t:'extend', owner: ownerIdx, meld: meldIdx, id: cardId });
}

function buangKartuById(chosenId, srcPt = null) {
  if (S.phase !== 'play' || S.turn !== S.me) return;
  if (S.step !== 'act') return pesan('Tarik kartu dulu sebelum membuang.');
  const chosenCard = S.hand.find(c => c.id === chosenId);
  if (!chosenCard) return;
  if (chosenCard.rank === 0) return pesan('Kartu Joker tidak dapat dibuang ke tumpukan buangan!');

  const { cw, ch } = getCardMetrics();
  if (!srcPt) {
    const srcEl = document.querySelector(`#tangan .card[data-id="${chosenId}"]`);
    srcPt = pusatRect(srcEl || $('tangan'), cw, ch);
  }
  const execDiscard = () => {
    myPendingDiscard = { cardId: chosenId, pt: srcPt, isOverflow: false };
    pendingClearSel = true;
    kirim({ t:'discard', id: chosenId });
  };

  if (S.hand.length - 1 > 7) {
    const sisaTangan = S.hand.filter(c => c.id !== chosenId);
    const { tags } = hitungEstimasiTangan(urutan(sisaTangan), (S.players[S.me] || {}).melds || []);
    if (tags.some(t => t >= 0)) {
      return bukaModalKonfirm(
        `Setelah membuang kartu ini, kartu di tanganmu masih ${sisaTangan.length} (> 7) dan akan dikocok tertutup untuk dibuang ke Kartu Mati (kena denda), padahal masih ada kombinasi di tangan yang bisa diturunkan.`,
        execDiscard
      );
    }
  }
  execDiscard();
}

// Desktop HTML5 Drag-to-Discard & Drag-to-Extend on #felt
$('felt').addEventListener('dragover', (e) => {
  if (!dragId || S.phase !== 'play' || S.turn !== S.me || S.step !== 'act') return;
  const grupEl = e.target.closest('.grup[data-owner][data-meld]');
  if (grupEl) {
    const ownerIdx = +grupEl.dataset.owner, meldIdx = +grupEl.dataset.meld;
    const mCards = S.players[ownerIdx] && S.players[ownerIdx].melds && S.players[ownerIdx].melds[meldIdx];
    const draggedCard = S.hand.find(c => c.id === dragId);
    const myMelds = (S.players[S.me] || {}).melds || [];
    if (draggedCard && mCards && cekBisaSambungMeja(mCards, draggedCard, myMelds)) {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      clearDropZones();
      grupEl.classList.add('drop-zone-aktif');
      return;
    }
  }
  const ularWrap = e.target.closest('.ular-wrap');
  if (ularWrap) {
    const draggedCard = S.hand.find(c => c.id === dragId);
    if (draggedCard && draggedCard.rank !== 0) {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      clearDropZones();
      ularWrap.classList.add('drop-zone-aktif');
      return;
    }
  }
});

$('felt').addEventListener('dragleave', (e) => {
  const zone = e.target.closest('.ular-wrap, .grup');
  if (zone && !zone.contains(e.relatedTarget)) {
    zone.classList.remove('drop-zone-aktif');
  }
});

$('felt').addEventListener('drop', (e) => {
  if (!dragId || S.phase !== 'play' || S.turn !== S.me || S.step !== 'act') return;
  const grupEl = e.target.closest('.grup[data-owner][data-meld]');
  if (grupEl) {
    const ownerIdx = +grupEl.dataset.owner, meldIdx = +grupEl.dataset.meld;
    const mCards = S.players[ownerIdx] && S.players[ownerIdx].melds && S.players[ownerIdx].melds[meldIdx];
    const draggedCard = S.hand.find(c => c.id === dragId);
    const myMelds = (S.players[S.me] || {}).melds || [];
    if (draggedCard && mCards && cekBisaSambungMeja(mCards, draggedCard, myMelds)) {
      e.preventDefault();
      const idToExt = dragId;
      dragId = null; dropPlan = null;
      clearDropZones();
      sambungKartuById(idToExt, ownerIdx, meldIdx);
      return;
    }
  }
  const ularWrap = e.target.closest('.ular-wrap');
  if (ularWrap) {
    e.preventDefault();
    const idToDisc = dragId;
    dragId = null; dropPlan = null;
    clearDropZones();
    buangKartuById(idToDisc);
  }
});

$('tangan').addEventListener('dragstart', (e) => {
  if (S.step === 'overflow') return;
  const b = e.target.closest('.card'); if (!b) return;
  dragId = b.dataset.id;
  dropPlan = null;
  b.classList.add('dragging');
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', dragId); } catch {}
  }
});

function updateDropPreview(clientX) {
  const cardEls = [...document.querySelectorAll('#tangan .card')];
  cardEls.forEach(el => el.classList.remove('drop-before', 'drop-after'));
  if (!cardEls.length) return;

  let insertBeforeIdx = cardEls.length;
  for (let i = 0; i < cardEls.length; i++) {
    const r = cardEls[i].getBoundingClientRect();
    const midX = r.left + r.width / 2;
    if (clientX < midX) { insertBeforeIdx = i; break; }
  }

  dropPlan = { insertBeforeIdx };
  if (insertBeforeIdx < cardEls.length) {
    if (cardEls[insertBeforeIdx].dataset.id !== dragId) cardEls[insertBeforeIdx].classList.add('drop-before');
  } else {
    const lastEl = cardEls[cardEls.length - 1];
    if (lastEl && lastEl.dataset.id !== dragId) lastEl.classList.add('drop-after');
  }
}

function commitDropPlan() {
  const from = manualOrder.indexOf(dragId);
  if (from > -1 && dropPlan) {
    let to = dropPlan.insertBeforeIdx;
    if (from < to) to--;
    to = Math.max(0, Math.min(manualOrder.length - 1, to));
    if (from !== to) {
      manualOrder.splice(from, 1);
      manualOrder.splice(to, 0, dragId);
      bunyi('klik');
    }
  }
  dragId = null;
  dropPlan = null;
  render();
}

$('tangan').addEventListener('dragover', (e) => {
  if (S.step === 'overflow' || !dragId) return;
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
  updateDropPreview(e.clientX);
});
$('tangan').addEventListener('drop', (e) => {
  if (S.step === 'overflow' || !dragId) return;
  e.preventDefault();
  commitDropPlan();
});
$('tangan').addEventListener('dragend', () => { dragId = null; dropPlan = null; clearDropZones(); render(); });

let touchStartX = 0, touchStartY = 0, isTouchDragging = false, touchDropTarget = null;
$('tangan').addEventListener('touchstart', (e) => {
  if (S.step === 'overflow' || e.touches.length !== 1) return;
  const b = e.target.closest('.card'); if (!b) return;
  dragId = b.dataset.id;
  dropPlan = null;
  touchDropTarget = null;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  isTouchDragging = false;
}, { passive: true });

$('tangan').addEventListener('touchmove', (e) => {
  if (!dragId || e.touches.length !== 1) return;
  const t = e.touches[0];
  if (!isTouchDragging && Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY) > 10) {
    isTouchDragging = true;
    const activeEl = document.querySelector(`#tangan .card[data-id="${dragId}"]`);
    if (activeEl) activeEl.classList.add('dragging');
  }
  if (!isTouchDragging) return;
  e.preventDefault();

  const tanganRect = $('tangan').getBoundingClientRect();
  const canAct = S.phase === 'play' && S.turn === S.me && S.step === 'act';
  if (canAct && t.clientY < tanganRect.top - 8) {
    document.querySelectorAll('#tangan .card').forEach(el => el.classList.remove('drop-before', 'drop-after'));
    dropPlan = null;
    clearDropZones();

    const ghost = $('dragGhost');
    const cardObj = S.hand.find(c => c.id === dragId);
    if (ghost && cardObj) {
      if (!ghost.innerHTML) ghost.innerHTML = art(cardObj);
      const gw = ghost.offsetWidth || 54, gh = ghost.offsetHeight || 76;
      ghost.style.display = 'block';
      ghost.style.transform = `translate3d(${(t.clientX - gw / 2).toFixed(1)}px, ${(t.clientY - gh * 0.7).toFixed(1)}px, 0) scale(1.06)`;
    }

    touchDropTarget = null;
    const els = document.elementsFromPoint ? document.elementsFromPoint(t.clientX, t.clientY) : [document.elementFromPoint(t.clientX, t.clientY)].filter(Boolean);
    for (const el of els) {
      const grupEl = el.closest && el.closest('.grup[data-owner][data-meld]');
      if (grupEl) {
        const ownerIdx = +grupEl.dataset.owner, meldIdx = +grupEl.dataset.meld;
        const mCards = S.players[ownerIdx] && S.players[ownerIdx].melds && S.players[ownerIdx].melds[meldIdx];
        const myMelds = (S.players[S.me] || {}).melds || [];
        if (cardObj && mCards && cekBisaSambungMeja(mCards, cardObj, myMelds)) {
          grupEl.classList.add('drop-zone-aktif');
          touchDropTarget = { type: 'extend', owner: ownerIdx, meld: meldIdx, x: t.clientX, y: t.clientY };
          return;
        }
      }
      const ularWrap = el.closest && el.closest('.ular-wrap');
      if (ularWrap && cardObj && cardObj.rank !== 0) {
        ularWrap.classList.add('drop-zone-aktif');
        touchDropTarget = { type: 'discard', x: t.clientX, y: t.clientY };
        return;
      }
    }
  } else {
    clearDropZones();
    touchDropTarget = null;
    updateDropPreview(t.clientX);
  }
}, { passive: false });

$('tangan').addEventListener('touchend', () => {
  if (!dragId) return;
  const target = touchDropTarget;
  const draggedId = dragId;
  touchDropTarget = null;
  clearDropZones();

  if (isTouchDragging && target) {
    const ghostPt = { x: target.x - 24, y: target.y - 40 };
    dragId = null; dropPlan = null; isTouchDragging = false;
    render();
    if (target.type === 'discard') buangKartuById(draggedId, ghostPt);
    else if (target.type === 'extend') sambungKartuById(draggedId, target.owner, target.meld, ghostPt);
    return;
  }

  if (isTouchDragging) commitDropPlan();
  else { dragId = null; dropPlan = null; }
  isTouchDragging = false;
});

$('pusat').addEventListener('change', (e) => {
  if (e.target.id === 'hostTarget' || e.target.id === 'hostTimer') {
    const tVal = +($('hostTarget')?.value || S.targetScore || 400);
    const sVal = +($('hostTimer')?.value || ((S.turnMs || 30000) / 1000));
    bunyi('klik');
    kirim({ t: 'room_settings', targetScore: tVal, turnSec: sVal });
  }
});
$('pusat').addEventListener('click', (e) => {
  if (e.target.closest('#bSalinKode')) {
    bunyi('klik');
    if (navigator.clipboard && S.code) {
      navigator.clipboard.writeText(S.code).then(() => pesan(`Kode meja ${S.code} disalin!`)).catch(() => {});
    }
    return;
  }
  if (e.target.closest('#bSalinLink')) {
    bunyi('klik');
    if (navigator.clipboard && S.code) {
      const inviteUrl = `${location.origin}${location.pathname}?room=${encodeURIComponent(S.code)}`;
      navigator.clipboard.writeText(inviteUrl).then(() => pesan(`Link undangan meja ${S.code} disalin!`, true)).catch(() => {});
    }
    return;
  }
  if (e.target.closest('#bAmbilCepat')) {
    if (depth) bukaModalAmbil(depth, ids());
    return;
  }
  if (e.target.closest('.kartu-mati-box')) {
    bunyi('klik');
    return bukaInspekKartuMati();
  }
  if (e.target.closest('#bLihatBuangan') || e.target.closest('.ular-history-bar')) {
    if (!e.target.closest('.ungu-cekih')) {
      bunyi('klik');
      return bukaInspekBuangan();
    }
  }
  if (e.target.closest('#bSiapLobby')) { bunyi('klik'); return kirim({ t:'ready' }); }
  if (e.target.closest('#bIsi')) { bunyi('klik'); return kirim({ t:'fill' }); }
  if (e.target.closest('.tumpuk')) { tarikDariDeck(); return; }
  const b = e.target.closest('.card'); if (!b || b.closest('.kartu-mati-box')) return;

  if (b.dataset.purple === '1') {
    selectedPurpleId = selectedPurpleId === b.dataset.id ? null : b.dataset.id;
    bunyi('klik');
    syncSelectionUI();
    if (selectedPurpleId) pesan('Kartu ungu dipilih! Klik tombol TUTUP untuk menyelesaikan game.');
    return;
  }

  const d = +b.dataset.d; if (!d) return;
  if (d > 7) return pesan('Hanya 7 kartu buangan terakhir yang bisa diambil.');
  const hadDepth = depth > 0;
  depth = depth === d ? 0 : d;
  bunyi('klik');
  if (hadDepth !== (depth > 0)) render();
  else syncSelectionUI();
});

$('felt').addEventListener('click', (e) => {
  const muteBtn = e.target.closest('[data-mute-peer]');
  if (muteBtn) {
    const pIdx = +muteBtn.dataset.mutePeer;
    if (mutedPeers.has(pIdx)) mutedPeers.delete(pIdx);
    else mutedPeers.add(pIdx);
    const entry = rtcPeers.get(pIdx);
    if (entry && entry.audioEl) entry.audioEl.muted = mutedPeers.has(pIdx);
    bunyi('klik');
    render();
    return;
  }
  const insBtn = e.target.closest('[data-inspek-seat]');
  if (insBtn) {
    bunyi('klik');
    return bukaInspekPemain(+insBtn.dataset.inspekSeat);
  }
  const g = e.target.closest('[data-meld]'); if (!g) return;
  if (sel.size === 0) {
    bunyi('klik');
    return bukaInspekPemain(+g.dataset.owner);
  }
  if (sel.size !== 1) return pesan('Pilih tepat 1 kartu dari tangan untuk menyambung.');
  sambungKartuById([...sel][0], +g.dataset.owner, +g.dataset.meld);
});

// ---------- Modal Ambil Buangan (termasuk Opsi Ambil & Tutup!) ----------
const ids = () => [...sel];
let ambilModalState = null;

function tutupModalAmbil() {
  ambilModalState = null;
  const modal = $('ambilModal');
  modal.classList.remove('buka');
  modal.innerHTML = '';
}

function eksekusiAmbilBuangan(depthVal, handIds, discardIds, closeAfter = false) {
  tutupModalAmbil();
  kirim({ t:'take', depth:depthVal, ids:handIds, discardIds, closeAfter });
  sel.clear();
  depth = 0;
}

function cekBisaTutupSetelahAmbil(sisaKartu, tableMelds, newMeldIsSeri) {
  if (!sisaKartu.length || sisaKartu.length > 8) return null;
  const hasSeriTotal = newMeldIsSeri || (tableMelds || []).some(m => isSeriLokal(m));
  if (!hasSeriTotal) return null;

  for (const t of sisaKartu) {
    const rem = sisaKartu.filter(c => c !== t);
    if (rem.length === 0) return t;
    const melds = cariMeldSeriPrioritas(rem);
    let mask = 0;
    for (const m of melds) mask |= m.mask;
    if (mask === (1 << rem.length) - 1) return t;
  }
  return null;
}

function cariOpsiAmbilBuangan(depthVal, preferredIds) {
  const previewTaken = S.discard.slice(S.discard.length - depthVal);
  const target = previewTaken[0];
  const aboveDiscard = previewTaken.slice(1);
  const mp = S.players[S.me] || { melds: [] };
  const playerHasSeri = (mp.melds || []).some(m => isSeriLokal(m));
  const handCards = urutan(S.hand);
  const prefSet = new Set(preferredIds);

  const aboveSubsets = [];
  const totalAbove = 1 << aboveDiscard.length;
  for (let mask = 0; mask < totalAbove; mask++) {
    const sub = [];
    let hasJk = false;
    for (let i = 0; i < aboveDiscard.length; i++) {
      if ((mask & (1 << i)) !== 0) {
        if (aboveDiscard[i].rank === 0) { hasJk = true; break; }
        sub.push(aboveDiscard[i]);
      }
    }
    if (!hasJk) aboveSubsets.push(sub);
  }

  const options = [];
  const seen = new Set();

  function kumpulkanDariPool(poolCards) {
    const n = poolCards.length;
    const maxPick = Math.min(8, n);
    function genHand(start, chosen) {
      if (chosen.length >= 2 && chosen.length <= maxPick) {
        if (validHandForDiscardTakeLokal(chosen)) {
          for (const abSub of aboveSubsets) {
            const meld = [target, ...chosen, ...abSub];
            if (cekMeldLokal(meld) && (isSeriLokal(meld) || playerHasSeri)) {
              const hIds = chosen.map(c => c.id);
              const dIds = abSub.map(c => c.id);
              const sig = [...hIds, ...dIds].sort().join('|');
              if (!seen.has(sig)) {
                seen.add(sig);
                const hSet = new Set(hIds);
                const dSet = new Set(dIds);
                const leftover = aboveDiscard.filter(c => !dSet.has(c.id));
                const sisaTangan = [...handCards.filter(c => !hSet.has(c.id)), ...leftover];
                const tutupanCard = cekBisaTutupSetelahAmbil(sisaTangan, mp.melds, isSeriLokal(meld));
                const matchedPref = hIds.filter(id => prefSet.has(id)).length;
                const exactPref = prefSet.size > 0 && matchedPref === prefSet.size && hIds.length === prefSet.size;

                if (tutupanCard) {
                  options.push({
                    meld: sortMeldCardsLokal(meld),
                    isSeri: isSeriLokal(meld),
                    handIds: hIds,
                    discardIds: dIds,
                    leftover,
                    tutupanCard,
                    closeAfter: true,
                    matchedPref,
                    exactPref
                  });
                }
                options.push({
                  meld: sortMeldCardsLokal(meld),
                  isSeri: isSeriLokal(meld),
                  handIds: hIds,
                  discardIds: dIds,
                  leftover,
                  tutupanCard: null,
                  closeAfter: false,
                  matchedPref,
                  exactPref
                });
              }
            }
          }
        }
      }
      if (chosen.length === maxPick) return;
      for (let i = start; i < n; i++) {
        chosen.push(poolCards[i]);
        genHand(i + 1, chosen);
        chosen.pop();
      }
    }
    genHand(0, []);
  }

  if (preferredIds.length > 0) {
    const prefCards = handCards.filter(c => prefSet.has(c.id));
    kumpulkanDariPool(prefCards);
    if (!options.length && handCards.length <= 12) kumpulkanDariPool(handCards);
  } else if (handCards.length <= 12) {
    kumpulkanDariPool(handCards);
  }

  options.sort((a, b) => {
    if (a.closeAfter !== b.closeAfter) return a.closeAfter ? -1 : 1;
    if (a.exactPref !== b.exactPref) return a.exactPref ? -1 : 1;
    if (a.matchedPref !== b.matchedPref) return b.matchedPref - a.matchedPref;
    if (a.isSeri !== b.isSeri) return a.isSeri ? -1 : 1;
    return b.meld.length - a.meld.length;
  });

  return { target, aboveDiscard, options };
}

function renderModalAmbil() {
  if (!ambilModalState) return;
  const { options } = ambilModalState;

  const opsiHTML = options.map((op, idx) => {
    const sisaText = op.closeAfter
      ? `Tutup pakai ${fmtCard(op.tutupanCard)}!`
      : (op.leftover.length ? `+${op.leftover.length} ke tangan (${op.leftover.map(fmtCard).join(', ')})` : 'Semua ikut turun');
    const tagCls = op.closeAfter ? 'tutup' : (op.isSeri ? '' : 'tris');
    const tagTxt = op.closeAfter ? `AMBIL & TUTUP` : `${op.isSeri ? 'SERI' : 'TRIS'} • ${op.meld.length} Kartu`;
    return `<button type="button" class="ambil-opsi ${op.closeAfter ? 'tutup-opsi' : ''}" data-opsi-idx="${idx}">
      <div class="ambil-opsi-top">
        <span class="ambil-tag ${tagCls}">${tagTxt}</span>
        <span class="ambil-sisa-txt">${esc(sisaText)}</span>
      </div>
      <div class="ambil-cards-row">
        ${op.meld.map(c => face(c, 'ambil-card-mini')).join('')}
      </div>
    </button>`;
  }).join('');

  const modal = $('ambilModal');
  modal.innerHTML = `<div class="modal-panel">
    <div class="ambil-head">
      <b>Pilih Kombinasi Turun</b>
      <button type="button" class="pop-tutup" id="bTutupAmbil" aria-label="Tutup">✕</button>
    </div>
    <div class="ambil-opsi-list">${opsiHTML}</div>
  </div>`;
  modal.classList.add('buka');
}

function bukaModalAmbil(depthVal, preferredIds) {
  const { options } = cariOpsiAmbilBuangan(depthVal, preferredIds);
  if (!options.length) {
    const prefCards = S.hand.filter(c => preferredIds.includes(c.id));
    if (prefCards.length > 0 && prefCards.filter(c => c.rank !== 0).length < 2) {
      return pesan('Mengambil kartu buangan minimal harus memakai 2 kartu biasa dari tangan.');
    }
    return pesan('Kartu buangan tersebut tidak membentuk kombinasi sah (Seri/Tris) dengan kartu di tangan.');
  }
  if (options.length === 1 && !options[0].closeAfter) {
    bunyi('turun');
    return eksekusiAmbilBuangan(depthVal, options[0].handIds, options[0].discardIds, false);
  }
  ambilModalState = { depthVal, options };
  bunyi('klik');
  renderModalAmbil();
}

$('ambilModal').addEventListener('click', (e) => {
  if (e.target === $('ambilModal') || e.target.closest('#bTutupAmbil')) {
    bunyi('klik');
    return tutupModalAmbil();
  }
  if (!ambilModalState) return;
  const opsiBtn = e.target.closest('[data-opsi-idx]');
  if (opsiBtn) {
    const op = ambilModalState.options[+opsiBtn.dataset.opsiIdx];
    if (op) {
      bunyi(op.closeAfter ? 'tutup' : 'turun');
      eksekusiAmbilBuangan(ambilModalState.depthVal, op.handIds, op.discardIds, !!op.closeAfter);
    }
  }
});

// ---------- Modal Konfirmasi Non-Blocking ----------
function tutupModalKonfirm() {
  const modal = $('konfirmModal');
  modal.classList.remove('buka');
  modal.innerHTML = '';
}
function bukaModalKonfirm(teks, onYes) {
  const modal = $('konfirmModal');
  modal.innerHTML = `<div class="modal-panel">
    <div class="ambil-head">
      <b>Konfirmasi Pembuangan</b>
      <button type="button" class="pop-tutup" id="bTutupKonfirm" aria-label="Tutup">✕</button>
    </div>
    <p style="margin:0;font-size:.84rem;line-height:1.45;color:rgba(238,240,230,.9)">${esc(teks)}</p>
    <div class="modal-actions">
      <button type="button" class="btn" id="bBatalKonfirm">Batal</button>
      <button type="button" class="btn cekih" id="bYaKonfirm">Tetap Buang</button>
    </div>
  </div>`;
  modal.classList.add('buka');
  $('bTutupKonfirm').onclick = tutupModalKonfirm;
  $('bBatalKonfirm').onclick = tutupModalKonfirm;
  $('bYaKonfirm').onclick = () => { tutupModalKonfirm(); onYes(); };
}

// ---------- Modal Ringkasan Skor Ronde & Juara Match ----------
// ---------- Modal Inspeksi Kartu (Kartu Mati, Buangan, & Turun Lawan) ----------
function tutupModalInspek() {
  const modal = $('inspekModal');
  modal.classList.remove('buka');
  modal.innerHTML = '';
}
function bukaModalInspek(judul, subjudul, bodyHTML) {
  const modal = $('inspekModal');
  modal.innerHTML = `<div class="modal-panel wide">
    <div class="ambil-head">
      <b>${esc(judul)}</b>
      <button type="button" class="pop-tutup" id="bTutupInspek" aria-label="Tutup">✕</button>
    </div>
    ${subjudul ? `<div class="kecil" style="color:rgba(238,240,230,.85)">${subjudul}</div>` : ''}
    <div style="max-height:58dvh;overflow-y:auto;padding:2px">${bodyHTML}</div>
  </div>`;
  modal.classList.add('buka');
  $('bTutupInspek').onclick = () => { bunyi('klik'); tutupModalInspek(); };
}
$('inspekModal').addEventListener('click', (e) => {
  if (e.target === $('inspekModal')) { bunyi('klik'); tutupModalInspek(); }
});

function bukaInspekKartuMati() {
  const list = S.deadCards || [];
  const body = list.length
    ? `<div class="inspek-grid">${list.map((c, idx) => `<div class="inspek-card-wrap">${face(c, 'inspek-card')}<span class="inspek-idx">#${idx + 1}</span></div>`).join('')}</div>`
    : '<p class="kecil" style="text-align:center;padding:12px">Belum ada Kartu Mati di ronde ini.</p>';
  bukaModalInspek(`Kartu Mati (${list.length} kartu)`, 'Kartu ini sudah mati dan tidak dapat digunakan oleh seluruh pemain.', body);
}

function bukaInspekBuangan() {
  const list = S.discard || [];
  const L = list.length;
  const body = L
    ? `<div class="inspek-grid">${list.map((c, idx) => {
        const d = L - idx;
        const isAktif = d <= 7;
        return `<div class="inspek-card-wrap">${face(c, 'inspek-card')}<span class="inspek-idx ${isAktif ? 'aktif' : ''}">#${idx + 1}${isAktif ? ' (Aktif)' : ''}</span></div>`;
      }).join('')}</div>`
    : '<p class="kecil" style="text-align:center;padding:12px">Tumpukan buangan masih kosong.</p>';
  bukaModalInspek(`Semua Kartu Buangan (${L} kartu)`, 'Urutan #1 adalah buangan paling awal; 7 kartu terakhir bertanda <b style="color:var(--emas)">Aktif</b> masih bisa diambil.', body);
}

function bukaInspekPemain(idx) {
  const pl = (S.players || [])[idx];
  if (!pl) return;
  const melds = pl.melds || [];
  const sub = pl.cekih
    ? '<span class="badge">WASPADA: CEKIH!</span> Hati-hati membuang kartu yang menyambung ke kombinasi atau kartu tunggu pemain ini.'
    : `Total ${melds.length} kombinasi diturunkan di meja (${pl.n} kartu tersisa di tangan).`;
  const body = melds.length
    ? `<div class="inspek-grid">${melds.map((m, mi) => `<div class="inspek-meld-group">${sortMeldCardsLokal(m).map(c => face(c, 'inspek-card')).join('')}</div>`).join('')}</div>`
    : '<p class="kecil" style="text-align:center;padding:12px">Pemain ini belum menurunkan kombinasi di meja.</p>';
  bukaModalInspek(`Kartu Turun: ${pl.name}`, sub, body);
}

function tutupModalHasil() {
  const modal = $('hasilModal');
  modal.classList.remove('buka');
  modal.innerHTML = '';
}

function tampilModalHasil() {
  const sum = S.roundSummary;
  if (!sum) return;
  const isMatchEnd = S.phase === 'match_end' && S.matchWinner;
  const title = isMatchEnd
    ? `🏆 JUARA MATCH: ${esc(S.matchWinner.name)} (${S.matchWinner.score} poin)`
    : `Ronde ${sum.round} Selesai`;

  const rowsHTML = (sum.players || []).map((pl, idx) => {
    const isWin = sum.winnerIdx === idx;
    const isTercekih = sum.tercekihIdx === idx;
    const cls = isWin ? 'pemenang' : (isTercekih ? 'tercekih' : '');
    const dCls = pl.delta > 0 ? 'pos' : (pl.delta < 0 ? 'neg' : '');
    const extraPen = (pl.deadPenalty || 0) + (pl.tercekihPenalty || 0);
    return `<tr class="${cls}">
      <td>${esc(pl.name)}${isWin ? ' ★' : ''}${isTercekih ? ' (Tercekih)' : ''}${pl.overtaken ? '<span class="overtake-tag">OVERTAKE 0</span>' : ''}</td>
      <td>${pl.meldPts ? '+' + pl.meldPts : '0'}</td>
      <td>${pl.leftoverPenalty ? '-' + pl.leftoverPenalty : '0'}</td>
      <td>${extraPen ? '-' + extraPen : '0'}</td>
      <td>${pl.tutupanBonus ? '+' + pl.tutupanBonus : '0'}</td>
      <td class="${dCls}">${pl.delta >= 0 ? '+' + pl.delta : pl.delta}</td>
      <td><b>${pl.newScore}</b></td>
    </tr>`;
  }).join('');

  const actionsHTML = isMatchEnd
    ? `<button type="button" class="btn" id="bHasilKeluar">Kembali ke Lobi</button>
       <button type="button" class="btn utama" id="bRematch">Main Lagi (Rematch)</button>`
    : `<span class="kecil" style="margin-right:auto">Ronde berikutnya dimulai otomatis...</span>
       <button type="button" class="btn" id="bTutupHasilBtn">Tutup</button>`;

  const modal = $('hasilModal');
  modal.innerHTML = `<div class="modal-panel wide">
    <div class="ambil-head">
      <b>${title}</b>
      <button type="button" class="pop-tutup" id="bTutupHasilX" aria-label="Tutup">✕</button>
    </div>
    <div class="kecil" style="color:rgba(238,240,230,.85)">${esc(S.log)}</div>
    <div style="overflow-x:auto">
      <table class="skor-tabel">
        <thead>
          <tr><th>Pemain</th><th>Kombinasi</th><th>Sisa</th><th>Denda</th><th>Tutup</th><th>Ronde</th><th>Total</th></tr>
        </thead>
        <tbody>${rowsHTML}</tbody>
      </table>
    </div>
    ${!isMatchEnd ? '<div class="round-progress"><i></i></div>' : ''}
    <div class="modal-actions">${actionsHTML}</div>
  </div>`;
  modal.classList.add('buka');

  const closeFn = () => { hasilDismissedRound = S.round; tutupModalHasil(); };
  $('bTutupHasilX').onclick = closeFn;
  if ($('bTutupHasilBtn')) $('bTutupHasilBtn').onclick = closeFn;
  if ($('bHasilKeluar')) $('bHasilKeluar').onclick = keluarKeLobi;
  if ($('bRematch')) $('bRematch').onclick = () => { bunyi('klik'); kirim({ t: 'rematch' }); };
}

// ---------- Tombol Aksi ----------
$('bDeck').onclick = tarikDariDeck;
$('bBuang').onclick = () => {
  if (!depth) return pesan('Klik dulu kartu buangan yang mau diambil.');
  bukaModalAmbil(depth, ids());
};
$('bTurun').onclick = () => {
  const { cw, ch } = getCardMetrics();
  myPendingMelds = ids().map((id) => {
    const el = document.querySelector(`#tangan .card[data-id="${id}"]`);
    return pusatRect(el || $('tangan'), cw, ch);
  });
  pendingClearSel = true; kirim({ t:'meld', ids:ids() });
};
$('bDiscard').onclick = () => {
  if (S.step === 'act' && S.hand.length > 0 && S.hand.every((c) => c.rank === 0)) {
    bunyi('klik');
    sel.clear();
    return kirim({ t:'pass_joker' });
  }
  if (sel.size !== 1) return pesan('Pilih 1 kartu untuk dibuang.');
  const chosenId = ids()[0];
  const { cw, ch } = getCardMetrics();
  const srcEl = document.querySelector(`#tangan .card[data-id="${chosenId}"]`);

  if (S.step === 'overflow') {
    const idx = S.hand.findIndex(c => c.id === chosenId);
    if (idx === -1) return pesan('Pilih 1 kartu tertutup untuk dibuang.');
    myPendingDiscard = { cardId: chosenId, pt: pusatRect(srcEl || $('tangan'), cw, ch), isOverflow: true };
    pendingClearSel = true;
    kirim({ t:'overflow_discard', index: idx });
    return;
  }

  buangKartuById(chosenId, pusatRect(srcEl || $('tangan'), cw, ch));
};
$('bToom').onclick = () => {
  const purpleIds = S.purpleIds || [];
  if (purpleIds.length > 0) {
    const targetId = selectedPurpleId || purpleIds[0];
    selectedPurpleId = null;
    return kirim({ t:'cekih_win', cardId: targetId });
  }
  if (sel.size > 1) return pesan('Pilih 1 kartu Tutupan, atau kosongkan pilihan agar dipilih otomatis.');
  pendingClearSel = true; kirim({ t:'ngetoom', id:ids()[0] });
};
$('bCekih').onclick = () => {
  bunyi('cekih');
  const chosenId = sel.size === 1 ? ids()[0] : undefined;
  pendingClearSel = true;
  kirim({ t:'cekih', id: chosenId });
};

let _lastDtk = -1, _lastBarPct = -1;
setInterval(() => {
  const sisa = S.deadline && S.phase === 'play' ? Math.max(0, S.deadline - Date.now()) : 0;
  const dtk = sisa ? Math.ceil(sisa / 1000) : 0;
  if (dtk !== _lastDtk) {
    _lastDtk = dtk;
    const wEl = $('waktu');
    wEl.textContent = dtk ? `${dtk} dtk` : '';
    wEl.classList.toggle('kritis', dtk > 0 && dtk <= 8);
  }
  const pct = sisa ? Math.round(sisa / (S.turnMs || TURN_MS) * 1000) / 10 : 0;
  if (pct !== _lastBarPct) {
    _lastBarPct = pct;
    $('bar').firstElementChild.style.width = pct ? pct + '%' : '0';
  }
}, 250);

$('bUrut').onclick = () => {
  if (S.step === 'overflow') return;
  if (autoDir === 'seri') {
    const sorted = rapikanSeriPrioritas(S.hand);
    manualOrder = sorted.map(c => c.id);
    autoDir = 'angka';
    $('bUrut').textContent = '⇅ Angka';
  } else {
    const sorted = [...S.hand].sort((a, b) => {
      if (a.rank === 0 && b.rank === 0) return 0;
      if (a.rank === 0) return 1;
      if (b.rank === 0) return -1;
      return a.rank - b.rank || (SO[a.suit] ?? 9) - (SO[b.suit] ?? 9);
    });
    manualOrder = sorted.map(c => c.id);
    autoDir = 'seri';
    $('bUrut').textContent = '⇅ Seri';
  }
  bunyi('klik');
  render();
};
$('bMic').onclick = toggleMic;
document.addEventListener('pointerdown', () => {
  document.querySelectorAll('#rtcAudioContainer audio').forEach(a => {
    if (a.paused && a.srcObject) a.play().catch(() => {});
  });
}, { passive: true });
$('bSuara').onclick = () => {
  suaraAktif = !suaraAktif;
  $('bSuara').textContent = suaraAktif ? '🔊 Suara' : '🔇 Bisukan';
  if (suaraAktif) bunyi('klik');
};
let _resT; addEventListener('resize', () => { clearTimeout(_resT); _resT = setTimeout(render, 80); });
addEventListener('orientationchange', () => setTimeout(render, 120));
render();
</script>
</body>
</html>
