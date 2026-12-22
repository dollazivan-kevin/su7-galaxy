var Vi=Object.defineProperty;var Ui=(n,e,t)=>e in n?Vi(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ma=(n,e,t)=>Ui(n,typeof e!="symbol"?e+"":e,t);import{C as qi,V as F,M as Rt,T as At,Q as Aa,S as ta,a as Z,R as Xi,P as Qs,b as G,c as Zs,d as S,e as Ra,f as te,B as Ea,g as Y,h as Ki,H as Yi,D as ka,i as V,j as $,O as Js,k as ze,F as Se,U as qa,W as Qe,l as Ze,N as ji,m as $s,A as Ae,n as pt,G as Q,o as Je,L as Qi,p as Ee,I as Zi,q as He,r as za,s as re,t as ei,u as Ji,v as $i,w as Xa,E as eo,x as to,y as ao,z as Ka,J as ti,K as so,X as $t,Y as ai,Z as $e,_ as Lt,$ as io,a0 as Gt,a1 as oo,a2 as ro,a3 as si,a4 as no,a5 as lo,a6 as co,a7 as ii,a8 as ho,a9 as uo,aa as fo,ab as Te,ac as oi,ad as Ya,ae as po,af as mo,ag as go,ah as La,ai as bo,aj as j,ak as yo,al as vo,am as wo,an as xo,ao as Ht,ap as Mo,aq as ko,ar as So,as as Ao,at as ri,au as Co,av as gs,aw as bs,ax as ys,ay as vs,az as ws,aA as it,aB as To,aC as ae,aD as Po,aE as We,aF as ja,aG as _o,aH as Ro,aI as Eo,aJ as zo,aK as Fo}from"./three-Di-EWE-F.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const Do="modulepreload",Lo=function(n,e){return new URL(n,e).href},xs={},Bo=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(t.map(h=>{if(h=Lo(h,a),h in xs)return;xs[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!a)for(let x=r.length-1;x>=0;x--){const v=r[x];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Do,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((x,v)=>{g.addEventListener("load",x),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return s.then(o=>{for(const r of o||[])r.status==="rejected"&&i(r.reason);return e().catch(i)})},Wt={TITLE:"su7_galaxy_title_v2",BLESSING:"su7_galaxy_blessing_v2",THEME:"su7_galaxy_theme_v1",QUALITY:"su7_galaxy_quality_v1"},Ca=[{id:"matte-white",name:"哑光白 · 卡钳黄",enName:"Matte White · Brembo Yellow",swatch:"linear-gradient(135deg, #f5f7fa 0%, #dbe1eb 52%, #f5c518 53%, #ffda44 100%)",accent:"#f5c518",accentSoft:"rgba(245, 197, 24, 0.22)",bgTop:"#05070d",bgBottom:"#0b101c",fogColor:263692,primary:"#eef2f7",secondary:"#bcc7d6",deep:"#4e5868",highlight:"#f5c518",stardust:"#ffe08a",ribbon:"#f5c518",topper:"#fff3c4",halo:"#f5c518",carBody:"#eff3f8",carShadow:"#8591a3",bloomStrength:.68},{id:"aqua-blue",name:"海湾蓝",enName:"Aqua Blue",coolTone:!0,swatch:"linear-gradient(135deg, #1b9dd4 0%, #3ec6f5 55%, #b8f1ff 100%)",accent:"#26b6e8",accentSoft:"rgba(38, 182, 232, 0.24)",bgTop:"#020711",bgBottom:"#061527",fogColor:198674,primary:"#26b6e8",secondary:"#7de3ff",deep:"#125a87",highlight:"#e6faff",stardust:"#a3ebff",ribbon:"#7de3ff",topper:"#e6faff",halo:"#26b6e8",carBody:"#2cc0f2",carShadow:"#126494",bloomStrength:.72},{id:"olive-green",name:"橄榄绿",enName:"Olive Green",swatch:"linear-gradient(135deg, #425c35 0%, #6d8b5a 58%, #d9e6c8 100%)",accent:"#8cb373",accentSoft:"rgba(140, 179, 115, 0.24)",bgTop:"#040805",bgBottom:"#0a160d",fogColor:264454,primary:"#6d8b5a",secondary:"#9ec286",deep:"#36522e",highlight:"#ffd573",stardust:"#ffe6a3",ribbon:"#f7c963",topper:"#ffe8a8",halo:"#d8b25a",carBody:"#7c9c68",carShadow:"#3f5734",bloomStrength:.68},{id:"elegant-gray",name:"雅灰",enName:"Elegant Gray",swatch:"linear-gradient(135deg, #656e78 0%, #8f98a3 58%, #d4dbe4 100%)",accent:"#a9b5c4",accentSoft:"rgba(169, 181, 196, 0.24)",bgTop:"#06070a",bgBottom:"#11141b",fogColor:395275,primary:"#9aa4b0",secondary:"#c8d1dc",deep:"#4c5460",highlight:"#f2f6fc",stardust:"#d9e2ee",ribbon:"#c4cedc",topper:"#f4f7fc",halo:"#a9b5c4",carBody:"#a4aebc",carShadow:"#4f5763",bloomStrength:.68},{id:"meteor-blue",name:"流星蓝",enName:"Meteor Blue",coolTone:!0,swatch:"linear-gradient(135deg, #6584a3 0%, #90b1cf 58%, #dceafa 100%)",accent:"#8ab4d8",accentSoft:"rgba(138, 180, 216, 0.24)",bgTop:"#04070e",bgBottom:"#0c1624",fogColor:264208,primary:"#86add0",secondary:"#b7d4ee",deep:"#3d5a78",highlight:"#edf6ff",stardust:"#cde4fa",ribbon:"#a7cae8",topper:"#eef7ff",halo:"#8ab4d8",carBody:"#95b9db",carShadow:"#435e7a",bloomStrength:.7},{id:"radiant-purple",name:"霞光紫",enName:"Radiant Purple",swatch:"linear-gradient(135deg, #6d40c4 0%, #9d6fe8 55%, #f4b8c8 100%)",accent:"#b48cff",accentSoft:"rgba(180, 140, 255, 0.24)",bgTop:"#060310",bgBottom:"#130a22",fogColor:459794,primary:"#9d6fe8",secondary:"#cba8ff",deep:"#543294",highlight:"#ffb8cc",stardust:"#ffd7c7",ribbon:"#f7b2c4",topper:"#ffe6f0",halo:"#b48cff",carBody:"#aa7ef2",carShadow:"#583794",bloomStrength:.74},{id:"lava-orange",name:"熔岩橙",enName:"Lava Orange",swatch:"linear-gradient(135deg, #d83b0b 0%, #ff5a1f 55%, #ffd257 100%)",accent:"#ff6b33",accentSoft:"rgba(255, 107, 51, 0.25)",bgTop:"#0b0403",bgBottom:"#1b0905",fogColor:787459,primary:"#ff5a1f",secondary:"#ff9657",deep:"#9e2609",highlight:"#ffd452",stardust:"#ffebb0",ribbon:"#ffc847",topper:"#fff0bd",halo:"#ff6b33",carBody:"#ff642b",carShadow:"#9e2c0b",bloomStrength:.74},{id:"basalt-gray",name:"寒武岩灰",enName:"Basalt Gray",swatch:"linear-gradient(135deg, #353a42 0%, #58606d 58%, #9aa4b2 100%)",accent:"#8d99ab",accentSoft:"rgba(141, 153, 171, 0.24)",bgTop:"#050609",bgBottom:"#0e1118",fogColor:329482,primary:"#7c8696",secondary:"#aeb8c7",deep:"#343b47",highlight:"#e2eaf5",stardust:"#d3dce8",ribbon:"#a7b2c2",topper:"#edf2fa",halo:"#8d99ab",carBody:"#8691a2",carShadow:"#373f4c",bloomStrength:.68},{id:"pearl-white",name:"珍珠白",enName:"Pearl White",swatch:"linear-gradient(135deg, #e2e8f2 0%, #ffffff 56%, #d6e2f0 100%)",accent:"#e6eef8",accentSoft:"rgba(230, 238, 248, 0.24)",bgTop:"#05070c",bgBottom:"#0c111d",fogColor:329484,primary:"#f4f8ff",secondary:"#cad6e8",deep:"#617087",highlight:"#ffffff",stardust:"#e8f0fc",ribbon:"#dbe6f5",topper:"#ffffff",halo:"#d8e6f8",carBody:"#f5f8fd",carShadow:"#8c9bb0",bloomStrength:.68},{id:"obsidian-black",name:"曜石黑",enName:"Obsidian Black",swatch:"linear-gradient(135deg, #0b0d12 0%, #232936 56%, #596375 100%)",accent:"#98a6bd",accentSoft:"rgba(152, 166, 189, 0.24)",bgTop:"#030407",bgBottom:"#0a0d14",fogColor:197639,primary:"#7b879c",secondary:"#b2bed1",deep:"#242b38",highlight:"#e6eefc",stardust:"#d6e1f2",ribbon:"#9eaac0",topper:"#f0f5ff",halo:"#98a6bd",carBody:"#758296",carShadow:"#232a36",bloomStrength:.7},{id:"brilliant-magenta",name:"璀璨洋红",enName:"Brilliant Magenta · 15th",swatch:"linear-gradient(135deg, #981349 0%, #d92670 56%, #ff9ec4 100%)",accent:"#f24c91",accentSoft:"rgba(242, 76, 145, 0.26)",bgTop:"#0d0308",bgBottom:"#1f0714",fogColor:852744,primary:"#e5357e",secondary:"#ff8ab8",deep:"#78103c",highlight:"#ffd1e4",stardust:"#ffc2dc",ribbon:"#ff70aa",topper:"#ffe3ef",halo:"#f24c91",carBody:"#eb3d85",carShadow:"#7a1440",bloomStrength:.74},{id:"capri-blue",name:"卡布里蓝",enName:"Capri Blue",coolTone:!0,swatch:"linear-gradient(135deg, #0b4a8c 0%, #1d7ed6 56%, #7cc4ff 100%)",accent:"#3b9eff",accentSoft:"rgba(59, 158, 255, 0.25)",bgTop:"#020612",bgBottom:"#07152e",fogColor:132883,primary:"#2482e0",secondary:"#7ec2ff",deep:"#0e3c78",highlight:"#d6eeff",stardust:"#9fd4ff",ribbon:"#62b2ff",topper:"#e3f4ff",halo:"#3b9eff",carBody:"#2b8ef0",carShadow:"#0f3f7a",bloomStrength:.72},{id:"crimson-red",name:"赤霞红",enName:"Crimson Red",swatch:"linear-gradient(135deg, #96141b 0%, #d9252e 56%, #ff8a7a 100%)",accent:"#f03e47",accentSoft:"rgba(240, 62, 71, 0.25)",bgTop:"#0d0304",bgBottom:"#1f0709",fogColor:852740,primary:"#e02d36",secondary:"#ff8580",deep:"#7d1117",highlight:"#ffd5c2",stardust:"#ffc8b8",ribbon:"#ff6660",topper:"#ffe5dc",halo:"#f03e47",carBody:"#e8353e",carShadow:"#7d151b",bloomStrength:.74},{id:"indigo-green",name:"靛石绿",enName:"Indigo Green",swatch:"linear-gradient(135deg, #163b36 0%, #2b665e 58%, #83bfb5 100%)",accent:"#49a698",accentSoft:"rgba(73, 166, 152, 0.24)",bgTop:"#030808",bgBottom:"#081817",fogColor:198921,primary:"#367d73",secondary:"#7cc2b7",deep:"#17403b",highlight:"#d4f5ee",stardust:"#b6ebe0",ribbon:"#68b8ab",topper:"#e3faf5",halo:"#49a698",carBody:"#418f84",carShadow:"#19453f",bloomStrength:.7},{id:"flowing-gold-pink",name:"流金粉",enName:"Flowing Gold Pink",swatch:"linear-gradient(135deg, #c78b94 0%, #ebb4bc 56%, #ffe8cf 100%)",accent:"#f0b6bf",accentSoft:"rgba(240, 182, 191, 0.25)",bgTop:"#0c0508",bgBottom:"#1c0e14",fogColor:787720,primary:"#e3a8b1",secondary:"#fad2d8",deep:"#87545d",highlight:"#fff0dc",stardust:"#ffe4d4",ribbon:"#f5c2c9",topper:"#fff3e8",halo:"#f0b6bf",carBody:"#ebb3bc",carShadow:"#8c5a63",bloomStrength:.7},{id:"lightning-yellow",name:"闪电黄",enName:"Lightning Yellow",swatch:"linear-gradient(135deg, #f5c816 0%, #ffe047 56%, #181c24 58%, #2e3440 100%)",accent:"#f5c816",accentSoft:"rgba(245, 200, 22, 0.25)",bgTop:"#0a0803",bgBottom:"#191406",fogColor:657411,primary:"#f5c816",secondary:"#ffe266",deep:"#856408",highlight:"#fff3a8",stardust:"#ffe88a",ribbon:"#ffd43b",topper:"#fff6c4",halo:"#f5c816",carBody:"#f2c618",carShadow:"#8c6908",bloomStrength:.72},{id:"space-silver",name:"太空银",enName:"Space Silver",swatch:"linear-gradient(135deg, #8e99a8 0%, #c6d0de 54%, #f4f8ff 100%)",accent:"#c8d4e6",accentSoft:"rgba(200, 212, 230, 0.25)",bgTop:"#05070c",bgBottom:"#0f141f",fogColor:329484,primary:"#c2cde0",secondary:"#e3ebf7",deep:"#5b6678",highlight:"#ffffff",stardust:"#dce6f5",ribbon:"#cfdbee",topper:"#ffffff",halo:"#c8d4e6",carBody:"#cdd7e6",carShadow:"#647082",bloomStrength:.7},{id:"parrot-green",name:"鹦鹉绿",enName:"Parrot Green",swatch:"linear-gradient(135deg, #1b543c 0%, #2f855e 56%, #8ce0b2 100%)",accent:"#42b883",accentSoft:"rgba(66, 184, 131, 0.25)",bgTop:"#030906",bgBottom:"#081b12",fogColor:198918,primary:"#359468",secondary:"#7bd9ab",deep:"#184d35",highlight:"#d6ffea",stardust:"#b8f5d6",ribbon:"#5ec996",topper:"#e3fff0",halo:"#42b883",carBody:"#3ca374",carShadow:"#1a5239",bloomStrength:.7},{id:"emerald-green",name:"宝石绿",enName:"Emerald Green",swatch:"linear-gradient(135deg, #0d523d 0%, #1c8566 56%, #7de6c3 100%)",accent:"#2ec497",accentSoft:"rgba(46, 196, 151, 0.25)",bgTop:"#020907",bgBottom:"#071b16",fogColor:133383,primary:"#249976",secondary:"#6de0bc",deep:"#0e4d3a",highlight:"#d4fff0",stardust:"#aef2dc",ribbon:"#54cfa9",topper:"#e3fff6",halo:"#2ec497",carBody:"#28a882",carShadow:"#115440",bloomStrength:.72},{id:"titanium-metal",name:"钛金属色",enName:"Titanium Metal",swatch:"linear-gradient(135deg, #6e747a 0%, #9fa5ab 55%, #e3e6e8 100%)",accent:"#b8bec4",accentSoft:"rgba(184, 190, 196, 0.24)",bgTop:"#060709",bgBottom:"#121418",fogColor:395017,primary:"#a5abb2",secondary:"#d1d6db",deep:"#51565c",highlight:"#f7f4eb",stardust:"#e6e3da",ribbon:"#c7ccd1",topper:"#faf8f2",halo:"#b8bec4",carBody:"#b0b6bc",carShadow:"#585e64",bloomStrength:.68},{id:"celadon-cyan",name:"影青色",enName:"Celadon Cyan",coolTone:!0,swatch:"linear-gradient(135deg, #6e9496 0%, #9ec2c4 56%, #e3f5f5 100%)",accent:"#98c7c9",accentSoft:"rgba(152, 199, 201, 0.25)",bgTop:"#04090a",bgBottom:"#0c191b",fogColor:264458,primary:"#93bfc2",secondary:"#c4e3e6",deep:"#476b6e",highlight:"#f0ffff",stardust:"#d4f2f2",ribbon:"#b2dbde",topper:"#f2ffff",halo:"#98c7c9",carBody:"#a0cacd",carShadow:"#4e7174",bloomStrength:.7},{id:"danxia-purple",name:"丹霞紫",enName:"Danxia Purple",swatch:"linear-gradient(135deg, #4b244e 0%, #7d4582 56%, #dfb0d9 100%)",accent:"#b475ba",accentSoft:"rgba(180, 117, 186, 0.25)",bgTop:"#09040b",bgBottom:"#180b1c",fogColor:590859,primary:"#915696",secondary:"#c792cc",deep:"#48244d",highlight:"#fad9f2",stardust:"#f0c7e6",ribbon:"#b87cbf",topper:"#fce8f7",halo:"#b475ba",carBody:"#9e62a3",carShadow:"#4f2954",bloomStrength:.72},{id:"deep-sea-blue",name:"深海蓝",enName:"Deep Sea Blue",coolTone:!0,swatch:"linear-gradient(135deg, #102a52 0%, #24508f 56%, #7da9e6 100%)",accent:"#548cd9",accentSoft:"rgba(84, 140, 217, 0.25)",bgTop:"#02050d",bgBottom:"#071124",fogColor:132365,primary:"#3569b0",secondary:"#7eaee8",deep:"#132f5c",highlight:"#d9ecff",stardust:"#b5d6fa",ribbon:"#6498db",topper:"#e6f3ff",halo:"#548cd9",carBody:"#4379c2",carShadow:"#163566",bloomStrength:.72},{id:"distant-mountain-cyan",name:"远山青",enName:"Distant Mountain Cyan",swatch:"linear-gradient(135deg, #355452 0%, #5b8280 56%, #b8d6d4 100%)",accent:"#79aba8",accentSoft:"rgba(121, 171, 168, 0.25)",bgTop:"#030808",bgBottom:"#0a1617",fogColor:198664,primary:"#638f8d",secondary:"#9ec4c2",deep:"#2b4746",highlight:"#e6f7f5",stardust:"#cde8e6",ribbon:"#87b5b3",topper:"#edfafa",halo:"#79aba8",carBody:"#6e9c9a",carShadow:"#304f4e",bloomStrength:.7},{id:"butterfly-valley-blue",name:"蝴蝶谷蓝",enName:"Butterfly Valley Blue",coolTone:!0,swatch:"linear-gradient(135deg, #1d446b 0%, #3770a6 56%, #9ac4eb 100%)",accent:"#5998d4",accentSoft:"rgba(89, 152, 212, 0.25)",bgTop:"#03060d",bgBottom:"#091524",fogColor:198157,primary:"#417bb3",secondary:"#86b8e6",deep:"#1d4066",highlight:"#e0f1ff",stardust:"#bddcfc",ribbon:"#6ca4db",topper:"#ebf6ff",halo:"#5998d4",carBody:"#4c88c2",carShadow:"#20456e",bloomStrength:.72},{id:"volcanic-gray",name:"火山灰",enName:"Volcanic Gray",swatch:"linear-gradient(135deg, #3b3d42 0%, #61646b 56%, #a6a9b0 100%)",accent:"#999da6",accentSoft:"rgba(153, 157, 166, 0.24)",bgTop:"#060608",bgBottom:"#111216",fogColor:394760,primary:"#80848c",secondary:"#b3b7bf",deep:"#3a3d42",highlight:"#edeae4",stardust:"#dbd8d0",ribbon:"#a6aab2",topper:"#f2f0eb",halo:"#999da6",carBody:"#8a8e96",carShadow:"#3e4147",bloomStrength:.68},{id:"cool-khaki",name:"冷卡其",enName:"Cool Khaki",swatch:"linear-gradient(135deg, #6e6858 0%, #9c9582 56%, #e0dac8 100%)",accent:"#bdb59f",accentSoft:"rgba(189, 181, 159, 0.24)",bgTop:"#080705",bgBottom:"#16140f",fogColor:526085,primary:"#a39c88",secondary:"#cfc8b4",deep:"#575245",highlight:"#faf4e6",stardust:"#ebe3cf",ribbon:"#c4bda8",topper:"#fcf8ed",halo:"#bdb59f",carBody:"#ada692",carShadow:"#5e584a",bloomStrength:.68},{id:"burgundy-red",name:"酒红 · 旗舰",enName:"Burgundy Red",swatch:"linear-gradient(135deg, #4f101a 0%, #872030 56%, #e38c99 100%)",accent:"#c9495c",accentSoft:"rgba(201, 73, 92, 0.26)",bgTop:"#0b0305",bgBottom:"#1a070b",fogColor:721669,primary:"#a62c3e",secondary:"#e07b8a",deep:"#54111c",highlight:"#ffd9df",stardust:"#f7c6cd",ribbon:"#d15a6c",topper:"#ffe8ec",halo:"#c9495c",carBody:"#b5384b",carShadow:"#59141f",bloomStrength:.72},{id:"glacier-blue-silver",name:"冰川蓝银 · 首发",enName:"Glacier Blue-Silver · MWC 2026",coolTone:!0,swatch:"linear-gradient(135deg, #3a919e 0%, #7ad3de 54%, #e8fcff 100%)",accent:"#68d6e6",accentSoft:"rgba(104, 214, 230, 0.26)",bgTop:"#02080d",bgBottom:"#061a24",fogColor:133134,primary:"#5ec9d9",secondary:"#a8edf7",deep:"#1f5e6b",highlight:"#f0feff",stardust:"#b8f3fc",ribbon:"#7de0ed",topper:"#f0feff",halo:"#68d6e6",carBody:"#6ad2e0",carShadow:"#236470",bloomStrength:.72},{id:"liquid-mercury",name:"液态汞银",enName:"Liquid Mercury Silver",swatch:"linear-gradient(135deg, #838f9e 0%, #d4deeb 52%, #ffffff 100%)",accent:"#d2deed",accentSoft:"rgba(210, 222, 237, 0.25)",bgTop:"#05070c",bgBottom:"#101521",fogColor:329484,primary:"#ccd7e6",secondary:"#eef4fc",deep:"#576273",highlight:"#ffffff",stardust:"#e4ecf7",ribbon:"#d7e2f2",topper:"#ffffff",halo:"#d2deed",carBody:"#d4dfed",carShadow:"#647082",bloomStrength:.7},{id:"carbon-stealth",name:"暗夜碳黑",enName:"Carbon Stealth",swatch:"linear-gradient(135deg, #0b0e14 0%, #262e3d 54%, #ff5a1f 58%, #262e3d 100%)",accent:"#ff6b33",accentSoft:"rgba(255, 107, 51, 0.25)",bgTop:"#030407",bgBottom:"#0b0e16",fogColor:197639,primary:"#788499",secondary:"#aeb9cc",deep:"#242b38",highlight:"#ff7d47",stardust:"#ffd7bd",ribbon:"#ff6b33",topper:"#fff0e6",halo:"#ff6b33",carBody:"#758296",carShadow:"#222936",bloomStrength:.72},{id:"gt-blaze-orange",name:"GT 炽焰橙",enName:"GT Blaze Orange",swatch:"linear-gradient(135deg, #d93e0b 0%, #ff6324 56%, #ffd666 100%)",accent:"#ff7338",accentSoft:"rgba(255, 115, 56, 0.26)",bgTop:"#0b0402",bgBottom:"#1c0a04",fogColor:721922,primary:"#ff6121",secondary:"#ffa066",deep:"#992808",highlight:"#ffe073",stardust:"#ffebc2",ribbon:"#ff9647",topper:"#fff4cc",halo:"#ff7338",carBody:"#ff6c2e",carShadow:"#992c0a",bloomStrength:.74},{id:"nebula-violet",name:"星耀极光紫",enName:"Nebula Violet",swatch:"linear-gradient(135deg, #3e2294 0%, #744ce6 56%, #9ee6ff 100%)",accent:"#9c78ff",accentSoft:"rgba(156, 120, 255, 0.26)",bgTop:"#050312",bgBottom:"#110929",fogColor:328466,primary:"#8057f2",secondary:"#b89eff",deep:"#3f2394",highlight:"#b8f0ff",stardust:"#d6c7ff",ribbon:"#9f82ff",topper:"#eef8ff",halo:"#9c78ff",carBody:"#8a63f5",carShadow:"#44269c",bloomStrength:.74}],Ms={su7:["matte-white","aqua-blue","olive-green","elegant-gray","meteor-blue","radiant-purple","lava-orange","basalt-gray","pearl-white","obsidian-black","brilliant-magenta","capri-blue","crimson-red","indigo-green","flowing-gold-pink"],ultra:["lightning-yellow","space-silver","parrot-green","pearl-white","obsidian-black"],yu7:["emerald-green","lava-orange","titanium-metal","celadon-cyan","flowing-gold-pink","danxia-purple","deep-sea-blue","basalt-gray","pearl-white"],skynomad:["distant-mountain-cyan","butterfly-valley-blue","volcanic-gray","cool-khaki","burgundy-red","pearl-white","obsidian-black"],visiongt:["glacier-blue-silver","liquid-mercury","carbon-stealth","gt-blaze-orange","nebula-violet","pearl-white"]};function os(n){return Ca.find(e=>e.id===n)||Ca[0]}function ia(n){return(Ms[n]||Ms.su7).map(t=>os(t))}function ni(n){return ia(n)[0]||Ca[0]}const Le={low:{label:"流畅",particleCount:42e3,floorCount:26e3,ambientCount:6800,bokehCount:96,maxPixelRatio:1.35,bloomResolutionScale:.38},medium:{label:"标准",particleCount:92e3,floorCount:52e3,ambientCount:11500,bokehCount:140,maxPixelRatio:1.65,bloomResolutionScale:.55},high:{label:"精细",particleCount:135e3,floorCount:72e3,ambientCount:16e3,bokehCount:200,maxPixelRatio:2,bloomResolutionScale:.85}},Bt="Xiaomi SU7 · Galaxy",xe={to:"致星河同行者",body:`光影掠过流线，星尘落满长夜，
于无垠星野间驭电而行。
每一次点击与驻足，
都是速度与星河的共振。`,signature:"— Kevin · Xiaomi SU7",fireworksText:"XIAOMI SU7"},Nt={su7:"SU7",ultra:"Ultra",yu7:"YU7",skynomad:"澎程",visiongt:"Vision GT"},ks={su7:{accel:"2.78s",speed:"265 km/h",power:"673 PS",drive:"AWD",tag:"C级高性能生态科技轿车"},ultra:{accel:"1.98s",speed:"350 km/h",power:"1,548 PS",drive:"TRI-MOTOR",tag:"纽北赛道基因三电机旗舰"},yu7:{accel:"3.23s",speed:"253 km/h",power:"691 PS",drive:"AWD",tag:"豪华高性能纯电 SUV"},skynomad:{accel:"3.60s",speed:"240 km/h",power:"650 PS",drive:"AWD",tag:"全地形星野旗舰 SUV"},visiongt:{accel:"1.65s",speed:"380 km/h",power:"1,900 PS",drive:"VGT",tag:"未来空气动力学概念超跑"}},li=[["深夜听歌不下车","深夜电台主理人","深夜音乐厅","说好听完这首就下车，结果又听完了一张专辑。"],["智驾解放双脚","长途领航员","长途好搭档","辅助驾驶替你分担长途，你负责握稳方向，看好前路。"],["车里午睡续命","移动客厅原住民","午休头等舱","座椅往后一躺，二十分钟刚好够给自己充个电。"],["红绿灯起步第一名","贴地飞行艺术家","起步练习场","红灯是休止符，绿灯一亮，你就踩准了城市的节拍。"],["露营装满后备箱","山野漫游玩家","周末露营基地","后备箱里那顶小小的帐篷，撑起了好多大大的周末。"],["小爱喊到冒烟","小爱头号搭档","小爱脱口秀专场","你一句“小爱同学”，它就知道今天要听歌还是回家。"],["改装停不下来","限量版造车师","改装工作室","每次都说最后再改一件，这句话你也改了好多遍。"],["洗车店 VIP","车漆养护大师","街角穿衣镜","刚洗完车，总想多绕半圈，看看车身上的倒影。"],["车友群聚会常客","车友局召集人","车友会客厅","从群里的一句“走吗”，到停车场里一排熟悉的车。"]],It=li.map(([n])=>n),Io=["明年，把收藏夹里的山海都开成实景。","多几次说走就走，少几次下次一定。","想和喜欢的人，去看海边的第一缕光。","给副驾留一束花，给周末留一条小路。","愿每次出发都有期待，每次回家都有灯。","开到地图上那条弯弯的路，听完整张专辑。","新的一年，让后备箱多装几次露营装备。","希望明年车友群里的头像，都能见上一面。"],gt={model:"su7",paint:"matte-white",dream:!1,name:"",city:"",date:"2026-01-01",club:"",plate:"",km:12680,far:"",tags:[],wish:""};function ci(n){if(typeof n!="string")return!1;const e=n.normalize("NFKC").toUpperCase().replace(/[^A-Z0-9\u3400-\u9fff]/g,"");return/[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-Z][A-Z0-9]{4}[A-Z0-9挂学警港澳领使]/.test(e)}function Mt(n,e){if(typeof n!="string")return"";const t=n.normalize("NFC").replace(/[<>\u0000-\u001f\u007f-\u009f\u200b\u202a-\u202e\u2066-\u2069\ufeff\ud800-\udfff]/gu,"").trim();return ci(t)?"":Array.from(t).slice(0,e).join("").trim()}function Oo(n){if(typeof n!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(n))return!1;const e=new Date(n+"T00:00:00Z");return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===n}function aa(n){const e=n&&typeof n=="object"?n:{},t=Object.keys(Nt).includes(e.model)?e.model:gt.model,a=ia(t),s=a.find(r=>r.id===e.paint)||a[0],i=typeof e.km=="string"&&e.km.trim()?Number(e.km):e.km,o=Array.isArray(e.tags)?e.tags.filter(r=>It.includes(r)):[];return{model:t,paint:s.id,dream:e.dream===!0,name:Mt(e.name,12),city:Mt(e.city,12),date:Oo(e.date)?e.date:gt.date,club:Mt(e.club,18),plate:Mt(e.plate,14),km:Number.isFinite(i)?Math.min(3e5,Math.max(0,Math.round(i))):gt.km,far:Mt(e.far,12),tags:[...new Set(o)].slice(0,3),wish:Mt(e.wish,38)}}const hi=Date.UTC(2026,0,1),di=864e5;function ui(n){if(Number.isInteger(n==null?void 0:n.asOf)&&n.asOf>=0&&n.asOf<=365)return n.asOf;const e=new Date,t=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.max(0,Math.min(365,(t-hi)/di+1))}function Go(n,e){if(n.dream)return 365;const t=Date.parse(n.date+"T00:00:00Z"),a=Math.max(0,(t-hi)/di);return Math.max(0,e-a)}const Ho={su7:"城市漫游家",ultra:"贴地飞行艺术家",yu7:"山野漫游玩家",skynomad:"移动客厅原住民",visiongt:"未来赛道领航员"};function Wo(n,e){var t;return n.dream?"2027 精神赛车手":n.km>=40075?"环游地球驾驶员":n.km>=25e3?"星际巡航舰长":((t=e[0])==null?void 0:t[1])||Ho[n.model]}function No(n,e){if(!e.length)return n.dream?"第一站想去哪儿？这趟旅程，已经从心动开始了。":n.far?"那趟开往"+n.far+"的路，你还记得车里放的是哪首歌吗？":"里程表记得距离，你记得路上一起笑过的人。";if(!n.dream&&e.length===1)return e[0][3];const t=e.map(i=>i[2]),a=t.pop(),s=t.length?t.join("、")+"和"+a:a;return(n.dream?"已经想好，提车就把它变成":"这一年，你把一台车开成了")+s+"。"}function Qa(n){const e=aa(n),t=e.tags.map(i=>li[It.indexOf(i)]),a={su7:3,ultra:5,yu7:4,skynomad:3,visiongt:5},s=e.tags.reduce((i,o)=>i+2+It.indexOf(o)%3,a[e.model]);return{title:Wo(e,t),percent:Math.min(99,Math.round(86*(1-Math.exp(-e.km/7800)))+s),days:Go(e,ui(n)),saved:Math.round(e.km*51/100),earth:e.km/40075,trips:e.km/2142,comment:No(e,t),modelName:Nt[e.model],paintName:ia(e.model).find(i=>i.id===e.paint).name}}function fi(n,e){const t=[1,n.model,n.paint,Number(n.dream),n.name,n.city,n.date,n.club,n.plate,n.km,n.far,n.tags.map(s=>It.indexOf(s)).join(""),n.wish];e!==void 0&&t.push(e);const a=new TextEncoder().encode(JSON.stringify(t));return btoa(String.fromCharCode(...a)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Ba(n){return"https://dollazivan-kevin.github.io/su7-galaxy/?r="+fi(aa(n),ui(n))}function rs(n){if(typeof n!="string"||!n.length||n.length>768||/[^a-zA-Z0-9_-]/.test(n))return null;try{const e=atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=Uint8Array.from(e,f=>f.charCodeAt(0)),a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t));if(!Array.isArray(a)||![13,14].includes(a.length)||a[0]!==1)return null;const[,s,i,o,r,l,c,h,d,u,p,g,x,v]=a;if(v!==void 0&&(!Number.isInteger(v)||v<0||v>365)||typeof g!="string"||!/^[0-8]{0,3}$/.test(g))return null;const w=[...g].map(f=>It[f]),A=aa({model:s,paint:i,dream:o===1,name:r,city:l,date:c,club:h,plate:d,km:u,far:p,tags:w,wish:x});return fi(A,v)!==n?null:v===void 0?A:Object.defineProperty(A,"asOf",{value:v})}catch{return null}}function Vo(n,e,t){const a=new Set;let s,i;const o=(r,l)=>Math.hypot(r.clientX-l.clientX,r.clientY-l.clientY);window.addEventListener("pointerdown",r=>{if(a.add(r.pointerId),a.size!==1||r.button!==0||r.target!==n){s=i=null;return}s={point:r,drift:0}},!0),window.addEventListener("pointermove",r=>{(s==null?void 0:s.point.pointerId)===r.pointerId&&(s.drift=Math.max(s.drift,o(s.point,r)))},!0),window.addEventListener("pointercancel",r=>{a.delete(r.pointerId),s=i=null},!0),window.addEventListener("pointerup",r=>{if(a.delete(r.pointerId),(s==null?void 0:s.point.pointerId)!==r.pointerId)return;const{point:l,drift:c}=s;s=null;const h=r.clientX-l.clientX,d=r.clientY-l.clientY;if(c>8||o(l,r)>8||r.timeStamp-l.timeStamp>360||r.target!==n){i=null,Math.abs(h)>54&&Math.abs(h)>Math.abs(d)*1.6&&t(h<0?1:-1);return}i&&i.pointerType===r.pointerType&&r.timeStamp-i.timeStamp<=320&&o(i,r)<=24?(i=null,e()):i=r}),window.addEventListener("blur",()=>{a.clear(),s=i=null})}function Uo(){let n,e,t,a=!1;const s=document.body,i=()=>s.dataset.view==="clock",o=document.getElementById("clock-date"),r=document.getElementById("clock-time"),l=document.getElementById("clock-sec"),c=document.getElementById("clock-sec-bar"),h=document.getElementById("clock-speed"),d=new Intl.DateTimeFormat("zh-CN",{month:"long",day:"numeric",weekday:"long"}),u=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function p(){if(!document.getElementById("poster-sheet").hidden||!document.getElementById("modal-blessing").classList.contains("hidden"))return!1;const b=document.getElementById("vehicle-loading");return b&&!b.hidden?!1:i()||s.classList.contains("has-tools")?!0:s.dataset.view!=="setup"}function g(){s.classList.remove("idle"),clearTimeout(n),n=setTimeout(()=>{p()&&s.classList.add("idle")},3e3)}function x(){const b=new Date,T=b.getSeconds();if(r.dateTime=b.toISOString(),r.textContent=u.format(b),l&&(l.textContent=":"+String(T).padStart(2,"0")),c&&(c.style.transform=`scaleX(${Math.max(.02,(T+1)/60)})`),o.textContent=d.format(b).replace("星期"," · 星期"),h){const y=118+Math.round(Math.sin(b.getTime()*55e-5)*3+Math.cos(b.getTime()*.0011)*1.5);h.textContent=`${y} KM/H`}}async function v(){if(!(a||t||!i()||document.hidden||!navigator.wakeLock)){a=!0;try{const b=await navigator.wakeLock.request("screen");!i()||document.hidden?await b.release():(t=b,b.addEventListener("release",()=>{t===b&&(t=null)}))}catch{}finally{a=!1}}}function w(){x(),e=setInterval(x,1e3),v(),g()}function A(){clearInterval(e),t==null||t.release().catch(()=>{}),t=null,g()}let f=null,m=null,k=null;return window.addEventListener("pointermove",b=>{var T,y;if(!(b.clientX===f&&b.clientY===m)){if(f=b.clientX,m=b.clientY,s.classList.contains("has-tools")){if(s.classList.contains("idle"))return;(y=(T=b.target)==null?void 0:T.closest)!=null&&y.call(T,"#toolbar, .top-right-controls")&&g();return}g()}},{passive:!0,capture:!0}),window.addEventListener("pointerdown",b=>{var T,y;if(s.classList.contains("has-tools")&&s.classList.contains("idle")){if(s.dataset.view==="setup"&&((y=(T=b.target)==null?void 0:T.closest)!=null&&y.call(T,"#profile"))){k=null;return}k={id:b.pointerId,x:b.clientX,y:b.clientY,t:b.timeStamp};return}k=null,g()},{passive:!0,capture:!0}),window.addEventListener("pointerup",b=>{if(k&&k.id===b.pointerId){const T=Math.hypot(b.clientX-k.x,b.clientY-k.y),y=b.timeStamp-k.t;k=null,T<=10&&y<=450&&setTimeout(g,0);return}s.classList.contains("idle")||g()},{passive:!0,capture:!0}),window.addEventListener("pointercancel",()=>{k=null},{passive:!0,capture:!0}),window.addEventListener("wheel",()=>{s.classList.contains("has-tools")&&s.classList.contains("idle")||g()},{passive:!0,capture:!0}),window.addEventListener("keydown",g,{passive:!0,capture:!0}),window.addEventListener("focusin",b=>{var T,y;s.classList.contains("has-tools")&&s.classList.contains("idle")&&(b.target===document.getElementById("scene")||s.dataset.view==="setup"&&((y=(T=b.target)==null?void 0:T.closest)!=null&&y.call(T,"#profile")))||g()},{passive:!0,capture:!0}),document.addEventListener("visibilitychange",v),g(),{activity:g,startClock:w,stopClock:A}}const W=n=>document.getElementById(n),pi="xiaomi-year-2026",ns=n=>n.toLocaleString("zh-CN"),mi=n=>"¥"+ns(n),Ia=new Date,Ss=[Ia.getFullYear(),String(Ia.getMonth()+1).padStart(2,"0"),String(Ia.getDate()).padStart(2,"0")].join("-"),Za=new URLSearchParams(location.search).get("r");let Ue=rs(Za),ft=null;try{ft=rs(localStorage.getItem(pi))}catch{}const ls=Ue||ft||gt;function ce(n,e,t){const a=document.createElement(n);return e!=null&&(a.textContent=e),t&&(a.className=t),a}function As(n,e,t){const a=performance.now(),s=matchMedia("(prefers-reduced-motion:reduce)").matches?0:1200;function i(o){const r=s?Math.min(1,Math.max(0,(o-a)/s)):1;n.textContent=ns(Math.round(e*(1-(1-r)**3)))+t,r<1&&n.isConnected&&requestAnimationFrame(i)}i(a)}const qo=["聚车登场","年度里程","年度名场面","年度称号"];function Xo(n,e,t){const a=Qa(e),s=e.model==="ultra"?"SU7 Ultra":a.modelName,i="Xiaomi "+s+" · "+a.paintName,o=W("story-title"),r=W("story-detail");W("story").dataset.act=n,[...W("chapters").children].forEach((d,u)=>d.setAttribute("aria-current",String(u+1===n))),o.replaceChildren(),r.replaceChildren();const l=(d,u,p)=>{const g=ce("h2",u);return o.append(ce("div",d,"eyebrow"),g,ce("p",p)),g};function c(d){const u=ce("div",null,"metrics");for(const[p,g]of d){const x=ce("div");x.append(ce("b",g),ce("small",p)),u.append(x)}return r.append(u),u}const h=[e.name||"车友",e.city].filter(Boolean).join("  ·  ");if(n===1){l(h,"Xiaomi "+s,a.paintName);const d=ce("div",null,"first-line");d.append(ce("span",(e.dream?"期待相伴 ":"2026 相伴 ")+a.days+" 天")),e.plate&&d.append(ce("span",e.plate,"plate")),r.append(d),e.club&&r.append(ce("p",e.club))}else if(n===2){const d=l(e.dream?"2026 梦想里程":"2026 行驶里程","",i),u=ce("span");d.append(u,ce("small"," km")),As(u,e.km,"");const p=c([["绕地球",a.earth.toFixed(2)+" 圈"],["川藏南线",a.trips.toFixed(2)+" 趟"],["预计省油费",""]]);As(p.lastChild.firstChild,a.saved," 元"),r.append(ce("small","按百公里油费 60 元、电费 9 元估算","note"))}else if(n===3){const d=[e.city,e.far].filter(Boolean).join("  →  ");l(e.far?e.dream?"最想去的远方":"这一年，最远一程":"2026 年度名场面",d||s,e.club||i);const u=ce("div",null,"story-tags");for(const p of e.tags)u.append(ce("span",p));r.append(u,ce("p",a.comment,"comment"))}else{l((e.name||"我")+" 的 2026 "+(e.dream?"梦想":"车主")+"称号",a.title,"超越 "+a.percent+"% 的车友  ·  趣味估算");const d=ce("div",i,"final-car");r.append(d),c([[e.dream?"梦想里程":"年度里程",ns(e.km)+" km"],["预计省油费",mi(a.saved)],[e.dream?"期待相伴":"相伴时光",a.days+" 天"]]),r.append(ce("small",t?"左右滑动相机，360° 欣赏座驾":"拖动车身选角度，定格此刻","note"))}W("prev").textContent=n===1?t?"查看称号":"修改资料":"上一幕",W("prev").hidden=t&&n===4,W("next").textContent=n<4?"下一幕　→":t?"我也要生成我的 2026 总结":"定格生成我的 2026 海报",W("edit").hidden=!t&&n===1,W("edit").textContent=t?"我也要生成我的 2026 总结":"重新编辑",n===4&&t&&(W("edit").hidden=!0),W("share").hidden=t||n!==4,W("play-again").hidden=n!==4;for(const d of[o,r])matchMedia("(prefers-reduced-motion:reduce)").matches||d.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:560,easing:"cubic-bezier(.2,1,.3,1)"})}function Ko({scene:n,vehicle:e,selectVehicle:t,waitReady:a,toggleToolbar:s,showToast:i,clearOverlays:o}){const r=Uo(),{body:l}=document,c=W("profile"),h=_=>c.elements.namedItem(_),d=()=>l.dataset.view;let u,p=1,g=1,x=ls,v,w,A=0;const f=["name","city","date","club","plate","km","far","wish"],m=(_,I=_)=>{A++,o(),s(!0),l.dataset.view=_,n.setLayout(I),r.activity()};function k(_){p=_,W("step-heading").textContent=["选择你的座驾","记录用车轨迹","收藏你的名场面"][_-1],W("step-number").textContent="0"+_,document.querySelectorAll(".steps .step-pill").forEach((I,z)=>{I.classList.toggle("passed",z<_),I.classList.toggle("current",z+1===_)}),document.querySelectorAll("[data-step]").forEach(I=>I.hidden=Number(I.dataset.step)!==_),W("form-prev").hidden=_===1,W("form-next").firstElementChild.textContent=_===3?"生成我的 2026 总结":"下一步",c.scrollTop=0}function b(){const _=Math.max(0,Math.min(3e5,Number(h("km").value))),I=Qa({km:_}),z=Math.max(6e4,Math.ceil(_/3e4)*3e4);W("mileage").max=z,W("mileage").value=_,W("mileage").style.setProperty("--pct",`${Math.min(100,Math.max(0,_/z*100)).toFixed(2)}%`),W("earth").textContent=I.earth.toFixed(2),W("trips").textContent=I.trips.toFixed(2),W("saved").textContent=mi(I.saved)}function T(_){u.dream=_,document.querySelectorAll("[data-dream]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.dream===String(_)))),W("date-label").textContent=_?"预计提车日期（选填）":"提车日期",h("date").required=!_,h("date").max=_?"2100-01-01":Ss<"2026-12-31"?Ss:"2026-12-31",W("km-label").textContent=_?"2026 梦想里程":"2026 总里程",W("far-label").textContent=_?"最想去的城市":"最远去过的城市"}function y(){W("tag-count").textContent=u.tags.length?u.tags.length+" / 3":"最多选 3 个";for(const _ of W("tags").children)_.setAttribute("aria-pressed",String(u.tags.includes(_.textContent)))}function E(_){u=aa(_);for(const I of f)h(I).value=u[I];T(u.dream),b(),y(),k(1)}function C(){const _=ft||gt,I=Ue?_:e();Za&&history.replaceState(null,"",location.pathname),Ue=null,m("setup"),E(_),t(I.model,I.paint,!0)}function P(){m("garage"),s(!1)}function D(_){if(_<1||_>4)return;g=_,m("story","act"+_),Xo(_,x,!!Ue);const I=A;_===1&&n.replayIntro(),_===4&&a().then(z=>{z&&I===A&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&n.triggerFireworks(x.wish||"你好 2027")})}function B(){if(!ft&&!Ue)return C();x=Ue||ft,t(x.model,x.paint,!0),D(4)}for(const _ of It){const I=ce("button",_);I.type="button",I.onclick=()=>{if(u.tags.includes(_))u.tags=u.tags.filter(z=>z!==_);else if(u.tags.length<3)u.tags.push(_);else return i("最多选 3 个名场面，点已选标签可取消");y()},W("tags").append(I)}document.querySelectorAll("[data-dream]").forEach(_=>_.onclick=()=>{const I=_.dataset.dream==="true";I!==u.dream&&(h("date").value=I?"":gt.date),T(I)}),W("mileage").oninput=()=>{h("km").value=W("mileage").value,b()},h("km").oninput=b,W("random-wish").onclick=()=>{const _=Io.filter(I=>I!==h("wish").value);h("wish").value=_[Math.floor(Math.random()*_.length)]},W("skip").onclick=P,W("form-prev").onclick=()=>k(p-1),document.querySelectorAll(".steps .step-pill").forEach(_=>{_.style.cursor="pointer",_.onclick=()=>{const I=Number(_.dataset.stepNav);I<p?k(I):I===p+1&&c.requestSubmit()}}),c.onsubmit=async _=>{if(_.preventDefault(),p===1)return k(2);for(const fe of f){const q=h(fe);if(!q.closest("section").hidden&&(q.setCustomValidity(ci(q.value)?"请勿输入真实车牌":q.required&&!q.value.trim()?"请填写这一项":""),!q.reportValidity()))return}if(p===2)return k(3);const I=Object.fromEntries(f.map(fe=>[fe,h(fe).value])),z=aa({...I,...e(),tags:u.tags,dream:u.dream}),N=A;W("form-next").disabled=!0;const H=await a();if(W("form-next").disabled=!1,N!==A)return;if(!H)return i("车辆尚未就绪，请返回重新选车");const ee=new URL(Ba(z)).searchParams.get("r");ft=x=rs(ee)||z;try{localStorage.setItem(pi,ee)}catch{}D(1)},qo.forEach((_,I)=>{const z=ce("button",null);z.append(ce("em","0"+(I+1)),document.createTextNode(_)),z.onclick=()=>D(I+1),W("chapters").append(z)}),W("prev").onclick=()=>g>1?D(g-1):Ue?D(4):C(),W("next").onclick=()=>g<4?D(g+1):Ue?C():O(),W("edit").onclick=C,W("play-again").onclick=()=>D(1),W("to-garage").onclick=W("btn-garage").onclick=P,W("garage-recap").onclick=B;async function O(){const _=A,I=W("next"),z=I.textContent;I.disabled=!0,I.textContent="正在定格…";try{const N=n.capturePosterFrame(),{createPoster:H}=await Bo(async()=>{const{createPoster:fe}=await import("./poster-bGABFH0G.js");return{createPoster:fe}},[],import.meta.url),ee=await H({frame:N,profile:x,stats:Qa(x),url:Ba(x)});if(A!==_)return;W("poster-img").src=W("save-png").href=ee.toDataURL("image/png"),W("poster-sheet").hidden=!1,W("poster-close").focus({preventScroll:!0}),r.activity()}catch{i("海报生成失败，请重试")}finally{I.disabled=!1,_===A&&(I.textContent=z)}}function M(){W("poster-sheet").hidden=!0,W("poster-img").removeAttribute("src"),W("save-png").removeAttribute("href"),W("manual-copy").hidden=!0,W("next").focus({preventScroll:!0}),r.activity()}W("poster-close").onclick=M,W("poster-sheet").onclick=_=>{_.target===W("poster-sheet")&&M()},W("share").onclick=W("copy-url").onclick=async()=>{const _=Ba(x);try{await navigator.clipboard.writeText(_),i("专属分享链接已复制")}catch{if(W("poster-sheet").hidden)return window.prompt("复制你的专属分享链接",_);const I=W("manual-copy");I.hidden=!1,I.value=_,I.select()}};function R(){d()==="clock"?(m(v,v==="story"?"act"+g:v),w==="particles"&&n.setCarDisplayMode("particles"),r.stopClock()):(v=d(),w=n.carDisplayMode,m("clock"),r.startClock())}return W("btn-screen").onclick=W("exit-clock").onclick=R,W("clock-toggle-mode").onclick=()=>{n.toggleScreensaverMode(),r.activity()},W("clock-mood").onclick=()=>{n.cyclePortalMood(),r.activity()},W("clock-next-shot").onclick=()=>{n.nextClockShot(),r.activity()},W("clock-settings").onclick=()=>{R(),s(!1)},Vo(n.canvas,()=>n.replayIntro(),_=>{d()==="story"&&g<4&&W("poster-sheet").hidden&&D(g+_)}),window.addEventListener("keydown",_=>{var I,z;_.key==="Escape"&&(!W("poster-sheet").hidden||d()==="clock")?(_.preventDefault(),d()==="clock"?R():M()):d()==="story"&&W("poster-sheet").hidden&&!((z=(I=_.target).matches)!=null&&z.call(I,"input,select,textarea"))&&(_.key==="ArrowRight"&&D(g+1),_.key==="ArrowLeft"&&D(g-1))}),Ue?D(4):(E(ft||gt),P(),Za&&i("分享链接无法读取，已为你打开自由车库")),{activity:r.activity,toggleClock:R}}const Cs={type:"change"},cs={type:"start"},gi={type:"end"},ga=new Xi,Ts=new Qs,Yo=Math.cos(70*G.DEG2RAD),ue=new F,Me=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oa=1e-6;class jo extends qi{constructor(e,t=null){super(e,t),this.state=se.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rt.ROTATE,MIDDLE:Rt.DOLLY,RIGHT:Rt.PAN},this.touches={ONE:At.ROTATE,TWO:At.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Aa,this._lastTargetPosition=new F,this._quat=new Aa().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ta,this._sphericalDelta=new ta,this._scale=1,this._panOffset=new F,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new F,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zo.bind(this),this._onPointerDown=Qo.bind(this),this._onPointerUp=Jo.bind(this),this._onContextMenu=or.bind(this),this._onMouseWheel=tr.bind(this),this._onKeyDown=ar.bind(this),this._onTouchStart=sr.bind(this),this._onTouchMove=ir.bind(this),this._onMouseDown=$o.bind(this),this._onMouseMove=er.bind(this),this._interceptControlDown=rr.bind(this),this._interceptControlUp=nr.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cs),this.update(),this.state=se.NONE}update(e=null){const t=this.object.position;ue.copy(t).sub(this.target),ue.applyQuaternion(this._quat),this._spherical.setFromVector3(ue),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(a)&&isFinite(s)&&(a<-Math.PI?a+=Me:a>Math.PI&&(a-=Me),s<-Math.PI?s+=Me:s>Math.PI&&(s-=Me),a<=s?this._spherical.theta=Math.max(a,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+s)/2?Math.max(a,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=o!=this._spherical.radius}if(ue.setFromSpherical(this._spherical),ue.applyQuaternion(this._quatInverse),t.copy(this.target).add(ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=ue.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),i=!!l}else if(this.object.isOrthographicCamera){const r=new F(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ga.origin.copy(this.object.position),ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ga.direction))<Yo?this.object.lookAt(this.target):(Ts.setFromNormalAndCoplanarPoint(this.object.up,this.target),ga.intersectPlane(Ts,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Oa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oa||this._lastTargetPosition.distanceToSquared(this.target)>Oa?(this.dispatchEvent(Cs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Me/60*this.autoRotateSpeed*e:Me/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ue.setFromMatrixColumn(t,0),ue.multiplyScalar(-e),this._panOffset.add(ue)}_panUp(e,t){this.screenSpacePanning===!0?ue.setFromMatrixColumn(t,1):(ue.setFromMatrixColumn(t,0),ue.crossVectors(this.object.up,ue)),ue.multiplyScalar(e),this._panOffset.add(ue)}_pan(e,t){const a=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ue.copy(s).sub(this.target);let i=ue.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/a.clientHeight,this.object.matrix),this._panUp(2*t*i/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),s=e-a.left,i=t-a.top,o=a.width,r=a.height;this._mouse.x=s/o*2-1,this._mouse.y=-(i/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Me*this._rotateDelta.x/t.clientHeight),this._rotateUp(Me*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(a,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(a,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),a=e.pageX-t.x,s=e.pageY-t.y,i=Math.sqrt(a*a+s*s);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const a=this._getSecondPointerPosition(e),s=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._rotateEnd.set(s,i)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Me*this._rotateDelta.x/t.clientHeight),this._rotateUp(Me*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(a,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),a=e.pageX-t.x,s=e.pageY-t.y,i=Math.sqrt(a*a+s*s);this._dollyEnd.set(0,i),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function Qo(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Zo(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Jo(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gi),this.state=se.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $o(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=se.DOLLY;break;case Rt.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}break;case Rt.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(cs)}function er(n){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function tr(n){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(n.preventDefault(),this.dispatchEvent(cs),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gi))}function ar(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function sr(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case At.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=se.TOUCH_ROTATE;break;case At.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case At.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=se.TOUCH_DOLLY_PAN;break;case At.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(cs)}function ir(n){switch(this._trackPointer(n),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=se.NONE}}function or(n){this.enabled!==!1&&n.preventDefault()}function rr(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nr(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bi=`
  float finishDistance(vec3 p, float phase) {
    return p.x + .38*p.y - .10*p.z*p.z + mix(-6.9, 7.65, phase);
  }
  float paintAmount(vec3 p, float phase) {
    return smoothstep(-1.2, 1.2, finishDistance(p, phase));
  }
`,hs=bi+`
  bool isCoated(vec3 p, float phase) {
    if (phase <= 0.) return false;
    if (phase >= 1.) return true;
    float d = finishDistance(p, phase);
    vec3 cell=fract(gl_FragCoord.xyx*vec3(.1031,.103,.0973));
    cell+=dot(cell,cell.yzx+33.33);
    float sampleAt=fract((cell.x+cell.y)*cell.z);
    return sampleAt < smoothstep(-.46, .46, d);
  }
`,lr=`
  // Material-bound catchlight: tight on a shoulder, soft on a flat panel.
  float angle = 1. - clamp(abs(dot(normal, normalize(vViewPosition))),0.,1.);
  float crest = angle*angle;
  float travel = finishDistance(vCarPoint, uSolid);
  float edge = exp(-5.4*travel*travel);
  float coat = finishDistance(vCarPoint, uPaintPhase);
  float polish = exp(-2.4*coat*coat);
  vec3 pearl = mix(vec3(.84,.93,1.),sqrt(diffuseColor.rgb),.24);
  outgoingLight += pearl*(.13 + .66*crest)*(edge + .39*polish);

  if (uInspect.w > .001) {
    vec3 offset = (vCarPoint-uInspect.xyz)*vec3(.70,1.65,.77);
    outgoingLight += uInspect.w*exp(-dot(offset,offset))*
                     (.22*outgoingLight + pearl*(.012 + .075*crest));
  }
  if (uTouch.w < 1.) {
    float dx = abs(vCarPoint.x-uTouch.x);
    float t = uTouch.w;
    float trail = dx - 10.7*t*(1.56 - .38*t);
    float light = exp(-trail*trail*.78) * smoothstep(0.,.065,t) * (1.-smoothstep(.63,.94,t));
    float belt = vCarPoint.y - (uBelt - vCarPoint.x*(.052 + .012*vCarPoint.x));
    float waist = exp(-belt*belt*22.);
    float ribbon = exp(-belt*belt*240.)*smoothstep(.85,1.58,abs(vCarPoint.z));
    vec3 tint = mix(pearl,sqrt(diffuseColor.rgb),.6);
    outgoingLight += light*(outgoingLight*(.35+.66*waist) +
                      tint*(.012+.14*crest+.088*waist) + pearl*.44*ribbon);
  }
`;function cr(n,e){const t=new Set,a=new Set;n.solidGroup.traverse(i=>{var o;if(!(!i.isMesh||(o=i.userData)!=null&&o.spinWheel))for(const r of Array.isArray(i.material)?i.material:[i.material])a.add(r)});const s=new Map;n.solidGroup.traverse(i=>{var c;if(!i.isMesh)return;const o=!!((c=i.userData)!=null&&c.spinWheel),l=(Array.isArray(i.material)?i.material:[i.material]).map(h=>o&&a.has(h)?(s.has(h)||s.set(h,h.clone()),s.get(h)):h);o&&(i.material=Array.isArray(i.material)?l:l[0]);for(const h of l){if(t.has(h))continue;t.add(h);const d=n.glassMaterials.includes(h),u=n.paintMaterials.includes(h);h.transparent=d,h.opacity=d?h.userData.baseOpacity??h.opacity:1,h.depthWrite=!d,h.fog=!1,u&&(h.ior=1.52);const p=h.onBeforeCompile,g=h.customProgramCacheKey();h.customProgramCacheKey=()=>g+(u?":paint":o?":wheel":":finish"),h.onBeforeCompile=function(x,v){p.call(this,x,v);for(const w of["uCarInverse","uCarMatrix","uHubs","uAxleRadii","uWheelAngle","uSolid","uPaintPhase","uPaintDelta","uInspect","uTouch","uBelt"])x.uniforms[w]=e[w];o?x.vertexShader=`uniform mat4 uCarInverse, uCarMatrix;
uniform vec4 uHubs;
uniform vec2 uAxleRadii;
uniform float uWheelAngle;
varying vec3 vCarPoint;
`+x.vertexShader.replace("#include <normal_vertex>",`
                #include <normal_vertex>
                #ifndef FLAT_SHADED
                if (abs(uWheelAngle) > 0.0001) {
                  float wAngN = -uWheelAngle;
                  float wCN = cos(wAngN), wSN = sin(wAngN);
                  vec3 carN = mat3(uCarInverse) * (mat3(modelMatrix) * objectNormal);
                  carN.xy = mat2(wCN, wSN, -wSN, wCN) * carN.xy;
                  vNormal = normalize(mat3(viewMatrix) * (mat3(uCarMatrix) * carN));
                }
                #endif
              `).replace("#include <project_vertex>",`
                #include <project_vertex>
                vCarPoint = (uCarInverse * modelMatrix * vec4(transformed,1.)).xyz;
                if (abs(uWheelAngle) > 0.0001) {
                  bool frontW = vCarPoint.x >= 0.0;
                  float wAxleX = frontW ? uHubs.x : uHubs.y;
                  float wAxleY = -1.78 + (frontW ? uAxleRadii.x : uAxleRadii.y);
                  float wAng = -uWheelAngle;
                  float wC = cos(wAng), wS = sin(wAng);
                  vec3 spinP = vCarPoint;
                  spinP.xy = mat2(wC, wS, -wS, wC) * (vCarPoint.xy - vec2(wAxleX, wAxleY)) + vec2(wAxleX, wAxleY);
                  vCarPoint = spinP;
                  mvPosition = viewMatrix * (uCarMatrix * vec4(spinP, 1.0));
                  gl_Position = projectionMatrix * mvPosition;
                }
              `):x.vertexShader=`uniform mat4 uCarInverse; varying vec3 vCarPoint;
`+x.vertexShader.replace("#include <project_vertex>",`
              #include <project_vertex>
              vCarPoint = (uCarInverse * modelMatrix * vec4(transformed,1.)).xyz;
            `),x.fragmentShader=`
          varying vec3 vCarPoint;
          uniform float uSolid, uPaintPhase, uBelt;
          uniform vec3 uPaintDelta;
          uniform vec4 uInspect, uTouch;
          ${hs}
        `+x.fragmentShader.replace("#include <clipping_planes_fragment>",`
            #include <clipping_planes_fragment>
            if (!isCoated(vCarPoint, uSolid)) discard;
          `),u&&(x.fragmentShader=x.fragmentShader.replace("#include <logdepthbuf_fragment>",`
              #include <logdepthbuf_fragment>
              diffuseColor.rgb = max(vec3(0.), diffuseColor.rgb +
                uPaintDelta*(paintAmount(vCarPoint, uPaintPhase)-uPaintPhase));
            `).replace("#include <opaque_fragment>",lr+`
#include <opaque_fragment>`))}}})}function hr(n){const e=new Zs;e.background=new S(131847);const t=new Ra(40,64,32),a=new te({side:Ea,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;

      float square(float a) { return a*a; }
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;

        // 1. Deep velvet dark-studio obsidian backdrop
        vec3 col = vec3(0.012, 0.016, 0.025);

        // 2. Seamless 360° automotive cyclorama horizon light band
        //    Creates the signature dark-sky / silver-horizon / dark-lower-body liquid split on doors & glass!
        float horBand = exp(-square((y - 0.12) / 0.074)) * smoothstep(-0.04, 0.06, y);
        // Smooth organic azimuth variation (never square cutouts!)
        float azFlow = 0.72 + 0.28 * cos(atan(d.z, d.x) * 2.0 - 0.55);
        vec3 horTint = mix(vec3(0.84, 0.91, 1.0), vec3(1.0, 0.96, 0.90), 0.35 + 0.35 * d.x);
        col += horTint * horBand * azFlow * 1.22;

        // 3. Continuous longitudinal overhead studio light ribbon (spans smoothly nose-to-tail over X-axis)
        float stripZ = exp(-square((d.z + 0.16) / 0.138));
        float stripTop = smoothstep(0.32, 0.78, y);
        float stripLen = 0.45 + 0.55 * exp(-square(d.x / 0.88));
        col += vec3(0.92, 0.96, 1.0) * stripZ * stripTop * stripLen * 2.45;

        // 4. Broad silky upper-shoulder cyclorama glow (wraps smoothly around greenhouse & fender shoulders)
        float shoulderElev = exp(-square((y - 0.52) / 0.126));
        float shoulderSide = smoothstep(0.18, 0.78, abs(d.z)) * (0.62 + 0.38 * exp(-square(d.x / 0.92)));
        vec3 shoulderTint = d.z >= 0.0 ? vec3(0.98, 0.96, 0.93) : vec3(0.82, 0.90, 1.0);
        col += shoulderTint * shoulderElev * shoulderSide * 0.90;

        // 5. Soft nose & tail sculptural rim haze (wide smooth cosine lobe — zero sharp box edges!)
        float frontLobe = pow(max(0.0, dot(d, normalize(vec3(0.86, 0.34, 0.36)))), 7.0);
        float rearLobe = pow(max(0.0, dot(d, normalize(vec3(-0.86, 0.36, -0.34)))), 7.0);
        col += vec3(1.0, 0.95, 0.88) * frontLobe * 0.42;
        col += vec3(0.80, 0.89, 1.0) * rearLobe * 0.43;

        // 6. Subtle studio floor bounce so lower rocker panels, wheel spokes & brake calipers show crisp form
        float floorBounce = (1.0 - smoothstep(-0.28,0.02,y)) * (0.45 + 0.55 * exp(-square(y + 0.45) * 3.0));
        col += vec3(0.054, 0.063, 0.082) * floorBounce;

        // Soft highlight compression keeps HDR reflections razor-crisp & silky without triggering square bloom artifacts
        col = col / (1.0 + col * 0.18);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),s=new Y(t,a);e.add(s);const i=new Ki(n),o=i.fromScene(e,.015);return i.dispose(),t.dispose(),a.dispose(),o}function oa({tint:n="#060c16",baseOpacity:e=.42,edgeMultiplier:t=2.15,roughness:a=.042,metalness:s=.08,envMapIntensity:i=1.65}={}){const o=new V({color:new S(n),roughness:a,metalness:s,ior:1.52,clearcoat:.32,clearcoatRoughness:.036,specularIntensity:.77,envMapIntensity:i,side:$,transparent:!0,opacity:e+.085,depthWrite:!1});o.userData.baseOpacity=o.opacity;const r=t.toFixed(3);return o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <dithering_fragment>",`
      {
        vec3 gN = normalize(vNormal);
        vec3 gV = normalize(vViewPosition);
        float gNdotV = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float gFresnel = pow(1.0 - gNdotV, 2.35);
        gl_FragColor.a = clamp(gl_FragColor.a * mix(1.0, ${r}, gFresnel), 0.0, 0.94);
      }
      #include <dithering_fragment>
      `)},o.customProgramCacheKey=()=>`automotive-fresnel-glass-v1-${r}`,o}const Ps={"matte-white":{color:"#cfd7e3",metalness:.28,roughness:.34,clearcoat:.44,clearcoatRoughness:.24,envMapIntensity:1.28},"aqua-blue":{color:"#118dc4",metalness:.58,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65},"olive-green":{color:"#466138",metalness:.64,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.68},"elegant-gray":{color:"#69727d",metalness:.68,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65},"meteor-blue":{color:"#6b8fae",metalness:.56,roughness:.21,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6},"radiant-purple":{color:"#6b40bd",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7},"lava-orange":{color:"#db3d0e",metalness:.56,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.62},"basalt-gray":{color:"#3c424c",metalness:.72,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.72},"pearl-white":{color:"#dce3ee",metalness:.26,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.48},"obsidian-black":{color:"#0e1117",metalness:.58,roughness:.14,clearcoat:1,clearcoatRoughness:.028,envMapIntensity:1.98},"brilliant-magenta":{color:"#ad1856",metalness:.64,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.68},"capri-blue":{color:"#0d549e",metalness:.66,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.72},"crimson-red":{color:"#a8171e",metalness:.62,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.68},"indigo-green":{color:"#1b4741",metalness:.68,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.72},"flowing-gold-pink":{color:"#c98e97",metalness:.48,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.56},"lightning-yellow":{color:"#e2b20c",metalness:.4,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.55},"space-silver":{color:"#a8b4c4",metalness:.86,roughness:.16,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.78},"parrot-green":{color:"#216347",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"emerald-green":{color:"#115e46",metalness:.68,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.72},"titanium-metal":{color:"#80878e",metalness:.8,roughness:.18,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.74},"celadon-cyan":{color:"#7da3a6",metalness:.5,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.58},"danxia-purple":{color:"#572d5c",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"deep-sea-blue":{color:"#173866",metalness:.7,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.76},"distant-mountain-cyan":{color:"#416361",metalness:.62,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.66},"butterfly-valley-blue":{color:"#255380",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"volcanic-gray":{color:"#46484e",metalness:.7,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"cool-khaki":{color:"#7d7766",metalness:.54,roughness:.22,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.58},"burgundy-red":{color:"#631521",metalness:.68,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.74},"glacier-blue-silver":{color:"#5ab4c4",metalness:.74,roughness:.17,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.76},"liquid-mercury":{color:"#bcc8d8",metalness:.92,roughness:.12,clearcoat:1,clearcoatRoughness:.028,envMapIntensity:1.88},"carbon-stealth":{color:"#10141c",metalness:.62,roughness:.14,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.92},"gt-blaze-orange":{color:"#e04510",metalness:.58,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.68},"nebula-violet":{color:"#5a36c4",metalness:.72,roughness:.17,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.76}};function Ne(n){return n&&Ps[n.id]?Ps[n.id]:{color:(n==null?void 0:n.carBody)||"#cfd7e3",metalness:.58,roughness:.21,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.6}}function Vt(n,e,t,a){n.color.lerp(e,a),t&&(n.metalness+=(t.metalness-n.metalness)*a,n.roughness+=(t.roughness-n.roughness)*a,"clearcoat"in n&&(n.clearcoat+=(t.clearcoat-n.clearcoat)*a,n.clearcoatRoughness+=(t.clearcoatRoughness-n.clearcoatRoughness)*a),n.envMapIntensity+=(t.envMapIntensity-n.envMapIntensity)*a)}function dr(n){const e=new Yi(12768496,461328,.1);n.add(e);const t=new ka(16775924,1.65);t.position.set(6.5,15,7.5),n.add(t);const a=new ka(11785215,1.02);a.position.set(-11,5.5,-9),n.add(a);const s=new ka(16769190,.38);return s.position.set(-7.5,2.6,11),n.add(s),{hemi:e,keyLight:t,rimCool:a,rimWarm:s}}const yi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ra{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ur=new Js(-1,1,1,-1,0,1);class fr extends ze{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}}const pr=new fr;class vi{constructor(e){this._mesh=new Y(pr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ur)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class wi extends ra{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qa.clone(e.uniforms),this.material=new te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vi(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _s extends ra{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const s=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class mr extends ra{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gr{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new Z);this._width=a.width,this._height=a.height,t=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wi(yi),this.copyPass.material.blending=ji,this.clock=new $s}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let s=0,i=this.passes.length;s<i;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),o.needsSwap){if(a){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}_s!==void 0&&(o instanceof _s?a=!0:o instanceof mr&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class br extends ra{constructor(e,t,a=null,s=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new S}render(e,t,a){const s=e.autoClear;e.autoClear=!1;let i,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const yr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ot extends ra{constructor(e,t,a,s){super(),this.strength=t!==void 0?t:1,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new Z(e.x,e.y):new Z(256,256),this.clearColor=new S(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(i,o,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Qe(i,o,{type:Ze});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new Qe(i,o,{type:Ze});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),i=Math.round(i/2),o=Math.round(o/2)}const r=yr;this.highPassUniforms=qa.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new te({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Z(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=yi;this.copyUniforms=qa.clone(h.uniforms),this.blendMaterial=new te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ae,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new S,this.oldClearAlpha=1,this.basic=new pt,this.fsQuad=new vi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(a,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(a,s),this.renderTargetsVertical[i].setSize(a,s),this.separableBlurMaterials[i].uniforms.invSize.value=new Z(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,t,a,s,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ot.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ot.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new te({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new te({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ot.BlurDirectionX=new Z(1,0);Ot.BlurDirectionY=new Z(0,1);function vr(n=20261225){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function X(n,e){if(e<=n[0][0])return n[0][1];const t=n.length-1;if(e>=n[t][0])return n[t][1];let a=0;for(;a<t-1&&e>n[a+1][0];)a++;const[s,i]=n[a],[o,r]=n[a+1],l=(e-s)/Math.max(1e-6,o-s),c=a===0?(r-i)/(o-s):.5*((r-i)/(o-s)+(i-n[a-1][1])/(s-n[a-1][0])),h=a+1===t?(r-i)/(o-s):.5*((n[a+2][1]-r)/(n[a+2][0]-o)+(r-i)/(o-s)),d=l*l,u=d*l,p=2*u-3*d+1,g=u-2*d+l,x=-2*u+3*d,v=u-d,w=o-s;return p*i+g*w*c+x*r+v*w*h}const Sa=10.6,ie=-1.75,Ct=3.1,Tt=-3.22,Ie=.74,Re=ie+Ie,Kt=1.94,Be=[[0,.86],[.022,1.62],[.055,1.9],[.135,2.04],[.24,2.46],[.37,2.86],[.48,3.02],[.54,3.04],[.62,2.94],[.71,2.4],[.765,1.88],[.85,1.62],[.935,1.32],[.982,1.02],[1,.62]],nt=[[0,.86],[.025,1.68],[.08,1.88],[.2,2.04],[.36,1.93],[.56,1.81],[.74,1.75],[.83,1.72],[.915,1.44],[.975,1.06],[1,.62]],ba=[[0,.5],[.07,.34],[.18,.27],[.5,.26],[.84,.27],[.955,.25],[1,.36]],ve=[[0,1.24],[.03,1.72],[.1,1.97],[.21,2.09],[.36,2],[.52,1.94],[.7,1.98],[.81,2.05],[.9,1.89],[.96,1.5],[.99,1.04],[1,.48]],Ga=[[.11,.88],[.22,1.15],[.36,1.3],[.5,1.35],[.62,1.3],[.72,1.2],[.77,1.38]];function pe(n){return(n-.5)*Sa}function wr(n,e){const t=Ie*1.13,a=n-Ct,s=e-Re;if(a*a+s*s<t*t&&e<Re+t*.96)return 1;const i=n-Tt,o=e-Re;return i*i+o*o<t*t&&e<Re+t*.96?-1:0}function Rs(n,e){const t=wr(n,e);if(t===0)return[n,e,!1];const a=t===1?Ct:Tt,s=Ie*1.15,i=Math.atan2(Math.max(.05,e-Re),n-a),o=Math.max(-.18,Math.min(Math.PI+.18,i));return[a+Math.cos(o)*s,Re+Math.sin(o)*s,!0]}function xr(n,e){const t=new Float32Array(n*3),a=new Float32Array(n),s=new Float32Array(n),i=Math.floor(n*.43),o=Math.floor(n*.14),r=Math.floor(n*.1),l=Math.floor(n*.055),c=Math.floor(n*.075),h=Math.floor(n*.032),d=Math.floor(n*.105),u=Math.floor(n*.025),p=n-i-o-r-l-c-h-d-u;let g=0;const x=(w,A,f,m,k)=>{g>=n||(t[g*3]=w,t[g*3+1]=A,t[g*3+2]=f,a[g]=m,s[g]=k,g++)};for(let w=0;w<i;w++){const A=e();if(A<.52){const f=e()<.5?1:-1,m=.012+e()*.976,k=pe(m),b=ie+X(ba,m),T=ie+X(nt,m),y=e(),E=b+y*(T-b),[C,P,D]=Rs(k,E),B=Math.max(.005,Math.min(.995,C/Sa+.5)),O=X(ve,B),M=Math.sin(y*Math.PI),R=y<.24?.87+.13*(y/.24):1,_=y>.82?1-.06*((y-.82)/.18):1,I=D?1.03:1,z=f*O*(.94+.06*M)*R*_*I;let N=0;y<.12&&B>.16&&B<.84?N=2:(D||y>.88)&&(N=1),x(C,P,z,N,D?.98:.82+e()*.45)}else if(A<.8){const f=e()<.78,m=f?.765+e()*.225:.025+e()*.125,k=pe(m),b=X(ve,m),T=e()*2-1,y=Math.abs(T),E=T*b*.96,C=ie+X(Be,m),P=ie+X(nt,m);let D,B=0;if(f){const O=Math.pow(Math.sin(Math.min(1,y)*Math.PI*.88),1.6),M=Math.exp(-Math.pow(y/.46,2))*.1*(1-(m-.765)/.23);D=C+(P-C)*O*.85-M;const R=y<.56&&m>.78&&m<.955;Math.abs(y-.26)<.065&&m>.82&&m<.9?(D-=.045,B=1):R?B=2:B=0}else{const O=Math.cos(y*Math.PI*.5);D=P+(C-P)*O,B=0}x(k,D,E,B,B===2?.78+e()*.35:.82+e()*.42)}else if(A<.91){const f=e()*2-1,m=Math.abs(f),k=e(),b=.996-Math.pow(m,2.2)*.085-(1-k)*.018,T=pe(b),y=X(ve,Math.min(.995,b)),E=f*y*.95,C=ie+X(ba,b),P=ie+X(Be,b),D=C+k*(P-C),B=k<.46&&m<.55,O=k>.16&&k<.62&&m>.66&&m<.85;x(T,D,E,B||O?2:0,.84+e()*.4)}else{const f=e()*2-1,m=Math.abs(f),k=e(),b=.004+Math.pow(m,2.1)*.055+(1-k)*.012,T=pe(b),y=X(ve,Math.max(.005,b)),E=f*y*.95,C=ie+X(ba,b),P=ie+X(nt,b),D=C+k*(P-C),O=k<.34&&m<.72?2:0;x(T,D,E,O,.84+e()*.4)}}for(let w=0;w<r;w++)if(e()<.56){const f=.135+e()*.63,m=pe(f),k=X(Ga,f),b=e()*2-1,T=b*k,y=ie+X(Be,f),E=-.1*b*b;x(m,y+E,T,3,.76+e()*.38)}else{const f=e()<.5?1:-1,m=.19+e()*.56,k=pe(m),b=e(),T=ie+X(nt,m),y=ie+X(Be,m)-.1,E=X(ve,m)*.93,C=X(Ga,m),P=f*(E+(C-E)*Math.pow(b,.85)),D=T+(y-T)*b;x(k,D,P,3,.72+e()*.35)}for(let w=0;w<o;w++){const A=e(),f=e()<.5?1:-1;if(A<.22){const m=.15+e()*.62,k=pe(m),b=ie+X(Be,m)-.09,T=f*X(Ga,m);x(k,b,T,1,1.05+e()*.35)}else if(A<.42){const m=.05+e()*.91,k=pe(m),b=ie+X(nt,m),T=f*X(ve,m)*.96;x(k,b,T,1,1+e()*.35)}else if(A<.56){const m=e(),k=.775+m*.18,b=pe(k),T=X(ve,k),y=.56*Math.pow(1-Math.max(0,(m-.7)/.3)*.35,.8),E=f*T*y,C=ie+X(Be,k),P=ie+X(nt,k),D=C+(P-C)*.55;x(b,D,E,1,1.02+e()*.32)}else if(A<.72){const m=.02+e()*.96,k=pe(m),b=ie+X(ba,m)+.04,[T,y]=Rs(k,b),E=Math.max(.01,Math.min(.99,T/Sa+.5)),C=f*X(ve,E)*.88;x(T,y,C,1,.95+e()*.3)}else if(A<.84){const k=e()<.5?Ct:Tt,b=Ie*1.15,T=-.14+e()*(Math.PI+.28),y=k+Math.cos(T)*b,E=Re+Math.sin(T)*b,C=Math.max(.01,Math.min(.99,y/Sa+.5)),P=f*(X(ve,C)*1.01);x(y,E,P,1,1.06+e()*.32)}else if(A<.93){const m=.02+e()*.97,k=pe(m),b=ie+X(Be,m)+.015;x(k,b,(e()-.5)*.06,1,.98+e()*.3)}else{const m=.675+(e()-.5)*.032,k=pe(m),b=ie+X(nt,.675)+.06,T=X(ve,.675),y=e(),E=f*(T*.92+.08+y*.34),C=b+Math.sin(y*Math.PI)*.14+(e()-.5)*.09;x(k,C,E,2,.95+e()*.35)}}for(let w=0;w<l;w++){const A=w%2===0?1:-1,f=e(),m=e(),k=.962-m*.105,b=pe(k),T=X(ve,k),y=.6+Math.pow(m,.72)*.37,E=A*(T*y+.02),C=ie+X(Be,k)+.06,P=Math.sin(m*Math.PI);let D,B;if(f<.42)D=C+(e()-.5)*.025,B=1.45+e()*.55;else if(f<.72){const O=e()<.5?1:-1;D=C+O*(.04+.16*P),B=1.15+e()*.45}else{const O=(Math.floor(e()*2)===0?.32:.64)+(e()-.5)*.1,M=.962-O*.105,R=pe(M),_=X(ve,M),I=A*(_*(.6+Math.pow(O,.72)*.37)+.04),z=ie+X(Be,M)+.06+(e()<.5?.085:-.075)+(e()-.5)*.035;x(R,z,I,4,1.55+e()*.6);continue}x(b,D,E,4,B)}for(let w=0;w<c;w++){const A=e(),f=e()*2-1,m=Math.abs(f),k=.02+Math.pow(m,2.3)*.068,b=pe(k),T=X(ve,k),y=f*T*.96,E=ie+1.66+.05*Math.pow(m,1.8);if(A<.46){const C=E+(e()-.5)*.032;x(b,C,y,5,1.48+e()*.55)}else if(A<.86){const C=e()<.5?1:-1,P=e()*Math.PI*2,D=.72+Math.cos(P)*.25,B=.02+Math.pow(Math.min(1,D),2.3)*.072,O=pe(B),M=X(ve,B),R=C*M*Math.min(.985,D),_=ie+1.68+Math.sin(P)*.135;x(O,_,R,5,1.38+e()*.52)}else{const C=e()<.5?1:-1,D=.34+e()*.28,B=.012+D*D*.025,O=pe(B),M=X(ve,B);x(O,ie+.68+(e()-.5)*.025,C*M*D,5,1.05+e()*.3)}}for(let w=0;w<h;w++){const A=e()*2-1,f=Math.abs(A),k=A*1.46,b=e(),T=Math.exp(-Math.pow((f-.62)/.26,2))*.11,y=-Math.exp(-Math.pow(f/.22,2))*.045,E=.032+b*.068+f*f*.022,C=pe(E),D=ie+X(Be,E)+.18+(1-b)*.14+T+y-f*f*.08;x(C,D,k,9,b<.25?1.18+e()*.35:.92+e()*.3)}const v=[[Ct,Re,Kt,1,!0],[Ct,Re,-Kt,-1,!0],[Tt,Re,Kt,1,!1],[Tt,Re,-Kt,-1,!1]];for(let w=0;w<d;w++){const[A,f,m,k]=v[w%4],b=e(),T=e()*Math.PI*2;if(b<.36){const y=Ie*(.8+e()*.2),E=k*(-.02-e()*.44);x(A+Math.cos(T)*y,f+Math.sin(T)*y,m+E,2,.78+e()*.32)}else if(b<.64){const y=Ie*(.74+(e()-.5)*.05),E=k*(.01-e()*.08);x(A+Math.cos(T)*y,f+Math.sin(T)*y,m+E,6,1.05+e()*.35)}else if(b<.92){const E=Math.floor(e()*7)/7*Math.PI*2+.18+(e()-.5)*.095,C=.18+e()*.57,P=Ie*C,D=-k*(1-C)*.09;x(A+Math.cos(E)*P,f+Math.sin(E)*P,m+D,6,1.02+e()*.32)}else{const y=Ie*(e()<.45?.15*e():.54+(e()-.5)*.04),E=-k*.11;x(A+Math.cos(T)*y,f+Math.sin(T)*y,m+E,6,.85+e()*.28)}}for(let w=0;w<u;w++){const A=e()<.68,f=e()<.5?1:-1,m=A?Ct:Tt,k=f*(Kt-.1);let b,T;A?(b=Math.PI+(e()-.52)*1.02,T=Ie*(.44+e()*.24)):(b=(e()-.5)*.58,T=Ie*(.46+e()*.15));const y=(e()-.5)*.08;x(m+Math.cos(b)*T,Re+Math.sin(b)*T,k+y,7,A?1.48+e()*.45:1.25+e()*.35)}for(let w=0;w<p;w++){const A=e(),f=e()*Math.PI*2;if(A<.58){const m=5.95+(e()-.5)*.48,k=2.68+(e()-.5)*.32;x(Math.cos(f)*m,ie-.04+(e()-.5)*.04,Math.sin(f)*k,8,.85+e()*.55)}else{const m=Math.pow(e(),.6);x(Math.cos(f)*5.2*m,ie-.06,Math.sin(f)*2.25*m,8,.72+e()*.55)}}return{positions:t,roles:a,sizes:s}}function Mr(n){const{positions:e,roles:t}=xr(n,vr(79290007)),a=new Float32Array(n*3);for(let s=0;s<e.length;s+=3){const i=e[s],o=e[s+1]+.8,r=e[s+2],l=Math.hypot(i,o,r)||1;a[s]=i/l,a[s+1]=o/l,a[s+2]=r/l}return{carPositions:e,carNormals:a,carRoles:t}}const Ve={su7:{frontX:3.0324,rearX:-2.91352,y:-1.06415,radius:.71585,track:1.60218,headX:4.60244,headY:-.44764,headZ:1.31201},ultra:{frontX:3.15416,rearX:-2.95723,y:-1.0572,radius:.7228,track:1.68583,headX:4.584,headY:-.42503,headZ:1.48457},yu7:{frontX:3.08186,rearX:-3.02583,y:-.99976,radius:.78024,track:1.72385,headX:4.54891,headY:-.21354,headZ:1.46953},skynomad:{frontX:3.3773,rearX:-2.85039,y:-.93516,radius:.84484,track:1.68493,headX:4.75233,headY:.36787,headZ:1.53234},visiongt:{axleRadii:[.7546,.812],frontX:3.04914,rearX:-2.68464,y:-.99672,radius:.78328,track:1.95635,headX:4.61332,headY:-.88516,headZ:1.76816}},Yt=(n,e,t,a,s,i)=>({duration:n,startX:e,brake:t,camStart:new F(6.4,-.36+a,2.05),camMid:new F(8.05+a,-.04+a,7.1+a),camEnd:new F(...s),tgtEnd:new F(0,i,0)}),Zt={su7:Yt(4.8,-28,.3,0,[8.6,2.35,10.6],-.58),ultra:Yt(4.35,-34,.36,-.08,[8.6,2.35,10.6],-.58),yu7:Yt(4.9,-27,.29,.18,[8.8,2.45,10.9],-.46),skynomad:Yt(5.1,-26,.27,.38,[9.1,2.55,11.4],-.34),visiongt:Yt(4.1,-38,.38,-.14,[8.3,2.05,10.2],-.74)};function xi(n,e){const{startX:t,brake:a}=e,s=.84,i=G.clamp((n-a)/(s-a),0,1),o=Math.min(a,n)+(s-a)*(i-i**3+.5*i**4);return{x:n>=s?0:t*(1-o/((a+s)*.5)),speed:1-i*i*(3-2*i)}}function kr(n,e,t,a,s,i){const o=G.smoothstep(n,.24,.68),r=G.smoothstep(n,.55,1);a.copy(e.camStart).lerp(e.camMid,o).lerp(e.camEnd,r);const l=G.smoothstep(n,.08,.52);s.set(G.lerp(-10,t+.52,l),e.tgtEnd.y+.22-.26*o,0).lerp(e.tgtEnd,r),a.sub(s).multiplyScalar(i).add(s)}const Sr={su7:[1.6156,1.5887,.2924,.2924,.785],ultra:[1.6845,1.6852,.2913,.2913,.798],yu7:[1.7045,1.7432,.2604,.2604,.758],skynomad:[1.6849,1.6849,.2785,.2785,.752],visiongt:[1.9161,1.9979,.3551,.382,.832]},Mi=`
  uniform vec4 uHubs, uTyreFit;
  uniform vec2 uAxleRadii;
  uniform float uCar, uIntro, uCarWeight;
  varying float visibility;
  vec3 wheelCentre(out float radius, out float halfWidth) {
    bool front = gl_InstanceID < 2;
    float side = gl_InstanceID % 2 == 0 ? 1. : -1.;
    float x = front ? uHubs.x : uHubs.y;
    float track = front ? uTyreFit.x : uTyreFit.y;
    radius = front ? uAxleRadii.x : uAxleRadii.y;
    halfWidth = front ? uTyreFit.z : uTyreFit.w;
    visibility = max(smoothstep(-10.3,-4.6,uCar+x),smoothstep(.328,.46,uIntro))
               * smoothstep(.74,.99,uCarWeight);
    return vec3(x, uHubs.z - uHubs.w + radius, side * track);
  }
`,Ar=Mi+`
  uniform float uBead;
  varying vec3 p, n, tread;
  void main() {
    float radius, halfWidth;
    vec3 centre = wheelCentre(radius, halfWidth);
    float section = (length(position.xy) - .75) * 4.;
    vec2 radial = normalize(position.xy);
    p = centre + vec3(radial * radius * mix(uBead, 1., section), position.z * halfWidth);
    // Flatten just the contact patch, leaving the hub and rolling radius intact.
    float floorY = uHubs.z - uHubs.w;
    p.y = max(floorY, p.y - .012 * (1. - smoothstep(0.,.10,p.y-floorY)));
    n = vec3(normal.xy / (radius * (1.-uBead) * 4.), normal.z / halfWidth);
    // Carry the pattern with the same arc length as the sampled rim particles.
    tread = vec3(uv.x + uCar/(6.2831853 * radius), position.z, section);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,Cr=`
  uniform float uSolid;
  uniform vec3 uEye, uPaint, uGold;
  uniform vec4 uHubs;
  varying vec3 p, n, tread;
  varying float visibility;
  ${hs}
  // A few grains carried by wet rubber, fixed to the rotating tread.
  float glints(vec2 q) {
    vec2 cell = floor(q);
    cell.x = mod(cell.x, 144.);
    vec3 r = fract(cell.xyx*vec3(.1031,.1030,.0973));
    r += dot(r,r.yzx+33.33);
    r = fract((r.xxy+r.yzz)*r.zyx);
    vec2 d = fract(q) - .5 - (r.xy-.5)*.52;
    float spot = 1. - smoothstep(.002,.063,dot(d,d));
    return spot * smoothstep(.66,1.,r.z) * (1.-smoothstep(.42,1.,length(fwidth(q))));
  }
  void main() {
    if (isCoated(p, uSolid) || visibility < .005) discard;
    vec3 face = normalize(n);
    vec3 view = normalize(uEye - p);
    float grazing = 1. - max(0., dot(face, view));
    float shoulder = abs(tread.y);
    float waterChannel = min(abs(shoulder-.23), abs(shoulder-.59));
    float groove = 1. - smoothstep(.02,.05 + .35*fwidth(shoulder),waterChannel);
    float block = 48.*tread.x + .72*shoulder;
    float cut = (1. - smoothstep(.025,.135,abs(fract(block)-.5)))
              * (1. - smoothstep(.18,.55,fwidth(block)));
    float rubber = 1. - .73 * max(groove,cut) * smoothstep(.75,.96,tread.z);
    float sidewall = 1. - smoothstep(.014,.06,abs(tread.z-.56));
    float bead = 1. - smoothstep(.016,.098,abs(tread.z-.08));
    float key = max(0.,dot(face,normalize(vec3(.54,.78,sign(p.z)*.55))));
    float rim = pow(grazing,3.) * (.2 + .8*key);
    float height = p.y - uHubs.z + uHubs.w;
    float light = .009 + .036*key + .13*rim + .043*sidewall*key;
    float falloff = smoothstep(.00,.31,height) * (1.-.64*smoothstep(.94,1.6,height));
    float glint = glints(vec2(144.*tread.x, 6.*tread.z - 9.*abs(tread.y)));
    vec3 tint = mix(vec3(.69,.78,.94), uPaint, .26);
    vec3 highlight = mix(uPaint,uGold,.32) * (bead*(.047+.084*key) + glint*.40);
    gl_FragColor = vec4((tint*light+highlight) * rubber * falloff, visibility);
  }
`,Tr=Mi+`
  varying vec2 footprint;
  void main() {
    float radius, halfWidth;
    vec3 centre = wheelCentre(radius, halfWidth);
    footprint = position.xz;
    vec3 p = centre + vec3(position.x * radius * 1.15, -radius + .024, position.z * halfWidth * 2.1);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,Pr=`
  uniform float uSolid;
  varying vec2 footprint;
  varying float visibility;
  void main() {
    vec2 d = footprint * vec2(1.,.79);
    float shadow = 1. - smoothstep(.03,.54,dot(d,d));
    gl_FragColor = vec4(vec3(0.), shadow * .94 * visibility * (1.-uSolid));
  }
`;function _r(n){const e=new Q,t={...n,uTyreFit:{value:new Je},uBead:{value:0}};e.setModel=r=>{const l=Sr[r];t.uTyreFit.value.fromArray(l),t.uBead.value=l[4]};function a(r,l,c,h,d){const u=new Zi().copy(r);u.instanceCount=4;const p=new te({uniforms:t,vertexShader:l,fragmentShader:c,transparent:!0,depthWrite:d}),g=new Y(u,p);g.frustumCulled=!1,g.renderOrder=h,e.add(g)}const s=[[.75,.93],[.8,.985],[.86,1],[.91,.995],[.948,.969],[.978,.904],[.997,.78]],i=[...s.map(([r,l])=>[r,-l]),[1,0],...s.reverse()],o=new Qi(i.map(([r,l])=>new Z(r,l)),72).rotateX(Math.PI/2);return a(new Ee(2,2).rotateX(-Math.PI/2),Tr,Pr,1,!1),a(o,Ar,Cr,2,!0),e}const wt=`
  uniform float uTime, uCar, uSpeed, uBlue, uScale, uIntro;
  uniform vec4 uHubs;
  uniform vec3 uEye, uHead;
  uniform float uAspect, uTrack, uCarWeight, uDensity, uFloorGain, uSkyGain;
  // Shared extinction through the cloud, evaluated in road coordinates.
  float reveal(float worldX) {return max(smoothstep(-10.3,-4.6,worldX),smoothstep(.328,.46,uIntro));}

  uniform vec3 uPaint, uGold, uShade;
  attribute vec3 aRand;
  varying vec3 light;
  varying float flare;
  float sq(float x){return x*x;}
  float gauss(float x){return exp(-x*x);}
  float flicker(float s){return .5+.5*sin(1.3*uTime+1.9*s*uTime+s*319.);}
  vec3 tint(float s) {
    vec3 gold=mix(uGold,vec3(1.,.34,.14),.35*smoothstep(.77,.94,s));
    vec3 ice=mix(uShade,uPaint,smoothstep(.04,.55,s));
    return mix(ice,gold,smoothstep(.42,.72,s));
  }
  float projectDust(vec3 pos,float size) {
    vec4 mv=modelViewMatrix*vec4(pos,1.);
    gl_Position=projectionMatrix*mv;
    float d=max(.2,-mv.z);
    float diameter=size*clamp(14./d,.44,2.65)*uScale;
    gl_PointSize=max(1.25,diameter);
    return smoothstep(1.,4.5,d)*(1.-smoothstep(29.,64.,d))*min(1.,sq(diameter/1.25));
  }
`,ki=`
  varying vec3 light;
  varying float flare;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float r2=dot(uv,uv);
    if (r2>.25) discard;
    float win=smoothstep(.25,.05,r2);
    float core=exp(-r2*mix(26.,68.,flare));
    float glow=.18*exp(-r2*14.)*win;
    float ray=(exp(-abs(uv.x)*58.-abs(uv.y)*9.)+exp(-abs(uv.y)*58.-abs(uv.x)*9.))*win;
    gl_FragColor=vec4(light*(core+glow+flare*ray*.28),1.);
  }
`,Rr=`
  uniform mat4 uCarInverse;
  attribute float part;
  varying vec3 n,eye,local;
  varying float kind;
  void main(){
    n=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    local=(uCarInverse*modelMatrix*vec4(position,1.)).xyz; eye=-p.xyz; kind=part;
    gl_Position=projectionMatrix*p;
  }
`,Er=hs+`
  uniform float uSolid;
  uniform vec3 uPaint,uGold,uShade;
  uniform float uIntro;
  varying vec3 n,eye,local;
  varying float kind;
  void main(){
    if(isCoated(local,uSolid)) discard;
    float edge=1.-clamp(dot(normalize(n),normalize(eye)),0.,1.);
    float h=clamp(normalize(n).y,0.,1.);
    float sheen=pow(edge,3.);
    vec3 dim=uShade*(.004+.016*h+.036*sheen);
    if(kind<.5) dim+=uPaint*(.003+.016*h+.035*sheen)+uGold*.007*smoothstep(.1,1.4,-local.y);
    if(kind>1.5) dim*=.3;
    gl_FragColor=vec4(dim*smoothstep(.24,.48,uIntro),1.);
  }
`,zr=wt+bi+`
  uniform vec2 uAxleRadii;
  uniform float uPaintPhase;
  uniform vec3 uDustDelta,uShadeDelta,uGoldDelta;
  attribute float aCarRole;
  attribute vec3 aCarNormal;
  uniform vec3 uClickPos, uHoverPos;
  uniform float uClickAge, uHoverStrength, uSparkleBoost, uSolid;
  uniform float uFwActive, uFwTime, uFwSpread;

  float fwHash(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yxz + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float projectFwDust(vec3 pos, float size) {
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float d = max(0.25, -mv.z);
    float diameter = size * clamp(15.5 / d, 0.46, 2.75) * uScale;
    gl_PointSize = max(1.3, diameter);
    return smoothstep(0.8, 3.6, d) * (1.0 - smoothstep(46.0, 96.0, d)) * min(1.0, sq(diameter / 1.3));
  }

  void main(){
    vec3 p=position,n=aCarNormal;
    float k=aCarRole, s=aRand.x, q=aRand.y, f=flicker(aRand.z);
    float axle=p.x>0.?uHubs.x:uHubs.y;
    float wheelR = p.x>0. ? uAxleRadii.x : uAxleRadii.y;
    float wheelY = uHubs.z-uHubs.w+wheelR;
    vec2 r=vec2(p.x-axle,p.y-wheelY);
    float radius=length(r);
    float rim=radius/wheelR;
    bool tire=(k==2.||k==6.)&&rim<1.005&&abs(p.z)>uTrack-.31;
    if(tire){
      float a=-uCar/wheelR;
      mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
      p.xy=rot*r+vec2(axle,wheelY);
      n.xy=rot*n.xy;
    }
    vec3 v=normalize(uEye-p);
    float look=normalize(uEye).x;
    float facing=dot(v,n);
    float nv=clamp(facing,0.,1.);
    float grazing=pow(1.-nv,2.);
    float lit=max(0.,dot(n,normalize(vec3(.32,.95,.4))));
    float shoulder=gauss((p.y+.14+.051*p.x)/.11)*smoothstep(1.36,1.87,abs(p.z));
    float arch=gauss((rim-1.13)/.085)*smoothstep(-1.19,-.70,p.y);
    float sill=gauss((p.y+1.22)/.15)*smoothstep(1.43,1.83,abs(p.z));
    float rise=smoothstep(-.5,1.,p.y);
    float crest=clamp(.95*shoulder+.78*arch+.62*sill+.68*grazing+.57*rise,0.,1.);
    float sun=gauss((p.x+2.55-1.5*sin(uTime*.72))/.86);
    crest+=.46*sun*shoulder;
    float sparkle=pow(q,10.);
    float fire=smoothstep(.979,1.,q)*(.39+.61*f)*(.37+.63*crest);
    float gain=.30+.64*f+.28*s;
    float size=1.12+s*1.09+sparkle*1.60;
    float shift=paintAmount(position,uPaintPhase)-uPaintPhase;
    vec3 grainPaint=uPaint+uDustDelta*shift;
    vec3 grainGold=uGold+uGoldDelta*shift;
    vec3 grainShade=uShade+uShadeDelta*shift;
    vec3 col=mix(grainShade,grainPaint,.65);
    float strength=.15;
    if(k==0.||k==1.){
      col=mix(grainPaint,grainGold,min(1.,.08+.69*sill+.84*smoothstep(.66,.99,s)));
      col=mix(col,vec3(1.,.98,.91),.25*crest+.22*fire);
      strength=(.071+.117*lit+.62*crest+.21*rise)*gain+1.28*fire;
      size+=.46*crest+fire*6.8;
      if(k==1.) strength=.72;
    }else if(k==3.){
      col=mix(grainShade,grainPaint,.6*rise+.12);
      strength=(.068+.25*grazing+.115*rise)*gain;
      size*=.95;
    }else if(k==4.){
      col=mix(vec3(1.,.98,.91),vec3(.59,.93,1.),uBlue);
      strength=.79*smoothstep(-.13,.34,look)*(.8+.35*f)*(1.+.71*uSpeed);
      size=1.59+.81*q+.55*uSpeed;
    }else if(k==5.){
      col=vec3(1.,.058,.016);
      strength=.45*smoothstep(.08,.45,-look)*smoothstep(.86,.995,uIntro);
      size=1.45+.46*s;
    }else if(k==6.){
      col=mix(grainPaint,grainGold,.30*s);
      float spokes=pow(.5+.5*cos(7.*atan(r.y,r.x)+.7*rim),4.);
      float alloy=tire ? (.084+.46*spokes+.78*gauss((rim-.74)/.044)+.49*gauss(rim/.22))
        *(1.-.94*smoothstep(.76,.84,rim)) : .31;
      strength=alloy*gain;
      size=1.42+.81*s+.85*fire;
    }else if(k==7.){
      col=vec3(1.,.58,.006);
      strength=.32+.08*f;
      size=1.51+.26*s;
    }else{
      col=mix(grainShade,grainGold,.21*s);
      strength=(tire?.084:.19+.15*crest)*gain;
      size*=.98;
    }
    // A small number of upper-body flecks stream out and fall into the same ground as the tyres.
    float loft=uSpeed*smoothstep(-.62,.66,p.y)*smoothstep(1.,4.8,-p.x)*smoothstep(.75,.94,aRand.z);
    p.x-=loft*(.5+s*5.);
    p.y+=loft*(.22+sin(3.14*s)*.8-s*s*1.4);
    p.z+=loft*(q-.5)*1.4;
    float fadeIn=reveal(uCar+p.x);
    if(k==0.||k==3.) fadeIn*=.72+.28*smoothstep(.04,.40,uIntro);
    if(k==4.) fadeIn=smoothstep(.024,.14,uIntro)*(.047+.953*reveal(uCar+p.x+1.8));
    if(k==2.||k==6.||k==7.) fadeIn*=1.-smoothstep(.45,1.8,-p.z*v.z);
    strength*=smoothstep(-.15,.15,facing)*mix(.39,1.,smoothstep(.0,.56,nv));

    float wave=0., hover=0.;
    float particleInteract=1.-smoothstep(.20,.80,uSolid);
    if(uClickAge<2.4 && particleInteract>.001) {
      wave=gauss((length(position-uClickPos)-uClickAge*7.8)/.85)*(1.-smoothstep(.25,2.4,uClickAge))*particleInteract;
      p+=n*wave*(.40+.32*s)+.07*wave*sin(aRand*19.+uTime*8.);
    }
    if(uHoverStrength>.01 && particleInteract>.001){
      vec3 delta=position-uHoverPos;
      hover=exp(-dot(delta,delta)*.65)*uHoverStrength*particleInteract;
      p+=n*hover*(.14+.1*s);
    }
    float energy=wave+.6*hover;
    bool lamp=k==4.||k==5.;
    float d=finishDistance(position,uSolid);
    float edge=exp(-1.6*d*d);
    // Grains condense onto each panel as the lacquer catches up.
    if(!lamp && !tire){
      p+=n*edge*(.015+.22*pow(s,4.));
      size*=1.+edge*.30;
      strength+=edge*(.12+.8*fire)*nv;
    }
    strength*=1.-smoothstep(-.53+s*.42,.85+q*.62,d);
    if(!lamp || strength>.0)strength+=energy*.43;
    col=mix(col,mix(uGold,vec3(1.),.55),min(energy,1.));
    size*=1.+energy*.47;
    vec3 radiance=col*strength*fadeIn*uDensity;
    if (uFwActive < 0.5) {
      light=(radiance+uSparkleBoost*f*.35*particleInteract)*projectDust(p,size);
      flare=clamp(fire,0.,1.);
      return;
    }

    // ===== 5-ACT GPU PARTICLE-CAR FIREWORK METAMORPHOSIS (「星车化烟 · 万粒归宗」) =====
    float fwT = uFwTime;
    vec3 pCar = p;
    vec3 carCol = col;
    float carSize = size;
    float carFlare = clamp(fire, 0.0, 1.0);
    // Keep 360-degree particles luminous once they peel free from the car surface
    float unculledStr = max(strength, (0.14 + 0.24 * s + 0.18 * crest) * gain);
    vec3 carRadianceFull = carCol * unculledStr * fadeIn * uDensity;

    // Independent per-particle deterministic hashes
    float h1 = fwHash(position + aRand * 17.3);
    float h2 = fwHash(position.yzx * 3.17 + aRand.zxy * 29.1);
    float h3 = fwHash(position.zxy * 5.71 + aRand.yzx * 41.7);
    float h4 = fwHash(position.xzy * 7.31 + aRand * 53.9);

    // Assign every car particle into 1 of 5 choreographed aerial shells (matching METAMORPHOSIS_SHELLS)
    // Wide panoramic cathedral layout + deeply saturated pyrotechnic hues!
    float sid = 0.0;
    float tDet = 3.05;
    vec3 apex = vec3(0.0, 9.20, -0.50);
    float nRays = 92.0;
    float vBase = 8.95;
    float dragK = 1.14;
    float grav = 1.75;
    vec3 shellColA = vec3(1.0, 0.78, 0.18); // Molten Royal Brocade Gold
    vec3 shellColB = vec3(0.98, 0.42, 0.08); // Deep Ember Amber
    vec3 pistilCol = vec3(1.0, 0.95, 0.74); // Warm Champagne Pearl Core

    if (h1 < 0.30) {
      sid = 0.0;
    } else if (h1 < 0.49) {
      sid = 1.0; tDet = 3.35; apex = vec3(-8.60 * uFwSpread, 7.60, -1.20 * uFwSpread);
      nRays = 72.0; vBase = 7.55; dragK = 0.94; grav = 2.30;
      shellColA = vec3(1.0, 0.72, 0.14); shellColB = vec3(0.95, 0.34, 0.05); // Kamuro Golden Weeping Willow
      pistilCol = vec3(1.0, 0.90, 0.55);
    } else if (h1 < 0.68) {
      sid = 2.0; tDet = 3.60; apex = vec3(8.60 * uFwSpread, 7.90, 1.10 * uFwSpread);
      nRays = 78.0; vBase = 7.80; dragK = 1.16; grav = 1.65;
      // Vivid Electric Sapphire-Aqua / Car-Paint Signature Chrysanthemum!
      vec3 vividPaint = mix(vec3(0.12, 0.72, 1.0), max(uPaint, vec3(0.16, 0.58, 1.0)), 0.38);
      shellColA = vividPaint * 1.25;
      shellColB = vec3(0.10, 0.42, 1.0);
      pistilCol = vec3(1.0, 0.80, 0.26);
    } else if (h1 < 0.84) {
      sid = 3.0; tDet = 3.92; apex = vec3(-4.80 * uFwSpread, 10.60, 1.50 * uFwSpread);
      nRays = 68.0; vBase = 6.70; dragK = 1.16; grav = 1.65;
      shellColA = vec3(1.0, 0.24, 0.44); shellColB = vec3(1.0, 0.60, 0.24); // Deep Ruby-Crimson Rose Peony
      pistilCol = vec3(1.0, 0.92, 0.66);
    } else {
      sid = 4.0; tDet = 4.18; apex = vec3(4.90 * uFwSpread, 10.40, -1.50 * uFwSpread);
      nRays = 74.0; vBase = 6.85; dragK = 1.15; grav = 1.65;
      shellColA = vec3(1.0, 0.80, 0.26); shellColB = vec3(0.80, 0.38, 1.0); // Gold Saturn Ring + Imperial Amethyst Core
      pistilCol = vec3(0.78, 0.42, 1.0);
    }

    // Staggered roof-to-chassis lift-off & bottom-to-top magnetic reassembly timings
    float heightNorm = clamp((pCar.y + 1.78) / 2.75, 0.0, 1.0);
    float tLift = 1.32 + (1.0 - heightNorm) * 0.36 + s * 0.18;
    float tRetStart = 8.35 + heightNorm * 0.38 + s * 0.18;
    float retDur = 1.48;

    // --- ACT 1: Electric Champagne-Gold Ionization Sweep on Particle Car ---
    float ionFront = mix(-5.0, 5.0, clamp((fwT - 0.52) / 0.86, 0.0, 1.0));
    float ionWave = gauss((pCar.x - ionFront) / 1.10)
                  * smoothstep(0.42, 0.78, fwT) * (1.0 - smoothstep(1.30, 1.68, fwT));
    vec3 pStart = pCar + n * ionWave * (0.045 + 0.065 * s);
    vec3 colIon = mix(vec3(1.0, 0.82, 0.42), vec3(1.0, 0.96, 0.84), 0.32 + 0.35 * f);
    vec3 radStart = radiance + colIon * ionWave * (0.32 + 0.55 * fire) * uDensity;
    float sizeStart = carSize * (1.0 + ionWave * 0.32);

    vec3 finalPos = pStart;
    vec3 finalRad = radStart;
    float finalSize = sizeStart;
    float finalFlare = max(carFlare, ionWave * 0.65);

    if (fwT > tLift) {
      vec3 pSkyFloor;
      vec3 radSkyFloor;
      float sizeSkyFloor;
      float flareSkyFloor;

      if (fwT < tDet) {
        // --- ACT 2: 5 Crisp, Luminous Golden Shooting-Star Streams Launching Out of the Car ---
        float uRaw = clamp((fwT - tLift) / max(0.25, tDet - tLift), 0.0, 1.0);
        // Fast buoyant launch curve + crisp comet-tail trail behind each ascending mortar head
        float uLead = pow(smoothstep(0.0, 1.0, uRaw), 0.78);
        float cometLag = pow(h3, 1.85) * 0.28 * sin(3.14159 * uLead);
        float u = clamp(uLead - cometLag, 0.0, 1.0);
        // High sweeping Bezier arch from the particle car directly up to each shell's sky apex
        vec3 midCtrl = vec3(mix(pStart.x, apex.x, 0.52), max(pStart.y + 3.2, apex.y * 0.62), mix(pStart.z, apex.z, 0.52));
        float invU = 1.0 - u;
        vec3 spine = invU * invU * pStart + 2.0 * invU * u * midCtrl + u * u * apex;

        // Taut helical shooting-star ribbon
        float swirlDir = mod(sid, 2.0) < 0.5 ? 1.0 : -1.0;
        float ang = u * (8.4 + 2.4 * q) * swirlDir + aRand.z * 6.28318;
        float swirlR = sin(3.14159 * u) * (0.04 + 0.20 * pow(h3, 1.3)) * (1.0 - 0.75 * u);
        pSkyFloor = spine + vec3(cos(ang) * swirlR, (h4 - 0.5) * 0.12 * sin(3.14159 * u), sin(ang) * swirlR);

        // Luminous golden-white comet head + warm crackling amber-gold streaming tail!
        float isHead = 1.0 - smoothstep(0.0, 0.14, h3);
        vec3 cometCol = mix(vec3(1.0, 0.56, 0.14), vec3(1.0, 0.88, 0.48), 1.0 - h3 * 0.72);
        cometCol = mix(cometCol, vec3(1.0, 0.98, 0.90), isHead * 0.65);
        float convergeAtten = mix(0.62, 0.095, pow(uLead, 1.55));
        float tailFadeA = exp(-h3 * 2.1);
        float streamEnergy = (0.18 * tailFadeA + 0.78 * isHead) * (0.65 + 0.45 * f) * convergeAtten;
        radSkyFloor = mix(carRadianceFull * 0.85, cometCol * streamEnergy * uDensity, smoothstep(0.0, 0.22, uRaw));
        sizeSkyFloor = mix(carSize, 1.15 + 1.35 * isHead + 0.75 * pow(h4, 3.0), smoothstep(0.0, 0.30, uRaw));
        flareSkyFloor = mix(carFlare, isHead * 0.80, uRaw);
      } else {
        // --- ACT 3 & ACT 4: Photorealistic Ballistic Filament Fireworks -> Gentle Golden Snow -> Starry Floor Ocean ---
        float tau = fwT - tDet;

        // Role split: 74% long ballistic curving filaments, 15% contrasting inner pistil, 11% crackling crossettes
        bool isPistil = h3 > 0.85;
        bool isCrackle = (!isPistil) && h3 > 0.74;
        float trailNorm = isPistil ? fract(h3 * 6.66) : clamp(h3 / 0.74, 0.0, 1.0);
        float trailT = pow(trailNorm, 1.25);

        // Quantized Fibonacci-sphere ray directions -> 250-350 micro-sparks per sleek drooping golden streamer!
        float rayIdx = floor(h2 * nRays);
        float fi = (rayIdx + 0.5) / nRays;
        float fy = 1.0 - 2.0 * fi;
        float fr = sqrt(max(0.0, 1.0 - fy * fy));
        float fTheta = rayIdx * 2.39996323 + sid * 1.71;
        vec3 rayDir = vec3(cos(fTheta) * fr, fy, sin(fTheta) * fr);

        vec3 rJit = vec3(
          fwHash(vec3(rayIdx, sid, 1.3)) - 0.5,
          fwHash(vec3(rayIdx, sid, 2.7)) - 0.5,
          fwHash(vec3(rayIdx, sid, 4.1)) - 0.5
        );
        rayDir = normalize(rayDir + rJit * 0.24);
        bool isSaturnRing = sid > 3.5 && !isPistil && mod(rayIdx, 2.0) < 1.0;
        if (isSaturnRing) {
          float ringAng = (rayIdx / nRays) * 6.28318 * 2.0;
          vec3 eq = vec3(cos(ringAng), (h4 - 0.5) * 0.08, sin(ringAng));
          float ct = cos(0.45), st = sin(0.45);
          eq.yz = mat2(ct, -st, st, ct) * eq.yz;
          rayDir = normalize(eq);
        }

        float raySpeedVar = 0.82 + 0.36 * fwHash(vec3(rayIdx, sid, 7.9));
        float speed = vBase * raySpeedVar * (isPistil ? 0.42 : (isSaturnRing ? 1.08 : 1.0));
        vec3 v0 = rayDir * speed;
        v0.y += isPistil ? 0.35 : 0.78;

        // Rich long curving willow trails (0.78s - 1.05s continuous spark trail behind every star head!)
        float trailSpan = isPistil ? 0.22 : (sid == 1.0 ? 1.05 : 0.78);
        float trailLag = trailT * trailSpan;
        float tEff = max(0.0, tau - trailLag);

        // Exact closed-form aerodynamic drag + gravity droop
        float eDrag = (1.0 - exp(-dragK * tEff)) / dragK;
        vec3 bPos = apex + v0 * eDrag;
        bPos.y -= (grav / dragK) * (tEff - eDrag);

        // Delicate micro-width along trailing sparks so filaments feel organic, not geometric lines
        vec3 driftDir = vec3(sin(h4 * 6.283 + sid), 0.30 * cos(h2 * 12.0), cos(h4 * 6.283 + sid));
        bPos += driftDir * (0.03 + 0.16 * trailT) * smoothstep(0.0, 0.9, tEff);

        // Secondary Crossette crackling mini-bursts near outer tips (tau > 1.05s)
        float crackleBoost = 0.0;
        if (isCrackle && tau > 1.05) {
          float cAge = tau - 1.05;
          vec3 cDir = normalize(vec3(h4 - 0.5, s - 0.40, q - 0.5));
          float cDrag = (1.0 - exp(-2.2 * cAge)) / 2.2;
          bPos += cDir * (1.55 * cDrag);
          bPos.y -= 0.52 * cAge * cAge;
          crackleBoost = exp(-cAge * 2.0) * (0.50 + 0.50 * pow(0.5 + 0.5 * sin(uTime * 34.0 + h4 * 60.0), 2.0));
        }

        // ACT 4: Individual particle dissolution into silky falling golden meteor snow (ZERO clumps!)
        float settleT = max(0.0, tau - 1.75);
        float disperseAmt = smoothstep(0.0, 2.2, settleT);
        // Each individual spark gets its own unique air-resistance fall speed & wide gentle breeze!
        float fallRate = 0.50 + 0.76 * h4 + 0.30 * s;
        bPos.y -= 0.78 * settleT * settleT * fallRate;
        float breezeAng = h2 * 6.28318 + uTime * (0.35 + 0.30 * q);
        float breezeSpread = (0.65 + 2.15 * h4) * disperseAmt;
        bPos.x += cos(breezeAng) * breezeSpread + sin(uTime * 0.9 + bPos.y * 0.5 + s * 19.0) * 0.28 * disperseAmt;
        bPos.z += sin(breezeAng) * breezeSpread + cos(uTime * 0.8 + bPos.y * 0.4 + q * 19.0) * 0.28 * disperseAmt;

        // Soft floor landing cushion -> wide, airy, twinkling galaxy carpet (NEVER an overexposed white disc!)
        float floorY = -1.76;
        float below = max(0.0, floorY - bPos.y);
        float landBlend = smoothstep(-0.45, 0.45, floorY - bPos.y);
        float seaSwirl = below * (0.18 + 0.14 * s) * (mod(sid, 2.0) < 0.5 ? 1.0 : -1.0);
        float cS = cos(seaSwirl), sS = sin(seaSwirl);
        // Gently expand landed particles outward across a wide elliptical stage (radius 2.0..13.5)
        vec2 landedXZ = mat2(cS, -sS, sS, cS) * bPos.xz * (1.05 + smoothstep(0.0, 2.4, below) * (0.28 + 0.42 * q));
        float rLen = length(landedXZ);
        if (rLen < 1.8) landedXZ = normalize(landedXZ + vec2(0.001, 0.002)) * (1.8 + 3.2 * h4);
        else if (rLen > 14.0) landedXZ *= 14.0 / rLen;
        float hoverWave = 0.04 + 0.45 * pow(q, 1.9) * (0.45 + 0.55 * sin(uTime * 2.0 + s * 31.0)) + exp(-below * 1.35) * 0.26;
        vec3 pFallen = vec3(landedXZ.x, floorY + hoverWave, landedXZ.y);
        pSkyFloor = mix(bPos, pFallen, landBlend);

        // --- Rich Saturated Blackbody Pyrotechnic Palette ---
        vec3 baseShellCol = isPistil ? pistilCol : mix(shellColA, shellColB, smoothstep(0.06, 0.82, trailT));
        if (isSaturnRing) baseShellCol = mix(vec3(1.0, 0.80, 0.26), vec3(1.0, 0.46, 0.14), trailT);
        // Only the very center detonation instant (<120ms) and razor-thin tip (trailT < 0.04) flash white-hot!
        float detFlash = exp(-tau * 13.0);
        float tipWhite = (1.0 - smoothstep(0.0, 0.045, trailT)) * 0.42;
        vec3 colFw = mix(baseShellCol, vec3(1.0, 0.97, 0.88), clamp(detFlash * 0.72 + tipWhite, 0.0, 0.82));
        // Blackbody thermal cooling as sparks rain downward into warm molten champagne embers
        float coolAmt = smoothstep(1.35, 3.40, tau);
        vec3 emberGold = mix(vec3(1.0, 0.56, 0.14), vec3(1.0, 0.84, 0.46), h4);
        colFw = mix(colFw, emberGold, coolAmt * (isPistil ? 0.45 : 0.72));
        colFw = mix(colFw, mix(emberGold, carCol, 0.35), landBlend * 0.55);
        if (crackleBoost > 0.01) colFw = mix(colFw, vec3(1.0, 0.94, 0.72), min(0.85, crackleBoost));

        // Crisp high-luminosity pyrotechnic calibration -> vivid glowing arcs with dark night sky between rays!
        float headBoost = 1.0 - smoothstep(0.0, 0.075, trailT);
        float trailFade = exp(-trailT * 2.15);
        float apexGuard = mix(0.065, 1.0, smoothstep(0.0, 0.26, tau));
        float strobe = 0.48 + 0.52 * pow(0.5 + 0.5 * sin(uTime * (15.0 + 18.0 * h4) + s * 90.0), 2.0);
        float emberLife = mix(1.0, 0.42 + 0.58 * strobe, smoothstep(1.05, 2.6, tau));
        float skyEnergy = (0.185 * trailFade + 0.92 * headBoost) * emberLife * apexGuard + crackleBoost * 0.95;
        float floorEnergy = (0.056 + 0.125 * pow(q, 2.3)) * (0.45 + 0.55 * strobe);
        float emerged = smoothstep(0.0, 0.03, tau - trailLag);
        float energyFw = mix(skyEnergy, floorEnergy, landBlend) * emerged;

        radSkyFloor = colFw * energyFw * uDensity;
        float skySize = (1.15 + 1.08 * (1.0 - trailT) + 1.30 * headBoost + crackleBoost * 1.25) * mix(0.80, 1.0, apexGuard);
        float floorSize = 1.0 + 1.20 * s + 1.15 * pow(q, 5.0);
        sizeSkyFloor = mix(skySize, floorSize, landBlend);
        flareSkyFloor = mix(headBoost * 0.72 + crackleBoost * 0.65, pow(q, 4.0) * 0.55, landBlend);
      }

      // --- ACT 5A: Sculptural Helical Vortex Reassembly Directly Back Into Exact 3D Car Silhouette ---
      float projBlend = 0.0;
      if (fwT <= tRetStart) {
        finalPos = pSkyFloor;
        finalRad = radSkyFloor;
        finalSize = sizeSkyFloor;
        finalFlare = flareSkyFloor;
      } else {
        float rRaw = (fwT - tRetStart) / retDur;
        float r = clamp(rRaw, 0.0, 1.0);
        float rEase = smoothstep(0.0, 1.0, r);
        projBlend = smoothstep(0.68, 1.0, rEase);
        vec3 pBack = mix(pSkyFloor, pCar, pow(rEase, 0.72));
        float retArc = sin(3.14159 * rEase);
        float retSwirlDir = mod(sid, 2.0) < 0.5 ? -1.0 : 1.0;
        float retAng = (1.0 - rEase) * (3.8 + 1.6 * q) * retSwirlDir + aRand.z * 6.28318;
        float retRad = retArc * (0.34 + 0.78 * s) * (1.0 - 0.55 * rEase);
        pBack.x += cos(retAng) * retRad;
        pBack.z += sin(retAng) * retRad;
        pBack.y += retArc * (0.62 + 1.10 * q);

        // Transient champagne-gold lock-in shimmer using UNCLAMPED rRaw so it decays cleanly to 0 before solidify!
        float lockPulse = exp(-sq((rRaw - 0.92) / 0.085))
                        * smoothstep(0.68, 0.90, rRaw)
                        * (1.0 - smoothstep(1.02, 1.24, rRaw))
                        * (1.0 - smoothstep(0.0, 0.16, uSolid));
        vec3 ribbonCol = mix(vec3(1.0, 0.78, 0.36), carCol, smoothstep(0.25, 0.80, rEase));
        vec3 radReturning = mix(radSkyFloor, ribbonCol * (0.14 + 0.21 * f) * uDensity, smoothstep(0.0, 0.32, rEase));
        finalPos = pBack;
        finalRad = mix(radReturning, radiance, smoothstep(0.42, 0.96, rEase))
                 + vec3(1.0, 0.88, 0.54) * lockPulse * (0.28 + 0.45 * fire) * uDensity;
        finalSize = mix(sizeSkyFloor, carSize, smoothstep(0.28, 0.92, rEase)) * (1.0 + lockPulse * 0.22);
        finalFlare = max(mix(flareSkyFloor, carFlare, rEase), lockPulse * 0.55);
      }
    }

    float proj = mix(projectFwDust(finalPos, finalSize), projectDust(finalPos, finalSize), fwT > tLift ? smoothstep(0.70, 1.0, clamp((fwT - tRetStart) / retDur, 0.0, 1.0)) : 1.0);
    light = finalRad * proj;
    flare = clamp(finalFlare, 0.0, 1.0);
  }
`,Fr=wt+`
  uniform float uCruise;
  varying vec2 along;
  varying float stretch;
  void main(){
    float s=aRand.x,q=aRand.y,h=aRand.z;
    vec3 p=position;
    if (uCruise>.0) {
      p.x=mod(p.x+28.-uTime*(7.+s*8.),56.)-28.;
    }
    // Depth-stratified cosmic drift: closer motes glide faster for tactile 3D parallax!
    float dCam=length(p-(uEye+vec3(uCar,0.,0.)));
    float nearAmt=1.-smoothstep(6.,28.,dCam);
    float driftAmp=.35+.55*nearAmt;
    p.x+=driftAmp*sin(.24*uTime+q*43.);
    p.y+=driftAmp*.62*cos(.36*uTime+q*56.);
    p.z+=driftAmp*.45*sin(.19*uTime+s*37.);
    float focus=smoothstep(0.,1.,(dCam-3.)/9.);
    float f=flicker(s), b=pow(q,6.4);
    float size=(2.05+h*2.45+6.5*b);
    float energy=(.44+1.10*b)*(.28+.86*f)*(.38+.62*focus)*mix(.44,1.,smoothstep(.29,.64,uIntro));
    float defocus=1.-smoothstep(3.5,10.5,dCam);
    // Gentle soft bokeh on foreground floating dust motes -> instant depth-of-field feel!
    if(h>.968){size=14.+28.*q;energy*=.125;}
    size+=defocus*3.4;
    // Extended cosmic projection so outer dome starfield shines cleanly at deep distance (d up to 96)
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float dd=max(.2,-mv.z);
    float diameter=size*clamp(15./dd,.52,2.75)*uScale;
    gl_PointSize=max(1.25,diameter);
    float base=smoothstep(1.2,4.2,dd)*(1.-smoothstep(54.,98.,dd))*min(1.,sq(diameter/1.25));
    float ahead=p.x-uCar-uHead.x;
    float beam=smoothstep(0.,.25,ahead)*gauss((ahead-1.6)/2.6)*gauss((abs(p.z)-uHead.z)/.60)*gauss((p.y-uHead.y+.19*ahead)/.62);
    // Project the direction of travel to get perspective-correct trails.
    vec4 end=projectionMatrix*modelViewMatrix*vec4(p+vec3(-.25,0.,0.),1.);
    vec2 drift=end.xy/max(.1,end.w)-gl_Position.xy/max(.1,gl_Position.w);
    along=normalize(vec2(drift.x*uAspect,-drift.y)+vec2(.000001));
    stretch=1.+uCruise*mix(1.,10.,s)*smoothstep(.008,.045,length(drift))*(1.-step(.968,h));
    gl_PointSize*=stretch;
    light=tint(h)*base*(energy*uSkyGain+beam*.65)*mix(1.,.60,uCruise);
    flare=b;
  }
`,Dr=ki.replace("void main(){",`
  varying vec2 along;
  varying float stretch;
  void main(){`).replace("float r2=dot(uv,uv);",`
    uv=vec2(dot(uv,along),dot(uv,vec2(along.y,-along.x))*stretch);
    float r2=dot(uv,uv);`),Lr=wt+`
  attribute float aCarRole;
  void main(){
    vec3 p=position;
    float k=aCarRole;
    float h=max(0.,position.y+1.78);
    
    float view=normalize(uEye).x;
    float f=flicker(aRand.y);
    float strength=.040;
    vec3 col=mix(uPaint,uGold,aRand.z);
    if(k==4.){
      strength=.18*smoothstep(.08,.54,view);
      col=mix(uPaint,vec3(1.),.62);
    }else if(k==5.){
      strength=.072*smoothstep(.12,.56,-view)*smoothstep(.86,1.,uIntro);
      col=vec3(1.,.043,.008);
    }else if(k==7.){
      strength=.054;
      col=vec3(1.,.48,.031);
    }else if(k==6.){
      strength=.068;
    }
    // Intersect the reflected viewing ray with the plane, then diffuse the footprint.
    vec3 eye=uEye;
    vec2 delta=eye.xz-p.xz;
    float depth=h/(max(.3,eye.y+1.78)+h);
    p.xz+=delta*depth*(.84+.30*aRand.z);
    p.xz+=(aRand.xy-.5)*vec2(.31,.15)*(.35+h);
    p.y=-1.77+.012*aRand.z;
    float fade=1.-smoothstep(.36,2.6,h);
    float grain=1.65+aRand.z*1.6;
    light=col*strength*fade*(.20+1.1*f)*reveal(uCar+position.x)*uCarWeight*projectDust(p,grain);
    flare=0.;
  }
`,Br=wt+`
  void main(){
    float s=aRand.x,q=aRand.y,h=aRand.z;
    float age=fract(position.x+uCar/15.);
    float side=position.z;
    float dist=age*(10.+5.*uSpeed);
    float lift=sin(3.14159*age);
    vec3 p=vec3(uHubs.y-dist,-1.775,side*uTrack);
    p.z+=side*(lift*(.48+1.34*age)+age*2.3)+position.y*(.29+1.33*age);
    p.y+=lift*(.30+1.5*age)*(.38+.44*q+.32*position.y);
    p.y+=.14*sin(12.*age+h*3.-uTime*2.)*lift;
    float fade=smoothstep(.035,.69,uSpeed)*smoothstep(.28,.53,uIntro);
    float energy=smoothstep(0.,.06,age)*fade*(1.-smoothstep(.22,.95,age))*(.18+.76*flicker(s));
    light=tint(h)*projectDust(p,1.3+s*1.9+pow(q,9.)*3.)*energy;
    flare=pow(q,7.);
  }
`,Ir=wt+`
  uniform float uLampGlow;
  void main() {
    vec3 local=position;
    vec3 eye=normalize(uEye-local);
    float align=smoothstep(.15,.86,eye.x);
    float phase=smoothstep(.018,.15,uIntro);
    // Keep the near lens visible at three-quarter angles, and shade the
    // opposite lens as it passes behind the nose. Offset along the view ray
    // so the highlight stays centred on the optic, even close to the car.
    float nearLens=smoothstep(-.2,.21,eye.z*sign(local.z)+.72*eye.x);
    float pulse=uLampGlow*nearLens*smoothstep(-.08,.42,eye.x);
    float glow=(.48+.62*uSpeed+1.35*gauss((uCar+17.)/4.2))*align;
    float size=101.+uSpeed*92.+pulse*37.;
    vec3 lens=mix(uPaint,vec3(1.),.55)*glow+vec3(.76,.89,1.)*pulse*2.85;
    light=lens*phase*uCarWeight*projectDust(local+eye*(.38*pulse),size);
    flare=0.;
  }
`,Or=`
  varying vec3 light;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float r=dot(uv,uv);
    float lens=.091*exp(-r*23.)+.38*exp(-r*390.);
    float streak=exp(-abs(uv.x)*7.8-abs(uv.y)*225.);
    gl_FragColor=vec4(light*(lens+.40*streak),1.);
  }
`,Gr=wt+`
  attribute vec3 aCurl;
  void main(){
    // Tie the turbulence to the approach so a replay never starts mid-eddy.
    float clock=uIntro*4.8;
    vec3 p=position;
    float q=aRand.x, s=aRand.y, g=aRand.z;
    float side=sign(p.z+.26*sin(1.8*p.y+p.x));
    float distancePast=uCar+uHead.x-p.x;
    float hit=1.-exp(-max(0.,distancePast+.46+.57*aCurl.x)*.41);
    float over=smoothstep(.58,1.84,p.y+.48*sin(1.74*p.z+1.25*p.x)) *gauss(p.z/3.45);
    float wakeAge=max(0.,distancePast);

    float centre=gauss(p.z/3.8);
    float rise=clamp((p.y+1.78)/3.4,0.,1.);
    float curl=hit*(2.3+1.52*aCurl.x)+.28*clock;
    vec3 offset=vec3(.23*sin(p.z*2.1-clock+.8*p.y),.22*cos(p.x*2.1+p.z+clock),.22*sin(2.2*p.y+p.x+clock));
    p+=offset*(.6+.7*aCurl.y);
    float sweep=hit*(1.-over);
    p.z+=side*sweep*(.47+1.9*centre+.32*rise+1.24*aCurl.y+.4*s);
    p.y+=hit*(.16+.67*centre+.46*aCurl.x)*(.18+1.26*rise)+over*hit*.72;
    // Roll the trailing edges of the displaced cloud instead of translating a flat wall.
    p.z+=side*(sin(curl)-sin(.28*clock))*aCurl.z*(.24+.61*hit);
    p.y+=aCurl.z*(1.-cos(curl))*(.1+.52*hit);
    p.x+=hit*(.71+1.1*centre+.74*aCurl.x)-hit*hit*(1.62+1.4*q+2.08*over);
    // Multi-scale flow across the cloud surface.
    vec3 eddy=vec3(p.x*.78,p.y*1.4,p.z*.89);
    for(int i=0;i<3;i++){
      eddy+=.59*sin(eddy.yzx*1.6+clock*.68)+.36*cos(eddy.zxy*2.65-clock*.49);
    }
    p+=(eddy-vec3(p.x*.78,p.y*1.4,p.z*.89))*vec3(.19,.22,.36);
    p.z+=side*sweep*.56*max(0.,1.-abs(p.z)*.34);
    p.y=max(-1.76,p.y-.08*wakeAge*hit);
    float spread=1.-smoothstep(.42,.76,uIntro);
    float curtain=1.-smoothstep(.57,1.,hit)*.21;
    float dz=abs(p.z)-uHead.z;
    float beam=gauss(dz/(.58+.061*max(0.,-distancePast)))*
      gauss((p.y-uHead.y+.035*max(0.,-distancePast))/.65);
    float lit=smoothstep(.018,.16,uIntro);
    float surgeLight=gauss((distancePast-.1)/2.8);
    float filament=.5+.5*cos(2.15*eddy.y+sin(1.15*eddy.z)+.9*eddy.x+.7*clock);
    float folded=gauss((filament-.87)*7.);
    float thin=smoothstep(-1.79,-1.52,p.y)*(1.-smoothstep(2.7,5.5,p.y));
    float scatter=.066+.17*lit+.21*surgeLight+.12*hit+.46*folded;
    float fade=spread*thin*curtain*(.35+.65*gauss((p.y-.16)/2.45));
    fade*=1.-.96*surgeLight*smoothstep(.1,1.,hit)*gauss((p.y+.48)/1.37)*gauss(p.z/1.5);
    float star=pow(q,10.);
    float intensity=fade*(.31+.66*s+.7*star)*(.39+.66*filament+.72*folded);
    vec3 colour=mix(uShade,uPaint,.34+.48*filament);
    colour=mix(colour,uGold,.74*smoothstep(.43,.98,g)+.15*folded);
    vec3 key=mix(uPaint,vec3(1.,.99,.935),.55);
    vec3 energy=colour*scatter+key*beam*lit*(.35+1.05*surgeLight);
    float size=1.24+s*1.20+star*1.46;
    // Many fine grains, a small number of wider scatterers provide the translucent volume.
    if(g<.115){
      size=12.+23.*s;
      intensity*=.058;
    }
    light=energy*intensity*projectDust(p,size)*uFloorGain;
    flare=star;
  }
`,Hr=`
  varying vec3 road;
  void main(){
    road=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Wr=`
  varying vec3 road;
  uniform float uCar, uTrack, uIntro, uSpeed, uCarWeight, uLampGlow, uFwFlash;
  uniform vec3 uEye, uHead, uPaint, uShade, uFwFlashColor, uFwFlashPos;
  uniform vec4 uHubs;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 pos){
    vec2 i=floor(pos),f=fract(pos); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }
  float gauss(float a){return exp(-a*a);}
  void main(){
    vec2 p=road.xz-vec2(uCar,0.);
    float z=abs(p.y);
    float x=p.x-uHead.x;
    float falloff=gauss(p.x/14.)*gauss(z/9.);
    float shade=1.-.9*gauss(p.x/4.2)*gauss(z/1.75);
    float contact=gauss(min(abs(p.x-uHubs.x),abs(p.x-uHubs.y))/.73)*gauss((z-uTrack)/.48);
    float water=noise(road.xz*vec2(1.6,14.));
    float grit=noise(road.xz*vec2(8.,85.));
    float detail=mix(grit,.5,smoothstep(.03,.12,length(fwidth(road.xz))));
    float broken=.19+.86*water*water+.56*detail;
    float beams=gauss((z-uHead.z-.065*x)/(.38+.135*max(x,0.)))*gauss((x-1.7)/3.8)*smoothstep(-.2,1.1,x);
    float shoulder=gauss((z-uTrack-.65)/.69)*gauss(p.x/5.);
    float haze=smoothstep(.035,.25,uIntro);
    vec3 tone=mix(uPaint,uShade,.69);
    vec3 c=tone*(falloff*.020+shoulder*.017)*shade*(1.-.99*contact);
    c+=mix(uPaint,vec3(1.),.42)*beams*(.039+.044*uSpeed+.17*uLampGlow);
    c*=broken*haze*uCarWeight;
    if (uFwFlash > 0.001) {
      float fwRoad = uFwFlash * gauss(length(road.xz - uFwFlashPos.xz * 0.55) / 15.5) * broken;
      c += uFwFlashColor * fwRoad * 0.052;
    }
    gl_FragColor=vec4(c,1.);
  }
`,Nr=wt+`
  uniform float uCruise, uFwFlash;
  attribute float aSpan;
  uniform vec3 uFloorClick, uFloorHover, uFwFlashColor, uFwFlashPos;
  uniform float uFloorClickAge, uFloorHoverStrength;
  varying vec2 along;
  varying float stretch;
  void main() {
    vec3 p=position;
    if (uCruise>.0) p.x=mod(p.x+19.-uTime*12.,38.)-19.;
    float f=flicker(aRand.z);
    float x=p.x-uCar;
    float z=abs(p.z);
    float d=x-uHead.x;
    float tyre=gauss((z-uTrack)/.32);
    float contact=gauss(min(abs(x-uHubs.x),abs(x-uHubs.y))/.69)*tyre;
    float chassis=gauss(x/4.3)*gauss(z/1.67);
    float slip=tyre*smoothstep(0.,.6,uSpeed)*smoothstep(-.15,.94,uHubs.y-x)*gauss((x-uHubs.y)/9.);
    p.z+=sign(p.z)*slip*aRand.x*.82;
    p.y+=slip*slip*aRand.y*.26;
    float beam=smoothstep(-.1,.67,d)*gauss((d-1.8)/3.8)*gauss((z-uHead.z-.07*d)/(.37+max(0.,d)*.1));
    float side=gauss((z-uTrack-.54)/.66)*gauss(x/4.58);
    float glow=gauss(x/11.)*gauss(z/6.6);
    float back=gauss((x+6.)/9.)*gauss((z-2.1)/1.15);
    float intensity=.025+.12*glow+.16*side+.23*slip+.48*beam+.22*back*uSpeed;
    intensity*=1.-.91*contact*uCarWeight;
    intensity*=1.-.76*chassis*uCarWeight;
    intensity*=.42+.58*smoothstep(.01,.39,uIntro);
    intensity*=.18+.82*uCarWeight;
    float brush=gauss(length(p.xz-uFloorHover.xz)/1.15)*uFloorHoverStrength;
    if(uFloorClickAge<2.4){
      brush+=gauss((length(p.xz-uFloorClick.xz)-uFloorClickAge*10.)/.75)*(1.-smoothstep(.05,2.4,uFloorClickAge));
    }
    intensity+=brush*.76;
    vec3 colour=mix(tint(aRand.z),uPaint,.43);
    colour=mix(colour,vec3(1.),beam*.6*uCarWeight);
    if (uFwFlash > 0.001) {
      float fwBounce = uFwFlash * gauss(length(p.xz - uFwFlashPos.xz * 0.60) / 16.5);
      colour = mix(colour, uFwFlashColor, min(0.80, fwBounce * 0.72));
      intensity += fwBounce * 0.28;
    }
    float glint=pow(aRand.y,8.);
    float size=1.16+aRand.x*1.23+glint*1.3;
    light=colour*intensity*(.20+.70*f+.86*glint)*uFloorGain*projectDust(p,size);
    vec4 end=projectionMatrix*modelViewMatrix*vec4(p+vec3(.2,0.,0.),1.);
    vec2 dir=end.xy/max(.1,end.w)-gl_Position.xy/max(.1,gl_Position.w);
    along=normalize(vec2(dir.x*uAspect,-dir.y)+vec2(.000001));
    stretch=1.+aSpan*(1.95+uSpeed*4.8+uCruise*6.8);
    gl_PointSize*=stretch;
    flare=glint;
  }
`,Vr=`
  varying vec3 light;
  varying vec2 along;
  varying float stretch;
  void main(){
    vec2 p=gl_PointCoord-.5;
    float a=dot(p,along), b=dot(p,vec2(along.y,-along.x))*stretch;
    gl_FragColor=vec4(light*exp(-a*a*17.-b*b*24.),1.);
  }
`,K=n=>({value:n}),we=()=>K(new F),bt=(n,e,t,a=3)=>n.setAttribute(e,new re(t,a));function Fa(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Pt(n,e=65711){const t=new ze;return bt(t,"position",n),bt(t,"aRand",Float32Array.from({length:n.length},Fa(e))),t}function Ur(n){const e=Fa(624),t=new Float32Array(n*3),a=new Float32Array(n);for(let s=0;s<n;s++){const i=e()<.26,o=i?-44+54*e():(e()+e()-1)*22,r=(e()+e()+e()-1.5)*(i?9.2:11.2);t.set([o,-1.78+e()*.022,r],s*3),a[s]=e()**4}return bt(Pt(t),"aSpan",a,1)}function qr(n){const e=Fa(9841),t=()=>(e()+e()+e()+e()-2)*1.73,a=new Float32Array(n*3),s=new Float32Array(n*3),i=Array.from({length:63},(o,r)=>{const l=(e()-.5)*16;return[-7.1+t()*1.62,-.66+e()*(r<20?3:1.97),l,.56+e()*.87,e(),e()]});for(let o=0;o<n;o++){const[r,l,c,h,d,u]=i[o%i.length],p=r+h*t(),g=c+h*t(),x=l+h*.72*t(),v=.65*Math.sin(.84*g+.7*p)+.27*Math.sin(p*1.76+g*1.86);a.set([p+.52*Math.sin(g*.8+x),x+v,g+.44*Math.sin(x*2.2+p*.7)],o*3),s.set([d,u,.48+.36*t()],o*3)}return bt(Pt(a,40551),"aCurl",s)}function Xr(){return new wi({uniforms:{tDiffuse:K(null),horizon:K(.5),cutout:K(!1),uBlue:K(0),uSolid:K(0)},vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uBlue,horizon,uSolid;
      uniform bool cutout;
      varying vec2 coord;
      vec3 aces(vec3 x){
        x*=0.6;
        return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0);
      }
      vec3 toSrgb(vec3 v){
        return mix(v*12.92,1.055*pow(max(v,vec3(0.)),vec3(.416667))-.055,step(.0031308,v));
      }
      void main(){
        vec4 texel=texture2D(tDiffuse,coord);
        vec3 raw=texel.rgb;
        if (cutout) {
          // The browser composites the HTML clock underneath this canvas.
          float a=texel.a;
          vec3 color=toSrgb(aces(max(raw,vec3(0.))*1.12/max(a,.001)));
          gl_FragColor=vec4(color*a,a);
          return;
        }
        vec2 rel=(coord-vec2(.52,horizon))*vec2(1.28,3.8);
        vec3 haze=mix(vec3(.006,.005,.0027),vec3(.001,.008,.017),uBlue)*exp(-dot(rel,rel)*1.4);
        vec3 c=raw+haze+vec3(.0005,.00068,.0011);
        c*=1.-.58*smoothstep(.26,.75,distance(coord,vec2(.5)));
        c=pow(1.-exp(-1.54*max(c,vec3(0.))),vec3(.656));
        vec3 solidFilm=toSrgb(aces(max(raw,vec3(0.))*1.12));
        gl_FragColor=vec4(mix(c,solidFilm,uSolid),1.);
      }`})}class Kr{constructor(e,t,a){this.car=t,this.group=new Q,this.carEffects=new Q,e.add(this.group),t.add(this.carEffects),this.grade=Xr(),this.focus=new F,this.inverse=new He,this.uniforms={uTime:K(0),uCar:K(0),uSpeed:K(0),uScale:K(1),uAspect:K(1),uIntro:K(0),uCarWeight:K(1),uSolid:K(0),uDensity:K(1),uCarInverse:K(new He),uCarMatrix:K(new He),uAxleRadii:K(new Z),uWheelAngle:K(0),uInspect:K(new Je(0,0,0,0)),uTouch:K(new Je(0,0,0,1)),uBelt:K(0),uLampGlow:K(0),uPaintPhase:K(1),uPaintDelta:we(),uDustDelta:we(),uGoldDelta:we(),uShadeDelta:we(),uHubs:K(new Je),uEye:we(),uHead:we(),uTrack:K(0),uBlue:this.grade.uniforms.uBlue,uPaint:we(),uGold:we(),uShade:we(),uFloorGain:K(1),uSkyGain:K(1),uFloorHover:we(),uFloorClick:we(),uFloorHoverStrength:K(0),uFloorClickAge:K(99),uClickPos:we(),uHoverPos:we(),uClickAge:K(99),uHoverStrength:K(0),uCruise:K(0),uSparkleBoost:K(0),uFwActive:K(0),uFwTime:K(0),uFwSpread:K(1),uFwFlash:K(0),uFwFlashColor:we(),uFwFlashPos:we()},this.shellMaterial=new te({uniforms:this.uniforms,vertexShader:Rr,fragmentShader:Er,polygonOffset:!0,polygonOffsetFactor:3.5,polygonOffsetUnits:3.5});const s=new Ee(94,62).rotateX(-Math.PI/2).translate(-12,-1.79,0);this.road=new Y(s,this.material(Hr,Wr)),this.group.add(this.road),this.glint=this.points(this.carEffects,Pt(new Float32Array(6)),Ir,Or),this.tyres=_r(this.uniforms),this.carEffects.add(this.tyres),this.setQuality(a),this.setModel("su7")}material(e,t=ki){return new te({uniforms:this.uniforms,vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,blending:Ae})}points(e,t,a,s){const i=new za(t,this.material(a,s));return i.frustumCulled=!1,e.add(i),i}setQuality({floorCount:e,ambientCount:t,particleCount:a}){for(const r of[this.floor,this.mist,this.wake,this.sky])r&&(r.removeFromParent(),r.geometry.dispose(),r.material.dispose());const s=Fa(5179),i=new Float32Array(t*3);for(let r=0;r<i.length;r+=3){const l=s();if(l<.14){const c=s()*Math.PI*2,h=6.2+s()*12.5;i.set([Math.cos(c)*h,-1.35+s()*9.2,Math.sin(c)*h],r)}else if(l<.62)i.set([(s()-.54)*74,s()*21-1.65,(s()-.56)*70],r);else{const c=s()*Math.PI*2,h=Math.pow(s(),1.35)*Math.PI*.48-.04,d=30+s()*44,u=Math.cos(h);i.set([Math.cos(c)*u*d,-1.4+Math.sin(h)*d,Math.sin(c)*u*d],r)}}const o=new Float32Array(Math.round(e*.088)*3);for(let r=0;r<o.length;r+=3)o.set([s(),s()+s()+s()-1.5,s()<.5?-1:1],r);this.sky=this.points(this.group,Pt(i),Fr,Dr),this.floor=this.points(this.group,Ur(e),Nr,Vr),this.mist=this.points(this.group,qr(e),Gr),this.wake=this.points(this.carEffects,Pt(o),Br),this.uniforms.uFloorGain.value=Math.pow(54e3/e,.82),this.uniforms.uSkyGain.value=Math.pow(11500/t,.32),this.uniforms.uDensity.value=Math.pow(105e3/a,.71)}setModel(e){if(e===this.key)return;this.key=e;const{frontX:t,rearX:a,y:s,radius:i,track:o,headX:r,headY:l,headZ:c}=Ve[e];this.tyres.setModel(e),this.uniforms.uAxleRadii.value.set(...Ve[e].axleRadii||[i,i]),this.uniforms.uBelt.value=e==="visiongt"?-.43:l+.32,this.uniforms.uHubs.value.set(t,a,s,i),this.uniforms.uHead.value.set(r,l,c),this.uniforms.uTrack.value=o;const h=this.glint.geometry.attributes.position;for(let d=0;d<2;d++)h.setXYZ(d,r+.07,l+.018,c*(d?1:-1));h.needsUpdate=!0}bindShell(e){for(const t of e.occluderGroup.children){if(t.material===this.shellMaterial)continue;const a=t.userData.su7Part,s=a==="body_paint"?0:a==="glass"?1:2,i=t.geometry.attributes.position.count;bt(t.geometry,"part",new Uint8Array(i).fill(s),1),t.material=this.shellMaterial}}setTheme(e,t=1){const a=e.id==="aqua-blue",s=!!(e.coolTone||a),i=e.id==="matte-white"||e.id==="pearl-white";if(this.theme!==e){this.theme=e;const r=(c,h=1)=>new F().setFromColor(new S(c)).multiplyScalar(h);this.paint=i?new F(.91,.931,1):a?new F(.092,.63,1):r(e.carBody,1.2),this.shade=i?new F(.23,.45,.7):a?new F(.032,.21,.48):r(e.carShadow),this.gold=i?new F(1,.638,.187):a?new F(.77,.92,1):r(e.stardust);const l=this.uniforms;l.uDustDelta.value.subVectors(this.paint,l.uPaint.value),l.uShadeDelta.value.subVectors(this.shade,l.uShade.value),l.uGoldDelta.value.subVectors(this.gold,l.uGold.value)}const o=this.uniforms;o.uPaint.value.lerp(this.paint,t),o.uShade.value.lerp(this.shade,t),o.uGold.value.lerp(this.gold,t),o.uBlue.value=G.lerp(o.uBlue.value,Number(s),t)}setShape({positions:e,normals:t,roles:a}){this.body&&(this.body.geometry.dispose(),this.reflection.geometry.dispose());const s=Pt(e);bt(s,"aCarNormal",t),bt(s,"aCarRole",a,1);const i=new ze;for(const o of["position","aRand","aCarRole"])i.setAttribute(o,s.attributes[o]);return i.setDrawRange(0,Math.min(46e3,Math.floor(a.length*.42))),this.body?(this.body.geometry=s,this.reflection.geometry=i):(this.body=this.points(this.carEffects,s,zr),this.body.renderOrder=3,this.reflection=this.points(this.carEffects,i,Lr)),this.body}setSize(e,t,a){this.uniforms.uScale.value=a*Math.max(.54,Math.min(1.2,Math.max(e/1320,t/970))),this.uniforms.uAspect.value=e/t}update(e,t,a,s=1,i=0,o=null,r=!0){const l=this.uniforms,{speed:c}=xi(t,Zt[this.key]);this.group.quaternion.copy(this.car.quaternion),this.car.updateWorldMatrix(!0,!1),l.uCarMatrix.value.copy(this.car.matrixWorld),this.inverse.copy(this.car.matrixWorld).invert(),l.uCarInverse.value.copy(this.inverse),l.uEye.value.copy(e.position).applyMatrix4(this.inverse),l.uSpeed.value=c,l.uIntro.value=t,l.uCar.value=this.car.position.x,l.uTime.value=a,l.uCarWeight.value=s,l.uSolid.value=i,o&&(this.group.updateWorldMatrix(!0,!1),this.inverse.copy(this.group.matrixWorld).invert(),l.uFloorClick.value.copy(o.floorClickPos).applyMatrix4(this.inverse),l.uFloorClickAge.value=o.floorClickAge,l.uFloorHover.value.copy(o.floorHoverPos).applyMatrix4(this.inverse),l.uFloorHoverStrength.value=o.floorHoverStrength),this.tyres.visible=s>.7&&t>.26&&i<1,this.body&&(this.body.visible=i<1||s<.99999||l.uFwActive.value>.5),this.mist.visible=t<.76&&s>.01,this.wake.visible=c>.03&&t>.28,this.reflection&&(this.reflection.visible=r&&s>.04&&t>.19),this.road.visible=s>.02||l.uFwFlash.value>.001,this.glint.visible=s>.02,e.updateMatrixWorld(),this.grade.uniforms.horizon.value=this.focus.set(this.car.position.x,-1.68,0).project(e).y*.5+.5,this.grade.uniforms.uSolid.value=i}dispose(){this.shellMaterial.dispose(),this.grade.dispose();for(const e of[this.group,this.carEffects])e.removeFromParent(),e.traverse(t=>{var a,s;(a=t.geometry)==null||a.dispose(),(s=t.material)==null||s.dispose()})}}const tt=[{id:0,code:"01",name:"无人机跟拍",macro:!1},{id:1,code:"02",name:"跨海侧航",macro:!1},{id:2,code:"03",name:"前导俯拍",macro:!1},{id:3,code:"04",name:"高空俯冲",macro:!1}],jt=10.5,ya=.28;function lt(n,e,t,a=0,s="studio"){const i=e>t,o=e>=900&&i;switch(n){case"setup":return o?[.31,.54,.53,.56]:[.5,.26,.83,.27];case"clock":return s==="studio"?i?[.5,.57,.64,.39]:[.5,.55,.88,.32]:s==="portal"?i?[.5,.49,.48,.36]:[.5,.5,.84,.32]:s==="alpine"?i?[.5,.55,.47,.35]:[.5,.56,.84,.32]:s==="galaxy"?i?[.5,o?.54:.58,.48,.48]:[.5,.54,.78,.44]:a===0?i?[.44,.65,.34,.25]:[.5,.62,.56,.23]:a===1?i?[.48,.66,.36,.24]:[.5,.63,.6,.22]:a===2?i?[.56,.64,.34,.25]:[.5,.62,.56,.23]:i?[.48,.63,.32,.24]:[.5,.6,.54,.23];case"garage":return o?[.5,.51,.46,.46]:[.5,.48,.76,.44];case"poster":return[.5,.5,.82,.59];default:return[.5,.53,o?.52:.85,.38]}}function Yr(n,e,t,a){const s=new He().multiplyMatrices(n.matrixWorldInverse,e.matrixWorld).elements,i=.5/Math.tan(G.degToRad(n.fov*.5));let o=1/0,r=-1/0,l=1/0,c=-1/0;for(let h=0;h<t.length;h+=a){const d=t[h],u=t[h+1],p=t[h+2],g=-(d*s[2]+u*s[6]+p*s[10]+s[14]);if(g<.25)continue;const x=(d*s[0]+u*s[4]+p*s[8]+s[12])*i/g,v=(d*s[1]+u*s[5]+p*s[9]+s[13])*i/g;o=Math.min(o,x),r=Math.max(r,x),l=Math.min(l,v),c=Math.max(c,v)}return{width:r-o,height:c-l,x:(o+r)/2,y:(c+l)/2}}class jr{constructor(e,t,a){this.camera=e,this.controls=t,this.model=a,this.offset=new F,this.target=new F,this.angle=new ta,this.time=0,this.layout="garage",this.clockMode="studio",this.clockShot=0,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.manualIdle=0,this.manualZoomHold=null,this.onClockShotChange=null,this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.manual=!1,this.fireworkSky=0,this.controls.enablePan=!1,this.controls.addEventListener("start",()=>{if(this.manual=!0,this.manualIdle=0,this.glide=null,this.pendingShot=null,this.clockCut=0,this.layout==="clock"){const s=this.camera.position.distanceTo(this.controls.target);this.manualZoomHold={zoom:this.camera.zoom,dist:s}}})}resize(){this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.camera.aspect=innerWidth/Math.max(innerHeight,1)}setClockMode(e){var t;this.clockMode=e==="studio"?"studio":e==="cinema"?"cinema":e==="galaxy"?"galaxy":e==="alpine"?"alpine":"portal",this.manual=!1,this.manualIdle=0,this.manualZoomHold=null,this.glide=null,this.pendingShot=null,this.clockCut=0,this.clockShot=0,this.clockShotTime=0,this.time=0,this.model.rotation.y=0,this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.clockMode==="cinema"&&((t=this.onClockShotChange)==null||t.call(this,0)),this.profile&&this.layout==="clock"&&(this.park(0,!0),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.frame(1))}setClockShot(e,t=!1){var s;const a=(e%tt.length+tt.length)%tt.length;if(this.manual=!1,this.manualIdle=0,this.manualZoomHold=null,this.glide=null,t||!this.motion){this.clockShot=a,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(s=this.onClockShotChange)==null||s.call(this,this.clockShot),this.profile&&(this.park(0,!0),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.frame(1));return}this.pendingShot={target:a,phase:"out",t:0}}nextClockShot(){const e=this.pendingShot?this.pendingShot.target:this.clockShot;this.setClockShot(e+1,!1)}setLayout(e,t,a){var l;this.layout=e,this.profile=t,e==="clock"?(this.clockShot=0,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.manualIdle=0,this.manualZoomHold=null,(l=this.onClockShotChange)==null||l.call(this,0)):(this.clockCut=0,this.pendingShot=null,this.manualZoomHold=null),this.resize(),this.time=0,this.manual=!1;const{camera:s,controls:i,model:o}=this,r=new ta().setFromVector3(this.offset.subVectors(s.position,i.target));r.theta-=o.rotation.y,this.glide=a&&this.motion?{start:r,subject:i.target.clone()}:null,o.rotation.y=0,o.position.x=0,this.baseDistance=t.camEnd.distanceTo(t.tgtEnd),i.enableDamping=!1,i.update(),i.enableDamping=!0,this.park(0,!0)}park(e,t){var p,g;const{layout:a,profile:s,controls:i,camera:o,angle:r}=this,l=this.motion&&(t||a==="clock"||a==="act2");if(a==="garage"&&t&&this.motion&&(this.model.rotation.y+=e*G.lerp(.14,.055,this.fireworkSky)),a==="clock"){if(this.clockMode==="galaxy"){if(this.clockCut=0,this.motion&&t&&(this.model.rotation.y+=e*.14),this.manual)return;r.setFromVector3(this.offset.subVectors(s.camEnd,s.tgtEnd)),this.target.copy(s.tgtEnd),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.clockMode==="studio"){if(this.clockCut=0,this.manual)return;r.set(this.baseDistance*1.12,Math.PI/2-.016,Math.PI),this.target.set(0,s.tgtEnd.y+.22,0),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.clockMode==="portal"||this.clockMode==="alpine"){if(this.clockCut=0,this.manual)return;l&&(this.time+=e);const x=this.time,v=this.clockMode==="alpine",w=.52-(v?.16:.14)*Math.sin(x*.14),A=(v?.036:.048)+.01*Math.sin(x*.19),f=this.baseDistance*((v?1.08:1.02)+.025*Math.sin(x*.17));r.set(f,Math.PI/2-A,w),this.target.set(0,s.tgtEnd.y+(v?.36:.24),0),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.pendingShot){this.pendingShot.t+=e;const x=.22;if(this.pendingShot.phase==="out"){if(this.clockCut=Math.min(1,this.pendingShot.t/x),this.pendingShot.t>=x){this.clockShot=this.pendingShot.target,this.clockShotTime=0,this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(p=this.onClockShotChange)==null||p.call(this,this.clockShot),this.pendingShot.phase="in",this.pendingShot.t=0,i.enableDamping=!1,this.applyClockShotPose(0),i.update(),i.enableDamping=!0;return}}else this.clockCut=Math.max(0,1-this.pendingShot.t/x),this.pendingShot.t>=x&&(this.clockCut=0,this.pendingShot=null)}if(this.manual){this.motion&&(this.manualIdle+=e,this.manualIdle>14&&this.nextClockShot());return}if(l){if(this.clockShotTime+=e,!this.pendingShot){if(this.clockShotTime>=jt){this.clockShot=(this.clockShot+1)%tt.length,this.clockShotTime=0,this.box=lt(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(g=this.onClockShotChange)==null||g.call(this,this.clockShot),i.enableDamping=!1,this.applyClockShotPose(0),i.update(),i.enableDamping=!0,this.clockCut=1;return}this.clockShotTime<ya?this.clockCut=1-G.smoothstep(this.clockShotTime,0,ya):this.clockShotTime>jt-ya?this.clockCut=G.smoothstep(this.clockShotTime,jt-ya,jt):this.clockCut=0}}else this.pendingShot||(this.clockCut=0);this.applyClockShotPose(G.clamp(this.clockShotTime/jt,0,1));return}if(this.manual)return;(l||this.glide)&&(this.time+=e);const c=this.time;let h=.685,d=.18,u=this.baseDistance;if(a==="setup"?(h=.66-.145*Math.sin(c*.24),d=.133+.019*Math.sin(c*.29)):a==="act2"?(h=.6-c*.24,d=.056):a==="act3"?(h=-.72,d=.23):a==="act4"?(h=.64,d=.17):(r.setFromVector3(this.offset.subVectors(s.camEnd,s.tgtEnd)),h=r.theta,d=Math.PI/2-r.phi),this.fireworkSky>.001&&(d=G.lerp(d,.028,this.fireworkSky),u=G.lerp(u,this.baseDistance*1.56,this.fireworkSky)),r.set(u,Math.PI/2-d,h),this.target.copy(s.tgtEnd),this.fireworkSky>.001&&(this.target.y+=2.25*this.fireworkSky),this.glide){const{start:x,subject:v}=this.glide,w=1-G.smoothstep(c,0,.88);r.theta+=w*Math.atan2(Math.sin(x.theta-h),Math.cos(x.theta-h)),r.phi=G.lerp(r.phi,x.phi,w),r.radius=G.lerp(u,x.radius,w),this.target.lerp(v,w),w||(this.glide=null)}o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target)}applyClockShotPose(e){const{profile:t,camera:a,controls:s,angle:i}=this,o=e*e*(3-2*e),r=t.tgtEnd.y;let l=.6,c=.06,h=this.baseDistance;this.clockShot===0?(l=G.lerp(-1.14,-.8,o),c=G.lerp(.35,.25,o),h=this.baseDistance*G.lerp(1.26,1.18,o),this.target.set(G.lerp(.8,1.4,o),r+.35,0)):this.clockShot===1?(l=G.lerp(.34,-.18,o),c=G.lerp(.26,.2,o),h=this.baseDistance*G.lerp(1.36,1.26,o),this.target.set(G.lerp(.2,-.2,o),r+.32,0)):this.clockShot===2?(l=G.lerp(1.12,.78,o),c=G.lerp(.33,.24,o),h=this.baseDistance*G.lerp(1.24,1.16,o),this.target.set(G.lerp(-.4,.2,o),r+.3,0)):(l=G.lerp(-.76,-.32,o),c=G.lerp(.62,.48,o),h=this.baseDistance*G.lerp(1.42,1.3,o),this.target.set(G.lerp(.5,.9,o),r+.2,0));const d=this.motion?.018*Math.sin(this.clockShotTime*2.1)+.009*Math.sin(this.clockShotTime*3.7):0;this.target.y+=d,i.set(h,Math.PI/2-c,l),a.position.setFromSpherical(i).add(this.target),s.target.copy(this.target)}drive(e){const{camera:t,profile:a,controls:s,model:i}=this,{x:o}=xi(e,a);i.position.x=o,i.rotation.y=0,kr(e,a,o,this.offset,this.target,1),this.manual?t.position.sub(s.target).add(this.target):t.position.copy(this.offset),s.target.copy(this.target)}frame(e,t=this.camera){var v;const a=t!==this.camera;let[s,i,o,r]=a?lt("poster"):this.box;const l=t.aspect,c=a?0:this.fireworkSky;if(c>.001){const w=l>=1;i=G.lerp(i,w?.82:.78,c),o*=G.lerp(1,w?.56:.66,c),r*=G.lerp(1,w?.54:.62,c)}const h=G.smoothstep(e,.59,1);let d=Math.min(1,l*o/.84),u=0,p=0;this.model.updateWorldMatrix(!0,!1),t.updateMatrixWorld();const g=!a&&this.layout==="clock",x=g&&this.clockMode==="cinema"&&((v=tt[this.clockShot])==null?void 0:v.macro);if(g&&this.manual&&this.manualZoomHold){const w=Math.max(1,t.position.distanceTo(this.controls.target));d=this.manualZoomHold.zoom*(this.manualZoomHold.dist/w),t.zoom=d,t.setViewOffset(l,1,(.5-s)*l,.5-i,l,1);return}if(x){d=l>=1.05?1.04:G.clamp(l/.96,.44,.86),t.zoom=d,t.setViewOffset(l,1,(.5-s)*l,.5-i,l,1);return}if(this.positions&&h>0){const w=a?3:Math.max(3,Math.floor(this.positions.length/4500)*3),A=Yr(t,this.model,this.positions,w),f=t.position.distanceTo(this.controls.target),m=a?1:this.baseDistance/f,k=Math.min(o*l/Math.max(.01,A.width),r/Math.max(.01,A.height));d=G.lerp(d,k*m,h),u=h*A.x*d,p=h*A.y*d}t.zoom=d,t.setViewOffset(l,1,(.5-s)*l+u,.5-i-p,l,1)}}const Qr=`
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aAlpha;
  attribute float aSparkle;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vColor = color;
    vAlpha = aAlpha;
    vSparkle = aSparkle;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.5, -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (46.0 / dist), 1.4, 24.0);
  }
`,Zr=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    if (vAlpha <= 0.006) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Hot white-gold star core + smooth optical halo + crisp 4-point diamond cross flare!
    float core = exp(-d * d * 32.0);
    float halo = exp(-d * d * 7.2) * 0.52;
    float crossFlare = (exp(-abs(uv.x) * 32.0) * exp(-abs(uv.y) * 6.5) +
                        exp(-abs(uv.y) * 32.0) * exp(-abs(uv.x) * 6.5)) * 0.42 * vSparkle;

    float intensity = core + halo + crossFlare;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.95), core * 0.55) * (0.95 + core * 0.9);
    gl_FragColor = vec4(col, clamp(intensity * vAlpha, 0.0, 1.0));
  }
`,Jr=`
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$r=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.008) discard;
    gl_FragColor = vec4(vColor * 1.15, clamp(vAlpha, 0.0, 1.0));
  }
`,ct=7;function Es(n,e,t,a){const s=new Z,i=new Z;return n.getViewBounds(a,s,i),new F(G.lerp(s.x,i.x,e),G.lerp(i.y,s.y,t),-a).applyMatrix4(n.matrixWorld)}class en{constructor(e=14e3,t={}){this.maxParticles=e,this.callbacks=t,this.group=new Q,this.points=this.group,this.active=!1,this.elapsed=0,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.sparkles=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.tx=new Float32Array(e),this.ty=new Float32Array(e),this.tz=new Float32Array(e),this.drag=new Float32Array(e),this.gravity=new Float32Array(e),this.age=new Float32Array(e),this.life=new Float32Array(e),this.kind=new Uint8Array(e),this.hasTrail=new Uint8Array(e),this.willSplit=new Uint8Array(e),this.phase=new Float32Array(e),this.textOrderX=new Float32Array(e),this.maxTrails=4200,this.trailSlotOfParticle=new Int32Array(e).fill(-1),this.trailHistory=new Float32Array(this.maxTrails*ct*3),this.trailCursor=0;const a=ct-1,s=this.maxTrails*a*2;this.trailPos=new Float32Array(s*3),this.trailCol=new Float32Array(s*3),this.trailAlpha=new Float32Array(s),this.trailGeo=new ze,this.trailGeo.setAttribute("position",new re(this.trailPos,3)),this.trailGeo.setAttribute("color",new re(this.trailCol,3)),this.trailGeo.setAttribute("aAlpha",new re(this.trailAlpha,1)),this.trailMat=new te({vertexShader:Jr,fragmentShader:$r,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ae}),this.trailLines=new ei(this.trailGeo,this.trailMat),this.trailLines.frustumCulled=!1,this.group.add(this.trailLines),this.geometry=new ze,this.geometry.setAttribute("position",new re(this.positions,3)),this.geometry.setAttribute("color",new re(this.colors,3)),this.geometry.setAttribute("aSize",new re(this.sizes,1)),this.geometry.setAttribute("aAlpha",new re(this.alphas,1)),this.geometry.setAttribute("aSparkle",new re(this.sparkles,1)),this.material=new te({vertexShader:Qr,fragmentShader:Zr,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ae}),this.pointsMesh=new za(this.geometry,this.material),this.pointsMesh.frustumCulled=!1,this.group.add(this.pointsMesh),this.flashTex=this.createFlashTexture(),this.flashes=[];for(let i=0;i<12;i++){const o=new Ji({map:this.flashTex,color:16770206,transparent:!0,opacity:0,blending:Ae,depthWrite:!1}),r=new $i(o);r.visible=!1,this.group.add(r),this.flashes.push({sprite:r,mat:o,age:99,life:.45,maxScale:4.5})}this.flashCursor=0,this.cursor=0,this.rockets=[],this.pendingText=null,this.textBurstDone=!1,this.textBurstAge=0,this.themeAccent=new S("#f5c518"),this.themePrimary=new S("#eef2f7")}createFlashTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const a=t.getContext("2d"),s=128/2,i=a.createRadialGradient(s,s,0,s,s,s);i.addColorStop(0,"rgba(255,255,255,1.0)"),i.addColorStop(.22,"rgba(255,235,175,0.75)"),i.addColorStop(.55,"rgba(255,165,70,0.22)"),i.addColorStop(1,"rgba(0,0,0,0.0)"),a.fillStyle=i,a.fillRect(0,0,128,128);const o=new Xa(t);return o.needsUpdate=!0,o}spawnFlash(e,t,a,s,i=4.6){const o=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,o.sprite.position.set(e,t,a),o.sprite.visible=!0,o.sprite.scale.setScalar(.5),o.mat.color.copy(s),o.mat.opacity=.92,o.age=0,o.life=.48,o.maxScale=i}setPixelRatio(e){this.material.uniforms.uPixelRatio.value=e}setTheme(e){this.themeAccent.set(e.accent),this.themePrimary.set(e.primary)}sampleTextPoints(e,t=3900){const a=Array.from(e.trim()||"你好 2027").slice(0,38),s=[a.join("")];if(a.length>(innerWidth<innerHeight?11:19)){const C=Math.ceil(a.length/2),P=[0,-1,1,-2,2].map(D=>C+D).find(D=>/[\s，。,!?！？·]/u.test(a[D-1]))??C;s[0]=a.slice(0,P).join("").trim(),s[1]=a.slice(P).join("").trim()}const i=document.createElement("canvas"),o=1792,r=s.length*176;i.width=o,i.height=r;const l=i.getContext("2d");l.clearRect(0,0,o,r),l.fillStyle="#ffffff",l.textAlign="center",l.textBaseline="middle";let c=132;const h='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "SF Pro Display", -apple-system, sans-serif';l.font=`700 ${c}px ${h}`;const d=Math.max(...s.map(C=>l.measureText(C).width));c*=Math.min(1,o*.94/d),l.font=`600 ${c}px ${h}`,s.forEach((C,P)=>l.fillText(C,o/2,r/2+(P-(s.length-1)*.5)*c*1.22));const u=l.getImageData(0,0,o,r).data,p=[],g=3;for(let C=0;C<r;C+=g)for(let P=0;P<o;P+=g)u[(C*o+P)*4+3]>105&&p.push([P,C]);if(!p.length)return null;let x=o,v=0,w=r,A=0;for(const[C,P]of p)C<x&&(x=C),C>v&&(v=C),P<w&&(w=P),P>A&&(A=P);const f=(x+v)*.5,m=(w+A)*.5,k=Math.max(1,v-x),T=Math.min(10.4,Math.max(7,a.length*.94))/k;for(let C=p.length-1;C>0;C--){const P=Math.floor(Math.random()*(C+1)),D=p[C];p[C]=p[P],p[P]=D}return{points:p.slice(0,t).map(([C,P])=>({x:(C-f)*T,y:-(P-m)*T,z:(Math.random()-.5)*.14,nx:(C-x)/k})),canvas:i,scale:T,cx:f,cy:m,multiline:s.length>1}}allocParticle(){const e=this.cursor;return this.cursor=(this.cursor+1)%this.maxParticles,this.trailSlotOfParticle[e]=-1,this.hasTrail[e]=0,this.willSplit[e]=0,e}allocTrailSlot(e,t,a,s){const i=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.maxTrails,this.trailSlotOfParticle[e]=i,this.hasTrail[e]=1;const o=i*ct*3;for(let r=0;r<ct;r++)this.trailHistory[o+r*3]=t,this.trailHistory[o+r*3+1]=a,this.trailHistory[o+r*3+2]=s;return i}spawnSpark({x:e,y:t,z:a,vx:s,vy:i,vz:o,color:r,size:l=1.2,life:c=2.4,drag:h=.96,gravity:d=1.45,kind:u=2,withTrail:p=!1,sparkle:g=.6,willSplit:x=!1}){const v=this.allocParticle(),w=v*3;return this.positions[w]=e,this.positions[w+1]=t,this.positions[w+2]=a,this.vx[v]=s,this.vy[v]=i,this.vz[v]=o,this.colors[w]=r.r,this.colors[w+1]=r.g,this.colors[w+2]=r.b,this.sizes[v]=l,this.alphas[v]=1,this.sparkles[v]=g,this.drag[v]=h,this.gravity[v]=d,this.age[v]=0,this.life[v]=c,this.kind[v]=u,this.willSplit[v]=x?1:0,this.phase[v]=Math.random()*Math.PI*2,p&&this.allocTrailSlot(v,e,t,a),v}spawnWillowShell(e,t,a,s){const i=new S("#ffd66b").lerp(s,.22),o=new S("#ff9d3b"),r=new S("#fff5d6");this.spawnFlash(e,t,a,i,5.4);for(let l=0;l<220;l++){const c=Math.random()*2-1,h=Math.random()*Math.PI*2,d=Math.sqrt(1-c*c),u=3.8+Math.random()*3.2,p=l%5===0?r:l%3===0?o:i;this.spawnSpark({x:e,y:t,z:a,vx:d*Math.cos(h)*u,vy:c*u+1.15,vz:d*Math.sin(h)*u,color:p,size:1.05+Math.random()*.75,life:2.8+Math.random()*1.4,drag:.945,gravity:2.35,kind:2,withTrail:!0,sparkle:.9,willSplit:l%11===0})}for(let l=0;l<120;l++){const c=Math.random()*2-1,h=Math.random()*Math.PI*2,d=Math.sqrt(1-c*c),u=1.4+Math.random()*1.8;this.spawnSpark({x:e,y:t,z:a,vx:d*Math.cos(h)*u,vy:c*u+.4,vz:d*Math.sin(h)*u,color:r,size:1.25+Math.random()*.6,life:1.5+Math.random()*.7,drag:.93,gravity:1.1,kind:2,withTrail:!1,sparkle:1})}}spawnChrysanthemumShell(e,t,a,s,i){this.spawnFlash(e,t,a,s,5);for(let o=0;o<240;o++){const r=Math.random()*2-1,l=Math.random()*Math.PI*2,c=Math.sqrt(1-r*r),h=5.4+Math.random()*1.6,d=s.clone().lerp(new S("#ffffff"),Math.random()*.25);this.spawnSpark({x:e,y:t,z:a,vx:c*Math.cos(l)*h,vy:r*h+.65,vz:c*Math.sin(l)*h,color:d,size:1.1+Math.random()*.75,life:2.2+Math.random()*1.1,drag:.948,gravity:1.45,kind:2,withTrail:!0,sparkle:.75,willSplit:o%14===0})}for(let o=0;o<130;o++){const r=Math.random()*2-1,l=Math.random()*Math.PI*2,c=Math.sqrt(1-r*r),h=2.3+Math.random()*1.2;this.spawnSpark({x:e,y:t,z:a,vx:c*Math.cos(l)*h,vy:r*h+.4,vz:c*Math.sin(l)*h,color:i,size:1.15+Math.random()*.65,life:1.7+Math.random()*.7,drag:.94,gravity:1.15,kind:2,withTrail:o%2===0,sparkle:1})}}spawnSaturnRingShell(e,t,a,s,i){this.spawnFlash(e,t,a,s,5.2);const o=(Math.random()-.5)*.75+.35,r=(Math.random()-.5)*.65,l=new eo(o,0,r),c=new F;for(let h=0;h<160;h++){const d=h/160*Math.PI*2+(Math.random()-.5)*.04,u=5.6+(Math.random()-.5)*.5;c.set(Math.cos(d)*u,(Math.random()-.5)*.28,Math.sin(d)*u).applyEuler(l),this.spawnSpark({x:e,y:t,z:a,vx:c.x,vy:c.y+.5,vz:c.z,color:s,size:1.25+Math.random()*.55,life:2.3+Math.random()*.9,drag:.952,gravity:1.15,kind:2,withTrail:!0,sparkle:.95})}for(let h=0;h<120;h++){const d=Math.random()*2-1,u=Math.random()*Math.PI*2,p=Math.sqrt(1-d*d),g=2+Math.random()*1.4;this.spawnSpark({x:e,y:t,z:a,vx:p*Math.cos(u)*g,vy:d*g+.4,vz:p*Math.sin(u)*g,color:i,size:1.15+Math.random()*.6,life:1.9+Math.random()*.7,drag:.94,gravity:1.2,kind:2,withTrail:!1,sparkle:.9})}}spawnTextBurst(e,t,a){const s=this.sampleTextPoints(e,3800);if(!s)return;const{points:i,canvas:o,scale:r,cx:l,cy:c,multiline:h}=s,d=new F(0,0,-1).applyQuaternion(t.quaternion),u=new F(1,0,0).applyQuaternion(t.quaternion),p=new F(0,1,0).applyQuaternion(t.quaternion),g=a||new F(0,.8,0),x=t.position.distanceTo(g),v=t.getViewSize(x*.92,new Z);let w=.001,A=.001;for(const B of i)w=Math.max(w,Math.abs(B.x)),A=Math.max(A,Math.abs(B.y));const f=t.aspect<1,m=this.recap&&!f?.43:.7,k=this.recap?h?f?.097:.07:.051:.105,b=Math.min(v.x*m/(2*w),v.y*k/(2*A)),T=Es(t,.5,this.recap?f?.31:.335:.22,x*.92),y=T.clone().addScaledVector(p,-.45);this.spawnFlash(T.x,T.y,T.z,new S("#ffe48a"),6.8*b);const E=new S("#ffd85c"),C=new S("#fff7dc"),P=new S("#ff8c69"),D=this.themeAccent.clone().lerp(new S("#ffffff"),.45);for(let B=0;B<i.length;B++){const O=i[B],M=T.clone().addScaledVector(u,O.x*b).addScaledVector(p,O.y*b).addScaledVector(d,O.z*b),R=this.allocParticle(),_=R*3;this.positions[_]=y.x+(Math.random()-.5)*.55,this.positions[_+1]=y.y+(Math.random()-.5)*.55,this.positions[_+2]=y.z+(Math.random()-.5)*.55,this.tx[R]=M.x,this.ty[R]=M.y,this.tz[R]=M.z,this.vx[R]=(M.x-y.x)*1.3,this.vy[R]=(M.y-y.y)*1.3,this.vz[R]=(M.z-y.z)*1.3;const I=Math.random(),z=I<.48?E:I<.78?C:I<.9?D:P;this.colors[_]=z.r*1.32,this.colors[_+1]=z.g*1.32,this.colors[_+2]=z.b*1.32;const N=this.recap?f?.3:.61:G.clamp(b,.56,1);this.sizes[R]=(1.18+Math.random()*.52)*N,this.alphas[R]=1,this.sparkles[R]=.85,this.age[R]=0,this.life[R]=7.4+Math.random()*1.2,this.kind[R]=3,this.phase[R]=Math.random()*Math.PI*2,this.textOrderX[R]=O.nx}if(this.recap){const B=r*b,O=new Ee(o.width*B,o.height*B),M=new pt({map:new Xa(o),color:16771241,transparent:!0,opacity:0,blending:Ae,depthWrite:!1});this.letters=new Y(O,M),this.letters.quaternion.copy(t.quaternion),this.letters.position.copy(T).addScaledVector(u,(o.width*.5-l)*B).addScaledVector(p,(c-o.height*.5)*B),this.group.add(this.letters);return}for(let B=0;B<110;B++){const O=B/110*Math.PI*2,M=Math.cos(O)*6*b,R=Math.sin(O)*1.95*b,_=new F().addScaledVector(u,M).addScaledVector(p,R).multiplyScalar(.82);this.spawnSpark({x:T.x,y:T.y,z:T.z+.4,vx:_.x,vy:_.y,vz:_.z,color:E,size:.92+Math.random()*.42,life:2.2+Math.random()*.8,drag:.945,gravity:.55,kind:2,withTrail:!0,sparkle:.9})}}launchShow(e,t,a=new F(0,.8,0),s=!1){this.clear(),this.recap=s,this.active=!0,this.elapsed=0,this.pendingText=e||"你好 2027",this.textBurstDone=!1,this.textBurstAge=0,this.lastViewTarget=a.clone();const i=new F(1,0,0).applyQuaternion(t.quaternion),o=new F(0,1,0).applyQuaternion(t.quaternion),r=new F(0,0,-1).applyQuaternion(t.quaternion),l=t.position.distanceTo(a),c=G.clamp(l/16.8,.64,1.12),h=a.y-l*.28,d=new S("#ff2e4c"),u=new S("#3ad5ff"),p=new S("#ffd666"),g=new S("#c285ff"),x=new S("#ff7242"),v=new S("#fff8e6"),w=[{delay:0,offsetX:-6.2*c,targetUp:.22*l,depth:1.4,curveX:-1,shell:"willow",colA:p,colB:v},{delay:.06,offsetX:6.3*c,targetUp:.24*l,depth:1.4,curveX:1,shell:"willow",colA:p,colB:v},{delay:.14,offsetX:0,targetUp:.25*l,depth:-1.2,curveX:0,shell:"text",colA:p,colB:v},{delay:.34,offsetX:-7.8*c,targetUp:.31*l,depth:2.2,curveX:-.8,shell:"saturn",colA:d,colB:p},{delay:.4,offsetX:7.9*c,targetUp:.3*l,depth:2.2,curveX:.8,shell:"chrys",colA:u,colB:p},{delay:.68,offsetX:-5.4*c,targetUp:.15*l,depth:2.4,curveX:-.5,shell:"chrys",colA:g,colB:v},{delay:.74,offsetX:5.6*c,targetUp:.16*l,depth:2.4,curveX:.5,shell:"saturn",colA:x,colB:p},{delay:1.45,offsetX:-7*c,targetUp:.34*l,depth:2.8,curveX:-.6,shell:"willow",colA:this.themeAccent.clone(),colB:v},{delay:1.55,offsetX:7*c,targetUp:.33*l,depth:2.8,curveX:.6,shell:"willow",colA:p,colB:v}];for(const A of w){const f=t.aspect<1,m=A.offsetX/(18.8*c),k=s?Es(t,.5+(f?Math.sign(m)*(.26+.49*Math.abs(m)):m),A.shell==="text"?.31:.53-A.targetUp/l+(f&&A.targetUp/l<.25?.055:0),l+A.depth):a.clone().addScaledVector(i,A.offsetX).addScaledVector(o,A.targetUp).addScaledVector(r,A.depth),b=new F(k.x,h,k.z).addScaledVector(i,-A.curveX*.45);this.rockets.push({delay:A.delay,launched:!1,pos:b,vel:new F(0,(19.5+Math.random()*2.5)*c,0).addScaledVector(i,A.curveX),targetY:k.y,shell:A.shell,colA:A.colA,colB:A.colB})}}releaseLetters(){this.letters&&(this.group.remove(this.letters),this.letters.geometry.dispose(),this.letters.material.map.dispose(),this.letters.material.dispose(),this.letters=null)}clear(){if(this.releaseLetters(),!(!this.active&&!this.rockets.length)){this.active=!1,this.rockets.length=0,this.kind.fill(0),this.alphas.fill(0),this.trailAlpha.fill(0),this.geometry.attributes.aAlpha.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0;for(const e of this.flashes)e.sprite.visible=!1,e.age=e.life}}update(e,t,a){var o,r,l,c,h,d,u,p,g,x;if(!this.active&&this.rockets.length===0)return;if(this.elapsed+=e,this.textBurstDone&&(this.textBurstAge+=e),this.letters){const v=this.textBurstAge;this.letters.material.opacity=.86*G.smoothstep(v,.22,.54)*(1-G.smoothstep(v,4.9,5.5)),v>=5.5&&this.releaseLetters()}let s=0;for(const v of this.flashes){if(v.age>=v.life){v.sprite.visible=!1;continue}v.age+=e;const w=v.age/v.life;if(w>=1)v.sprite.visible=!1;else{s++;const A=.6+Math.pow(w,.45)*v.maxScale;v.sprite.scale.setScalar(A),v.mat.opacity=Math.pow(1-w,1.8)*.92}}for(let v=this.rockets.length-1;v>=0;v--){const w=this.rockets[v];if(this.elapsed<w.delay){s++;continue}w.launched||(w.launched=!0,(r=(o=this.callbacks).onLaunch)==null||r.call(o)),w.pos.addScaledVector(w.vel,e),w.vel.y=Math.max(9,w.vel.y-e*5.2);for(let A=0;A<4;A++)this.spawnSpark({x:w.pos.x+(Math.random()-.5)*.1,y:w.pos.y-Math.random()*.22,z:w.pos.z+(Math.random()-.5)*.1,vx:(Math.random()-.5)*.75,vy:-2.2-Math.random()*1.6,vz:(Math.random()-.5)*.75,color:A===0?new S("#fff5d6"):new S("#ffb84d"),size:.95+Math.random()*.5,life:.45+Math.random()*.28,drag:.94,gravity:1.8,kind:1,withTrail:!1,sparkle:.7});w.pos.y>=w.targetY?(w.shell==="text"?(this.spawnTextBurst(this.pendingText,a,this.lastViewTarget),this.textBurstDone=!0,this.textBurstAge=0,(c=(l=this.callbacks).onDetonate)==null||c.call(l,1)):w.shell==="willow"?(this.spawnWillowShell(w.pos.x,w.pos.y,w.pos.z,w.colA),(d=(h=this.callbacks).onDetonate)==null||d.call(h,.85)):w.shell==="saturn"?(this.spawnSaturnRingShell(w.pos.x,w.pos.y,w.pos.z,w.colA,w.colB),(p=(u=this.callbacks).onDetonate)==null||p.call(u,.9)):(this.spawnChrysanthemumShell(w.pos.x,w.pos.y,w.pos.z,w.colA,w.colB),(x=(g=this.callbacks).onDetonate)==null||x.call(g,.8)),this.rockets.splice(v,1)):s++}this.trailAlpha.fill(0);const i=ct-1;for(let v=0;v<this.maxParticles;v++){const w=this.kind[v];if(w===0)continue;this.age[v]+=e;const A=this.age[v],f=this.life[v];if(A>=f){this.kind[v]=0,this.alphas[v]=0,this.trailSlotOfParticle[v]=-1,this.hasTrail[v]=0;continue}s++;const m=v*3,k=A/f;if(w===1||w===2||w===4){const b=Math.pow(this.drag[v],e*60);if(this.vx[v]*=b,this.vy[v]=this.vy[v]*b-this.gravity[v]*e,this.vz[v]*=b,this.positions[m]+=this.vx[v]*e,this.positions[m+1]+=this.vy[v]*e,this.positions[m+2]+=this.vz[v]*e,this.willSplit[v]===1&&k>.56){this.willSplit[v]=0;const E=this.positions[m],C=this.positions[m+1],P=this.positions[m+2],D=new S("#fff0bd");for(let B=0;B<6;B++){const O=Math.random()*Math.PI*2,M=(Math.random()-.5)*Math.PI,R=1.6+Math.random()*1.4;this.spawnSpark({x:E,y:C,z:P,vx:Math.cos(O)*Math.cos(M)*R,vy:Math.sin(M)*R+.3,vz:Math.sin(O)*Math.cos(M)*R,color:D,size:.95,life:.45+Math.random()*.25,drag:.92,gravity:1.6,kind:4,withTrail:!1,sparkle:1})}}const T=k>.52?.45+.55*Math.pow(.5+.5*Math.sin(t*28+this.phase[v]),2):.85+.15*Math.sin(t*14+this.phase[v]),y=Math.max(0,(1-Math.pow(k,1.55))*T);if(this.alphas[v]=y,this.hasTrail[v]===1){const E=this.trailSlotOfParticle[v];if(E>=0){const C=E*ct*3;for(let M=ct-1;M>0;M--)this.trailHistory[C+M*3]=this.trailHistory[C+(M-1)*3],this.trailHistory[C+M*3+1]=this.trailHistory[C+(M-1)*3+1],this.trailHistory[C+M*3+2]=this.trailHistory[C+(M-1)*3+2];this.trailHistory[C]=this.positions[m],this.trailHistory[C+1]=this.positions[m+1],this.trailHistory[C+2]=this.positions[m+2];const P=this.colors[m],D=this.colors[m+1],B=this.colors[m+2],O=E*i*2;for(let M=0;M<i;M++){const R=O+M*2,_=R+1,I=C+M*3,z=C+(M+1)*3;this.trailPos[R*3]=this.trailHistory[I],this.trailPos[R*3+1]=this.trailHistory[I+1],this.trailPos[R*3+2]=this.trailHistory[I+2],this.trailPos[_*3]=this.trailHistory[z],this.trailPos[_*3+1]=this.trailHistory[z+1],this.trailPos[_*3+2]=this.trailHistory[z+2];const N=1-M/i,H=1-(M+1)/i;this.trailCol[R*3]=P,this.trailCol[R*3+1]=D*(.85+.15*N),this.trailCol[R*3+2]=B*(.72+.28*N),this.trailCol[_*3]=P*.92,this.trailCol[_*3+1]=D*(.7+.2*H),this.trailCol[_*3+2]=B*(.55+.3*H),this.trailAlpha[R]=y*N*N*.44,this.trailAlpha[_]=y*H*H*.44}}}}else if(w===3){if(A<.52){const b=Math.min(1,e*11.5);this.positions[m]+=(this.tx[v]-this.positions[m])*b,this.positions[m+1]+=(this.ty[v]-this.positions[m+1])*b,this.positions[m+2]+=(this.tz[v]-this.positions[m+2])*b,this.alphas[v]=Math.min(1,A/.16)}else if(A<5.4){this.positions[m]+=(this.tx[v]-this.positions[m])*Math.min(1,e*8),this.positions[m+1]+=(this.ty[v]+Math.sin(t*2.4+this.phase[v])*.025-this.positions[m+1])*Math.min(1,e*8),this.positions[m+2]+=(this.tz[v]-this.positions[m+2])*Math.min(1,e*8);const b=tn(t*.45),T=Math.exp(-Math.pow((this.textOrderX[v]-b)/.14,2)),y=.8+.2*Math.sin(t*14+this.phase[v]);this.alphas[v]=Math.min(1,y+T*.35),this.sparkles[v]=.65+T*.85}else{const b=(A-5.4)/Math.max(.1,f-5.4);this.positions[m+1]-=(.55+b*1.65)*e,this.positions[m]+=Math.sin(t*3.2+this.phase[v])*.28*e;const T=.6+.4*Math.sin(t*22+this.phase[v]);this.alphas[v]=Math.max(0,(1-b)*T)}this.recap&&(this.alphas[v]*=.32)}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.geometry.attributes.aSparkle.needsUpdate=!0,this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.attributes.color.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0,s===0&&(this.active=!1)}dispose(){this.releaseLetters(),this.geometry.dispose(),this.material.dispose(),this.trailGeo.dispose(),this.trailMat.dispose(),this.flashTex.dispose(),this.flashes.forEach(e=>e.mat.dispose())}}function tn(n){return n-Math.floor(n)}const va=[{tDet:3.05,apex:new F(0,9.2,-.5),color:new S("#ffc43d"),intensity:1},{tDet:3.35,apex:new F(-8.6,7.6,-1.2),color:new S("#ff8e29"),intensity:.86},{tDet:3.6,apex:new F(8.6,7.9,1.1),color:new S("#30beff"),intensity:.9},{tDet:3.92,apex:new F(-4.8,10.6,1.5),color:new S("#ff3864"),intensity:.8},{tDet:4.18,apex:new F(4.9,10.4,-1.5),color:new S("#c878ff"),intensity:.84}],zs=[1.48,1.76,2.02,2.3,2.56];class an{constructor(e={}){this.callbacks=e,this.active=!1,this.time=0,this.returnToSolid=!0,this.duration=12.65,this.launchedMask=0,this.detonatedMask=0,this.reassembleCueFired=!1,this.solidifyCueFired=!1,this.solidOverride=null,this.carPresence=1,this.skyCamera=0,this.flashStrength=0,this.flashColor=new S("#ffd87a"),this.flashPos=new F(0,5.4,0),this.themeColor=new S("#ffd87a")}start({startSolid:e=!0,theme:t=null}={}){var a,s;this.active=!0,this.returnToSolid=e,this.time=e?0:.55,this.duration=e?12.65:11.2,this.launchedMask=0,this.detonatedMask=0,this.reassembleCueFired=!1,this.solidifyCueFired=!1,this.flashStrength=0,t!=null&&t.carBody&&this.themeColor.set(t.carBody).lerp(new S("#fff1cc"),.25),(s=(a=this.callbacks).onDissolveStart)==null||s.call(a),this.evaluate()}cancel(){this.active&&(this.active=!1,this.time=0,this.solidOverride=null,this.carPresence=1,this.skyCamera=0,this.flashStrength=0)}snapAt(e,{startSolid:t=!0,theme:a=null}={}){this.active||(this.active=!0,this.returnToSolid=t,this.duration=t?12.65:11.2,a!=null&&a.carBody&&this.themeColor.set(a.carBody).lerp(new S("#fff1cc"),.25)),this.time=G.clamp(e,0,this.duration),this.launchedMask=31,this.detonatedMask=31,this.reassembleCueFired=!0,this.solidifyCueFired=!0,this.evaluate()}update(e){var t,a,s,i,o,r,l,c,h,d;if(!this.active)return!1;this.time+=e;for(let u=0;u<zs.length;u++){const p=1<<u;!(this.launchedMask&p)&&this.time>=zs[u]&&(this.launchedMask|=p,(a=(t=this.callbacks).onLaunch)==null||a.call(t,u))}for(let u=0;u<va.length;u++){const p=1<<u,g=va[u];!(this.detonatedMask&p)&&this.time>=g.tDet&&(this.detonatedMask|=p,(i=(s=this.callbacks).onDetonate)==null||i.call(s,g.intensity,u))}return!this.reassembleCueFired&&this.time>=8.35&&(this.reassembleCueFired=!0,(r=(o=this.callbacks).onReassembleStart)==null||r.call(o)),this.returnToSolid&&!this.solidifyCueFired&&this.time>=11.05&&(this.solidifyCueFired=!0,(c=(l=this.callbacks).onSolidifyStart)==null||c.call(l)),this.time>=this.duration?(this.cancel(),(d=(h=this.callbacks).onComplete)==null||d.call(h),!1):(this.evaluate(),!0)}evaluate(){const e=this.time;if(!this.returnToSolid)this.solidOverride=0;else if(e<1.32){const g=G.clamp(e/1.24,0,1);this.solidOverride=1-(.38*g+.62*G.smoothstep(g,0,1))}else if(e<11.05)this.solidOverride=0;else{const g=G.clamp((e-11.05)/1.48,0,1);this.solidOverride=.38*g+.62*G.smoothstep(g,0,1)}const t=1-G.smoothstep(e,1.42,2.35),a=G.smoothstep(e,9.25,10.65);this.carPresence=Math.max(t,a);const s=G.smoothstep(e,1.2,2.85),i=1-G.smoothstep(e,8.4,10.45);this.skyCamera=s*i;let o=0,r=0,l=0,c=0,h=0,d=0,u=0;for(let g=0;g<va.length;g++){const x=va[g],v=e-x.tDet;if(v<0||v>2.8)continue;const w=Math.exp(-v*5.2)*.92,A=Math.exp(-Math.pow((v-.55)/.95,2))*.42,f=(w+A)*x.intensity,m=g===2?this.themeColor:x.color;r+=m.r*f,l+=m.g*f,c+=m.b*f,h+=x.apex.x*f,d+=x.apex.y*f,u+=x.apex.z*f,o+=f}const p=G.smoothstep(e,6.2,7.6)*(1-G.smoothstep(e,8.8,10.4))*.34;p>.001&&(r+=1*p,l+=.78*p,c+=.38*p,d+=1*p,o+=p),this.flashStrength=Math.min(1.25,o),o>.001?(this.flashColor.setRGB(r/o,l/o,c/o),this.flashPos.set(h/o,d/o,u/o)):(this.flashColor.set("#ffd87a"),this.flashPos.set(0,5.4,0))}getPhaseLabel(){if(!this.active)return"";const e=this.time;return e<1.45?"粒子解构":e<3.1?"星流升空":e<6.5?"苍穹绽放":e<8.75?"落尘归海":e<11.05?"万粒重塑":"实车归位"}}const le=new to,wa=new F,Fs=new Z,Ds=new Z,Ls=new Z;class na{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){const e=this.indexAttribute,t=this.positionAttribute,a=this.weightAttribute,s=e?e.count/3:t.count/3,i=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,d=3*l+1,u=3*l+2;e&&(h=e.getX(h),d=e.getX(d),u=e.getX(u)),a&&(c=a.getX(h)+a.getX(d)+a.getX(u)),le.a.fromBufferAttribute(t,h),le.b.fromBufferAttribute(t,d),le.c.fromBufferAttribute(t,u),c*=le.getArea(),i[l]=c}const o=new Float32Array(s);let r=0;for(let l=0;l<s;l++)r+=i[l],o[l]=r;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,a,s){const i=this.sampleFaceIndex();return this.sampleFace(i,e,t,a,s)}sampleFaceIndex(){const e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){const t=this.distribution;let a=0,s=t.length-1,i=-1;for(;a<=s;){const o=Math.ceil((a+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){i=o;break}else e<t[o]?s=o-1:a=o+1}return i}sampleFace(e,t,a,s,i){let o=this.randomFunction(),r=this.randomFunction();o+r>1&&(o=1-o,r=1-r);const l=this.indexAttribute;let c=e*3,h=e*3+1,d=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),d=l.getX(d)),le.a.fromBufferAttribute(this.positionAttribute,c),le.b.fromBufferAttribute(this.positionAttribute,h),le.c.fromBufferAttribute(this.positionAttribute,d),t.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)),a!==void 0&&(this.normalAttribute!==void 0?(le.a.fromBufferAttribute(this.normalAttribute,c),le.b.fromBufferAttribute(this.normalAttribute,h),le.c.fromBufferAttribute(this.normalAttribute,d),a.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)).normalize()):le.getNormal(a)),s!==void 0&&this.colorAttribute!==void 0&&(le.a.fromBufferAttribute(this.colorAttribute,c),le.b.fromBufferAttribute(this.colorAttribute,h),le.c.fromBufferAttribute(this.colorAttribute,d),wa.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)),s.r=wa.x,s.g=wa.y,s.b=wa.z),i!==void 0&&this.uvAttribute!==void 0&&(Fs.fromBufferAttribute(this.uvAttribute,c),Ds.fromBufferAttribute(this.uvAttribute,h),Ls.fromBufferAttribute(this.uvAttribute,d),i.set(0,0).addScaledVector(Fs,o).addScaledVector(Ds,r).addScaledVector(Ls,1-(o+r))),this}}function Bs(n,e){if(e===ao)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ka||e===ti){let t=n.getIndex();if(t===null){const o=[],r=n.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const a=t.count-2,s=[];if(e===Ka)for(let o=1;o<=a;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<a;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const i=n.clone();return i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class sn extends so{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cn(t)}),this.register(function(t){return new hn(t)}),this.register(function(t){return new vn(t)}),this.register(function(t){return new wn(t)}),this.register(function(t){return new xn(t)}),this.register(function(t){return new un(t)}),this.register(function(t){return new fn(t)}),this.register(function(t){return new pn(t)}),this.register(function(t){return new mn(t)}),this.register(function(t){return new ln(t)}),this.register(function(t){return new gn(t)}),this.register(function(t){return new dn(t)}),this.register(function(t){return new yn(t)}),this.register(function(t){return new bn(t)}),this.register(function(t){return new rn(t)}),this.register(function(t){return new Mn(t)}),this.register(function(t){return new kn(t)})}load(e,t,a,s){const i=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=$t.extractUrlBase(e);o=$t.resolveURL(c,this.path)}else o=$t.extractUrlBase(e);this.manager.itemStart(e);const r=function(c){s?s(c):console.error(c),i.manager.itemError(e),i.manager.itemEnd(e)},l=new ai(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{i.parse(c,o,function(h){t(h),i.manager.itemEnd(e)},r)}catch(h){r(h)}},a,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,a,s){let i;const o={},r={},l=new TextDecoder;if(typeof e=="string")i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Si){try{o[J.KHR_BINARY_GLTF]=new Sn(e)}catch(d){s&&s(d);return}i=JSON.parse(o[J.KHR_BINARY_GLTF].content)}else i=JSON.parse(l.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new In(i,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(i.extensionsUsed)for(let h=0;h<i.extensionsUsed.length;++h){const d=i.extensionsUsed[h],u=i.extensionsRequired||[];switch(d){case J.KHR_MATERIALS_UNLIT:o[d]=new nn;break;case J.KHR_DRACO_MESH_COMPRESSION:o[d]=new An(i,this.dracoLoader);break;case J.KHR_TEXTURE_TRANSFORM:o[d]=new Cn;break;case J.KHR_MESH_QUANTIZATION:o[d]=new Tn;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(r),c.parse(a,s)}parseAsync(e,t){const a=this;return new Promise(function(s,i){a.parse(e,t,s,i)})}}function on(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const J={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rn{constructor(e){this.parser=e,this.name=J.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let a=0,s=t.length;a<s;a++){const i=t[a];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(e){const t=this.parser,a="light:"+e;let s=t.cache.get(a);if(s)return s;const i=t.json,l=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e];let c;const h=new S(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$e);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ka(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gt(h),c.distance=d;break;case"spot":c=new io(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xe(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(a,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,a=this.parser,i=a.json.nodes[e],r=(i.extensions&&i.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return a._getNodeRef(t.cache,r,l)})}}class nn{constructor(){this.name=J.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,a){const s=[];e.color=new S(1,1,1),e.opacity=1;const i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){const o=i.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$e),e.opacity=o[3]}i.baseColorTexture!==void 0&&s.push(a.assignTexture(e,"map",i.baseColorTexture,Lt))}return Promise.all(s)}}class ln{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=s.extensions[this.name].emissiveStrength;return i!==void 0&&(t.emissiveIntensity=i),Promise.resolve()}}class cn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&i.push(a.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&i.push(a.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(i.push(a.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Z(r,r)}return Promise.all(i)}}class hn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_DISPERSION}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=s.extensions[this.name];return t.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}}class dn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&i.push(a.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&i.push(a.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(i)}}class un{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SHEEN}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[];t.sheenColor=new S(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$e)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&i.push(a.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&i.push(a.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(i)}}class fn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&i.push(a.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(i)}}class pn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_VOLUME}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&i.push(a.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return t.attenuationColor=new S().setRGB(r[0],r[1],r[2],$e),Promise.all(i)}}class mn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IOR}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=s.extensions[this.name];return t.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}}class gn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SPECULAR}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&i.push(a.assignTexture(t,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return t.specularColor=new S().setRGB(r[0],r[1],r[2],$e),o.specularColorTexture!==void 0&&i.push(a.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(i)}}class bn{constructor(e){this.parser=e,this.name=J.EXT_MATERIALS_BUMP}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&i.push(a.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(i)}}class yn{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:V}extendMaterialParams(e,t){const a=this.parser,s=a.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const i=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&i.push(a.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(i)}}class vn{constructor(e){this.parser=e,this.name=J.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,a=t.json,s=a.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const i=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,i.source,o)}}class wn{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,a=this.parser,s=a.json,i=s.textures[e];if(!i.extensions||!i.extensions[t])return null;const o=i.extensions[t],r=s.images[o.source];let l=a.textureLoader;if(r.uri){const c=a.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return a.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return a.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xn{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,a=this.parser,s=a.json,i=s.textures[e];if(!i.extensions||!i.extensions[t])return null;const o=i.extensions[t],r=s.images[o.source];let l=a.textureLoader;if(r.uri){const c=a.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return a.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return a.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Mn{constructor(e){this.name=J.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,a=t.bufferViews[e];if(a.extensions&&a.extensions[this.name]){const s=a.extensions[this.name],i=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(r){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(r,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(p),h,d,u,s.mode,s.filter),p})})}else return null}}class kn{constructor(e){this.name=J.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,a=t.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const s=t.meshes[a.mesh];for(const c of s.primitives)if(c.mode!==Pe.TRIANGLES&&c.mode!==Pe.TRIANGLE_STRIP&&c.mode!==Pe.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=a.extensions[this.name].attributes,r=[],l={};for(const c in o)r.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const g of d){const x=new He,v=new F,w=new Aa,A=new F(1,1,1),f=new oo(g.geometry,g.material,u);for(let m=0;m<u;m++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,m),l.ROTATION&&w.fromBufferAttribute(l.ROTATION,m),l.SCALE&&A.fromBufferAttribute(l.SCALE,m),f.setMatrixAt(m,x.compose(v,w,A));for(const m in l)if(m==="_COLOR_0"){const k=l[m];f.instanceColor=new ro(k.array,k.itemSize,k.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&g.geometry.setAttribute(m,l[m]);si.prototype.copy.call(f,g),this.parser.assignFinalMaterial(f),p.push(f)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Si="glTF",Qt=12,Is={JSON:1313821514,BIN:5130562};class Sn{constructor(e){this.name=J.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qt),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Si)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Qt,i=new DataView(e,Qt);let o=0;for(;o<s;){const r=i.getUint32(o,!0);o+=4;const l=i.getUint32(o,!0);if(o+=4,l===Is.JSON){const c=new Uint8Array(e,Qt+o,r);this.content=a.decode(c)}else if(l===Is.BIN){const c=Qt+o;this.body=e.slice(c,c+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class An{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=J.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const a=this.json,s=this.dracoLoader,i=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},l={},c={};for(const h in o){const d=Ja[h]||h.toLowerCase();r[d]=o[h]}for(const h in e.attributes){const d=Ja[h]||h.toLowerCase();if(o[h]!==void 0){const u=a.accessors[e.attributes[h]],p=Et[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",i).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(p){for(const g in p.attributes){const x=p.attributes[g],v=l[g];v!==void 0&&(x.normalized=v)}d(p)},r,c,$e,u)})})}}class Cn{constructor(){this.name=J.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Tn{constructor(){this.name=J.KHR_MESH_QUANTIZATION}}class Ai extends To{constructor(e,t,a,s){super(e,t,a,s)}copySampleValue_(e){const t=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=e*s*3+s;for(let o=0;o!==s;o++)t[o]=a[i+o];return t}interpolate_(e,t,a,s){const i=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,h=s-t,d=(a-t)/h,u=d*d,p=u*d,g=e*c,x=g-c,v=-2*p+3*u,w=p-u,A=1-v,f=w-u+d;for(let m=0;m!==r;m++){const k=o[x+m+r],b=o[x+m+l]*h,T=o[g+m+r],y=o[g+m]*h;i[m]=A*k+f*b+v*T+w*y}return i}}const Pn=new Aa;class _n extends Ai{interpolate_(e,t,a,s){const i=super.interpolate_(e,t,a,s);return Pn.fromArray(i).normalize().toArray(i),i}}const Pe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Et={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Os={9728:oi,9729:Te,9984:fo,9985:uo,9986:ho,9987:ii},Gs={33071:mo,33648:po,10497:Ya},Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ja={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},et={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rn={CUBICSPLINE:void 0,LINEAR:ri,STEP:Ao},Wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function En(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new j({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:it})),n.DefaultMaterial}function ht(n,e,t){for(const a in t.extensions)n[a]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[a]=t.extensions[a])}function Xe(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zn(n,e,t){let a=!1,s=!1,i=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(a=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(i=!0),a&&s&&i)break}if(!a&&!s&&!i)return Promise.resolve(n);const o=[],r=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(a){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;r.push(u)}if(i){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return a&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=d),i&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function Fn(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,a=e.weights.length;t<a;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let a=0,s=t.length;a<s;a++)n.morphTargetDictionary[t[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dn(n){let e;const t=n.extensions&&n.extensions[J.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Na(t.attributes):e=n.indices+":"+Na(n.attributes)+":"+n.mode,n.targets!==void 0)for(let a=0,s=n.targets.length;a<s;a++)e+=":"+Na(n.targets[a]);return e}function Na(n){let e="";const t=Object.keys(n).sort();for(let a=0,s=t.length;a<s;a++)e+=t[a]+":"+n[t[a]]+";";return e}function $a(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ln(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Bn=new He;class In{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new on,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,s=-1,i=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);s=a&&l?parseInt(l[1],10):-1,i=r.indexOf("Firefox")>-1,o=i?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&s<17||i&&o<98?this.textureLoader=new no(this.options.manager):this.textureLoader=new lo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ai(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const a=this,s=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(o){const r={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:a,userData:{}};return ht(i,r,s),Xe(r,s),Promise.all(a._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let s=0,i=t.length;s<i;s++){const o=t[s].joints;for(let r=0,l=o.length;r<l;r++)e[o[r]].isBone=!0}for(let s=0,i=e.length;s<i;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(a[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,a){if(e.refs[t]<=1)return a;const s=a.clone(),i=(o,r)=>{const l=this.associations.get(o);l!=null&&this.associations.set(r,l);for(const[c,h]of o.children.entries())i(h,r.children[c])};return i(a,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){const s=e(t[a]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const a=[];for(let s=0;s<t.length;s++){const i=e(t[s]);i&&a.push(i)}return a}getDependency(e,t){const a=e+":"+t;let s=this.cache.get(a);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(i){return i.loadNode&&i.loadNode(t)});break;case"mesh":s=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(a,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const a=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(i,o){return a.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[J.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(i,o){a.load($t.resolveURL(t.uri,s.path),i,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(a){const s=t.byteLength||0,i=t.byteOffset||0;return a.slice(i,i+s)})}loadAccessor(e){const t=this,a=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Ha[s.type],r=Et[s.componentType],l=s.normalized===!0,c=new r(s.count*o);return Promise.resolve(new re(c,o,l))}const i=[];return s.bufferView!==void 0?i.push(this.getDependency("bufferView",s.bufferView)):i.push(null),s.sparse!==void 0&&(i.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(i).then(function(o){const r=o[0],l=Ha[s.type],c=Et[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,p=s.bufferView!==void 0?a.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,v;if(p&&p!==d){const w=Math.floor(u/p),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+w+":"+s.count;let f=t.cache.get(A);f||(x=new c(r,w*p,s.count*p/h),f=new co(x,p/h),t.cache.add(A,f)),v=new Co(f,l,u%p/h,g)}else r===null?x=new c(s.count*l):x=new c(r,u,s.count*l),v=new re(x,l,g);if(s.sparse!==void 0){const w=Ha.SCALAR,A=Et[s.sparse.indices.componentType],f=s.sparse.indices.byteOffset||0,m=s.sparse.values.byteOffset||0,k=new A(o[1],f,s.sparse.count*w),b=new c(o[2],m,s.sparse.count*l);r!==null&&(v=new re(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let T=0,y=k.length;T<y;T++){const E=k[T];if(v.setX(E,b[T*l]),l>=2&&v.setY(E,b[T*l+1]),l>=3&&v.setZ(E,b[T*l+2]),l>=4&&v.setW(E,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=g}return v})}loadTexture(e){const t=this.json,a=this.options,i=t.textures[e].source,o=t.images[i];let r=this.textureLoader;if(o.uri){const l=a.manager.getHandler(o.uri);l!==null&&(r=l)}return this.loadTextureImage(e,i,r)}loadTextureImage(e,t,a){const s=this,i=this.json,o=i.textures[e],r=i.images[t],l=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,a).then(function(h){h.flipY=!1,h.name=o.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const u=(i.samplers||{})[o.sampler]||{};return h.magFilter=Os[u.magFilter]||Te,h.minFilter=Os[u.minFilter]||ii,h.wrapS=Gs[u.wrapS]||Ya,h.wrapT=Gs[u.wrapT]||Ya,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==oi&&h.minFilter!==Te,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const a=this,s=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=s.images[e],r=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=a.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=r.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(x){const v=new gs(x);v.needsUpdate=!0,u(v)}),t.load($t.resolveURL(d,i.path),g,void 0,p)})}).then(function(d){return c===!0&&r.revokeObjectURL(l),Xe(d,o),d.userData.mimeType=o.mimeType||Ln(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,a,s){const i=this;return this.getDependency("texture",a.index).then(function(o){if(!o)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(o=o.clone(),o.channel=a.texCoord),i.extensions[J.KHR_TEXTURE_TRANSFORM]){const r=a.extensions!==void 0?a.extensions[J.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=i.associations.get(o);o=i.extensions[J.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),i.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let a=e.material;const s=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+a.uuid;let l=this.cache.get(r);l||(l=new go,La.prototype.copy.call(l,a),l.color.copy(a.color),l.map=a.map,l.sizeAttenuation=!1,this.cache.add(r,l)),a=l}else if(e.isLine){const r="LineBasicMaterial:"+a.uuid;let l=this.cache.get(r);l||(l=new bo,La.prototype.copy.call(l,a),l.color.copy(a.color),l.map=a.map,this.cache.add(r,l)),a=l}if(s||i||o){let r="ClonedMaterial:"+a.uuid+":";s&&(r+="derivative-tangents:"),i&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=a.clone(),i&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(a))),a=l}e.material=a}getMaterialType(){return j}loadMaterial(e){const t=this,a=this.json,s=this.extensions,i=a.materials[e];let o;const r={},l=i.extensions||{},c=[];if(l[J.KHR_MATERIALS_UNLIT]){const d=s[J.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(r,i,t))}else{const d=i.pbrMetallicRoughness||{};if(r.color=new S(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],$e),r.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",d.baseColorTexture,Lt)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}i.doubleSided===!0&&(r.side=$);const h=i.alphaMode||Wa.OPAQUE;if(h===Wa.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Wa.MASK&&(r.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&o!==pt&&(c.push(t.assignTexture(r,"normalMap",i.normalTexture)),r.normalScale=new Z(1,1),i.normalTexture.scale!==void 0)){const d=i.normalTexture.scale;r.normalScale.set(d,d)}if(i.occlusionTexture!==void 0&&o!==pt&&(c.push(t.assignTexture(r,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&o!==pt){const d=i.emissiveFactor;r.emissive=new S().setRGB(d[0],d[1],d[2],$e)}return i.emissiveTexture!==void 0&&o!==pt&&c.push(t.assignTexture(r,"emissiveMap",i.emissiveTexture,Lt)),Promise.all(c).then(function(){const d=new o(r);return i.name&&(d.name=i.name),Xe(d,i),t.associations.set(d,{materials:e}),i.extensions&&ht(s,d,i),d})}createUniqueName(e){const t=yo.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,a=this.extensions,s=this.primitiveCache;function i(r){return a[J.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return Hs(l,r,t)})}const o=[];for(let r=0,l=e.length;r<l;r++){const c=e[r],h=Dn(c),d=s[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[J.KHR_DRACO_MESH_COMPRESSION]?u=i(c):u=Hs(new ze,c,t),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,a=this.json,s=this.extensions,i=a.meshes[e],o=i.primitives,r=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?En(this.cache):this.getDependency("material",o[l].material);r.push(h)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,g=h.length;p<g;p++){const x=h[p],v=o[p];let w;const A=c[p];if(v.mode===Pe.TRIANGLES||v.mode===Pe.TRIANGLE_STRIP||v.mode===Pe.TRIANGLE_FAN||v.mode===void 0)w=i.isSkinnedMesh===!0?new vo(x,A):new Y(x,A),w.isSkinnedMesh===!0&&w.normalizeSkinWeights(),v.mode===Pe.TRIANGLE_STRIP?w.geometry=Bs(w.geometry,ti):v.mode===Pe.TRIANGLE_FAN&&(w.geometry=Bs(w.geometry,Ka));else if(v.mode===Pe.LINES)w=new ei(x,A);else if(v.mode===Pe.LINE_STRIP)w=new wo(x,A);else if(v.mode===Pe.LINE_LOOP)w=new xo(x,A);else if(v.mode===Pe.POINTS)w=new za(x,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(w.geometry.morphAttributes).length>0&&Fn(w,i),w.name=t.createUniqueName(i.name||"mesh_"+e),Xe(w,i),v.extensions&&ht(s,w,v),t.assignFinalMaterial(w),d.push(w)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return i.extensions&&ht(s,d[0],i),d[0];const u=new Q;i.extensions&&ht(s,u,i),t.associations.set(u,{meshes:e});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}loadCamera(e){let t;const a=this.json.cameras[e],s=a[a.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?t=new Ht(G.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):a.type==="orthographic"&&(t=new Js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),a.name&&(t.name=this.createUniqueName(a.name)),Xe(t,a),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],a=[];for(let s=0,i=t.joints.length;s<i;s++)a.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",t.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(s){const i=s.pop(),o=s,r=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){r.push(d);const u=new He;i!==null&&u.fromArray(i.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mo(r,l)})}loadAnimation(e){const t=this.json,a=this,s=t.animations[e],i=s.name?s.name:"animation_"+e,o=[],r=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){const p=s.channels[d],g=s.samplers[p.sampler],x=p.target,v=x.node,w=s.parameters!==void 0?s.parameters[g.input]:g.input,A=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",v)),r.push(this.getDependency("accessor",w)),l.push(this.getDependency("accessor",A)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],p=d[1],g=d[2],x=d[3],v=d[4],w=[];for(let A=0,f=u.length;A<f;A++){const m=u[A],k=p[A],b=g[A],T=x[A],y=v[A];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();const E=a._createAnimationTracks(m,k,b,T,y);if(E)for(let C=0;C<E.length;C++)w.push(E[C])}return new ko(i,void 0,w)})}createNodeMesh(e){const t=this.json,a=this,s=t.nodes[e];return s.mesh===void 0?null:a.getDependency("mesh",s.mesh).then(function(i){const o=a._getNodeRef(a.meshCache,s.mesh,i);return s.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let l=0,c=s.weights.length;l<c;l++)r.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,a=this,s=t.nodes[e],i=a._loadNodeShallow(e),o=[],r=s.children||[];for(let c=0,h=r.length;c<h;c++)o.push(a.getDependency("node",r[c]));const l=s.skin===void 0?Promise.resolve(null):a.getDependency("skin",s.skin);return Promise.all([i,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Bn)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}_loadNodeShallow(e){const t=this.json,a=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const i=t.nodes[e],o=i.name?s.createUniqueName(i.name):"",r=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&r.push(l),i.camera!==void 0&&r.push(s.getDependency("camera",i.camera).then(function(c){return s._getNodeRef(s.cameraCache,i.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let h;if(i.isBone===!0?h=new So:c.length>1?h=new Q:c.length===1?h=c[0]:h=new si,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(i.name&&(h.userData.name=i.name,h.name=o),Xe(h,i),i.extensions&&ht(a,h,i),i.matrix!==void 0){const d=new He;d.fromArray(i.matrix),h.applyMatrix4(d)}else i.translation!==void 0&&h.position.fromArray(i.translation),i.rotation!==void 0&&h.quaternion.fromArray(i.rotation),i.scale!==void 0&&h.scale.fromArray(i.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,a=this.json.scenes[e],s=this,i=new Q;a.name&&(i.name=s.createUniqueName(a.name)),Xe(i,a),a.extensions&&ht(t,i,a);const o=a.nodes||[],r=[];for(let l=0,c=o.length;l<c;l++)r.push(s.getDependency("node",o[l]));return Promise.all(r).then(function(l){for(let h=0,d=l.length;h<d;h++)i.add(l[h]);const c=h=>{const d=new Map;for(const[u,p]of s.associations)(u instanceof La||u instanceof gs)&&d.set(u,p);return h.traverse(u=>{const p=s.associations.get(u);p!=null&&d.set(u,p)}),d};return s.associations=c(i),i})}_createAnimationTracks(e,t,a,s,i){const o=[],r=e.name?e.name:e.uuid,l=[];et[i.path]===et.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(r);let c;switch(et[i.path]){case et.weights:c=ys;break;case et.rotation:c=vs;break;case et.position:case et.scale:c=bs;break;default:switch(a.itemSize){case 1:c=ys;break;case 2:case 3:default:c=bs;break}break}const h=s.interpolation!==void 0?Rn[s.interpolation]:ri,d=this._getArrayFromAccessor(a);for(let u=0,p=l.length;u<p;u++){const g=new c(l[u]+"."+et[i.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const a=$a(t.constructor),s=new Float32Array(t.length);for(let i=0,o=t.length;i<o;i++)s[i]=t[i]*a;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){const s=this instanceof vs?_n:Ai;return new s(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function On(n,e,t){const a=e.attributes,s=new ae;if(a.POSITION!==void 0){const r=t.json.accessors[a.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),r.normalized){const h=$a(Et[r.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const i=e.targets;if(i!==void 0){const r=new F,l=new F;for(let c=0,h=i.length;c<h;c++){const d=i[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const x=$a(Et[u.componentType]);l.multiplyScalar(x)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(r)}n.boundingBox=s;const o=new Po;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Hs(n,e,t){const a=e.attributes,s=[];function i(o,r){return t.getDependency("accessor",o).then(function(l){n.setAttribute(r,l)})}for(const o in a){const r=Ja[o]||o.toLowerCase();r in n.attributes||s.push(i(a[o],r))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(r){n.setIndex(r)});s.push(o)}return ws.workingColorSpace!==$e&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ws.workingColorSpace}" not supported.`),Xe(n,e),On(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zn(n,e.targets,t):n})}var es=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:n,i,o=WebAssembly.instantiate(r(s),{}).then(function(w){i=w.instance,i.exports.__wasm_call_ctors()});function r(w){for(var A=new Uint8Array(w.length),f=0;f<w.length;++f){var m=w.charCodeAt(f);A[f]=m>96?m-97:m>64?m-39:m+4}for(var k=0,f=0;f<w.length;++f)A[k++]=A[f]<60?a[A[f]]:(A[f]-60)*64+A[++f];return A.buffer.slice(0,k)}function l(w,A,f,m,k,b){var T=i.exports.sbrk,y=f+3&-4,E=T(y*m),C=T(k.length),P=new Uint8Array(i.exports.memory.buffer);P.set(k,C);var D=w(E,f,m,C,k.length);if(D==0&&b&&b(E,y,m),A.set(P.subarray(E,E+f*m)),T(E-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(w){var A={object:new Worker(w),pending:0,requests:{}};return A.object.onmessage=function(f){var m=f.data;A.pending-=m.count,A.requests[m.id][m.action](m.value),delete A.requests[m.id]},A}function g(w){for(var A="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+v.toString(),f=new Blob([A],{type:"text/javascript"}),m=URL.createObjectURL(f),k=0;k<w;++k)d[k]=p(m);URL.revokeObjectURL(m)}function x(w,A,f,m,k){for(var b=d[0],T=1;T<d.length;++T)d[T].pending<b.pending&&(b=d[T]);return new Promise(function(y,E){var C=new Uint8Array(f),P=u++;b.pending+=w,b.requests[P]={resolve:y,reject:E},b.object.postMessage({id:P,count:w,size:A,source:C,mode:m,filter:k},[C.buffer])})}function v(w){o.then(function(){var A=w.data;try{var f=new Uint8Array(A.count*A.size);l(i.exports[A.mode],f,A.count,A.size,A.source,i.exports[A.filter]),self.postMessage({id:A.id,count:A.count,action:"resolve",value:f},[f.buffer])}catch(m){self.postMessage({id:A.id,count:A.count,action:"reject",value:m})}})}return{ready:o,supported:!0,useWorkers:function(w){g(w)},decodeVertexBuffer:function(w,A,f,m,k){l(i.exports.meshopt_decodeVertexBuffer,w,A,f,m,i.exports[c[k]])},decodeIndexBuffer:function(w,A,f,m){l(i.exports.meshopt_decodeIndexBuffer,w,A,f,m)},decodeIndexSequence:function(w,A,f,m){l(i.exports.meshopt_decodeIndexSequence,w,A,f,m)},decodeGltfBuffer:function(w,A,f,m,k,b){l(i.exports[h[k]],w,A,f,m,i.exports[c[b]])},decodeGltfBufferAsync:function(w,A,f,m,k){return d.length>0?x(w,A,f,h[m],c[k]):o.then(function(){var b=new Uint8Array(w*A);return l(i.exports[h[m]],b,w,A,f,i.exports[c[k]]),b})}}})();const Gn="https://cdn.jsdelivr.net/gh/dollazivan-kevin/su7-galaxy@main/models/",Ci="su7-galaxy-glb-v1",_t=new Map,Ta={su7:"./models/sm_car.glb",ultra:"./models/su7_ultra.glb",yu7:"./models/yu7_car.glb",skynomad:"./models/skynomad_car.glb",visiongt:"./models/vision_gt_car.glb"};function Va(n,e=15e3,t=null,a=null){const s=typeof AbortController<"u"?new AbortController:null,i=s?setTimeout(()=>s.abort(),e):null,o=()=>s==null?void 0:s.abort();return t&&(t.aborted?s==null||s.abort():t.addEventListener("abort",o,{once:!0})),fetch(n,{mode:"cors",credentials:"same-origin",signal:s==null?void 0:s.signal}).then(async r=>{var h;if(!r.ok)throw new Error(`HTTP ${r.status} loading ${n}`);const l=Number(r.headers.get("content-length"))||0;let c;if(a&&l>0&&((h=r.body)!=null&&h.getReader)){const d=r.body.getReader(),u=[];let p=0;for(;;){const{done:v,value:w}=await d.read();if(v)break;u.push(w),p+=w.byteLength,a(Math.min(.99,p/l))}const g=new Uint8Array(p);let x=0;for(const v of u)g.set(v,x),x+=v.byteLength;c=g.buffer}else c=await r.arrayBuffer();if(!c||c.byteLength<1024)throw new Error(`Empty GLB response (${n})`);return a==null||a(1),c}).finally(()=>{i&&clearTimeout(i),t&&t.removeEventListener("abort",o)})}async function Hn(n){if(typeof caches>"u")return null;try{const t=await(await caches.open(Ci)).match(n);if(!t)return null;const a=await t.arrayBuffer();return a&&a.byteLength>1024?a:null}catch{return null}}async function Ws(n,e){if(!(typeof caches>"u"))try{const t=await caches.open(Ci),a=e.slice(0);await t.put(n,new Response(a,{headers:{"Content-Type":"model/gltf-binary","Cache-Control":"public, max-age=31536000"}}))}catch{}}function Wn(n){return new Promise(e=>setTimeout(e,n))}const ts=new Set;function Nn(n){return ts.add(n),()=>ts.delete(n)}function Ua(n,e){for(const t of ts)try{t(n,e)}catch{}}async function Ti(n){const e=n.split("/").pop(),t=e?`./models/${e}`:n,a=await Hn(t);if(a)return Ua(n,1),a;if(!(typeof location<"u"&&location.hostname==="dollazivan-kevin.github.io"&&(typeof navigator>"u"||navigator.onLine!==!1)&&!!e)){let h;for(let d=0;d<2;d++){d>0&&await Wn(300);try{const u=await Va(n,15e3,null,p=>Ua(n,p));return Ws(t,u),u}catch(u){h=u}}throw h}const i=Gn+e,o=typeof AbortController<"u"?new AbortController:null,r=typeof AbortController<"u"?new AbortController:null;let l=0;const c=h=>{h>l&&(l=h,Ua(n,h))};return new Promise((h,d)=>{let u=!1,p=!1,g=0,x=null,v=null;const w=(m,k)=>{u||(u=!0,v&&clearTimeout(v),k==="primary"?r==null||r.abort():o==null||o.abort(),c(1),Ws(t,m),h(m))},A=(m,k)=>{if(!u){if(x=m,g++,console.warn(`GLB ${k} failed:`,(m==null?void 0:m.message)||m),k==="primary"&&!p){v&&clearTimeout(v),f();return}g>=2&&(u=!0,d(x))}},f=()=>{u||p||(p=!0,Va(i,18e3,r==null?void 0:r.signal,c).then(m=>w(m,"mirror")).catch(m=>A(m,"mirror")))};Va(n,14e3,o==null?void 0:o.signal,c).then(m=>w(m,"primary")).catch(m=>A(m,"primary")),v=setTimeout(f,1800)})}function Vn(n){const e=Ta[n]||Ta.su7;if(!_t.has(e)){es.ready.catch(()=>{});const t=Ti(e).catch(a=>{throw _t.delete(e),a});_t.set(e,t)}return _t.get(e)}async function la(n){const e=_t.get(n)||Ti(n);_t.delete(n);const[t]=await Promise.all([e,es.ready]),a=new sn;return a.setMeshoptDecoder(es),await new Promise((s,i)=>{a.parse(t,"./models/",s,i)})}const ot=-1.78,ca=10.2;function ha(){return new te({uniforms:{uWorldClipX:{value:-999}},vertexShader:`
      varying float vWorldX;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldX = wp.x;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uWorldClipX;
      varying float vWorldX;
      void main() {
        if (vWorldX < uWorldClipX) discard;
        gl_FragColor = vec4(0.0);
      }
    `,colorWrite:!1,depthWrite:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:3.5,polygonOffsetUnits:3.5,side:it})}function Un(n=79292026){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function qn(n,e){const t=n.index.array,a=n.attributes.position.count,s=new Set;for(let p=0;p<t.length;p+=3)for(let g=0;g<3;g++){const x=t[p+g],v=t[p+(g+1)%3];!e.has(x)||!e.has(v)||s.delete(v*a+x)||s.add(x*a+v)}const i=new Set,o=new Set;for(const p of s){const g=Math.floor(p/a),x=p%a;(e.get(g)>e.get(x)?i:o).add(g).add(x)}if(i.size<2||o.size<2)return;const r=(p,g)=>e.get(p)-e.get(g),l=[...i].sort(r),c=[...o].sort(r),h=new t.constructor(t.length+3*(i.size+o.size-2));h.set(t);let d=0,u=0;for(let p=t.length;p<h.length;p+=3){const g=e.get(l[d+1])??1/0,x=e.get(c[u+1])??1/0;h[p]=l[d],h[p+2]=c[u],h[p+1]=g<x?l[++d]:c[++u]}n.setIndex(new re(h,1))}function Xn(n){const e=n.geometry,{position:t,normal:a}=e.attributes,s=n.matrixWorld.clone().invert(),i=new We().setFromMatrix4(n.matrixWorld).transpose(),o=new F,r=new F,l=new F,c=new Map,h=new re(new Float32Array(t.count*3),3),d=new re(new Float32Array(t.count*3),3);for(let u=0;u<t.count;u++){o.fromBufferAttribute(t,u),r.fromBufferAttribute(a,u),h.setXYZ(u,o.x,o.y,o.z),d.setXYZ(u,r.x,r.y,r.z),o.applyMatrix4(n.matrixWorld);const{y:p,z:g}=o;if(o.x>.18&&o.x<.34&&p>.901&&(o.x<.27||Math.abs(g)>.31)&&c.set(u,g),o.x<0||o.x>.79||p<.8||Math.abs(g)>.9)continue;if(o.x>.5&&Math.abs(g)<.42){const f=(1-Math.pow(Math.abs(g)/.42,2.6))**2;o.x-=.045*f*G.smoothstep(o.x,.5,.72)}const x=o.x,v=G.smoothstep(x,0,.15)*(1-G.smoothstep(Math.abs(g),.46,.9)),w=1.0373-x*(.112+.176*x),A=.048+.026*x;o.y=G.lerp(p,w-A*g*g,v),o.applyMatrix4(s),h.setXYZ(u,o.x,o.y,o.z),l.set(.112+.352*x+.026*g*g,1,2*A*g).applyMatrix3(i).normalize(),r.lerp(l,v).normalize(),d.setXYZ(u,r.x,r.y,r.z)}e.index&&qn(e,c),e.setAttribute("position",h),e.setAttribute("normal",d),e.computeBoundingBox(),e.computeBoundingSphere()}function Kn(n){const e=n.geometry,{position:t,normal:a}=e.attributes,s=new re(new Float32Array(a.count*3),3),i=new We().getNormalMatrix(n.matrixWorld),o=new We().setFromMatrix4(n.matrixWorld).transpose(),r=new F,l=new F,c=new F,{smoothstep:h,clamp:d}=G;for(let u=0;u<a.count;++u){l.fromBufferAttribute(a,u),r.fromBufferAttribute(t,u).applyMatrix4(n.matrixWorld);const{x:p,y:g,z:x}=r;if(p>1.35&&p<2.09&&Math.abs(x)>1.64&&g>-1.25&&g<.15){const v=g>.04?1.824-.88*g:1.89-.086*Math.exp(4.3*g),w=1-h(g,-.7,-.38),A=p<v?.3+.2*w:.22-.11*w,f=(1-h(Math.abs(p-v),.035,A))*h(g,-1.25,-1.08)*(1-h(g,.066,.15));if(l.applyMatrix3(i).normalize(),f&&l.z*Math.sign(x)>.72){const m=.41*h(g,-.255,-.008)+.085*d((g+.39)/.18,-1,1);c.set(-.01-.08*w,m,Math.sign(x)*Math.sqrt(1-m*m)),l.lerp(c,f).normalize()}l.applyMatrix3(o).normalize()}s.setXYZ(u,l.x,l.y,l.z)}e.setAttribute("normal",s)}function Yn(n,e){const t=n.attributes.position;if(!t)return 0;const a=n.index,s=new F,i=new F,o=new F,r=new F,l=new F,c=new F;let h=0;if(a)for(let d=0;d<a.count;d+=3)s.fromBufferAttribute(t,a.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,a.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,a.getX(d+2)).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;else for(let d=0;d<t.count;d+=3)s.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;return h}function Pi(n){const e=[];let t=n;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function jn(n,e){var o;const a=Pi(n).toLowerCase(),s=(((o=n.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new F);return a.includes("dingbuleida")||a.includes("lidar")?"lidar_hidden":a.includes("interior")?"interior":a.includes("lightglass")&&!s.includes("car_ight")&&i.x>.5?"light_lens_front":s.includes("car_ight")&&i.x>.5?"headlight":(a.includes("light002")||a.includes("light.002"))&&i.x>.5?"headlight_bezel":a.includes("light")&&i.x>.5?"headlight_chrome":a.includes("lightglass")&&i.x<-.5?"light_lens_rear":(a.includes("light003")||a.includes("light.003")||s.includes("car_ight"))&&i.x<-.5?"taillight":a.includes("shache")?"brake":a.includes("wheel")?i.x>0?"wheel_front":"wheel_rear":a.includes("glass")||s.includes("window")?"glass":a.includes("logo")?"logo":a.includes("chepai")?"plate":a.includes("houshijin")?"mirror":s.includes("car_body")||a.includes("body001")||a.includes("body.001")||/\bbody\b/.test(a)?s.includes("smoothblack")?"trim_black":"body_paint":"trim_black"}class Qn{constructor(){this.loaded=!1,this.loading=!1,this.rootGroup=new Q,this.occluderGroup=new Q,this.occluderGroup.renderOrder=0,this.solidGroup=new Q,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.caliperMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.wheelHubs={frontX:3.03,rearX:-2.91,y:-.35,zOuter:1.77,radius:.72},this.targetPaintSpec=Ne({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=1,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await la("./models/sm_car.glb")).scene;t.updateMatrixWorld(!0);const a=new ae,s=new ae;t.traverse(R=>{if(!R.isMesh)return;const _=Pi(R).toLowerCase();_.includes("dingbuleida")||(a.expandByObject(R),_.includes("wheel")&&s.expandByObject(R))});const i=a.getSize(new F),o=a.getCenter(new F),r=ca/Math.max(.1,i.x),l=s.isEmpty()?a.min.y:s.min.y,c=new F(-o.x*r,ot-l*r,-o.z*r);(R=>{R.scale.setScalar(r),R.position.copy(c),R.updateMatrixWorld(!0)})(t);const d=ha();this.occluderMat=d;const u=this.targetPaintSpec,p=new V({color:this.targetPaintColor.clone(),roughness:u.roughness,metalness:u.metalness,clearcoat:u.clearcoat,clearcoatRoughness:u.clearcoatRoughness,reflectivity:1,envMapIntensity:u.envMapIntensity,transparent:!0,opacity:1}),g=new V({color:new S("#06080d"),roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:$,transparent:!0,opacity:1}),x=new j({color:new S("#0b0e14"),roughness:.72,metalness:.14,envMapIntensity:.75,side:$,transparent:!0,opacity:1}),v=new j({color:new S("#252d38"),emissive:new S("#111a2c"),emissiveIntensity:.15,roughness:.56,metalness:.14,envMapIntensity:1.05,side:$,transparent:!1,opacity:1}),w=oa({tint:"#050b16",baseOpacity:.46,edgeMultiplier:2.05,envMapIntensity:1.65}),A=new V({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.9,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:it});A.userData.baseOpacity=.14;const f=new V({color:new S("#22060c"),roughness:.06,metalness:.12,clearcoat:.95,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:it});f.userData.baseOpacity=.22;const m=new V({color:new S("#8896ac"),roughness:.2,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!0,opacity:1}),k=new V({color:new S("#080b12"),roughness:.24,metalness:.32,clearcoat:.45,clearcoatRoughness:.2,transparent:!0,opacity:1}),b=new j({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.25,roughness:.14,metalness:.05,transparent:!0,opacity:1});b.userData.baseEmissiveIntensity=1.25;const T=new j({color:new S("#ff1a2a"),emissive:new S("#ff1220"),emissiveIntensity:1.95,roughness:.16,metalness:.1,transparent:!0,opacity:1});T.userData.baseEmissiveIntensity=1.95;const y=new j({color:new S("#c6cedb"),roughness:.18,metalness:.9,envMapIntensity:1.65,transparent:!0,opacity:1}),E=new j({color:new S("#4d5666"),roughness:.26,metalness:.88,envMapIntensity:1.45,transparent:!0,opacity:1}),C=new V({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!0,opacity:1}),P=new j({color:new S("#c8d2e0"),emissive:new S("#8092ad"),emissiveIntensity:.22,roughness:.28,metalness:.82,transparent:!0,opacity:1});this.paintMaterials.push(p),this.headlightMaterials.push(b),this.taillightMaterials.push(T),this.caliperMaterials.push(C),this.glassMaterials.push(w,A,f),this.solidFadeMaterials.push(p,g,x,v,w,A,f,m,k,b,T,y,E,C,P);const D=new ae,B=new ae;let O=!1,M=!1;if(t.traverse(R=>{if(!R.isMesh||!R.geometry)return;R.updateMatrixWorld(!0),R.geometry.attributes.normal||R.geometry.computeVertexNormals();const _=new ae().setFromObject(R),I=jn(R,_);if(I==="lidar_hidden"){R.visible=!1;return}if(R.name==="body_smoothblack"&&Xn(R),R.name==="Object_37009"&&Kn(R),I==="body_paint"||I==="trim_black"||I==="headlight_bezel"||I==="glass"||I==="mirror"){const N=new Y(R.geometry,d);N.applyMatrix4(R.matrixWorld),N.userData.su7Part=I,this.occluderGroup.add(N),this.raycastMeshes.push(N)}if(I==="body_paint"?R.material=p:I==="mirror"?R.material=g:I==="glass"?(R.material=w,R.renderOrder=2):I==="light_lens_front"?(R.material=A,R.renderOrder=2):I==="light_lens_rear"?(R.material=f,R.renderOrder=2):I==="headlight_chrome"?(R.material=m,R.renderOrder=1):I==="headlight_bezel"?(R.material=k,R.renderOrder=1):I==="headlight"?(R.material=b,R.renderOrder=1):I==="taillight"?(R.material=T,R.renderOrder=1):I==="brake"?(R.material=E,R.userData.spinWheel=!0):I==="wheel_front"||I==="wheel_rear"?(R.userData.spinWheel=!0,I==="wheel_front"?(D.union(_),O=!0):(B.union(_),M=!0),R.material&&R.material.map?(R.material.transparent=!0,R.material.opacity=1,R.material.color=new S("#cfd6e2"),R.material.roughness=.26,R.material.metalness=.68,R.material.envMapIntensity=1.5,this.solidFadeMaterials.push(R.material)):R.material=y):I==="logo"?R.material&&R.material.map?(R.material.transparent=!0,R.material.opacity=1,R.material.color=new S("#dfe6f0"),R.material.roughness=.24,R.material.metalness=.72,this.solidFadeMaterials.push(R.material)):R.material=P:I==="plate"?R.material&&(R.material.transparent=!0,R.material.opacity=1,this.solidFadeMaterials.push(R.material)):I==="interior"?(R.material=v,R.renderOrder=1):R.material=g,I==="interior"||I==="plate")return;const z=Yn(R.geometry,R.matrixWorld);z>1e-4&&this.sampleEntries.push({mesh:R,part:I,area:z,matrixWorld:R.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(R.matrixWorld)})}),O&&M){const R=D.getCenter(new F),_=B.getCenter(new F),I=D.getSize(new F);this.wheelHubs={frontX:R.x,rearX:_.x,y:R.y,zOuter:Math.max(Math.abs(D.max.z),Math.abs(D.min.z))-.14,radius:I.y*.5}}return this.addSolidBremboCalipers(C),this.addChassisSeals(x,d),this.carBounds=new ae().setFromObject(t),this.solidGroup.add(t),this.loaded=!0,!0}addSolidBremboCalipers(e){const{frontX:t,rearX:a,y:s,zOuter:i,radius:o}=this.wheelHubs,r=new Q,l=new ja(o*.54,o*.105,10,20,Math.PI*.42);[-1,1].forEach(h=>{const d=new Y(l,e);d.position.set(t,s,h*(i-.04)),d.rotation.z=Math.PI-Math.PI*.21,r.add(d)});const c=new ja(o*.5,o*.068,8,16,Math.PI*.26);[-1,1].forEach(h=>{const d=new Y(c,e);d.position.set(a,s,h*(i-.04)),d.rotation.z=-Math.PI*.13,r.add(d)}),this.solidGroup.add(r)}addChassisSeals(e,t){const a=new Q,s=24,i=8,o=new ze,r=[],l=[];for(let u=0;u<=s;u++){const g=(u/s*2-1)*1.48,x=g*g,v=1.62-.1*x,w=2.74-.17*x,A=.014-.036*x,f=-.058-.042*x;for(let m=0;m<=i;m++){const k=m/i,b=v+(w-v)*k,T=Math.sin(k*Math.PI)*.022,y=A+(f-A)*k-T;r.push(b,y,g)}}for(let u=0;u<s;u++)for(let p=0;p<i;p++){const g=u*(i+1)+p,x=g+1,v=g+(i+1),w=v+1;l.push(g,v,x,x,v,w)}o.setAttribute("position",new Se(r,3)),o.setIndex(l),o.computeVertexNormals();const c=new Y(o,e);c.renderOrder=1,a.add(c);const h=new _o(2.75,.96,2.26),d=new Y(h,e);if(d.position.set(2.65,-.66,0),d.renderOrder=1,a.add(d),t){const u=new Y(o,t);this.occluderGroup.add(u);const p=new Y(h,t);p.position.copy(d.position),this.occluderGroup.add(p)}this.solidGroup.add(a)}sampleParticles(e){const t=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e),i=new Float32Array(e);if(!this.loaded||this.sampleEntries.length===0)return null;const o=Un(79292026+e),r={body:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],wheels:[],brakes:[]};for(const y of this.sampleEntries)y.part==="body_paint"||y.part==="logo"?r.body.push(y):y.part==="glass"||y.part==="light_lens_rear"||y.part==="light_lens_front"?r.glass.push(y):y.part==="headlight"?r.headlight.push(y):y.part==="headlight_chrome"?r.headlightChrome.push(y):y.part==="taillight"?r.taillight.push(y):y.part==="wheel_front"||y.part==="wheel_rear"?r.wheels.push(y):y.part==="brake"?r.brakes.push(y):r.trim.push(y);const l=[{key:"body",ratio:.48},{key:"trim",ratio:.095},{key:"glass",ratio:.085},{key:"headlight",ratio:.025},{key:"headlightChrome",ratio:.02},{key:"taillight",ratio:.055},{key:"wheels",ratio:.195},{key:"brakes",ratio:.025}],c=new F,h=new F;let d=0;const u=(y,E,C,P,D,B,O,M)=>{if(d>=e)return;const R=d*3;t[R]=y,t[R+1]=E,t[R+2]=C,a[R]=P,a[R+1]=D,a[R+2]=B,s[d]=O,i[d]=M,d++},p=(y,E,C)=>{if(y.length===0||E<=0)return;const P=y.reduce((D,B)=>D+B.area,0);if(!(P<=0))for(let D=0;D<y.length;D++){const B=y[D],O=D===y.length-1?Math.max(0,E-y.slice(0,D).reduce((R,_)=>R+Math.floor(_.area/P*E),0)):Math.floor(B.area/P*E);if(O<=0)continue;let M;try{M=new na(B.mesh).build()}catch{continue}for(let R=0;R<O;R++){M.sample(c,h),c.applyMatrix4(B.matrixWorld),h.applyMatrix3(B.normalMatrix).normalize();const{role:_,size:I}=C(c,h,B,o);u(c.x,c.y,c.z,h.x,h.y,h.z,_,I)}}},{frontX:g,rearX:x,y:v,zOuter:w,radius:A}=this.wheelHubs;for(const y of l){const E=Math.floor(e*y.ratio);y.key==="body"?p(r.body,E,(C,P,D,B)=>D.part==="logo"?{role:1,size:.78+B()*.22}:{role:0,size:.78+B()*.28}):y.key==="trim"?p(r.trim,E,(C,P,D,B)=>({role:2,size:.68+B()*.22})):y.key==="glass"?p(r.glass,E,(C,P,D,B)=>({role:3,size:.7+B()*.24})):y.key==="headlight"?p(r.headlight,E,(C,P,D,B)=>({role:4,size:.96+B()*.28})):y.key==="headlightChrome"?p(r.headlightChrome,E,(C,P,D,B)=>({role:6,size:.72+B()*.22})):y.key==="taillight"?p(r.taillight,E,(C,P,D,B)=>({role:5,size:1.12+B()*.34})):y.key==="wheels"?p(r.wheels,E,(C,P,D,B)=>{const O=D.part==="wheel_front"?g:x,M=Math.hypot(C.x-O,C.y-v),R=M<A*.8&&Math.abs(C.z)>w-.42;return Math.abs(M-A*.76)<.05&&Math.abs(C.z)>w-.25?{role:6,size:1.02+B()*.26}:R?{role:6,size:.9+B()*.26}:{role:2,size:.78+B()*.24}}):y.key==="brakes"&&p(r.brakes,E,(C,P,D,B)=>({role:6,size:.72+B()*.22}))}for(;d<e;){const y=o()<.68,E=o()<.5?1:-1,C=y?g:x,P=E*(w-.05),D=y?Math.PI+(o()-.5)*.96:(o()-.5)*.52,B=A*(y?.44+o()*.2:.44+o()*.13);u(C+Math.cos(D)*B,v+Math.sin(D)*B,P+(o()-.5)*.06,0,0,E,7,y?1.05+o()*.28:.9+o()*.24)}const f=new Uint32Array(e);for(let y=0;y<e;y++)f[y]=y;for(let y=e-1;y>0;y--){const E=Math.floor(o()*(y+1)),C=f[y];f[y]=f[E],f[E]=C}const m=new Float32Array(e*3),k=new Float32Array(e*3),b=new Float32Array(e),T=new Float32Array(e);for(let y=0;y<e;y++){const E=f[y],C=y*3,P=E*3;m[C]=t[P],m[C+1]=t[P+1],m[C+2]=t[P+2],k[C]=a[P],k[C+1]=a[P+1],k[C+2]=a[P+2],b[y]=s[E],T[y]=i[E]}return{positions:m,normals:k,roles:b,sizes:T}}setLampPulse(e=0,t=0){var a,s;for(const i of this.headlightMaterials){const o=((a=i.userData)==null?void 0:a.baseEmissiveIntensity)??1.25;i.emissiveIntensity=o*(1+e*1.65)}for(const i of this.taillightMaterials){const o=((s=i.userData)==null?void 0:s.baseEmissiveIntensity)??1.95;i.emissiveIntensity=o*(1+t*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=Ne(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(a=>Vt(a,this.targetPaintColor,this.targetPaintSpec,1))}}const Zn=ca*1.022;function Jn(n=20251548){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function as(n){const e=[];let t=n;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function $n(n,e){const t=n.attributes.position;if(!t)return 0;const a=n.index,s=new F,i=new F,o=new F,r=new F,l=new F,c=new F;let h=0;if(a)for(let d=0;d<a.count;d+=3)s.fromBufferAttribute(t,a.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,a.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,a.getX(d+2)).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;else for(let d=0;d<t.count;d+=3)s.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;return h}function el(n,e){var o;const a=as(n).toLowerCase(),s=(((o=n.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new F);return a.includes("carplate")||a.includes("empennage_img")?"plate_decal":a.includes("carinternal")||s.includes("seat_texture")||s.includes("sw_texture")||s.includes("dash_texture")||s.includes("door_r_texture")||s.includes("door_f_texture")||s.startsWith("console")||s==="phong21"||s==="trunk"?"interior":a.includes("logofont_golden")?"gold_logo":s==="caliper"||a.includes("carcaliper_1")?"caliper":s==="break_disk"||a.includes("brakedisc")?"brake":s==="tire"||a.includes("cartyre")?"wheel_tire":s==="color_rim"||a.includes("wheelhub")?"wheel_accent":s==="rim_1"||a.includes("wheelrim")?"wheel_rim":s==="d_glass"||a.includes("lightglass")?a.includes("front")||i.x>.4?"light_lens_front":"light_lens_rear":s==="details"||a.includes("light_bulb")?e.max.x>1.2&&e.min.x<-1.2?"light_mixed":i.x>=0?"headlight":"taillight":s.includes("light_chroam")||a.includes("chroming")?"headlight_chrome":s==="light_mate_black"||s==="plastic_light"||a.includes("lightplastic")?"headlight_bezel":a.includes("carspoilers")||a.includes("tailbracket")||a.includes("empennage")||a.includes("carairdam")||a.includes("carflankmesh")||s==="roof"||s==="sopiler_plastic"||s==="spoiler_metal"?"carbon_aero":s==="windows"||s==="roof_glass"||a.includes("carglass")?"glass":a.includes("rearviewmirror")?"mirror_glass":s==="chrome_logo"||s==="brilliant_silver"||s==="xiaomilambert261"||a.includes("carxiaomi")||a.includes("logofont")?"logo":s==="carpaint"?"body_paint":"trim_black"}class tl{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new Q,this.rootGroup.visible=!1,this.occluderGroup=new Q,this.occluderGroup.renderOrder=0,this.solidGroup=new Q,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.mixedLightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=Ne({id:"lightning-yellow"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c816"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await la("./models/su7_ultra.glb")).scene,a=new Q;a.add(t),a.updateMatrixWorld(!0);const s=new ae,i=new ae;if(t.traverse(z=>{if(!z.isMesh)return;const N=as(z).toLowerCase();N.includes("lightglass_front")||N.includes("logofont_golden")?s.expandByObject(z):(N.includes("lightglass_back")||N.includes("carspoilers"))&&i.expandByObject(z)}),!s.isEmpty()&&!i.isEmpty()){const z=s.getCenter(new F),N=i.getCenter(new F),H=Math.atan2(z.z-N.z,z.x-N.x);a.rotation.y=H,a.updateMatrixWorld(!0)}const o=new ae,r=new ae;let l=null;t.traverse(z=>{var ee,fe;if(!z.isMesh)return;o.expandByObject(z);const N=as(z).toLowerCase(),H=(((ee=z.material)==null?void 0:ee.name)||"").toLowerCase();(H==="tire"||N.includes("cartyre"))&&r.expandByObject(z),!l&&H==="carpaint"&&((fe=z.material)!=null&&fe.map)&&(l=z.material.map)});const c=o.getSize(new F),h=o.getCenter(new F),d=Zn/Math.max(1e-4,c.x),u=r.isEmpty()?o.min.y:r.min.y,p=new Q;p.add(a),p.scale.setScalar(d),p.position.set(-h.x*d,ot-u*d,-h.z*d),p.updateMatrixWorld(!0);const g=ha();this.occluderMat=g;const x=this.targetPaintSpec,v=new V({color:this.targetPaintColor.clone(),map:l||null,roughness:x.roughness,metalness:x.metalness,clearcoat:x.clearcoat,clearcoatRoughness:x.clearcoatRoughness,reflectivity:1,envMapIntensity:x.envMapIntensity,side:$,transparent:!1,opacity:1});l&&(v.onBeforeCompile=z=>{z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`
          #ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D( map, vMapUv );
            // Yellow base pixels in CarPaint.webp have high (R+G)/2 - B; neutral silver stripes & black mask have ~0!
            float yellowMask = smoothstep(0.14, 0.34, (sampledDiffuseColor.r + sampledDiffuseColor.g) * 0.5 - sampledDiffuseColor.b);
            float darkMask = smoothstep(0.08, 0.22, max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)));
            vec3 decalCol = mix(vec3(0.05, 0.06, 0.08), vec3(0.66, 0.70, 0.76), darkMask);
            diffuseColor.rgb = mix(decalCol, diffuseColor.rgb, yellowMask);
          #endif
          `)},v.customProgramCacheKey=()=>"su7-ultra-stripe-paint-v1");const w=new V({color:new S("#0c0f16"),roughness:.16,metalness:.48,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),A=new V({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),f=new j({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),m=new j({color:new S("#28303e"),roughness:.18,metalness:.92,envMapIntensity:1.7,transparent:!1,opacity:1}),k=new V({color:new S("#f5c610"),emissive:new S("#7a5800"),emissiveIntensity:.08,roughness:.16,metalness:.42,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5,transparent:!1,opacity:1}),b=new V({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),T=new j({color:new S("#5a6474"),roughness:.24,metalness:.9,envMapIntensity:1.5,transparent:!1,opacity:1}),y=new V({color:new S("#f7ca44"),emissive:new S("#b8840c"),emissiveIntensity:.28,roughness:.16,metalness:.94,clearcoat:.65,transparent:!1,opacity:1}),E=new j({color:new S("#d2dce8"),emissive:new S("#6f829c"),emissiveIntensity:.18,roughness:.22,metalness:.88,transparent:!1,opacity:1}),C=new j({color:new S("#8a98ab"),roughness:.08,metalness:.96,transparent:!1,opacity:1}),P=oa({tint:"#050a14",baseOpacity:.42,edgeMultiplier:2.12,envMapIntensity:1.65}),D=new V({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:it});D.userData.baseOpacity=.14;const B=new V({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:it});B.userData.baseOpacity=.22;const O=new V({color:new S("#8d9bb0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!1,opacity:1}),M=new V({color:new S("#080b12"),roughness:.24,metalness:.34,clearcoat:.45,clearcoatRoughness:.2,transparent:!1,opacity:1}),R=new j({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.28,roughness:.14,metalness:.06,transparent:!1,opacity:1});R.userData.baseEmissiveIntensity=1.28;const _=new j({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.92,roughness:.16,metalness:.08,transparent:!1,opacity:1});_.userData.baseEmissiveIntensity=1.92,this.paintMaterials.push(v),this.headlightMaterials.push(R),this.taillightMaterials.push(_),this.glassMaterials.push(P,D,B),this.solidFadeMaterials.push(v,w,A,f,m,k,b,T,y,E,C,P,D,B,O,M,R,_);const I=new Set(this.solidFadeMaterials);return p.traverse(z=>{var fe;if(!z.isMesh||!z.geometry)return;z.updateMatrixWorld(!0),z.geometry.attributes.normal||z.geometry.computeVertexNormals();const N=new ae().setFromObject(z),H=el(z,N);if(H==="body_paint"||H==="trim_black"||H==="carbon_aero"||H==="headlight_bezel"||H==="glass"){const q=new Y(z.geometry,g);q.applyMatrix4(z.matrixWorld),q.userData.su7Part=H,this.occluderGroup.add(q),this.raycastMeshes.push(q)}if(H==="body_paint")z.material=v,z.renderOrder=1;else if(H==="carbon_aero")z.material=w,z.renderOrder=1;else if(H==="glass")z.material=P,z.renderOrder=2;else if(H==="light_lens_front")z.material=D,z.renderOrder=2;else if(H==="light_lens_rear")z.material=B,z.renderOrder=2;else if(H==="headlight_chrome")z.material=O,z.renderOrder=1;else if(H==="headlight_bezel")z.material=M,z.renderOrder=1;else if(H==="headlight")z.material=R,z.renderOrder=1;else if(H==="taillight")z.material=_,z.renderOrder=1;else if(H==="light_mixed"){const q=z.geometry;if(q!=null&&q.index&&((fe=q.attributes)!=null&&fe.position)){const ne=q.attributes.position,ke=q.index.array,qt=new F,fa=[];for(let Xt=0;Xt<ke.length;Xt+=3){const ms=ke[Xt],Wi=ke[Xt+1],Ni=ke[Xt+2];qt.fromBufferAttribute(ne,ms).applyMatrix4(z.matrixWorld),!(Math.abs(qt.x)<2.4)&&fa.push(ms,Wi,Ni)}const pa=q.clone();pa.setIndex(fa),z.geometry=pa}if(z.material){const ne=z.material.clone();ne.emissive=new S("#ffffff"),ne.emissiveIntensity=1.52,ne.userData.baseEmissiveIntensity=1.52,ne.roughness=.16,ne.metalness=.1,ne.transparent=!1,ne.opacity=1,z.material=ne,this.mixedLightMaterials.push(ne),I.add(ne),this.solidFadeMaterials.push(ne)}z.renderOrder=1}else if(H==="plate_decal"){if(z.material){const q=z.material.clone();q.emissive=new S("#000000"),q.emissiveIntensity=0,q.color=new S("#d4dbe6"),q.roughness=.34,q.metalness=.45,q.transparent=!1,q.opacity=1,z.material=q,I.add(q),this.solidFadeMaterials.push(q)}z.renderOrder=1}else if(H==="caliper")z.material=b,z.renderOrder=1;else if(H==="wheel_accent")z.material=k,z.userData.spinWheel=!0,z.renderOrder=1;else if(H==="wheel_rim")z.material=m,z.userData.spinWheel=!0,z.renderOrder=1;else if(H==="wheel_tire")z.material=f,z.userData.spinWheel=!0,z.renderOrder=1;else if(H==="brake")z.userData.spinWheel=!0,z.material&&z.material.map?(z.material.color=new S("#8e98a8"),z.material.roughness=.38,z.material.metalness=.72,z.material.transparent=!1,z.material.opacity=1,I.has(z.material)||(I.add(z.material),this.solidFadeMaterials.push(z.material))):z.material=T,z.renderOrder=1;else if(H==="gold_logo")z.material=y,z.renderOrder=1;else if(H==="logo")z.material=E,z.renderOrder=1;else if(H==="mirror_glass")z.material=C,z.renderOrder=1;else if(H==="interior"){if(z.material){const q=(z.material.name||"").toLowerCase();if(q.includes("yellow"))z.material.color=new S("#d6a818"),z.material.emissive=new S("#4a3704"),z.material.emissiveIntensity=.22,z.material.roughness=.58,z.material.metalness=.1,z.material.envMapIntensity=1.05;else if(z.material.map){const ne=q.includes("dash")||q.includes("console");z.material.color=new S("#c2ccd9"),z.material.emissive=new S("#c8ddf8"),z.material.emissiveMap=z.material.map,z.material.emissiveIntensity=ne?.26:.13,z.material.roughness=.62,z.material.metalness=.1,z.material.envMapIntensity=1}else z.material.color=new S("#485264"),z.material.emissive=new S("#1c2638"),z.material.emissiveIntensity=.22,z.material.roughness=.62,z.material.metalness=.14,z.material.envMapIntensity=1.05;z.material.transparent=!1,z.material.opacity=1,I.has(z.material)||(I.add(z.material),this.solidFadeMaterials.push(z.material))}z.renderOrder=1}else z.material=A,z.renderOrder=1;if(H==="interior"||H==="plate_decal")return;const ee=$n(z.geometry,z.matrixWorld);ee>1e-4&&this.sampleEntries.push({mesh:z,part:H,area:ee,matrixWorld:z.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(z.matrixWorld)})}),this.carBounds=new ae().setFromObject(p),this.solidGroup.add(p),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e),i=new Float32Array(e),o=Jn(20251549+e),r={body:[],carbonAero:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],lightMixed:[],wheelRim:[],wheelAccent:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"||f.part==="logo"||f.part==="gold_logo"?r.body.push(f):f.part==="carbon_aero"?r.carbonAero.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="headlight_chrome"?r.headlightChrome.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="light_mixed"?r.lightMixed.push(f):f.part==="wheel_accent"?r.wheelAccent.push(f):f.part==="wheel_rim"||f.part==="brake"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const l=[{key:"body",ratio:.42},{key:"carbonAero",ratio:.085},{key:"trim",ratio:.085},{key:"glass",ratio:.075},{key:"headlight",ratio:.02},{key:"headlightChrome",ratio:.022},{key:"taillight",ratio:.03},{key:"lightMixed",ratio:.048},{key:"wheelRim",ratio:.12},{key:"wheelAccent",ratio:.025},{key:"wheelTire",ratio:.05},{key:"calipers",ratio:.02}],c=new F,h=new F;let d=0;const u=(f,m,k,b,T,y,E,C)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=k,a[P]=b,a[P+1]=T,a[P+2]=y,s[d]=E,i[d]=C,d++},p=(f,m,k)=>{if(f.length===0||m<=0)return;const b=f.reduce((T,y)=>T+y.area,0);if(!(b<=0))for(let T=0;T<f.length;T++){const y=f[T],E=T===f.length-1?Math.max(0,m-f.slice(0,T).reduce((P,D)=>P+Math.floor(D.area/b*m),0)):Math.floor(y.area/b*m);if(E<=0)continue;let C;try{C=new na(y.mesh).build()}catch{continue}for(let P=0;P<E;P++){C.sample(c,h),c.applyMatrix4(y.matrixWorld),h.applyMatrix3(y.normalMatrix).normalize();const{role:D,size:B}=k(c,h,y,o);u(c.x,c.y,c.z,h.x,h.y,h.z,D,B)}}};for(const f of l){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(k,b,T,y)=>T.part==="gold_logo"?{role:7,size:.9+y()*.24}:T.part==="logo"?{role:1,size:.78+y()*.22}:{role:0,size:.78+y()*.28}):f.key==="carbonAero"?p(r.carbonAero,m,(k,b,T,y)=>({role:6,size:.8+y()*.24})):f.key==="trim"?p(r.trim,m,(k,b,T,y)=>({role:2,size:.68+y()*.22})):f.key==="glass"?p(r.glass,m,(k,b,T,y)=>({role:3,size:.7+y()*.24})):f.key==="headlight"?p(r.headlight,m,(k,b,T,y)=>({role:4,size:.96+y()*.28})):f.key==="headlightChrome"?p(r.headlightChrome,m,(k,b,T,y)=>({role:6,size:.72+y()*.22})):f.key==="taillight"?p(r.taillight,m,(k,b,T,y)=>({role:5,size:1.08+y()*.3})):f.key==="lightMixed"?p(r.lightMixed,m,(k,b,T,y)=>k.x>=0?{role:4,size:.96+y()*.26}:{role:5,size:1.08+y()*.3}):f.key==="wheelRim"?p(r.wheelRim,m,(k,b,T,y)=>({role:6,size:.88+y()*.24})):f.key==="wheelAccent"?p(r.wheelAccent,m,(k,b,T,y)=>({role:7,size:.86+y()*.22})):f.key==="wheelTire"?p(r.wheelTire,m,(k,b,T,y)=>({role:2,size:.78+y()*.24})):f.key==="calipers"&&p(r.calipers,m,(k,b,T,y)=>({role:7,size:.94+y()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,k,b)=>({role:0,size:.8+b()*.24}));const g=new Uint32Array(e);for(let f=0;f<e;f++)g[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),k=g[f];g[f]=g[m],g[m]=k}const x=new Float32Array(e*3),v=new Float32Array(e*3),w=new Float32Array(e),A=new Float32Array(e);for(let f=0;f<e;f++){const m=g[f],k=f*3,b=m*3;x[k]=t[b],x[k+1]=t[b+1],x[k+2]=t[b+2],v[k]=a[b],v[k+1]=a[b+1],v[k+2]=a[b+2],w[f]=s[m],A[f]=i[m]}return{positions:x,normals:v,roles:w,sizes:A}}setLampPulse(e=0,t=0){var s,i,o;for(const r of this.headlightMaterials){const l=((s=r.userData)==null?void 0:s.baseEmissiveIntensity)??1.28;r.emissiveIntensity=l*(1+e*1.65)}for(const r of this.taillightMaterials){const l=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??1.92;r.emissiveIntensity=l*(1+t*1.45)}const a=Math.max(e,t);for(const r of this.mixedLightMaterials){const l=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??1.52;r.emissiveIntensity=l*(1+a*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=Ne(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(a=>Vt(a,this.targetPaintColor,this.targetPaintSpec,1))}}function al(n=20250707){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function ss(n){const e=[];let t=n;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function sl(n,e){const t=n.attributes.position;if(!t)return 0;const a=n.index,s=new F,i=new F,o=new F,r=new F,l=new F,c=new F;let h=0;if(a)for(let d=0;d<a.count;d+=3)s.fromBufferAttribute(t,a.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,a.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,a.getX(d+2)).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;else for(let d=0;d<t.count;d+=3)s.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;return h}function il(n,e){var o;const a=ss(n).toLowerCase(),s=(((o=n.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new F);return a.includes("carplate")||a.includes("plate_")?"plate":a.includes("carinternal")||s.startsWith("int_")||s.startsWith("int ")||s.includes("int_door")?"interior":s.includes("caliper_c2")||a.includes("caliper_main")&&!s.includes("c1")?"caliper":s==="disk"||a.includes("brakedisk")||a.includes("cardisk")?"brake":s.includes("tyre")||a.includes("cartyre")?"wheel_tire":s.includes("rim_")||s.includes("yu7rim")||a.includes("wheelrim")||a.includes("wheelhub")||a.includes("wheelairvent")?"wheel_rim":a.includes("carxiaomi")||a.includes("bonnetlogo")||a.includes("wheellogo")||s==="alum"?"logo":s.includes("light_glass")||a.includes("lightglass")?a.includes("front")||i.x>.4?"light_lens_front":"light_lens_rear":s==="car_l"||a.includes("light_bulb")||a.includes("backbulb")?e.max.x>1.2&&e.min.x<-1.2?"light_mixed":i.x>=0?"headlight":"taillight":s.includes("light_chrome")?"headlight_chrome":s.includes("light_plastic")?"headlight_bezel":s==="windows"||s==="d_glass"||a.includes("carglass")?"glass":s==="mirrors"?"mirror_glass":s==="carpaint"?"body_paint":"trim_black"}class ol{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new Q,this.rootGroup.visible=!1,this.occluderGroup=new Q,this.occluderGroup.renderOrder=0,this.solidGroup=new Q,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.mixedLightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=Ne({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await la("./models/yu7_car.glb")).scene,a=new Q;a.add(t),a.updateMatrixWorld(!0);const s=new ae,i=new ae;if(t.traverse(M=>{if(!M.isMesh)return;const R=ss(M).toLowerCase();R.includes("lightglass_front")||R.includes("bonnetlogo")?s.expandByObject(M):(R.includes("lightglass_back")||R.includes("backbulb"))&&i.expandByObject(M)}),!s.isEmpty()&&!i.isEmpty()){const M=s.getCenter(new F),R=i.getCenter(new F),_=M.x-R.x,I=M.z-R.z,z=Math.atan2(I,_);a.rotation.y=z,a.updateMatrixWorld(!0)}const o=new ae,r=new ae;t.traverse(M=>{var I;if(!M.isMesh)return;o.expandByObject(M);const R=ss(M).toLowerCase();((((I=M.material)==null?void 0:I.name)||"").toLowerCase().includes("tyre")||R.includes("cartyre"))&&r.expandByObject(M)});const l=o.getSize(new F),c=o.getCenter(new F),h=ca/Math.max(1e-4,l.x),d=r.isEmpty()?o.min.y:r.min.y,u=new Q;u.add(a),u.scale.setScalar(h),u.position.set(-c.x*h,ot-d*h,-c.z*h),u.updateMatrixWorld(!0);const p=ha();this.occluderMat=p;const g=this.targetPaintSpec,x=new V({color:this.targetPaintColor.clone(),roughness:g.roughness,metalness:g.metalness,clearcoat:g.clearcoat,clearcoatRoughness:g.clearcoatRoughness,reflectivity:1,envMapIntensity:g.envMapIntensity,transparent:!1,opacity:1}),v=new V({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),w=new j({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),A=new j({color:new S("#c6cedb"),roughness:.18,metalness:.9,envMapIntensity:1.65,transparent:!1,opacity:1}),f=new j({color:new S("#5a6474"),roughness:.24,metalness:.9,envMapIntensity:1.5,transparent:!1,opacity:1}),m=new V({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),k=new j({color:new S("#d2dce8"),emissive:new S("#6f829c"),emissiveIntensity:.18,roughness:.24,metalness:.86,transparent:!1,opacity:1}),b=new j({color:new S("#8a98ab"),roughness:.08,metalness:.96,transparent:!1,opacity:1}),T=oa({tint:"#050a14",baseOpacity:.42,edgeMultiplier:2.12,envMapIntensity:1.65}),y=new V({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:it});y.userData.baseOpacity=.14;const E=new V({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:it});E.userData.baseOpacity=.22;const C=new V({color:new S("#8d9bb0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!1,opacity:1}),P=new V({color:new S("#080b12"),roughness:.24,metalness:.34,clearcoat:.45,clearcoatRoughness:.2,transparent:!1,opacity:1}),D=new j({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.28,roughness:.14,metalness:.06,transparent:!1,opacity:1});D.userData.baseEmissiveIntensity=1.28;const B=new j({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.92,roughness:.16,metalness:.08,transparent:!1,opacity:1});B.userData.baseEmissiveIntensity=1.92,this.paintMaterials.push(x),this.headlightMaterials.push(D),this.taillightMaterials.push(B),this.glassMaterials.push(T,y,E),this.solidFadeMaterials.push(x,v,w,A,f,m,k,b,T,y,E,C,P,D,B);const O=new Set(this.solidFadeMaterials);return u.traverse(M=>{var z;if(!M.isMesh||!M.geometry)return;M.updateMatrixWorld(!0),M.geometry.attributes.normal||M.geometry.computeVertexNormals();const R=new ae().setFromObject(M),_=il(M,R);if(_==="body_paint"||_==="trim_black"||_==="headlight_bezel"||_==="glass"){const N=new Y(M.geometry,p);N.applyMatrix4(M.matrixWorld),N.userData.su7Part=_,this.occluderGroup.add(N),this.raycastMeshes.push(N)}if(_==="body_paint")M.material=x,M.renderOrder=1;else if(_==="glass")M.material=T,M.renderOrder=2;else if(_==="light_lens_front")M.material=y,M.renderOrder=2;else if(_==="light_lens_rear")M.material=E,M.renderOrder=2;else if(_==="headlight_chrome")M.material=C,M.renderOrder=1;else if(_==="headlight_bezel")M.material=P,M.renderOrder=1;else if(_==="headlight")M.material=D,M.renderOrder=1;else if(_==="taillight")M.material=B,M.renderOrder=1;else if(_==="light_mixed"){const N=M.geometry;if(N!=null&&N.index&&((z=N.attributes)!=null&&z.position)){const H=N.attributes.position,ee=N.index.array,fe=new F,q=[];for(let ke=0;ke<ee.length;ke+=3){const qt=ee[ke],fa=ee[ke+1],pa=ee[ke+2];fe.fromBufferAttribute(H,qt).applyMatrix4(M.matrixWorld),!(Math.abs(fe.x)<2.4)&&q.push(qt,fa,pa)}const ne=N.clone();ne.setIndex(q),M.geometry=ne}M.material&&(M.material.emissive=new S("#ffffff"),M.material.emissiveIntensity=1.55,M.material.userData.baseEmissiveIntensity=1.55,M.material.roughness=.16,M.material.metalness=.1,M.material.transparent=!1,M.material.opacity=1,this.mixedLightMaterials.includes(M.material)||this.mixedLightMaterials.push(M.material),O.has(M.material)||(O.add(M.material),this.solidFadeMaterials.push(M.material))),M.renderOrder=1}else if(_==="caliper")M.material=m,M.renderOrder=1;else if(_==="wheel_rim")M.material=A,M.userData.spinWheel=!0,M.renderOrder=1;else if(_==="wheel_tire")M.material=w,M.userData.spinWheel=!0,M.renderOrder=1;else if(_==="brake")M.userData.spinWheel=!0,M.material&&M.material.map?(M.material.color=new S("#8e98a8"),M.material.roughness=.36,M.material.metalness=.75,M.material.transparent=!1,M.material.opacity=1,O.has(M.material)||(O.add(M.material),this.solidFadeMaterials.push(M.material))):M.material=f,M.renderOrder=1;else if(_==="logo")M.material=k,M.renderOrder=1;else if(_==="mirror_glass")M.material=b,M.renderOrder=1;else if(_==="plate"||_==="interior"){if(M.material){if(_==="interior"){const N=(M.material.name||"").toLowerCase();if(M.material.map){const H=N.includes("dash")||N.includes("console");M.material.color=new S("#c2ccd9"),M.material.emissive=new S("#cde0fa"),M.material.emissiveMap=M.material.map,M.material.emissiveIntensity=H?.26:.13,M.material.roughness=.62,M.material.metalness=.1,M.material.envMapIntensity=1}else M.material.color=new S("#485264"),M.material.emissive=new S("#1c2638"),M.material.emissiveIntensity=.22,M.material.roughness=.62,M.material.metalness=.14,M.material.envMapIntensity=1.05}else M.material.emissive=new S("#000000"),M.material.emissiveIntensity=0;M.material.transparent=!1,M.material.opacity=1,O.has(M.material)||(O.add(M.material),this.solidFadeMaterials.push(M.material))}M.renderOrder=1}else M.material=v,M.renderOrder=1;if(_==="interior"||_==="plate")return;const I=sl(M.geometry,M.matrixWorld);I>1e-4&&this.sampleEntries.push({mesh:M,part:_,area:I,matrixWorld:M.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(M.matrixWorld)})}),this.carBounds=new ae().setFromObject(u),this.solidGroup.add(u),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e),i=new Float32Array(e),o=al(20250777+e),r={body:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],lightMixed:[],wheelRim:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"||f.part==="logo"?r.body.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="headlight_chrome"?r.headlightChrome.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="light_mixed"?r.lightMixed.push(f):f.part==="wheel_rim"||f.part==="brake"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const l=[{key:"body",ratio:.453},{key:"trim",ratio:.12},{key:"glass",ratio:.085},{key:"headlight",ratio:.025},{key:"headlightChrome",ratio:.022},{key:"taillight",ratio:.042},{key:"lightMixed",ratio:.036},{key:"wheelRim",ratio:.14},{key:"wheelTire",ratio:.055},{key:"calipers",ratio:.022}],c=new F,h=new F;let d=0;const u=(f,m,k,b,T,y,E,C)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=k,a[P]=b,a[P+1]=T,a[P+2]=y,s[d]=E,i[d]=C,d++},p=(f,m,k)=>{if(f.length===0||m<=0)return;const b=f.reduce((T,y)=>T+y.area,0);if(!(b<=0))for(let T=0;T<f.length;T++){const y=f[T],E=T===f.length-1?Math.max(0,m-f.slice(0,T).reduce((P,D)=>P+Math.floor(D.area/b*m),0)):Math.floor(y.area/b*m);if(E<=0)continue;let C;try{C=new na(y.mesh).build()}catch{continue}for(let P=0;P<E;P++){C.sample(c,h),c.applyMatrix4(y.matrixWorld),h.applyMatrix3(y.normalMatrix).normalize();const{role:D,size:B}=k(c,h,y,o);u(c.x,c.y,c.z,h.x,h.y,h.z,D,B)}}};for(const f of l){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(k,b,T,y)=>T.part==="logo"?{role:1,size:.78+y()*.22}:{role:0,size:.78+y()*.28}):f.key==="trim"?p(r.trim,m,(k,b,T,y)=>({role:2,size:.68+y()*.22})):f.key==="glass"?p(r.glass,m,(k,b,T,y)=>({role:3,size:.7+y()*.24})):f.key==="headlight"?p(r.headlight,m,(k,b,T,y)=>({role:4,size:.96+y()*.28})):f.key==="headlightChrome"?p(r.headlightChrome,m,(k,b,T,y)=>({role:6,size:.72+y()*.22})):f.key==="taillight"?p(r.taillight,m,(k,b,T,y)=>({role:5,size:1.08+y()*.3})):f.key==="lightMixed"?p(r.lightMixed,m,(k,b,T,y)=>k.x>=0?{role:4,size:.96+y()*.26}:{role:5,size:1.08+y()*.3}):f.key==="wheelRim"?p(r.wheelRim,m,(k,b,T,y)=>({role:6,size:.9+y()*.26})):f.key==="wheelTire"?p(r.wheelTire,m,(k,b,T,y)=>({role:2,size:.78+y()*.24})):f.key==="calipers"&&p(r.calipers,m,(k,b,T,y)=>({role:7,size:.96+y()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,k,b)=>({role:0,size:.8+b()*.24}));const g=new Uint32Array(e);for(let f=0;f<e;f++)g[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),k=g[f];g[f]=g[m],g[m]=k}const x=new Float32Array(e*3),v=new Float32Array(e*3),w=new Float32Array(e),A=new Float32Array(e);for(let f=0;f<e;f++){const m=g[f],k=f*3,b=m*3;x[k]=t[b],x[k+1]=t[b+1],x[k+2]=t[b+2],v[k]=a[b],v[k+1]=a[b+1],v[k+2]=a[b+2],w[f]=s[m],A[f]=i[m]}return{positions:x,normals:v,roles:w,sizes:A}}setLampPulse(e=0,t=0){var s,i,o;for(const r of this.headlightMaterials){const l=((s=r.userData)==null?void 0:s.baseEmissiveIntensity)??1.28;r.emissiveIntensity=l*(1+e*1.65)}for(const r of this.taillightMaterials){const l=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??1.92;r.emissiveIntensity=l*(1+t*1.45)}const a=Math.max(e,t);for(const r of this.mixedLightMaterials){const l=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??1.55;r.emissiveIntensity=l*(1+a*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=Ne(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(a=>Vt(a,this.targetPaintColor,this.targetPaintSpec,1))}}const rl=ca*1.048;function nl(n=20260990){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function Ns(n,e){const t=n.attributes.position;if(!t)return 0;const a=n.index,s=new F,i=new F,o=new F,r=new F,l=new F,c=new F;let h=0;if(a)for(let d=0;d<a.count;d+=3)s.fromBufferAttribute(t,a.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,a.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,a.getX(d+2)).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;else for(let d=0;d<t.count;d+=3)s.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;return h}function Vs(n,e,t=0){const a=n.attributes.position;if(!a)return{front:null,rear:null};const s=n.index,i=new F,o=new F,r=new F,l=[],c=[];if(s){const h=s.array;for(let p=0;p<h.length;p+=3){const g=h[p],x=h[p+1],v=h[p+2];i.fromBufferAttribute(a,g).applyMatrix4(e),o.fromBufferAttribute(a,x).applyMatrix4(e),r.fromBufferAttribute(a,v).applyMatrix4(e),(i.x+o.x+r.x)/3>=t?l.push(g,x,v):c.push(g,x,v)}let d=null,u=null;return l.length>0&&(d=n.clone(),d.setIndex(l)),c.length>0&&(u=n.clone(),u.setIndex(c)),{front:d,rear:u}}return{front:n,rear:null}}function ll(n,e){var i;const t=(((i=n.material)==null?void 0:i.name)||"").toLowerCase(),a=e.getCenter(new F),s=e.getSize(new F);return t.startsWith("cheqi")?"body_paint":t.startsWith("pasted__lambert2")?"wheel_tire":t.startsWith("pasted__pasted__blinn2")?"wheel_rim":t==="pasted__jinshu"?"caliper":t==="blinn1"||t==="pasted__chedi2"?"interior":t==="lambert2"?"plate":t==="deng4"?e.max.x>1.5&&e.min.x<-1.5?"light_mixed":a.x>=0?"headlight":"taillight":t==="deng6"?a.x>=0?"headlight":"taillight":t==="deng3"?"light_optics":t==="boli2"?a.x>=0?"light_lens_front":"light_lens_rear":t==="boli1"?s.x>8&&s.y<1.2?"light_lens_mixed":"glass":t==="pasted__boli3"||t==="pasted__boli4"?"glass":t==="material"?"chrome_accent":t.includes("huijinshu")?"satin_metal":"trim_black"}class cl{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new Q,this.rootGroup.visible=!1,this.occluderGroup=new Q,this.occluderGroup.renderOrder=0,this.solidGroup=new Q,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=Ne({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await la("./models/skynomad_car.glb")).scene,a=new Q;a.add(t),a.updateMatrixWorld(!0);const s=new ae,i=new ae;if(t.traverse(M=>{var z;if(!M.isMesh)return;const R=(((z=M.material)==null?void 0:z.name)||"").toLowerCase(),_=new ae().setFromObject(M),I=_.getSize(new F);R==="deng4"&&I.x<1.5?s.union(_):(R==="deng6"||R==="boli2"||R==="pasted__boli3")&&i.union(_)}),!s.isEmpty()&&!i.isEmpty()){const M=s.getCenter(new F),R=i.getCenter(new F),_=Math.atan2(M.z-R.z,M.x-R.x);a.rotation.y=_,a.updateMatrixWorld(!0)}const o=new ae,r=new ae;t.traverse(M=>{var _;if(!M.isMesh)return;o.expandByObject(M),(((_=M.material)==null?void 0:_.name)||"").toLowerCase().startsWith("pasted__lambert2")&&r.expandByObject(M)});const l=o.getSize(new F),c=o.getCenter(new F),h=rl/Math.max(1e-4,l.x),d=r.isEmpty()?o.min.y:r.min.y,u=new Q;u.add(a),u.scale.setScalar(h),u.position.set(-c.x*h,ot-d*h,-c.z*h),u.updateMatrixWorld(!0);const p=ha();this.occluderMat=p;const g=this.targetPaintSpec,x=new V({color:this.targetPaintColor.clone(),roughness:g.roughness,metalness:g.metalness,clearcoat:g.clearcoat,clearcoatRoughness:g.clearcoatRoughness,reflectivity:1,envMapIntensity:g.envMapIntensity,side:$,transparent:!1,opacity:1}),v=new V({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),w=new j({color:new S("#5a6476"),roughness:.22,metalness:.88,envMapIntensity:1.55,side:$,transparent:!1,opacity:1}),A=new V({color:new S("#dce4f0"),roughness:.1,metalness:.96,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.75,side:$,transparent:!1,opacity:1}),f=new j({color:new S("#202632"),roughness:.42,metalness:.35,side:$,transparent:!1,opacity:1}),m=new j({color:new S("#3f485a"),emissive:new S("#182334"),emissiveIntensity:.16,roughness:.56,metalness:.12,envMapIntensity:1.05,side:$,transparent:!1,opacity:1}),k=new j({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),b=new j({color:new S("#c6cedb"),roughness:.18,metalness:.92,envMapIntensity:1.65,transparent:!1,opacity:1}),T=new V({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),y=oa({tint:"#050b15",baseOpacity:.45,edgeMultiplier:2.08,envMapIntensity:1.65}),E=new V({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:$});E.userData.baseOpacity=.14;const C=new V({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.24,depthWrite:!1,side:$});C.userData.baseOpacity=.24;const P=new V({color:new S("#8c9ab0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,side:$,transparent:!1,opacity:1}),D=new j({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.32,roughness:.14,metalness:.06,side:$,transparent:!1,opacity:1});D.userData.baseEmissiveIntensity=1.32;const B=new j({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.95,roughness:.16,metalness:.08,side:$,transparent:!1,opacity:1});B.userData.baseEmissiveIntensity=1.95,this.paintMaterials.push(x),this.headlightMaterials.push(D),this.taillightMaterials.push(B),this.glassMaterials.push(y,E,C),this.solidFadeMaterials.push(x,v,w,A,f,m,k,b,T,y,E,C,P,D,B);const O=[];u.traverse(M=>{if(!M.isMesh||!M.geometry)return;M.updateMatrixWorld(!0),M.geometry.attributes.normal||M.geometry.computeVertexNormals();const R=new ae().setFromObject(M),_=ll(M,R);if(_==="body_paint"||_==="trim_black"||_==="satin_metal"||_==="chrome_accent"||_==="glass"){const N=new Y(M.geometry,p);N.applyMatrix4(M.matrixWorld),N.userData.su7Part=_,this.occluderGroup.add(N),this.raycastMeshes.push(N)}if(_==="body_paint")M.material=x,M.renderOrder=1;else if(_==="glass")M.material=y,M.renderOrder=2;else if(_==="light_lens_front")M.material=E,M.renderOrder=2;else if(_==="light_lens_rear")M.material=C,M.renderOrder=2;else if(_==="light_lens_mixed"){const{front:N,rear:H}=Vs(M.geometry,M.matrixWorld,0);if(N&&(M.geometry=N,M.material=E,M.renderOrder=2),H){const ee=new Y(H,C);ee.applyMatrix4(M.matrixWorld),ee.renderOrder=2,O.push({mesh:ee,part:"light_lens_rear"})}}else if(_==="light_mixed"){const{front:N,rear:H}=Vs(M.geometry,M.matrixWorld,0);if(N&&(M.geometry=N,M.material=D,M.renderOrder=1),H){const ee=new Y(H,B);ee.applyMatrix4(M.matrixWorld),ee.renderOrder=1,O.push({mesh:ee,part:"taillight"})}}else _==="headlight"?(M.material=D,M.renderOrder=1):_==="taillight"?(M.material=B,M.renderOrder=1):_==="light_optics"?(M.material=P,M.renderOrder=1):_==="caliper"?(M.material=T,M.renderOrder=1):_==="wheel_rim"?(M.material=b,M.userData.spinWheel=!0,M.renderOrder=1):_==="wheel_tire"?(M.material=k,M.userData.spinWheel=!0,M.renderOrder=1):_==="chrome_accent"?(M.material=A,M.renderOrder=1):_==="satin_metal"?(M.material=w,M.renderOrder=1):_==="plate"?(M.material=f,M.renderOrder=1):_==="interior"?(M.material=m,M.renderOrder=1):(M.material=v,M.renderOrder=1);if(_==="interior"||_==="plate")return;const I=_==="light_mixed"?"headlight":_==="light_lens_mixed"?"light_lens_front":_,z=Ns(M.geometry,M.matrixWorld);z>1e-4&&this.sampleEntries.push({mesh:M,part:I,area:z,matrixWorld:M.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(M.matrixWorld)})});for(const M of O){M.mesh.updateMatrixWorld(!0);const R=M.mesh.matrixWorld.clone(),_=Ns(M.mesh.geometry,R);_>1e-4&&this.sampleEntries.push({mesh:M.mesh,part:M.part,area:_,matrixWorld:R,normalMatrix:new We().getNormalMatrix(R)}),this.solidGroup.add(M.mesh)}return this.carBounds=new ae().setFromObject(u),this.solidGroup.add(u),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e),i=new Float32Array(e),o=nl(20260992+e),r={body:[],chromeAccent:[],trim:[],glass:[],headlight:[],lightOptics:[],taillight:[],wheelRim:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"?r.body.push(f):f.part==="chrome_accent"||f.part==="satin_metal"?r.chromeAccent.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="light_optics"?r.lightOptics.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="wheel_rim"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const l=[{key:"body",ratio:.445},{key:"chromeAccent",ratio:.055},{key:"trim",ratio:.11},{key:"glass",ratio:.085},{key:"headlight",ratio:.036},{key:"lightOptics",ratio:.022},{key:"taillight",ratio:.045},{key:"wheelRim",ratio:.13},{key:"wheelTire",ratio:.05},{key:"calipers",ratio:.022}],c=new F,h=new F;let d=0;const u=(f,m,k,b,T,y,E,C)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=k,a[P]=b,a[P+1]=T,a[P+2]=y,s[d]=E,i[d]=C,d++},p=(f,m,k)=>{if(f.length===0||m<=0)return;const b=f.reduce((T,y)=>T+y.area,0);if(!(b<=0))for(let T=0;T<f.length;T++){const y=f[T],E=T===f.length-1?Math.max(0,m-f.slice(0,T).reduce((P,D)=>P+Math.floor(D.area/b*m),0)):Math.floor(y.area/b*m);if(E<=0)continue;let C;try{C=new na(y.mesh).build()}catch{continue}for(let P=0;P<E;P++){C.sample(c,h),c.applyMatrix4(y.matrixWorld),h.applyMatrix3(y.normalMatrix).normalize();const{role:D,size:B}=k(c,h,y,o);u(c.x,c.y,c.z,h.x,h.y,h.z,D,B)}}};for(const f of l){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(k,b,T,y)=>({role:0,size:.78+y()*.28})):f.key==="chromeAccent"?p(r.chromeAccent,m,(k,b,T,y)=>({role:6,size:.76+y()*.22})):f.key==="trim"?p(r.trim,m,(k,b,T,y)=>({role:2,size:.68+y()*.22})):f.key==="glass"?p(r.glass,m,(k,b,T,y)=>({role:3,size:.7+y()*.24})):f.key==="headlight"?p(r.headlight,m,(k,b,T,y)=>({role:4,size:.96+y()*.26})):f.key==="lightOptics"?p(r.lightOptics,m,(k,b,T,y)=>({role:6,size:.72+y()*.22})):f.key==="taillight"?p(r.taillight,m,(k,b,T,y)=>({role:5,size:1.08+y()*.3})):f.key==="wheelRim"?p(r.wheelRim,m,(k,b,T,y)=>({role:6,size:.9+y()*.26})):f.key==="wheelTire"?p(r.wheelTire,m,(k,b,T,y)=>({role:2,size:.78+y()*.24})):f.key==="calipers"&&p(r.calipers,m,(k,b,T,y)=>({role:7,size:.94+y()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,k,b)=>({role:0,size:.8+b()*.24}));const g=new Uint32Array(e);for(let f=0;f<e;f++)g[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),k=g[f];g[f]=g[m],g[m]=k}const x=new Float32Array(e*3),v=new Float32Array(e*3),w=new Float32Array(e),A=new Float32Array(e);for(let f=0;f<e;f++){const m=g[f],k=f*3,b=m*3;x[k]=t[b],x[k+1]=t[b+1],x[k+2]=t[b+2],v[k]=a[b],v[k+1]=a[b+1],v[k+2]=a[b+2],w[f]=s[m],A[f]=i[m]}return{positions:x,normals:v,roles:w,sizes:A}}setLampPulse(e=0,t=0){var a,s;for(const i of this.headlightMaterials){const o=((a=i.userData)==null?void 0:a.baseEmissiveIntensity)??1.32;i.emissiveIntensity=o*(1+e*1.65)}for(const i of this.taillightMaterials){const o=((s=i.userData)==null?void 0:s.baseEmissiveIntensity)??1.95;i.emissiveIntensity=o*(1+t*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=Ne(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(a=>Vt(a,this.targetPaintColor,this.targetPaintSpec,1))}}const hl=ca*1.015;function dl(n=20260301){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function Us(n,e){const t=n.attributes.position;if(!t)return 0;const a=n.index,s=new F,i=new F,o=new F,r=new F,l=new F,c=new F;let h=0;if(a)for(let d=0;d<a.count;d+=3)s.fromBufferAttribute(t,a.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,a.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,a.getX(d+2)).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;else for(let d=0;d<t.count;d+=3)s.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,s),l.subVectors(o,s),h+=c.crossVectors(r,l).length()*.5;return h}function ul(n,e,t=2.6){const a=n.attributes.position;if(!a)return{frontGeo:null,innerGeo:null};const s=n.index,i=s?s.count/3:a.count/3,o=new F,r=new F,l=new F,c=[],h=[];for(let u=0;u<i;u++){const p=s?s.getX(u*3):u*3,g=s?s.getX(u*3+1):u*3+1,x=s?s.getX(u*3+2):u*3+2;o.fromBufferAttribute(a,p).applyMatrix4(e),r.fromBufferAttribute(a,g).applyMatrix4(e),l.fromBufferAttribute(a,x).applyMatrix4(e),(o.x+r.x+l.x)/3>t?c.push(p,g,x):h.push(p,g,x)}const d=u=>{if(u.length===0)return null;const p=n.clone();return p.setIndex(u),p};return{frontGeo:d(c),innerGeo:d(h)}}function fl(n){var a;const e=(n.name||"").toLowerCase(),t=(((a=n.material)==null?void 0:a.name)||"").toLowerCase();return t==="accent"||e.includes("_accent_")?"body_paint":t==="carbon"||e.includes("_carbon_")?"carbon_aero":t==="material"||e.includes("_red_")?"taillight":t==="emit"||e.includes("_emit_")?"emit_mixed":t==="glass"||e.includes("_glass_")?"glass":t==="tire"||e.includes("_tire_")?"wheel_tire":t==="shine"||e.includes("_shine_")?"gloss_aero":t==="interior_accent"||e.includes("interior")?"interior_accent":t==="chrome"||e.includes("_chrome_")?"chrome_detail":t==="metal"||e.includes("_metal_")?"metal_detail":"trim_black"}class pl{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new Q,this.rootGroup.visible=!1,this.occluderGroup=new Q,this.occluderGroup.renderOrder=0,this.solidGroup=new Q,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.interiorAccentMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.cockpitMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=Ne({id:"glacier-blue-silver"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#64d8ea"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await la("./models/vision_gt_car.glb")).scene,a=new Q;a.add(t),a.updateMatrixWorld(!0);const s=new ae,i=new ae;t.traverse(C=>{var D;if(!C.isMesh)return;s.expandByObject(C),((((D=C.material)==null?void 0:D.name)||"").toLowerCase()==="tire"||(C.name||"").toLowerCase().includes("_tire_"))&&i.expandByObject(C)});const o=s.getSize(new F),r=s.getCenter(new F),l=hl/Math.max(1e-4,o.x),c=i.isEmpty()?s.min.y:i.min.y,h=new Q;h.add(a),h.scale.setScalar(l),h.position.set(-r.x*l,ot-c*l,-r.z*l),h.updateMatrixWorld(!0);const d=ha();this.occluderMat=d;const u=this.targetPaintSpec,p=new V({color:this.targetPaintColor.clone(),roughness:u.roughness,metalness:u.metalness,clearcoat:u.clearcoat,clearcoatRoughness:u.clearcoatRoughness,reflectivity:1,envMapIntensity:u.envMapIntensity,side:$,transparent:!1,opacity:1}),g=new V({color:new S("#0c1018"),roughness:.16,metalness:.48,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),x=new V({color:new S("#07090f"),roughness:.08,metalness:.3,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.72,side:$,transparent:!1,opacity:1}),v=new j({color:new S("#0e121a"),roughness:.52,metalness:.22,envMapIntensity:.95,side:$,transparent:!1,opacity:1}),w=oa({tint:"#040914",baseOpacity:.48,edgeMultiplier:1.95,envMapIntensity:1.75}),A=new j({color:new S("#e8faff"),emissive:new S("#7de8ff"),emissiveIntensity:2.1,roughness:.12,metalness:.05,side:$,transparent:!1,opacity:1});A.userData.baseEmissiveIntensity=2.1;const f=new j({color:new S("#6cdfff"),emissive:new S("#28bfff"),emissiveIntensity:.85,roughness:.2,metalness:.1,side:$,transparent:!1,opacity:1});f.userData.baseEmissiveIntensity=.85;const m=new j({color:new S("#ff1826"),emissive:new S("#ff1020"),emissiveIntensity:2.45,roughness:.12,metalness:.08,side:$,transparent:!1,opacity:1});m.userData.baseEmissiveIntensity=2.45;const k=new j({color:new S("#2c8d8a"),roughness:.68,metalness:.12,envMapIntensity:.8,side:$,transparent:!1,opacity:1}),b=new j({color:new S("#9ea9ba"),roughness:.22,metalness:.9,envMapIntensity:1.65,side:$,transparent:!1,opacity:1}),T=new V({color:new S("#e2eaf5"),roughness:.08,metalness:.96,clearcoat:.9,clearcoatRoughness:.03,envMapIntensity:1.85,side:$,transparent:!1,opacity:1}),y=new j({color:new S("#11151d"),roughness:.82,metalness:.08,envMapIntensity:.6,side:$,transparent:!1,opacity:1});this.paintMaterials.push(p),this.interiorAccentMaterials.push(k),this.headlightMaterials.push(A),this.taillightMaterials.push(m),this.cockpitMaterials.push(f),this.glassMaterials.push(w),this.solidFadeMaterials.push(p,g,x,v,w,A,f,m,k,b,T,y);const E=[];return t.traverse(C=>{var B;if(!C.isMesh||!C.geometry)return;C.updateMatrixWorld(!0),C.geometry.attributes.normal||C.geometry.computeVertexNormals();const P=fl(C);if(P==="body_paint"||P==="carbon_aero"||P==="gloss_aero"||P==="trim_black"||P==="glass"){const O=new Y(C.geometry,d);O.applyMatrix4(C.matrixWorld),O.userData.su7Part=P==="body_paint"?"body_paint":P==="glass"?"glass":"trim_black",this.occluderGroup.add(O),this.raycastMeshes.push(O)}if(P==="emit_mixed"){const{frontGeo:O,innerGeo:M}=ul(C.geometry,C.matrixWorld,2.6);if(C.visible=!1,O){const R=new Y(O,A);R.applyMatrix4(C.matrixWorld),R.renderOrder=1,R.updateMatrixWorld(!0),E.push(R);const _=Us(R.geometry,R.matrixWorld);_>1e-4&&this.sampleEntries.push({mesh:R,part:"headlight",area:_,matrixWorld:R.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(R.matrixWorld)})}if(M){const R=new Y(M,f);R.applyMatrix4(C.matrixWorld),R.renderOrder=1,R.updateMatrixWorld(!0),E.push(R)}return}if(P==="body_paint"?C.material=p:P==="carbon_aero"?C.material=g:P==="gloss_aero"?C.material=x:P==="taillight"?(C.material=m,C.renderOrder=1):P==="glass"?(C.material=w,C.renderOrder=2):P==="wheel_tire"?(C.userData.spinWheel=!0,(B=C.material)!=null&&B.normalMap&&!y.normalMap&&(y.normalMap=C.material.normalMap,y.needsUpdate=!0),C.material=y):P==="interior_accent"?C.material=k:P==="chrome_detail"?C.material=T:P==="metal_detail"?C.material=b:C.material=v,P==="interior_accent"||P==="metal_detail")return;const D=Us(C.geometry,C.matrixWorld);D>1e-4&&this.sampleEntries.push({mesh:C,part:P,area:D,matrixWorld:C.matrixWorld.clone(),normalMatrix:new We().getNormalMatrix(C.matrixWorld)})}),this.carBounds=new ae().setFromObject(h),this.solidGroup.add(h),E.forEach(C=>this.solidGroup.add(C)),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e),i=new Float32Array(e),o=dl(20260303+e),r={body:[],carbon:[],trim:[],glass:[],headlight:[],taillight:[],tires:[],gloss:[],chrome:[]};for(const b of this.sampleEntries)b.part==="body_paint"?r.body.push(b):b.part==="carbon_aero"?r.carbon.push(b):b.part==="glass"?r.glass.push(b):b.part==="headlight"?r.headlight.push(b):b.part==="taillight"?r.taillight.push(b):b.part==="wheel_tire"?r.tires.push(b):b.part==="gloss_aero"?r.gloss.push(b):b.part==="chrome_detail"?r.chrome.push(b):r.trim.push(b);const l=[{key:"body",ratio:.44},{key:"carbon",ratio:.14},{key:"gloss",ratio:.1},{key:"trim",ratio:.05},{key:"glass",ratio:.08},{key:"headlight",ratio:.032},{key:"taillight",ratio:.048},{key:"tires",ratio:.105},{key:"chrome",ratio:.005}],c=new F,h=new F;let d=0;const u=(b,T,y,E,C,P,D,B)=>{if(d>=e)return;const O=d*3;t[O]=b,t[O+1]=T,t[O+2]=y,a[O]=E,a[O+1]=C,a[O+2]=P,s[d]=D,i[d]=B,d++},p=(b,T,y)=>{if(b.length===0||T<=0)return;const E=b.reduce((C,P)=>C+P.area,0);if(!(E<=0))for(let C=0;C<b.length;C++){const P=b[C],D=C===b.length-1?Math.max(0,T-b.slice(0,C).reduce((O,M)=>O+Math.floor(M.area/E*T),0)):Math.floor(P.area/E*T);if(D<=0)continue;let B;try{B=new na(P.mesh).build()}catch{continue}for(let O=0;O<D;O++){B.sample(c,h),c.applyMatrix4(P.matrixWorld),h.applyMatrix3(P.normalMatrix).normalize();const{role:M,size:R}=y(c,h,P,o);u(c.x,c.y,c.z,h.x,h.y,h.z,M,R)}}},g=3.049,x=-2.685,v=-.997;for(const b of l){const T=Math.floor(e*b.ratio);b.key==="body"?p(r.body,T,(y,E,C,P)=>({role:0,size:.78+P()*.26})):b.key==="carbon"||b.key==="trim"?p(r[b.key],T,(y,E,C,P)=>({role:2,size:.68+P()*.22})):b.key==="gloss"?p(r.gloss,T,(y,E,C,P)=>{const D=y.x>0?g:x;return Math.hypot(y.x-D,y.y-v)<.78&&Math.abs(y.z)>1.55?{role:6,size:.9+P()*.24}:{role:2,size:.7+P()*.22}}):b.key==="glass"?p(r.glass,T,(y,E,C,P)=>({role:3,size:.68+P()*.24})):b.key==="headlight"?p(r.headlight,T,(y,E,C,P)=>({role:4,size:1+P()*.28})):b.key==="taillight"?p(r.taillight,T,(y,E,C,P)=>({role:5,size:1.12+P()*.34})):b.key==="tires"?p(r.tires,T,(y,E,C,P)=>{const D=y.x>0?g:x,B=Math.hypot(y.x-D,y.y-v);return B>.42&&B<.62&&Math.abs(y.z)>1.72?{role:6,size:.94+P()*.24}:{role:2,size:.74+P()*.22}}):b.key==="chrome"&&p(r.chrome,T,(y,E,C,P)=>({role:1,size:.8+P()*.22}))}d<e&&r.body.length>0&&p(r.body,e-d,(b,T,y,E)=>({role:0,size:.78+E()*.24}));const w=new Uint32Array(e);for(let b=0;b<e;b++)w[b]=b;for(let b=e-1;b>0;b--){const T=Math.floor(o()*(b+1)),y=w[b];w[b]=w[T],w[T]=y}const A=new Float32Array(e*3),f=new Float32Array(e*3),m=new Float32Array(e),k=new Float32Array(e);for(let b=0;b<e;b++){const T=w[b],y=b*3,E=T*3;A[y]=t[E],A[y+1]=t[E+1],A[y+2]=t[E+2],f[y]=a[E],f[y+1]=a[E+1],f[y+2]=a[E+2],m[b]=s[T],k[b]=i[T]}return{positions:A,normals:f,roles:m,sizes:k}}setLampPulse(e=0,t=0){var s,i,o;for(const r of this.headlightMaterials){const l=((s=r.userData)==null?void 0:s.baseEmissiveIntensity)??2.1;r.emissiveIntensity=l*(1+e*1.35)}for(const r of this.taillightMaterials){const l=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??2.45;r.emissiveIntensity=l*(1+t*1.25)}const a=Math.max(e,t);for(const r of this.cockpitMaterials){const l=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??.85;r.emissiveIntensity=l*(1+a*.75)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=Ne(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&(this.paintMaterials.forEach(a=>Vt(a,this.targetPaintColor,this.targetPaintSpec,1)),this.interiorAccentMaterials.forEach(a=>a.color.copy(this.targetAccentColor).multiplyScalar(.55)))}}const ml=`
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.2, -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * (38.0 / dist), 1.3, 12.0) * uPixelRatio;
  }
`,gl=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.008) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 28.0);
    float halo = exp(-d * d * 6.5) * 0.52;
    float flare = (exp(-abs(uv.x) * 28.0) * exp(-abs(uv.y) * 6.5) +
                   exp(-abs(uv.y) * 28.0) * exp(-abs(uv.x) * 6.5)) * 0.35;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.95), core * 0.5) * (0.95 + core * 0.75);
    gl_FragColor = vec4(col, clamp((core + halo + flare) * vAlpha, 0.0, 1.0));
  }
`;class bl{constructor(){this.group=new Q,this.colorPrimary=new S("#eef2f7"),this.colorSecondary=new S("#bcc7d6"),this.colorAccent=new S("#f5c518"),this.colorStardust=new S("#ffe08a"),this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.floorClickPos=new F(0,ot,0),this.floorClickAge=99,this.floorHoverPos=new F(0,ot,0),this.floorHoverTarget=0,this.floorHoverStrength=0,this.buildInteractiveBursts(3600)}buildInteractiveBursts(e){this.burstMax=e,this.burstCursor=0,this.burstPos=new Float32Array(e*3),this.burstCol=new Float32Array(e*3),this.burstSize=new Float32Array(e),this.burstAlpha=new Float32Array(e),this.burstVx=new Float32Array(e),this.burstVy=new Float32Array(e),this.burstVz=new Float32Array(e),this.burstAge=new Float32Array(e),this.burstLife=new Float32Array(e),this.burstActive=new Uint8Array(e),this.burstGeo=new ze,this.burstGeo.setAttribute("position",new re(this.burstPos,3)),this.burstGeo.setAttribute("color",new re(this.burstCol,3)),this.burstGeo.setAttribute("aSize",new re(this.burstSize,1)),this.burstGeo.setAttribute("aAlpha",new re(this.burstAlpha,1)),this.burstMat=new te({vertexShader:ml,fragmentShader:gl,uniforms:{uPixelRatio:{value:this.pixelRatio}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ae}),this.burstPoints=new za(this.burstGeo,this.burstMat),this.burstPoints.frustumCulled=!1,this.burstPoints.renderOrder=4,this.group.add(this.burstPoints)}spawnBurstParticle(e,t,a,s,i,o,r,l,c){const h=this.burstCursor;this.burstCursor=(this.burstCursor+1)%this.burstMax;const d=h*3;this.burstPos[d]=e,this.burstPos[d+1]=t,this.burstPos[d+2]=a,this.burstVx[h]=s,this.burstVy[h]=i,this.burstVz[h]=o,this.burstCol[d]=r.r,this.burstCol[d+1]=r.g,this.burstCol[d+2]=r.b,this.burstSize[h]=l,this.burstAlpha[h]=1,this.burstAge[h]=0,this.burstLife[h]=c,this.burstActive[h]=1}triggerClickBurst(e,t=!1){this.floorClickPos.copy(e),this.floorClickAge=0;const a=this.colorAccent.clone().multiplyScalar(1.35),s=new S("#fff9e8").multiplyScalar(1.3),i=this.colorPrimary.clone().multiplyScalar(1.2),o=t?180:140;for(let r=0;r<o;r++){const l=Math.random()*2-1,c=Math.random()*Math.PI*2,h=Math.sqrt(1-l*l),d=(t?2.5:2.1)+Math.random()*4.4,u=r%3===0?s:r%2===0?a:i;this.spawnBurstParticle(e.x,e.y,e.z,h*Math.cos(c)*d,l*d+.65,h*Math.sin(c)*d,u,1.15+Math.random()*1,.95+Math.random()*.85)}for(let r=0;r<48;r++){const l=r/48*Math.PI*2,c=4.8+Math.random()*.8;this.spawnBurstParticle(e.x,e.y,e.z,Math.cos(l)*c,.25,Math.sin(l)*c,a,1.05,.74+Math.random()*.25)}}emitPointerTrail(e){const t=Math.random()<.6?this.colorAccent:this.colorPrimary;for(let a=0;a<2;a++)this.spawnBurstParticle(e.x+(Math.random()-.5)*.18,e.y+(Math.random()-.5)*.18,e.z+(Math.random()-.5)*.18,(Math.random()-.5)*.6,.35+Math.random()*.55,(Math.random()-.5)*.6,t,.78+Math.random()*.52,.52+Math.random()*.35)}setFloorHover(e,t){t&&e?(this.floorHoverPos.lerp(e,.4),this.floorHoverTarget=1):this.floorHoverTarget=0}setColors(e,t,a,s){this.colorPrimary.copy(e),this.colorSecondary.copy(t),this.colorAccent.copy(a),this.colorStardust.copy(s)}setPixelRatio(e){this.pixelRatio=e,this.burstMat.uniforms.uPixelRatio.value=e}update(e){this.floorClickAge<5&&(this.floorClickAge+=e),this.floorHoverStrength+=(this.floorHoverTarget-this.floorHoverStrength)*Math.min(1,e*8);let t=!1;const a=Math.pow(.94,e*60);for(let s=0;s<this.burstMax;s++){if(this.burstActive[s]===0)continue;t=!0,this.burstAge[s]+=e;const i=this.burstAge[s],o=this.burstLife[s];if(i>=o){this.burstActive[s]=0,this.burstAlpha[s]=0;continue}const r=s*3;this.burstVx[s]*=a,this.burstVy[s]=this.burstVy[s]*a-.85*e,this.burstVz[s]*=a,this.burstPos[r]+=this.burstVx[s]*e,this.burstPos[r+1]+=this.burstVy[s]*e,this.burstPos[r+2]+=this.burstVz[s]*e;const l=i/o;this.burstAlpha[s]=Math.pow(1-l,1.5)}t&&(this.burstGeo.attributes.position.needsUpdate=!0,this.burstGeo.attributes.color.needsUpdate=!0,this.burstGeo.attributes.aSize.needsUpdate=!0,this.burstGeo.attributes.aAlpha.needsUpdate=!0)}dispose(){this.burstGeo.dispose(),this.burstMat.dispose()}}class yl{constructor(e){this.u=e,this.hoverStrength=0,this.clickAge=2,this.hoverPoint=null}setHover(e){this.hoverPoint=e}triggerClick(e){this.clickAge=0,this.u.uTouch.value.set(e.x,e.y,e.z,0)}reset(){this.hoverPoint=null,this.hoverStrength=0,this.clickAge=2,this.u.uInspect.value.w=0,this.u.uTouch.value.w=1,this.u.uLampGlow.value=0}update(e,t,a){const{uInspect:s,uTouch:i,uLampGlow:o}=this.u,r=this.hoverPoint,l=1-Math.exp(-e*12);if(this.hoverStrength=G.lerp(this.hoverStrength,r?t:0,l),r){const h=s.value.w<.005?1:l;for(const d of["x","y","z"])s.value[d]=G.lerp(s.value[d],r[d],h)}s.value.w=this.hoverStrength,this.clickAge=Math.min(2,this.clickAge+e),i.value.w=Math.min(1,this.clickAge/1.24);const c=h=>{const d=.52*Math.sqrt(Math.abs(h-i.value.x)/10.2),u=this.clickAge-d,p=G.smoothstep(u,0,.26)*(1-G.smoothstep(u,.34,1.22)),g=this.hoverStrength*G.smoothstep(s.value.x*Math.sign(h),2.6,4.4);return t*(p+.24*g)};o.value=c(4.8),a.setLampPulse(o.value,c(-4.8))}}const he=-1.78,st=he-7.8,Ke=8,Jt=420,Ce=24,ds=16,zt=Ce*ds,mt=640,vl=24,Ye=[{id:"baynight",name:"海湾霓夜",skyZenith:"#030712",skyMid:"#0b172c",skyHorizon:"#1c3252",cityHaze:"#2a466c",waterDeep:"#030812",waterMid:"#0b1b32",lampColor:"#ffd394",lampHalo:"#ff9c48",railAccent:"#ff9642",roadBase:"#070a10",sweepLight:"#ffe6c2",sweepIntensity:40,reflGain:.8,winWarm:"#ffd28a",winCool:"#9ad0ff",winAccent:"#ff7056"},{id:"sunset",name:"落日高架",skyZenith:"#0b1024",skyMid:"#312344",skyHorizon:"#b85f46",cityHaze:"#d88256",waterDeep:"#0a0f1e",waterMid:"#261e34",lampColor:"#ffd898",lampHalo:"#ff9946",railAccent:"#ffa654",roadBase:"#0d0b10",sweepLight:"#ffe0b4",sweepIntensity:38,reflGain:.78,winWarm:"#ffe0a6",winCool:"#ffc8a0",winAccent:"#ff805c"},{id:"neon",name:"赛博都市",skyZenith:"#03040e",skyMid:"#0d122a",skyHorizon:"#1b2852",cityHaze:"#29396e",waterDeep:"#03050e",waterMid:"#0a122a",lampColor:"#c2e8ff",lampHalo:"#54b6ff",railAccent:"#ff4270",roadBase:"#06080f",sweepLight:"#d0eeff",sweepIntensity:42,reflGain:.84,winWarm:"#ff749c",winCool:"#66deff",winAccent:"#ffd46e"}];function wl(n=20261222){let e=n>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}const xl=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ml=`
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uCityHaze;
  uniform vec3 uLampColor;

  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = p * 2.03 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    vec3 d = normalize(vDir);
    float elev = clamp(d.y, -0.25, 1.0);

    vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.24, max(0.0, elev)));
    col = mix(col, uSkyZenith, smoothstep(0.16, 0.65, max(0.0, elev)));

    // Soft coastal city light-pollution dome rising gently over the bay skyline
    float cityDir = smoothstep(-0.25, 0.95, -d.z * 0.88 + d.x * 0.28);
    float eh = elev / 0.20;
    float horizonGlow = exp(-eh * eh) * (0.42 + 0.58 * cityDir);
    col += uCityHaze * horizonGlow * 0.52;

    vec3 glowDir = normalize(vec3(0.62, 0.06, -0.78));
    float sunLobe = max(0.0, dot(d, glowDir));
    col += mix(uCityHaze, uLampColor, 0.42) * pow(sunLobe, 6.0) * 0.24 * smoothstep(-0.08, 0.06, elev);

    // Subtle high-altitude coastal night clouds catching distant city glow
    if (elev > 0.025) {
      vec2 cuv = d.xz / (elev + 0.17) * 0.80 + vec2(uTime * 0.007, -uTime * 0.002);
      float c = fbm(cuv);
      float cMask = smoothstep(0.48, 0.82, c) * smoothstep(0.025, 0.16, elev) * (1.0 - smoothstep(0.52, 0.88, elev));
      vec3 cloudCol = mix(uSkyMid * 0.92, mix(uCityHaze, uLampColor, 0.22) * 1.12, smoothstep(0.04, 0.22, 0.23 - elev) * (0.4 + 0.6 * cityDir));
      col = mix(col, cloudCol, cMask * 0.46);
    }

    // Crisp circular 1px high-sky stars (never blocky squares!)
    if (elev > 0.18) {
      vec2 sp = d.xz / (elev + 0.35) * 145.0;
      vec2 sg = floor(sp);
      vec2 sf = fract(sp) - 0.5;
      float st = hash21(sg);
      if (st > 0.992) {
        vec2 jitter = vec2(hash21(sg + 11.3), hash21(sg + 27.9)) * 0.5 - 0.25;
        float r = length(sf - jitter);
        float dotStar = smoothstep(0.16, 0.02, r);
        float tw = 0.55 + 0.45 * sin(uTime * 2.1 + st * 400.0);
        col += vec3(0.86, 0.93, 1.0) * dotStar * smoothstep(0.18, 0.44, elev) * tw * 0.65;
      }
    }

    if (elev < 0.0) {
      col = mix(uSkyHorizon * 0.52, uSkyZenith * 0.42, smoothstep(0.0, -0.18, elev));
    }

    gl_FragColor = vec4(col, uOpacity);
  }
`,kl=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Sl=`
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uWaterDeep;
  uniform vec3 uWaterMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uCityHaze;
  uniform vec3 uLampColor;
  uniform vec3 uWinWarm;
  uniform vec3 uWinCool;

  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float waveHeight(vec2 p) {
    float a = vnoise(p * vec2(0.09, 0.22) + vec2(uTime * 0.14, uTime * 0.22));
    float b = vnoise(p * vec2(0.24, 0.65) - vec2(uTime * 0.20, uTime * 0.36));
    float c = vnoise(p * vec2(0.58, 1.45) + vec2(uTime * 0.32, -uTime * 0.44));
    return a * 0.55 + b * 0.30 + c * 0.15;
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float az = abs(z);
    vec2 wp = vec2(x + uScroll * 0.45, z);

    // Finite-difference ocean wave normal for authentic broken specular glints!
    float h0 = waveHeight(wp);
    float hx = waveHeight(wp + vec2(0.45, 0.0));
    float hz = waveHeight(wp + vec2(0.0, 0.45));
    vec3 N = normalize(vec3((h0 - hx) * 0.52, 1.0, (h0 - hz) * 0.68));

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, N);
    float fresnel = clamp(0.10 + 0.86 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0), 0.0, 0.96);

    // Rich dark sea base + reflected twilight sky gradient
    vec3 skyRefl = mix(uSkyHorizon * 0.68, uWaterMid * 1.15, smoothstep(0.0, 0.35, max(0.0, R.y)));
    vec3 col = mix(uWaterDeep, skyRefl, fresnel * 0.72);

    // Soft photographic broken city-waterfront glow shimmering organically on wave facets near far shore
    float shoreZone = smoothstep(28.0, 118.0, -z) * (1.0 - smoothstep(145.0, 260.0, -z));
    float cityGlowFacets = pow(max(0.0, dot(R, normalize(vec3(0.0, 0.14, -1.0)))), 14.0);
    float waveBreak = smoothstep(0.42, 0.78, h0);
    float cityHue = vnoise(vec2((x + uScroll * 0.22) * 0.025, 2.1));
    vec3 cityTint = mix(uWinCool, uWinWarm, smoothstep(0.30, 0.72, cityHue));
    col += cityTint * shoreZone * (0.12 + 0.65 * cityGlowFacets * waveBreak) * 0.46;

    // Gentle warm shimmer from the coastal bridge streetlamps dancing on dark water beside the viaduct
    float flankD = (az - 14.0) / 11.5;
    float bridgeFlank = exp(-flankD * flankD);
    float lampPhase = mod(x + uScroll, ${Ce.toFixed(1)}) - ${(Ce*.5).toFixed(1)};
    float lpD = lampPhase / 5.8;
    float lampGlint = exp(-lpD * lpD) * pow(clamp(h0, 0.0, 1.0), 3.2);
    col += uLampColor * bridgeFlank * lampGlint * 0.28;

    // Deep crisp shadow directly beneath the elevated viaduct deck
    float underDeck = 1.0 - 0.84 * exp(-pow(az / 8.8, 4.0));
    col *= underDeck;

    // Continuous dark coastal peninsula seawall & warm waterfront promenade ribbon along z ≈ -124 (grounds the skyline onto real land!)
    float landMask = smoothstep(-114.0, -125.0, z);
    vec3 landBase = mix(uWaterDeep * 0.55, uWaterMid * 0.30, 0.5);
    float promD = (z + 123.5) / 2.2;
    float promDots = smoothstep(0.45, 0.85, sin((x + uScroll * 0.18) * 0.55) * 0.5 + 0.5);
    vec3 landCol = landBase + uWinWarm * exp(-promD * promD) * (0.14 + 0.22 * promDots);
    col = mix(col, landCol, landMask);

    // Seamless blend into coastal horizon mist
    float dist = length(vWorldPos.xz);
    float farFog = smoothstep(130.0, 395.0, dist);
    col = mix(col, mix(uSkyHorizon * 0.56, uCityHaze * 0.48, 0.52), farFog);

    gl_FragColor = vec4(col, uOpacity);
  }
`;function Al(){const n=wl(20261223),e=[],t=[],a=[],s=[],i=(c,h,d,u,p,g,x,v)=>{const w=c-u*.5,A=c+u*.5,f=h+p,m=d-g*.5,k=d+g*.5,b=[{n:[0,0,1],v:[[w,h,k],[A,h,k],[A,f,k],[w,f,k]],w:u},{n:[0,0,-1],v:[[A,h,m],[w,h,m],[w,f,m],[A,f,m]],w:u},{n:[1,0,0],v:[[A,h,k],[A,h,m],[A,f,m],[A,f,k]],w:g},{n:[-1,0,0],v:[[w,h,m],[w,h,k],[w,f,k],[w,f,m]],w:g},{n:[0,1,0],v:[[w,f,k],[A,f,k],[A,f,m],[w,f,m]],w:u}];for(const T of b){const[y,E,C,P]=T.v,D=[y,E,C,y,C,P],B=[[0,0],[T.w,0],[T.w,p],[0,0],[T.w,p],[0,p]];for(let O=0;O<6;O++)e.push(D[O][0],D[O][1],D[O][2]),t.push(T.n[0],T.n[1],T.n[2]),a.push(B[O][0],B[O][1]),s.push(x,p,T.w,v)}},o=92;for(let c=0;c<o;c++){const h=-mt*.5+(c+.15+n()*.7)*(mt/o),u=-(128+c%3*34+n()*24),p=n()>.78,g=p?11+n()*8.5:7.5+n()*12.5,x=p?11+n()*8:8+n()*11.5,v=p?58+n()*54:20+n()*40,w=n();if(i(h,st-1.5,u,g,v,x,w,h),p){const A=8+n()*12;i(h,st-1.5+v,u,g*.62,A,x*.62,w+.13,h),n()>.42&&i(h,st-1.5+v+A,u,1,14+n()*12,1,w+.37,h)}}const r=42;for(let c=0;c<r;c++){const h=-mt*.5+(c+.2+n()*.6)*(mt/r),d=142+n()*76,u=9+n()*13,p=9+n()*12,g=18+n()*42;i(h,st-1.5,d,u,g,p,n(),h)}const l=new ze;return l.setAttribute("position",new Se(e,3)),l.setAttribute("normal",new Se(t,3)),l.setAttribute("uv",new Se(a,2)),l.setAttribute("aSeed",new Se(s,4)),l}const Cl=`
  uniform float uScroll;
  attribute vec4 aSeed;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vSeed;
  void main() {
    vUv = uv;
    vSeed = aSeed.xyz;
    vec3 pos = position;
    // Wrap rigidly by building centerX so NO building ever stretches across the wrap seam!
    float cx = aSeed.w;
    float wrappedCx = mod(cx - uScroll * 0.18 + ${(mt*.5).toFixed(1)}, ${mt.toFixed(1)}) - ${(mt*.5).toFixed(1)};
    pos.x = wrappedCx + (pos.x - cx);
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Tl=`
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uCityHaze;
  uniform vec3 uWinWarm;
  uniform vec3 uWinCool;
  uniform vec3 uWinAccent;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    float buildingSeed = vSeed.x;
    float bHeight = max(1.0, vSeed.y);
    float bWidth = max(1.0, vSeed.z);

    float hNorm = clamp(vUv.y / bHeight, 0.0, 1.0);
    // Subtle architectural twilight sky reflection on glass skyscraper facade
    float sideDiff = 0.72 + 0.28 * abs(vNormal.z);
    vec3 col = mix(uSkyMid * 0.30, uSkyHorizon * 0.56, hNorm * 0.75) * sideDiff;

    // Fine realistic high-rise curtain-wall office window grid (2.2x crisper metropolitan scale!)
    if (abs(vNormal.y) < 0.5 && bWidth > 2.2) {
      float colScale = 1.65 + floor(fract(buildingSeed * 7.3) * 3.0) * 0.35;
      float rowScale = 1.38 + floor(fract(buildingSeed * 13.1) * 2.0) * 0.28;
      vec2 cell = vec2(vUv.x * colScale, vUv.y * rowScale);
      vec2 id = floor(cell);
      vec2 f = fract(cell);

      float winBox = smoothstep(0.16, 0.26, f.x) * (1.0 - smoothstep(0.74, 0.84, f.x))
                   * smoothstep(0.24, 0.36, f.y) * (1.0 - smoothstep(0.66, 0.78, f.y));
      // Cluster whole office bands realistically + natural variation
      float floorLit = step(0.46, hash21(vec2(id.y, floor(buildingSeed * 100.0))));
      float roomHash = hash21(id + floor(buildingSeed * 53.0));
      float roomLit = step(0.42, roomHash) * floorLit;
      float zone = smoothstep(0.05, 0.10, hNorm) * (1.0 - smoothstep(0.93, 0.97, hNorm));

      vec3 winTint = roomHash > 0.74 ? uWinWarm : (roomHash > 0.52 ? uWinCool : mix(uWinWarm, uWinCool, 0.52));
      float dim = 0.45 + 0.55 * fract(roomHash * 17.3);
      col += winTint * winBox * roomLit * zone * dim * 0.82;

      // Subtle architectural rooftop crown line on signature towers
      float crD = (hNorm - 0.968) / 0.011;
      float crownLine = exp(-crD * crD) * step(0.62, buildingSeed);
      col += mix(uWinCool, uWinAccent, step(0.84, buildingSeed)) * crownLine * 0.92;

      // Soft dark podium grounding + delicate shoreline mist so skyscrapers rise organically from the coastal embankment
      float podiumDark = smoothstep(0.0, 0.10, hNorm);
      col *= (0.38 + 0.62 * podiumDark);
    } else if (bWidth <= 2.2) {
      float beacon = smoothstep(0.76, 0.98, hNorm) * (0.45 + 0.55 * sin(uTime * 2.6 + buildingSeed * 20.0));
      col += uWinAccent * beacon * 1.45;
    }

    // Velvety coastal bay atmospheric perspective (separates distant metropolis cleanly from the viaduct!)
    float dist = length(vWorldPos.xz);
    float fogAmt = smoothstep(115.0, 295.0, dist);
    float baseMist = exp(-pow(max(0.0, (vWorldPos.y - ${st.toFixed(1)}) / 16.0), 2.0));
    col = mix(col, mix(uSkyHorizon * 0.42, uCityHaze * 0.36, 0.55), clamp(fogAmt * 0.72 + baseMist * 0.26, 0.0, 0.88));

    float wrapFade = 1.0 - smoothstep(255.0, 315.0, abs(vWorldPos.x));
    gl_FragColor = vec4(col, uOpacity * wrapFade);
  }
`;function dt(n,e,t,a,s,i,o,r,l){const c=e-s*.5,h=e+s*.5,d=t-i*.5,u=t+i*.5,p=a-o*.5,g=a+o*.5,x=[{n:[0,0,1],v:[[c,d,g],[h,d,g],[h,u,g],[c,u,g]]},{n:[0,0,-1],v:[[h,d,p],[c,d,p],[c,u,p],[h,u,p]]},{n:[1,0,0],v:[[h,d,g],[h,d,p],[h,u,p],[h,u,g]]},{n:[-1,0,0],v:[[c,d,p],[c,d,g],[c,u,g],[c,u,p]]},{n:[0,1,0],v:[[c,u,g],[h,u,g],[h,u,p],[c,u,p]]},{n:[0,-1,0],v:[[c,d,p],[h,d,p],[h,d,g],[c,d,g]]}];for(const v of x){const[w,A,f,m]=v.v,k=[w,A,f,w,f,m];for(let b=0;b<6;b++)n.positions.push(k[b][0],k[b][1],k[b][2]),n.normals.push(v.n[0],v.n[1],v.n[2]),n.meta.push(r,l)}}function Pl(n,e,t,a,s,i){const o=new F().subVectors(t,e),r=o.length();if(r<.001)return;o.divideScalar(r);const l=Math.abs(o.y)>.92?new F(1,0,0):new F(0,1,0),c=new F().crossVectors(o,l).normalize().multiplyScalar(a),h=new F().crossVectors(c,o).normalize().multiplyScalar(a),d=g=>[g.clone().add(c).add(h),g.clone().sub(c).add(h),g.clone().sub(c).sub(h),g.clone().add(c).sub(h)],u=d(e),p=d(t);for(let g=0;g<4;g++){const x=(g+1)%4,v=u[g],w=u[x],A=p[x],f=p[g],m=new F().subVectors(w,v).cross(new F().subVectors(f,v)).normalize(),k=[v,w,A,v,A,f];for(let b=0;b<6;b++)n.positions.push(k[b].x,k[b].y,k[b].z),n.normals.push(m.x,m.y,m.z),n.meta.push(s,i)}}function _l(){const n={positions:[],normals:[],meta:[]};dt(n,0,he-.58,0,Jt,1.08,Ke*2.02,0,0),dt(n,0,he-1.32,0,Jt,.55,Ke*1.48,0,0);for(const t of[-1,1]){const a=t*(Ke+.14);dt(n,0,he+.36,a,Jt,.78,.42,0,0),dt(n,0,he+.94,a,Jt,.06,.08,0,0)}for(let t=0;t<ds;t++){if(t%2===0)for(const a of[-1,1])dt(n,0,(st+he-1.2)*.5,a*(Ke*.62),1.45,he-st-.8,1.25,1,t);for(const a of[-1,1]){const s=a*(Ke+.16),i=a*(Ke-1.35);dt(n,0,he+3.45,s,.1,5.4,.1,1,t),Pl(n,new F(0,he+6.05,s),new F(0,he+6.42,i),.042,1,t),dt(n,0,he+6.4,i,.24,.055,.46,2,t)}}const e=new ze;return e.setAttribute("position",new Se(n.positions,3)),e.setAttribute("normal",new Se(n.normals,3)),e.setAttribute("aMeta",new Se(n.meta,2)),e}const Rl=`
  uniform float uScroll;
  attribute vec2 aMeta;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vMeta;
  void main() {
    vMeta = aMeta;
    vec3 pos = position;
    float kind = aMeta.x;
    float slot = aMeta.y;

    if (kind > 0.5) {
      float baseX = (slot - 7.5) * ${Ce.toFixed(1)};
      float wx = mod(baseX - uScroll + ${(zt*.5).toFixed(1)}, ${zt.toFixed(1)}) - ${(zt*.5).toFixed(1)};
      pos.x += wx;
    }

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,El=`
  precision highp float;
  uniform float uOpacity;
  uniform float uScroll;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uCityHaze;
  uniform vec3 uLampColor;
  uniform vec3 uRailAccent;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vMeta;

  void main() {
    if (uOpacity <= 0.004) discard;
    float kind = vMeta.x;
    float x = vWorldPos.x;
    float y = vWorldPos.y;
    float sx = x + uScroll;

    // Fade any close foreground pole cleanly out of the drone camera corridor so NO pole slices across the car!
    float poleClear = 1.0;
    if (kind > 0.5 && y > ${he.toFixed(2)}) {
      float camDist = distance(vWorldPos, cameraPosition);
      bool nearSide = (vWorldPos.z * cameraPosition.z) > 0.0 && abs(cameraPosition.z) > 3.5;
      poleClear = smoothstep(8.5, 16.5, camDist);
      if (nearSide) {
        poleClear *= smoothstep(6.5, 15.0, abs(x));
      }
      if (poleClear <= 0.004) discard;
    }

    vec3 col;
    if (kind < 0.5) {
      float bay = mod(sx + ${(Ce*.5).toFixed(1)}, ${Ce.toFixed(1)}) - ${(Ce*.5).toFixed(1)};
      float lampLit = 0.22 + 0.78 / (1.0 + (bay * bay) * 0.016);
      float topLit = 0.42 + 0.58 * max(0.0, vNormal.y);
      col = mix(uSkyMid * 0.36, uSkyMid * 0.82 + uLampColor * 0.14, lampLit * topLit);
      float joint = smoothstep(0.07, 0.02, abs(mod(sx, 6.0) - 3.0));
      col *= (1.0 - 0.24 * joint);
      float h = y - ${he.toFixed(2)};
      float railD = (h - 0.50) / 0.042;
      float innerFace = smoothstep(0.5, 0.9, abs(vNormal.z));
      float railEmit = exp(-railD * railD) * innerFace;
      col += uRailAccent * railEmit * 0.78;
    } else if (kind < 1.5) {
      float rim = 0.25 + 0.75 * max(0.0, vNormal.y * 0.6 + 0.4);
      col = mix(vec3(0.04, 0.06, 0.09), uSkyMid * 0.85 + uLampColor * 0.12, rim);
    } else {
      col = uLampColor * 1.65;
    }

    float ax = abs(x);
    float fogAmt = smoothstep(78.0, 192.0, ax);
    vec3 fogCol = mix(uSkyHorizon * 0.56, uCityHaze * 0.50, 0.55);
    col = mix(col, fogCol, fogAmt * 0.92);

    float endFade = 1.0 - smoothstep(178.0, 204.0, ax);
    gl_FragColor = vec4(col, uOpacity * poleClear * endFade);
  }
`;function zl(){const n=[],e=[],t=[],a=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,-.5],[.5,.5],[-.5,.5]],s=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let o=0;o<ds;o++)for(const r of[-1,1]){const l=he+6.32,c=r*(Ke-1.35);for(let h=0;h<6;h++)n.push(a[h][0],a[h][1],0),e.push(s[h][0],s[h][1]),t.push(0,l,c,o)}const i=new ze;return i.setAttribute("position",new Se(n,3)),i.setAttribute("uv",new Se(e,2)),i.setAttribute("aAnchor",new Se(t,4)),i}const Fl=`
  uniform float uScroll;
  attribute vec4 aAnchor;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    vUv = uv;
    float baseX = (aAnchor.w - 7.5) * ${Ce.toFixed(1)};
    float wx = mod(baseX - uScroll + ${(zt*.5).toFixed(1)}, ${zt.toFixed(1)}) - ${(zt*.5).toFixed(1)};
    vec3 worldAnchor = vec3(wx, aAnchor.y, aAnchor.z);

    float camDist = distance(worldAnchor, cameraPosition);
    bool nearSide = (worldAnchor.z * cameraPosition.z) > 0.0 && abs(cameraPosition.z) > 3.5;
    float clear = smoothstep(9.0, 17.5, camDist);
    if (nearSide) clear *= smoothstep(7.0, 16.0, abs(wx));
    float endFade = 1.0 - smoothstep(155.0, 188.0, abs(wx));
    vFade = clear * endFade;

    vec4 mvCenter = modelViewMatrix * vec4(worldAnchor, 1.0);
    mvCenter.xy += position.xy * vec2(3.8, 2.2);
    gl_Position = projectionMatrix * mvCenter;
  }
`,Dl=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uLampColor;
  uniform vec3 uLampHalo;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    float vis = uOpacity * vFade;
    if (vis <= 0.004) discard;
    vec2 p = vUv - vec2(0.5);
    float r = length(p);
    float win = smoothstep(0.49, 0.08, r);
    if (win <= 0.002) discard;
    // Silky anamorphic cinema streetlamp glow: razor pinpoint core + horizontal soft streak + warm mist halo!
    float core = exp(-r * r * 110.0);
    float sx = p.x / 0.28;
    float sy = p.y / 0.045;
    float streak = exp(-sx * sx) * exp(-sy * sy) * 0.42;
    float halo = exp(-r * r * 14.0) * 0.24;
    vec3 col = uLampColor * (core * 1.45 + streak) + uLampHalo * halo;
    gl_FragColor = vec4(col * win * vis, 1.0);
  }
`,Ll=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,Bl=`
  precision highp float;

  uniform sampler2D tMirror;
  uniform float uOpacity;
  uniform float uScroll;
  uniform float uReflGain;
  uniform vec3 uRoadBase;
  uniform vec3 uLampColor;
  uniform vec3 uSkyHorizon;
  uniform vec3 uCityHaze;
  uniform vec3 uHead;
  uniform vec4 uHubs;
  uniform float uTrack;

  varying vec3 vWorldPos;
  varying vec4 vClipPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 ndc = vClipPos.xy / max(0.0001, vClipPos.w);
    vec2 screenUv = ndc * 0.5 + 0.5;
    vec2 baseUv = vec2(screenUv.x, 1.0 - screenUv.y);

    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float ax = abs(x);
    float az = abs(z);
    float sx = x + uScroll;

    // Dark luxury rain-slicked obsidian expressway asphalt (subtle micro-texture, never muddy brown!)
    float macroWet = vnoise(vec2(sx * 0.05, z * 0.42));
    float fineGrain = vnoise(vec2(sx * 0.34, z * 5.8)) * 0.62
                    + vnoise(vec2(sx * 1.15, z * 17.0)) * 0.38;
    float rutD = (az - uTrack) / 0.88;
    float wheelTrack = exp(-rutD * rutD);
    float wetness = clamp(0.46 + 0.32 * macroWet + 0.22 * wheelTrack, 0.30, 0.96);

    // 5-tap anisotropic wet-asphalt planar reflection (reflects REAL car, skyline & glowing streetlamps!)
    float wobX = (fineGrain - 0.5) * 0.0020;
    float stretchY = mix(0.0082, 0.0030, wetness);
    vec3 refl = texture2D(tMirror, clamp(baseUv + vec2(wobX, 0.0), 0.002, 0.998)).rgb * 0.36
              + texture2D(tMirror, clamp(baseUv + vec2(wobX, stretchY), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv - vec2(wobX, stretchY), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv + vec2(wobX, stretchY * 2.2), 0.002, 0.998)).rgb * 0.11
              + texture2D(tMirror, clamp(baseUv - vec2(wobX, stretchY * 2.2), 0.002, 0.998)).rgb * 0.11;

    vec3 asphalt = uRoadBase * (0.76 + 0.46 * fineGrain);

    // Tasteful cool-obsidian / warm-lamp highway pools (keeps road richly dark & photographic!)
    float bay = mod(sx + ${(Ce*.5).toFixed(1)}, ${Ce.toFixed(1)}) - ${(Ce*.5).toFixed(1)};
    float lampPoolX = exp(-(bay / 5.4) * (bay / 5.4));
    float lzD = (az - ${(Ke-1.8).toFixed(2)}) / 3.2;
    float lampPoolZ = exp(-lzD * lzD);
    float lampCenterZ = exp(-(az / 6.0) * (az / 6.0));
    asphalt += uLampColor * lampPoolX * (lampPoolZ * 0.068 + lampCenterZ * 0.024) * (0.75 + 0.45 * fineGrain);

    // Crisp authentic multi-lane expressway markings scrolling smoothly at road speed
    float laneD = (az - 2.95) / 0.065;
    float dashPattern = smoothstep(0.16, 0.24, fract(sx / 11.5)) * (1.0 - smoothstep(0.52, 0.60, fract(sx / 11.5)));
    float laneMark = exp(-laneD * laneD) * dashPattern;
    float shoulderD = (az - 6.35) / 0.075;
    float shoulderMark = exp(-shoulderD * shoulderD);
    float roadLight = 0.40 + 0.60 * lampPoolX;
    asphalt += mix(vec3(0.54, 0.58, 0.66), uLampColor, 0.22) * (laneMark * 0.18 + shoulderMark * 0.15) * roadLight;

    // Physical Fresnel reflectance
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(viewDir.y, 0.0, 1.0);
    float fresnel = clamp(0.18 + 0.78 * pow(1.0 - ndv, 2.25), 0.0, 0.95);

    // Symmetrical grounded underbody & 4-wheel contact shadow
    float carSpan = exp(-pow(ax / 4.65, 4.0));
    float azBody = az / 1.52;
    float underShadow = carSpan * exp(-azBody * azBody);
    float tyreDX = min(abs(x - uHubs.x), abs(x - uHubs.y)) / 0.62;
    float tyreDZ = (az - uTrack) / 0.44;
    float tyreShadow = exp(-tyreDX * tyreDX) * exp(-tyreDZ * tyreDZ);
    float shadowMask = clamp(underShadow * 0.80 + tyreShadow * 0.95, 0.0, 0.96);
    float shadow = 1.0 - shadowMask * 0.94;

    float reflMix = fresnel * uReflGain * wetness * mix(1.0, 0.16, shadowMask);
    vec3 col = mix(asphalt, refl, reflMix);
    col *= shadow;

    // Refined dual LED projector headlight road beams (silky directional beams — never snowy chalk!)
    float dxHead = x - uHead.x;
    float hx = (dxHead - 9.0) / 14.5;
    float headMask = smoothstep(-0.15, 1.8, dxHead) * exp(-hx * hx);
    float spread = 0.50 + max(0.0, dxHead) * 0.125;
    float hbL = (z - (uHead.z * 0.88 + max(0.0, dxHead) * 0.025)) / spread;
    float hbR = (z + (uHead.z * 0.88 + max(0.0, dxHead) * 0.025)) / spread;
    float twinBeams = exp(-hbL * hbL) + exp(-hbR * hbR);
    float hc = az / (1.55 + max(0.0, dxHead) * 0.15);
    float headLight = headMask * (twinBeams * 0.15 + exp(-hc * hc) * 0.045);
    col += vec3(0.86, 0.93, 1.0) * headLight * (0.62 + 0.52 * fineGrain) * shadow;

    // Vibrant crimson Saturn-ring taillight wet asphalt trail (-X)
    float dxTail = -(x + 4.35);
    float tx = (dxTail - 3.4) / 7.2;
    float tailMask = smoothstep(-0.25, 1.2, dxTail) * exp(-tx * tx);
    float tw = az / (1.55 + max(0.0, dxTail) * 0.14);
    float te = (az - 1.22) / (0.58 + max(0.0, dxTail) * 0.09);
    float tailLight = tailMask * (exp(-tw * tw) * 0.14 + exp(-te * te) * 0.18);
    col += vec3(1.0, 0.11, 0.06) * tailLight * (0.58 + 0.58 * wetness) * shadow;

    // Seamless coastal mist fade at far viaduct ends
    float fogAmt = smoothstep(78.0, 192.0, ax);
    vec3 fogCol = mix(uSkyHorizon * 0.56, uCityHaze * 0.50, 0.55);
    col = mix(col, fogCol, fogAmt * 0.92);

    float endFade = 1.0 - smoothstep(178.0, 204.0, ax);
    gl_FragColor = vec4(col, uOpacity * endFade);
  }
`;class Il{constructor(e=null){this.group=new Q,this.group.visible=!1,this.opacity=0,this.scroll=0,this.moodIndex=0,this.modelKey=null;const t=Ye[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uScroll:{value:0},uReflGain:{value:t.reflGain},uSkyZenith:{value:new S(t.skyZenith)},uSkyMid:{value:new S(t.skyMid)},uSkyHorizon:{value:new S(t.skyHorizon)},uCityHaze:{value:new S(t.cityHaze)},uWaterDeep:{value:new S(t.waterDeep)},uWaterMid:{value:new S(t.waterMid)},uLampColor:{value:new S(t.lampColor)},uLampHalo:{value:new S(t.lampHalo)},uRailAccent:{value:new S(t.railAccent)},uRoadBase:{value:new S(t.roadBase)},uWinWarm:{value:new S(t.winWarm)},uWinCool:{value:new S(t.winCool)},uWinAccent:{value:new S(t.winAccent)},tMirror:{value:null},uHead:{value:new F(4.6,-.45,1.31)},uHubs:{value:new Je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6}},this.target={reflGain:t.reflGain,skyZenith:new S(t.skyZenith),skyMid:new S(t.skyMid),skyHorizon:new S(t.skyHorizon),cityHaze:new S(t.cityHaze),waterDeep:new S(t.waterDeep),waterMid:new S(t.waterMid),lampColor:new S(t.lampColor),lampHalo:new S(t.lampHalo),railAccent:new S(t.railAccent),roadBase:new S(t.roadBase),winWarm:new S(t.winWarm),winCool:new S(t.winCool),winAccent:new S(t.winAccent),sweepLight:new S(t.sweepLight),sweepIntensity:t.sweepIntensity},this.skyMesh=new Y(new Ra(460,48,32),new te({uniforms:this.uniforms,vertexShader:xl,fragmentShader:Ml,side:Ea,transparent:!0,depthWrite:!1})),this.skyMesh.renderOrder=-3,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh),this.bayWaterMesh=new Y(new Ee(920,920).rotateX(-Math.PI/2).translate(0,st,0),new te({uniforms:this.uniforms,vertexShader:kl,fragmentShader:Sl,transparent:!0,depthWrite:!0})),this.bayWaterMesh.renderOrder=-2,this.bayWaterMesh.frustumCulled=!1,this.group.add(this.bayWaterMesh),this.skylineMesh=new Y(Al(),new te({uniforms:this.uniforms,vertexShader:Cl,fragmentShader:Tl,transparent:!0,depthWrite:!0})),this.skylineMesh.renderOrder=-1,this.skylineMesh.frustumCulled=!1,this.group.add(this.skylineMesh),this.bridgeMesh=new Y(_l(),new te({uniforms:this.uniforms,vertexShader:Rl,fragmentShader:El,transparent:!0,depthWrite:!0})),this.bridgeMesh.renderOrder=0,this.bridgeMesh.frustumCulled=!1,this.group.add(this.bridgeMesh),this.roadMesh=new Y(new Ee(Jt,Ke*2.02).rotateX(-Math.PI/2).translate(0,he,0),new te({uniforms:this.uniforms,vertexShader:Ll,fragmentShader:Bl,transparent:!0,depthWrite:!1})),this.roadMesh.renderOrder=1,this.roadMesh.frustumCulled=!1,this.group.add(this.roadMesh),this.lampHaloMesh=new Y(zl(),new te({uniforms:this.uniforms,vertexShader:Fl,fragmentShader:Dl,transparent:!0,depthWrite:!1,blending:Ae,side:$})),this.lampHaloMesh.renderOrder=3,this.lampHaloMesh.frustumCulled=!1,this.group.add(this.lampHaloMesh),this.sweepLight=e||new Gt(t.sweepLight,0,34,1.25),e||(this.sweepLight.position.set(0,he+6.8,2),this.group.add(this.sweepLight)),this.mirrorTarget=new Qe(768,512,{minFilter:Te,magFilter:Te,depthBuffer:!0,type:Ze}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Ht(45,1,.2,520),this._camDir=new F,this._camTgt=new F,this.setModel("su7")}setModel(e){const t=Ve[e]?e:"su7";if(this.modelKey===t)return;this.modelKey=t;const a=Ve[t];this.uniforms.uHead.value.set(a.headX,a.headY,a.headZ),this.uniforms.uHubs.value.set(a.frontX,a.rearX,a.y,a.radius),this.uniforms.uTrack.value=a.track}setTheme(){}setSize(e,t,a){const s=Math.min(a,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*s))),o=Math.max(384,Math.min(1280,Math.floor(t*s)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return Ye[this.moodIndex]}setMood(e,t=!1){const a=(e%Ye.length+Ye.length)%Ye.length;this.moodIndex=a;const s=Ye[a];if(this.target.reflGain=s.reflGain,this.target.skyZenith.set(s.skyZenith),this.target.skyMid.set(s.skyMid),this.target.skyHorizon.set(s.skyHorizon),this.target.cityHaze.set(s.cityHaze),this.target.waterDeep.set(s.waterDeep),this.target.waterMid.set(s.waterMid),this.target.lampColor.set(s.lampColor),this.target.lampHalo.set(s.lampHalo),this.target.railAccent.set(s.railAccent),this.target.roadBase.set(s.roadBase),this.target.winWarm.set(s.winWarm),this.target.winCool.set(s.winCool),this.target.winAccent.set(s.winAccent),this.target.sweepLight.set(s.sweepLight),this.target.sweepIntensity=s.sweepIntensity,t){const i=this.uniforms;i.uReflGain.value=s.reflGain,i.uSkyZenith.value.copy(this.target.skyZenith),i.uSkyMid.value.copy(this.target.skyMid),i.uSkyHorizon.value.copy(this.target.skyHorizon),i.uCityHaze.value.copy(this.target.cityHaze),i.uWaterDeep.value.copy(this.target.waterDeep),i.uWaterMid.value.copy(this.target.waterMid),i.uLampColor.value.copy(this.target.lampColor),i.uLampHalo.value.copy(this.target.lampHalo),i.uRailAccent.value.copy(this.target.railAccent),i.uRoadBase.value.copy(this.target.roadBase),i.uWinWarm.value.copy(this.target.winWarm),i.uWinCool.value.copy(this.target.winCool),i.uWinAccent.value.copy(this.target.winAccent),this.sweepLight.color.copy(this.target.sweepLight)}return s}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,a,s=!0){const i=a?1:0,o=a?3.4:5.8;this.opacity+=(i-this.opacity)*Math.min(1,e*o),Math.abs(this.opacity-i)<.003&&(this.opacity=i);const r=this.opacity>.004;if(this.group.visible=r,!r)return;s&&(this.scroll=(this.scroll+e*vl)%1e5);const l=this.uniforms,c=Math.min(1,e*3);l.uReflGain.value=G.lerp(l.uReflGain.value,this.target.reflGain,c),l.uSkyZenith.value.lerp(this.target.skyZenith,c),l.uSkyMid.value.lerp(this.target.skyMid,c),l.uSkyHorizon.value.lerp(this.target.skyHorizon,c),l.uCityHaze.value.lerp(this.target.cityHaze,c),l.uWaterDeep.value.lerp(this.target.waterDeep,c),l.uWaterMid.value.lerp(this.target.waterMid,c),l.uLampColor.value.lerp(this.target.lampColor,c),l.uLampHalo.value.lerp(this.target.lampHalo,c),l.uRailAccent.value.lerp(this.target.railAccent,c),l.uRoadBase.value.lerp(this.target.roadBase,c),l.uWinWarm.value.lerp(this.target.winWarm,c),l.uWinCool.value.lerp(this.target.winCool,c),l.uWinAccent.value.lerp(this.target.winAccent,c),l.uTime.value=t,l.uScroll.value=this.scroll,l.uOpacity.value=this.opacity;const h=Ce*.5-this.scroll%Ce,d=.5+.5*Math.exp(-((h/7.5)**2));this.sweepLight.color.lerp(this.target.sweepLight,c),this.sweepLight.position.set(h,he+6.8,2.2),this.sweepLight.intensity=this.target.sweepIntensity*d*this.opacity}renderReflection(e,t,a,s=[]){if(!this.group.visible||this.opacity<=.004||a.position.y<=he+.04)return;const i=this.mirrorCamera;if(i.fov=a.fov,i.aspect=a.aspect,i.near=a.near,i.far=520,i.zoom=a.zoom,a.getWorldDirection(this._camDir),this._camTgt.copy(a.position).addScaledVector(this._camDir,10),i.position.set(a.position.x,2*he-a.position.y,a.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*he-this._camTgt.y,this._camTgt.z),a.view&&a.view.enabled){const h=a.view;i.setViewOffset(h.fullWidth,h.fullHeight,h.offsetX,-h.offsetY,h.width,h.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.roadMesh.visible,r=this.bayWaterMesh.visible,l=s.map(h=>h?h.visible:!1),c=e.getRenderTarget();try{this.roadMesh.visible=!1,this.bayWaterMesh.visible=!1;for(const h of s)h&&(h.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(c),this.roadMesh.visible=o,this.bayWaterMesh.visible=r,s.forEach((h,d)=>{h&&(h.visible=l[d])})}}dispose(){this.skyMesh.geometry.dispose(),this.skyMesh.material.dispose(),this.bayWaterMesh.geometry.dispose(),this.bayWaterMesh.material.dispose(),this.skylineMesh.geometry.dispose(),this.skylineMesh.material.dispose(),this.bridgeMesh.geometry.dispose(),this.bridgeMesh.material.dispose(),this.roadMesh.geometry.dispose(),this.roadMesh.material.dispose(),this.lampHaloMesh.geometry.dispose(),this.lampHaloMesh.material.dispose(),this.mirrorTarget.dispose()}}const _e=-1.78,kt=.52,St=6.9,xa=5.45,Ol=1.15,Fe=[{id:"dawn",name:"晨曦",hours:[5,10],core:"#fff1f6",glow:"#a7c8ff",horizon:"#58345c",accent:"#ff9ec4",waterTint:"#171022",rimLight:"#ebd8ff"},{id:"gallery",name:"银昼",hours:[10,17],core:"#fafbff",glow:"#b9cde8",horizon:"#273142",accent:"#e5dcd0",waterTint:"#0c1018",rimLight:"#eef3ff"},{id:"dusk",name:"暮色",hours:[17,20],core:"#ffe4c4",glow:"#ff9650",horizon:"#4e2018",accent:"#ff6438",waterTint:"#160d0e",rimLight:"#ffd2a6"},{id:"midnight",name:"星渊",hours:[20,5],core:"#dceeff",glow:"#5390ff",horizon:"#102247",accent:"#76b4ff",waterTint:"#070d1c",rimLight:"#a9ceff"}];function sa(n=new Date){const e=n.getHours();return e>=5&&e<10?0:e>=10&&e<17?1:e>=17&&e<20?2:3}const Gl=`
  varying vec2 vLocal;
  varying vec3 vWorldPos;
  void main() {
    vLocal = position.xy;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Hl=`
  uniform float uOpacity;
  uniform float uTime;
  uniform float uSecPhase;
  uniform float uRadius;
  uniform vec3 uCoreColor;
  uniform vec3 uGlowColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uAccentColor;

  varying vec2 vLocal;
  varying vec3 vWorldPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    // Slice cleanly at the obsidian water surface so the monument rises straight out of the water
    float waterCut = smoothstep(${(_e-.015).toFixed(3)}, ${(_e+.035).toFixed(3)}, vWorldPos.y);
    if (waterCut <= 0.002) discard;

    float r = length(vLocal);
    float d = r - uRadius;

    // 1. Primary sculptural recessed LED light tube (sharp luminous core + inner bevel falloff)
    float tubeCore = exp(-pow(d / 0.072, 2.0));
    float tubeSoft = exp(-pow(d / 0.34, 2.0));
    float outerMist = exp(-pow(max(0.0, d) / 1.45, 2.0)) * smoothstep(-0.25, 0.05, d);

    // 2. Velvety Skyspace inner glow (strongest near inner rim & lower horizon, transparent at zenith)
    float inside = 1.0 - smoothstep(-0.08, 0.06, d);
    float innerEdge = exp(-pow(max(0.0, -d) / 1.25, 2.0)) * inside;
    float lowHorizon = smoothstep(3.8, -3.2, vLocal.y) * inside;

    // 3. Ultra-subtle 60 architectural minute micro-ticks + 12 hour hairlines inside the light cove
    float angle = atan(vLocal.x, vLocal.y); // 0 at 12 o'clock, clockwise
    if (angle < 0.0) angle += 6.283185307;
    float tick60 = pow(0.5 + 0.5 * cos(angle * 60.0), 32.0);
    float tick12 = pow(0.5 + 0.5 * cos(angle * 12.0), 42.0);
    float tickBand = smoothstep(-0.32, -0.22, d) * (1.0 - smoothstep(-0.14, -0.07, d));
    float tick12Band = smoothstep(-0.46, -0.34, d) * (1.0 - smoothstep(-0.13, -0.06, d));
    float ticks = (tick60 * tickBand * 0.22 + tick12 * tick12Band * 0.42);

    // 4. Slow luminous second-hand orbit shimmer riding softly along the ring perimeter
    float secAngle = uSecPhase * 6.283185307;
    float dAng = abs(atan(sin(angle - secAngle), cos(angle - secAngle)));
    float secSpark = exp(-pow(dAng / 0.14, 2.0)) * exp(-pow(d / 0.14, 2.0));

    // Gentle living breathing modulation
    float breath = 0.94 + 0.06 * sin(uTime * 0.85);

    vec3 col = vec3(0.0);
    col += uHorizonColor * (lowHorizon * 0.28 + innerEdge * 0.22);
    col += uGlowColor * (tubeSoft * 0.56 + outerMist * 0.20 + innerEdge * 0.18);
    col += uCoreColor * (tubeCore * 1.18 + ticks);
    col += mix(uCoreColor, uAccentColor, 0.45) * secSpark * 0.72;

    // Subtle waterline caustic kiss right where the ring meets the black water
    float waterKiss = exp(-pow((vWorldPos.y - ${_e.toFixed(2)}) / 0.22, 2.0)) * exp(-pow(d / 0.95, 2.0));
    col += mix(uGlowColor, uCoreColor, 0.5) * waterKiss * 0.48;

    float radialMask = 1.0 - smoothstep(uRadius + 2.5, uRadius + 4.4, r);
    gl_FragColor = vec4(col * breath * waterCut * radialMask * uOpacity, 1.0);
  }
`,Wl=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Nl=`
  uniform float uOpacity;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  uniform vec3 uAccentColor;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    if (uOpacity <= 0.004) discard;
    float waterCut = smoothstep(${(_e-.05).toFixed(3)}, ${(_e+.12).toFixed(3)}, vWorldPos.y);
    if (waterCut <= 0.002) discard;
    vec2 p = (vUv - vec2(0.5, 0.14)) * vec2(1.9, 2.2);
    float radial = exp(-dot(p, p) * 1.65);
    float band = exp(-pow((vUv.y - 0.10) / 0.18, 2.0)) * exp(-pow((vUv.x - 0.5) / 0.38, 2.0));
    vec3 col = uHorizonColor * radial * 0.42 + mix(uGlowColor, uAccentColor, 0.35) * band * 0.16;
    gl_FragColor = vec4(col * waterCut * uOpacity, 1.0);
  }
`,Vl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,Ul=`
  uniform sampler2D tMirror;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uBeat; // 0..1 repeating every 1.0s synchronized to real clock heartbeat
  uniform vec3 uWaterTint;
  uniform vec3 uGlowColor;
  uniform vec3 uCoreColor;
  uniform vec3 uAccentColor;
  uniform vec3 uHead;
  uniform vec4 uHubs;
  uniform float uTrack;
  uniform vec3 uPortalOrigin;
  uniform vec2 uPortalRightXZ;
  uniform float uPortalRadius;

  varying vec3 vWorldPos;
  varying vec4 vClipPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 ndc = vClipPos.xy / max(0.0001, vClipPos.w);
    vec2 screenUv = ndc * 0.5 + 0.5;

    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float az = abs(z);
    float radialDist = length(vec2(x * 0.65, z * 0.72));
    float poolFade = exp(-pow(radialDist / 26.0, 2.0));
    if (poolFade <= 0.003) discard;

    // 1. Silky 1Hz Heartbeat Concentric Ripple radiating outward from beneath the car
    float carR = length(vec2(x * 0.78, z * 1.08));
    // Two overlapping outward rings so each 1s pulse travels smoothly across the whole water mirror
    float r1 = 2.6 + uBeat * 14.5;
    float r2 = 2.6 + fract(uBeat + 0.5) * 14.5;
    float env1 = exp(-pow((carR - r1) / 0.52, 2.0)) * (1.0 - smoothstep(0.65, 1.0, uBeat));
    float env2 = exp(-pow((carR - r2) / 0.68, 2.0)) * (1.0 - smoothstep(0.55, 1.0, fract(uBeat + 0.5)));
    float wave1 = sin((carR - r1) * 11.5) * env1;
    float wave2 = sin((carR - r2) * 8.5) * env2 * 0.55;

    // Ultra-calm ambient micro-water breeze ripples
    float breezeX = sin(x * 2.8 + uTime * 1.05) * cos(z * 3.4 - uTime * 0.75);
    float breezeZ = cos(x * 4.1 - uTime * 0.85) * sin(z * 2.9 + uTime * 0.95);

    vec2 dir = normalize(vec2(x, z) + vec2(0.0001));
    vec2 rippleUv = dir * (wave1 * 0.0038 + wave2 * 0.0024) + vec2(breezeX * 0.0011, breezeZ * 0.0018);

    // Keep ripples ultra-calm directly under the car silhouette so the car reflection stays razor-clean,
    // and gently bloom ripple amplitude slightly further out across the dark obsidian water!
    float rippleMask = smoothstep(1.2, 4.6, carR);
    vec2 sampleUv = clamp(vec2(screenUv.x, 1.0 - screenUv.y) + rippleUv * (0.28 + 0.72 * rippleMask), 0.002, 0.998);

    // Slight vertical micro-blur for realistic glossy wet-stone / calm-pool shimmer
    vec3 refl = texture2D(tMirror, sampleUv).rgb * 0.64
              + texture2D(tMirror, clamp(sampleUv + vec2(0.0, 0.0022), 0.002, 0.998)).rgb * 0.18
              + texture2D(tMirror, clamp(sampleUv - vec2(0.0, 0.0022), 0.002, 0.998)).rgb * 0.18;

    // 2. Physical Fresnel reflectance (grazing angle = rich mirror, steeper = deep obsidian water)
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(viewDir.y, 0.0, 1.0);
    float fresnel = 0.34 + 0.62 * pow(1.0 - ndv, 2.8);

    // 3. Grounded Tire & Chassis Contact Shadow (anchors all 4 wheels cleanly onto the water!)
    float chassisAO = 1.0 - 0.86 * exp(-pow(x / 4.15, 2.0) - pow(az / 1.72, 2.0));
    float tyreDX = min(abs(x - uHubs.x), abs(x - uHubs.y));
    float tyreAO = 1.0 - 0.94 * exp(-pow(tyreDX / 0.68, 2.0) - pow((az - uTrack) / 0.44, 2.0));
    float contactAO = chassisAO * tyreAO;

    // 4. Subtle ripple crest specular catchlight from the giant glowing portal behind
    float crestSpec = max(0.0, wave1) * 0.14 + max(0.0, wave2) * 0.075;
    vec3 rippleLight = mix(uGlowColor, uCoreColor, 0.50) * crestSpec * smoothstep(2.4, 5.8, carR) * poolFade;

    // 5. Delicate headlight water-skim ahead (+X) & soft taillight water-kiss behind (-X)
    float dxHead = x - uHead.x;
    float headPool = smoothstep(-0.2, 1.2, dxHead) * exp(-pow((dxHead - 3.8) / 7.5, 2.0))
                   * exp(-pow((az - uHead.z * 0.92) / (0.55 + max(0.0, dxHead) * 0.11), 2.0));
    float dxTail = -(x + 4.35);
    float tailPool = smoothstep(-0.3, 1.0, dxTail) * exp(-pow((dxTail - 2.2) / 4.8, 2.0))
                   * exp(-pow(az / (1.5 + max(0.0, dxTail) * 0.12), 2.0));

    // 6. Subtle luminous water-line ripple where the portal ring pierces the surface
    vec2 toPortal = vWorldPos.xz - uPortalOrigin.xz;
    float alongPortal = dot(toPortal, uPortalRightXZ);
    float perpPortal = length(toPortal - uPortalRightXZ * alongPortal);
    float entryLeft = exp(-pow((alongPortal + uPortalRadius * 0.84) / 0.9, 2.0));
    float entryRight = exp(-pow((alongPortal - uPortalRadius * 0.84) / 0.9, 2.0));
    float entryGlow = (entryLeft + entryRight) * exp(-pow(perpPortal / 0.72, 2.0));

    // Composite deep obsidian water base + crisp mirror reflection + subtle ripple catchlights
    vec3 waterCol = uWaterTint * 0.28 * poolFade;
    waterCol += refl * fresnel * 0.94 * (0.28 + 0.72 * contactAO);
    waterCol += rippleLight;
    waterCol += mix(vec3(0.86, 0.93, 1.0), uCoreColor, 0.35) * headPool * 0.16 * contactAO;
    waterCol += vec3(1.0, 0.14, 0.08) * tailPool * 0.14 * contactAO;
    waterCol += mix(uGlowColor, uCoreColor, 0.45) * entryGlow * 0.28;

    // Fade outer edge smoothly into deep dark void so the water horizon looks infinite
    float alpha = clamp(poolFade * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(waterCol * poolFade, alpha);
  }
`;class ql{constructor(e=null){this.group=new Q,this.group.visible=!1,this.opacity=0,this.moodIndex=sa(),this.manualMood=!1;const t=Math.sin(kt),a=Math.cos(kt);this.portalOrigin=new F(-t*St,Ol,-a*St),this.portalRightXZ=new Z(a,-t);const s=Fe[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uSecPhase:{value:0},uBeat:{value:0},uRadius:{value:xa},uCoreColor:{value:new S(s.core)},uGlowColor:{value:new S(s.glow)},uHorizonColor:{value:new S(s.horizon)},uAccentColor:{value:new S(s.accent)},uWaterTint:{value:new S(s.waterTint)},tMirror:{value:null},uHead:{value:new F(4.6,-.45,1.31)},uHubs:{value:new Je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6},uPortalOrigin:{value:this.portalOrigin.clone()},uPortalRightXZ:{value:this.portalRightXZ.clone()},uPortalRadius:{value:xa}},this.targetColors={core:new S(s.core),glow:new S(s.glow),horizon:new S(s.horizon),accent:new S(s.accent),waterTint:new S(s.waterTint),rimLight:new S(s.rimLight)};const i=(xa+4.8)*2;this.haloMesh=new Y(new Ee(i,i),new te({uniforms:this.uniforms,vertexShader:Gl,fragmentShader:Hl,transparent:!0,depthWrite:!1,side:$,blending:Ae})),this.haloMesh.position.copy(this.portalOrigin),this.haloMesh.rotation.y=kt,this.haloMesh.renderOrder=1,this.group.add(this.haloMesh);const o=new ja(xa+.14,.085,20,128),r=o.attributes.position,l=new F,c=new He().makeRotationY(kt);for(let d=0;d<r.count;d++)l.fromBufferAttribute(r,d).applyMatrix4(c).add(this.portalOrigin),l.y<_e&&r.setY(d,_e-this.portalOrigin.y);r.needsUpdate=!0,this.bezelMat=new j({color:new S("#13161e"),metalness:.82,roughness:.28,transparent:!0,opacity:0}),this.bezelMesh=new Y(o,this.bezelMat),this.bezelMesh.position.copy(this.portalOrigin),this.bezelMesh.rotation.y=kt,this.bezelMesh.renderOrder=1,this.group.add(this.bezelMesh),this.mistMesh=new Y(new Ee(52,24),new te({uniforms:this.uniforms,vertexShader:Wl,fragmentShader:Nl,transparent:!0,depthWrite:!1,side:$,blending:Ae})),this.mistMesh.position.set(-t*(St+4.8),_e+9.2,-a*(St+4.8)),this.mistMesh.rotation.y=kt,this.mistMesh.renderOrder=0,this.group.add(this.mistMesh);const h=new Ee(96,96).rotateX(-Math.PI/2).translate(0,_e,0);this.waterMesh=new Y(h,new te({uniforms:this.uniforms,vertexShader:Vl,fragmentShader:Ul,transparent:!0,depthWrite:!1})),this.waterMesh.frustumCulled=!1,this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.portalLightPos=new F(-t*(St-1.6),2.35,-a*(St-1.6)),this.portalLight=e||new Gt(s.rimLight,0,28,1.35),e||(this.portalLight.position.copy(this.portalLightPos),this.group.add(this.portalLight)),this.mirrorTarget=new Qe(768,512,{minFilter:Te,magFilter:Te,depthBuffer:!0,type:Ze}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Ht(45,1,.1,180),this._camDir=new F,this._camTgt=new F,this.setModel("su7")}setModel(e){const t=Ve[e]||Ve.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track}setSize(e,t,a){const s=Math.min(a,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*s))),o=Math.max(384,Math.min(1280,Math.floor(t*s)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return Fe[this.moodIndex]}setMood(e,t=!1){const a=(e%Fe.length+Fe.length)%Fe.length;this.moodIndex=a,this.manualMood=!0;const s=Fe[a];return this.targetColors.core.set(s.core),this.targetColors.glow.set(s.glow),this.targetColors.horizon.set(s.horizon),this.targetColors.accent.set(s.accent),this.targetColors.waterTint.set(s.waterTint),this.targetColors.rimLight.set(s.rimLight),t&&(this.uniforms.uCoreColor.value.copy(this.targetColors.core),this.uniforms.uGlowColor.value.copy(this.targetColors.glow),this.uniforms.uHorizonColor.value.copy(this.targetColors.horizon),this.uniforms.uAccentColor.value.copy(this.targetColors.accent),this.uniforms.uWaterTint.value.copy(this.targetColors.waterTint),this.portalLight.color.copy(this.targetColors.rimLight)),s}cycleMood(){return this.setMood(this.moodIndex+1,!1)}syncAutoMood(){if(this.manualMood)return;const e=sa();if(e!==this.moodIndex){this.moodIndex=e;const t=Fe[e];this.targetColors.core.set(t.core),this.targetColors.glow.set(t.glow),this.targetColors.horizon.set(t.horizon),this.targetColors.accent.set(t.accent),this.targetColors.waterTint.set(t.waterTint),this.targetColors.rimLight.set(t.rimLight)}}update(e,t,a){const s=a?1:0,i=a?3.2:5.5;this.opacity+=(s-this.opacity)*Math.min(1,e*i),Math.abs(this.opacity-s)<.003&&(this.opacity=s);const o=this.opacity>.004;if(this.group.visible=o,!o){this.portalLight.intensity=0;return}this.syncAutoMood();const r=Math.min(1,e*2.6);this.uniforms.uCoreColor.value.lerp(this.targetColors.core,r),this.uniforms.uGlowColor.value.lerp(this.targetColors.glow,r),this.uniforms.uHorizonColor.value.lerp(this.targetColors.horizon,r),this.uniforms.uAccentColor.value.lerp(this.targetColors.accent,r),this.uniforms.uWaterTint.value.lerp(this.targetColors.waterTint,r),this.portalLight.color.lerp(this.targetColors.rimLight,r);const l=new Date,c=l.getMilliseconds(),h=(l.getSeconds()+c/1e3)/60;this.uniforms.uSecPhase.value=h,this.uniforms.uBeat.value=c/1e3,this.uniforms.uTime.value=t,this.uniforms.uOpacity.value=this.opacity,this.bezelMat.opacity=this.opacity*.92,this.portalLight.position.copy(this.portalLightPos),this.portalLight.intensity=15*this.opacity}renderReflection(e,t,a,s=[]){if(!this.group.visible||this.opacity<=.004||a.position.y<=_e+.04)return;const i=this.mirrorCamera;if(i.fov=a.fov,i.aspect=a.aspect,i.near=a.near,i.far=a.far,i.zoom=a.zoom,a.getWorldDirection(this._camDir),this._camTgt.copy(a.position).addScaledVector(this._camDir,10),i.position.set(a.position.x,2*_e-a.position.y,a.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*_e-this._camTgt.y,this._camTgt.z),a.view&&a.view.enabled){const c=a.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=s.map(c=>c?c.visible:!1),l=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of s)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(l),this.waterMesh.visible=o,s.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.haloMesh.geometry.dispose(),this.haloMesh.material.dispose(),this.bezelMesh.geometry.dispose(),this.bezelMat.dispose(),this.mistMesh.geometry.dispose(),this.mistMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}const Ma=-1.78,je=[{id:"alpenglow",name:"日照金山",skyZenith:"#0a162c",skyMid:"#263b62",skyHorizon:"#e5864c",sunColor:"#ffe0a0",sunDir:new F(-.62,.145,-.771).normalize(),cloudLit:"#ffb577",cloudDark:"#2a3048",rockDark:"#121722",rockSun:"#5c3c31",snowLit:"#ffd296",snowShade:"#3b5884",fogColor:"#543c44",waterBase:"#0b101b",aurora:0,starAlpha:.25,rimLight:"#ffbe82",rimIntensity:18},{id:"aurora",name:"冰岛极光",skyZenith:"#030a18",skyMid:"#0b1f36",skyHorizon:"#1c4058",sunColor:"#9ce6ff",sunDir:new F(-.42,.2,-.885).normalize(),cloudLit:"#367584",cloudDark:"#0b1626",rockDark:"#0a1019",rockSun:"#182b3a",snowLit:"#8fe6d8",snowShade:"#1a314c",fogColor:"#112736",waterBase:"#050b14",aurora:1,starAlpha:.88,rimLight:"#7ce8cf",rimIntensity:15},{id:"morning",name:"晨雾雪岭",skyZenith:"#1a3154",skyMid:"#5f7ba0",skyHorizon:"#f2c8b2",sunColor:"#fff2da",sunDir:new F(-.32,.17,-.932).normalize(),cloudLit:"#ffe4d2",cloudDark:"#697e9c",rockDark:"#1a2232",rockSun:"#5c6678",snowLit:"#fff2e6",snowShade:"#5d7aa4",fogColor:"#8d8e9e",waterBase:"#152030",aurora:0,starAlpha:.05,rimLight:"#ffe3cc",rimIntensity:16.5}],Xl=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Kl=`
  precision highp float;

  uniform float uOpacity;
  uniform float uTime;
  uniform float uAurora;
  uniform float uStarAlpha;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudDark;
  uniform vec3 uRockDark;
  uniform vec3 uRockSun;
  uniform vec3 uSnowLit;
  uniform vec3 uSnowShade;
  uniform vec3 uFogColor;

  varying vec3 vWorldPos;

  const float GROUND_Y = -1.78;
  const mat2 ROT2 = mat2(0.80, -0.60, 0.60, 0.80);

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Smooth value noise with quintic interpolation (zero grid crease artifacts!)
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbmClouds(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = ROT2 * p * 2.04 + vec2(11.3, 7.7);
      a *= 0.50;
    }
    return v;
  }

  // Geological ridged-multifractal alpine terrain heightfield (3 smooth octaves -> ZERO spikes, ZERO slicing, 60fps!)
  float alpineShape(vec2 xz) {
    float r = length(xz);
    float shore = smoothstep(46.0, 96.0, r) * (1.0 - smoothstep(162.0, 192.0, r));
    if (shore <= 0.0001) return 0.0;

    // Frame twin iconic snow massifs flanking left & right of the hero camera view,
    // with a graceful sunlit glacial saddle pass in the center so the clock sits cleanly in open sky!
    float ang = atan(xz.y, xz.x);
    float heroAz = -2.094;
    float dHero = atan(sin(ang - heroAz), cos(ang - heroAz));

    float leftMassif  = exp(-pow((dHero - 0.42) / 0.29, 2.0)) * 1.12;
    float rightMassif = exp(-pow((dHero + 0.45) / 0.31, 2.0)) * 1.04;
    float farWings    = exp(-pow((abs(dHero) - 1.06) / 0.46, 2.0)) * 0.74;
    float centerPass  = exp(-pow(dHero / 0.28, 2.0)) * 0.54;
    float basinScale  = (0.50 + leftMassif + rightMassif + farWings - centerPass * 0.46) * shore;

    // 3 smooth erosion-ridged octaves (broad realistic alpine shoulders, zero spiky needles!)
    vec2 q = xz * 0.0132 + vec2(3.7, -2.4);
    float h = 0.0;
    float amp = 1.0;
    float weight = 1.0;
    for (int i = 0; i < 3; i++) {
      float raw = abs(vnoise(q) * 2.0 - 1.0);
      // Soft-rounded ridge crest prevents artificial razor-thin shark-fin needles
      float n = 1.0 - sqrt(raw * raw + 0.018);
      n = n * n * weight;
      weight = clamp(n * 1.35, 0.28, 1.0);
      h += n * amp;
      q = ROT2 * q * 2.02 + vec2(17.1, 9.4);
      amp *= 0.46;
    }

    float rangeTier = 1.0 + 0.28 * smoothstep(82.0, 148.0, r);
    return max(0.0, h - 0.12) * 14.8 * basinScale * rangeTier;
  }

  // High-frequency geological crag & snow-gully detail evaluated ONLY at the hit point (infinite Retina sharpness!)
  float alpineDetail(vec2 xz) {
    float base = alpineShape(xz);
    float r = length(xz);
    float shore = smoothstep(46.0, 92.0, r);
    if (shore <= 0.001) return base;
    vec2 q = xz * 0.13 + vec2(-5.2, 8.3);
    float d = 0.0;
    float a = 0.72;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(vnoise(q) * 2.0 - 1.0);
      d += n * n * a;
      q = ROT2 * q * 2.15 + vec2(7.3, 13.9);
      a *= 0.46;
    }
    return base + (d - 0.45) * 1.15 * shore * smoothstep(0.3, 4.5, base);
  }

  vec3 renderSky(vec3 dir, vec3 sunL) {
    float elev = clamp(dir.y, 0.0, 1.0);
    float sunDot = max(0.0, dot(dir, sunL));

    // Physical Rayleigh + Mie sky dome
    vec3 sky = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.25, elev));
    sky = mix(sky, uSkyZenith, smoothstep(0.18, 0.72, elev));

    float horizGlow = exp(-elev * 7.0) * (0.45 + 0.55 * pow(sunDot, 2.2));
    sky += uSkyHorizon * horizGlow * 0.38;

    // Warm sunset / dawn Mie scattering & solar disc
    float mieWide = pow(sunDot, 5.5) * 0.30;
    float mieTight = pow(sunDot, 44.0) * 0.68;
    float sunDisc = smoothstep(0.9992, 0.9998, sunDot) * (1.0 - uAurora * 0.85);
    sky += uSunColor * (mieWide + mieTight) * (1.0 - uAurora * 0.65);
    sky += uSunColor * sunDisc * 2.2;

    // Crisp alpine twilight stars in upper sky
    if (uStarAlpha > 0.01 && elev > 0.07) {
      vec2 starGrid = dir.xz / (dir.y + 0.28) * 76.0;
      vec2 cell = floor(starGrid);
      vec2 sub = fract(starGrid) - 0.5;
      float r = hash21(cell);
      if (r > 0.974) {
        vec2 jit = vec2(hash21(cell + 7.1), hash21(cell + 19.3)) - 0.5;
        float d = length(sub - jit * 0.55);
        float tw = 0.65 + 0.35 * sin(uTime * (2.0 + r * 3.8) + r * 80.0);
        float star = smoothstep(0.10, 0.0, d) * smoothstep(0.07, 0.32, elev) * tw;
        sky += mix(vec3(0.84, 0.91, 1.0), vec3(1.0, 0.92, 0.78), fract(r * 31.0)) * star * uStarAlpha * 0.92;
      }
    }

    // Living Icelandic Boreal Aurora Curtains (in 冰岛极光 mood)
    if (uAurora > 0.01 && elev > 0.05) {
      vec2 aUv = dir.xz / (elev + 0.24);
      float w1 = sin(aUv.x * 1.45 + uTime * 0.14 + fbmClouds(aUv * 0.55 + vec2(uTime * 0.04, 0.0)) * 3.2);
      float c1 = exp(-w1 * w1 * 5.2) * smoothstep(0.06, 0.22, elev) * (1.0 - smoothstep(0.46, 0.78, elev));
      float rays = 0.52 + 0.48 * vnoise(vec2(aUv.x * 12.0 + uTime * 0.24, elev * 4.5 - uTime * 0.12));

      float w2 = cos(aUv.x * 1.12 - aUv.y * 0.40 - uTime * 0.11 + fbmClouds(aUv * 0.72 - vec2(0.0, uTime * 0.03)) * 2.7);
      float c2 = exp(-w2 * w2 * 6.8) * smoothstep(0.10, 0.28, elev) * (1.0 - smoothstep(0.52, 0.82, elev));

      vec3 aur1 = mix(vec3(0.14, 0.94, 0.68), vec3(0.48, 0.26, 0.92), smoothstep(0.18, 0.58, elev));
      vec3 aur2 = mix(vec3(0.16, 0.74, 0.96), vec3(0.52, 0.28, 0.94), smoothstep(0.20, 0.62, elev));
      sky += (aur1 * c1 * rays * 0.64 + aur2 * c2 * 0.34) * uAurora;
    }

    // Layered Drifting Volumetric Sunset & Alpine Clouds
    if (elev > 0.015) {
      vec2 cUv = dir.xz / (elev + 0.16) * 0.82;
      vec2 drift = vec2(uTime * 0.014, -uTime * 0.007);
      float n1 = fbmClouds(cUv * 1.22 + drift);
      float n2 = fbmClouds(cUv * 2.50 - drift * 0.6 + vec2(3.2, 8.1));
      float raw = n1 * 0.72 + n2 * 0.28;
      float cover = smoothstep(0.47, 0.77, raw);
      float mask = cover * smoothstep(0.015, 0.14, elev) * (1.0 - smoothstep(0.58, 0.92, elev));

      vec2 sStep = normalize(sunL.xz + vec2(0.0001)) * 0.14;
      float nSun = fbmClouds((cUv + sStep) * 1.22 + drift);
      float edgeLit = clamp((raw - nSun) * 2.7 + 0.44, 0.0, 1.0);
      float fwd = pow(sunDot, 3.0);
      vec3 cCol = mix(uCloudDark, uCloudLit, clamp(edgeLit * 0.64 + fwd * 0.66, 0.0, 1.0));
      cCol += uSunColor * fwd * (1.0 - cover * 0.55) * 0.34 * (1.0 - uAurora * 0.68);
      sky = mix(sky, cCol, mask * (0.76 - uAurora * 0.32));
    }

    return sky;
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPos - ro);
    vec3 sunL = normalize(uSunDir);

    // Handle mirrored reflection pass smoothly (when mirrorCamera is below GROUND_Y looking downward!)
    bool isReflectedCam = ro.y < GROUND_Y;
    vec3 evalRo = isReflectedCam ? vec3(ro.x, 2.0 * GROUND_Y - ro.y, ro.z) : ro;
    vec3 evalRd = isReflectedCam ? vec3(rd.x, -rd.y, rd.z) : rd;

    vec3 col = renderSky(evalRd, sunL);

    // Fast 60fps Per-Pixel 3D Heightfield Raymarch with bounding-ceiling early-out!
    if (evalRd.y > -0.02 && evalRd.y < 0.29) {
      float t = 44.0;
      float tMax = 190.0;
      float prevT = t;
      bool hit = false;

      for (int i = 0; i < 38; i++) {
        vec3 p = evalRo + evalRd * t;
        // Immediate exit once ray climbs cleanly above maximum mountain ceiling (~32m)
        if (p.y > GROUND_Y + 32.0 && evalRd.y > 0.0) break;
        float h = GROUND_Y + alpineShape(p.xz);
        float diff = p.y - h;
        if (diff <= 0.0) {
          // 4-step binary refinement for crisp sub-pixel silhouettes!
          float lo = prevT;
          float hi = t;
          for (int j = 0; j < 4; j++) {
            float mid = 0.5 * (lo + hi);
            vec3 pm = evalRo + evalRd * mid;
            if (pm.y - (GROUND_Y + alpineShape(pm.xz)) <= 0.0) hi = mid;
            else lo = mid;
          }
          t = 0.5 * (lo + hi);
          hit = true;
          break;
        }
        prevT = t;
        t += max(0.78, diff * 0.36 + t * 0.015);
        if (t > tMax) break;
      }

      if (hit) {
        vec3 hp = evalRo + evalRd * t;
        float elev = max(0.0, hp.y - GROUND_Y);

        // Compute crisp infinite-resolution geological rock & snow normal from 8-octave alpineDetail!
        float eps = clamp(t * 0.0038, 0.14, 0.65);
        float hL = alpineDetail(hp.xz - vec2(eps, 0.0));
        float hR = alpineDetail(hp.xz + vec2(eps, 0.0));
        float hD = alpineDetail(hp.xz - vec2(0.0, eps));
        float hU = alpineDetail(hp.xz + vec2(0.0, eps));
        vec3 N = normalize(vec3(hL - hR, 2.0 * eps, hD - hU));

        // Soft terrain self-shadow check toward the sun (gives dramatic alpenglow peaks & deep shaded valleys!)
        float shadow = 1.0;
        vec3 shP1 = hp + sunL * 8.5;
        vec3 shP2 = hp + sunL * 22.0;
        float occ1 = (GROUND_Y + alpineShape(shP1.xz)) - shP1.y;
        float occ2 = (GROUND_Y + alpineShape(shP2.xz)) - shP2.y;
        shadow = clamp(1.0 - max(occ1, occ2 * 0.65) * 0.28, 0.18, 1.0);

        float ndl = max(0.0, dot(N, sunL)) * shadow;
        float skyFill = 0.35 + 0.65 * clamp(N.y, 0.0, 1.0);

        // Fine rock strata + alpine snow accumulation in gullies & upper peaks
        float micro = vnoise(hp.xz * 0.34 + elev * 0.45);
        float micro2 = vnoise(hp.xz * 1.25 - elev * 0.68);
        float grit = micro * 0.65 + micro2 * 0.35;

        // Dark alpine pine/basalt shoreline band near water (0..2.8m), exposed volcanic cliffs, and sunlit glacier snow!
        float pineBand = (1.0 - smoothstep(0.9, 3.6, elev + (grit - 0.5) * 1.8)) * smoothstep(0.42, 0.78, N.y);
        float snowElev = smoothstep(2.6, 8.8, elev + (grit - 0.5) * 2.8);
        float snowSlope = smoothstep(0.44, 0.72, N.y + (grit - 0.5) * 0.18);
        float snowMask = clamp(snowElev * (0.30 + 0.70 * snowSlope) + smoothstep(10.5, 16.5, elev) * 0.55, 0.0, 1.0);

        vec3 rockCol = mix(uRockDark * (0.68 + 0.55 * grit), uRockSun * (0.88 + 0.35 * grit), ndl * 0.90);
        vec3 pineCol = mix(uRockDark * 0.75, vec3(0.05, 0.11, 0.09), 0.55) * (0.65 + 0.45 * ndl);
        rockCol = mix(rockCol, pineCol, pineBand * 0.65);

        // Crisp indigo glacial shadow vs blazing golden Alpenglow (日照金山!) on sunlit snow peaks!
        vec3 snowCol = mix(uSnowShade * (0.84 + 0.24 * skyFill), uSnowLit * 1.38, pow(ndl, 0.70));
        float summitGlow = smoothstep(5.5, 14.5, elev) * pow(ndl, 0.62) * (1.0 - uAurora * 0.68);
        snowCol += uSunColor * summitGlow * 0.55;

        vec3 mCol = mix(rockCol, snowCol, snowMask);

        // Atmospheric ridge backlight rim
        float sunForward = pow(max(0.0, dot(evalRd, sunL)), 3.0);
        float rim = pow(1.0 - max(0.0, dot(N, -evalRd)), 2.8) * (0.25 + 0.75 * sunForward);
        mCol += mix(uSkyHorizon, uSunColor, 0.55) * rim * 0.26 * (1.0 - uAurora * 0.55);

        // Real-world aerial perspective + delicate shoreline mist band
        float distHaze = smoothstep(48.0, 195.0, t);
        float lowMist = exp(-elev * 0.36) * 0.52;
        float fogAmt = clamp(max(distHaze * 0.70, lowMist * (0.50 + 0.50 * distHaze)), 0.0, 0.86);
        vec3 mistCol = mix(uFogColor, uSkyHorizon, 0.22 + 0.34 * sunForward);
        mCol = mix(mCol, mistCol, fogAmt);

        // Subtle dark wet-rock waterline right where shore meets mirror lake
        mCol *= (0.76 + 0.24 * smoothstep(0.0, 0.55, elev));
        col = mCol;
      }
    }

    // Smoothly blend slight below-horizon edge so mirror reflections never show seams
    float belowHoriz = smoothstep(0.005, -0.05, evalRd.y);
    col = mix(col, mix(uFogColor, uSkyHorizon, 0.18) * 0.55, belowHoriz);

    gl_FragColor = vec4(col * uOpacity, uOpacity);
  }
`,Yl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,jl=`
  precision highp float;

  uniform sampler2D tMirror;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uAurora;
  uniform vec3 uWaterBase;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform vec3 uHead;
  uniform vec4 uHubs;
  uniform float uTrack;

  varying vec3 vWorldPos;
  varying vec4 vClipPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 ndc = vClipPos.xy / max(0.0001, vClipPos.w);
    vec2 screenUv = ndc * 0.5 + 0.5;

    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float az = abs(z);
    float dist = length(vWorldPos.xz);

    // 1. Multi-layered natural alpine wind-breeze capillary ripples (glassy near shore, gentle ripples across lake)
    vec2 p1 = vWorldPos.xz * vec2(0.55, 1.05) + vec2(uTime * 0.24, -uTime * 0.14);
    vec2 p2 = vWorldPos.xz * vec2(1.40, 2.30) + vec2(-uTime * 0.30, uTime * 0.19);
    float w1 = vnoise(p1) - 0.5;
    float w2 = vnoise(p2) - 0.5;
    float rippleX = w1 * 0.65 + w2 * 0.35;
    float rippleZ = (vnoise(p1 + vec2(4.7, 2.3)) - 0.5) * 0.65 + (vnoise(p2 + vec2(1.9, 6.4)) - 0.5) * 0.35;

    float shoreCalm = smoothstep(3.2, 14.0, dist);
    float ripAmp = mix(0.0012, 0.0064, shoreCalm);
    vec2 sampleUv = clamp(vec2(screenUv.x, 1.0 - screenUv.y) + vec2(rippleX * ripAmp, rippleZ * ripAmp * 1.4), 0.002, 0.998);

    vec3 refl = texture2D(tMirror, sampleUv).rgb * 0.64
              + texture2D(tMirror, clamp(sampleUv + vec2(0.0, 0.0022), 0.002, 0.998)).rgb * 0.18
              + texture2D(tMirror, clamp(sampleUv - vec2(0.0, 0.0022), 0.002, 0.998)).rgb * 0.18;

    // 2. Physical Fresnel water sheen + subtle wet volcanic sandbar micro-texture right under the parked car
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 waterN = normalize(vec3(rippleX * (0.035 + 0.095 * shoreCalm), 1.0, rippleZ * (0.035 + 0.095 * shoreCalm)));
    float ndv = clamp(dot(waterN, viewDir), 0.0, 1.0);
    float fresnel = 0.44 + 0.54 * pow(1.0 - ndv, 2.3);

    float sandGrit = vnoise(vWorldPos.xz * 7.5) * 0.55 + vnoise(vWorldPos.xz * 22.0) * 0.45;
    float sandPatch = 1.0 - smoothstep(3.2, 11.0, dist);
    vec3 wetShoreBase = uWaterBase * (0.74 + 0.40 * sandGrit * sandPatch);

    // 3. Grounded 4-tire & chassis contact shadow (anchors the car solidly onto the wet mirror shore!)
    float chassisAO = 1.0 - 0.88 * exp(-pow(x / 4.20, 2.0) - pow(az / 1.74, 2.0));
    float tyreDX = min(abs(x - uHubs.x), abs(x - uHubs.y));
    float tyreAO = 1.0 - 0.95 * exp(-pow(tyreDX / 0.68, 2.0) - pow((az - uTrack) / 0.45, 2.0));
    float contactAO = chassisAO * tyreAO;

    // 4. Sparkling Golden Sun-Path Glitter Track dancing across the alpine lake ripples
    vec3 sunL = normalize(uSunDir);
    vec3 halfVec = normalize(sunL + viewDir);
    float specWide = pow(max(0.0, dot(waterN, halfVec)), 38.0) * 0.24;
    float specGlint = pow(max(0.0, dot(waterN, halfVec)), 280.0) * 1.40 * shoreCalm;
    vec3 sunTrack = uSunColor * (specWide + specGlint) * (1.0 - uAurora * 0.72);

    // 5. Realistic Headlight & Taillight sheen skimming across the wet dark mirror shore
    float dxHead = x - uHead.x;
    float headPool = smoothstep(-0.2, 1.2, dxHead) * exp(-pow((dxHead - 4.2) / 8.0, 2.0))
                   * exp(-pow((az - uHead.z * 0.94) / (0.52 + max(0.0, dxHead) * 0.12), 2.0));
    float dxTail = -(x + 4.35);
    float tailPool = smoothstep(-0.3, 1.0, dxTail) * exp(-pow((dxTail - 2.3) / 4.8, 2.0))
                   * exp(-pow(az / (1.45 + max(0.0, dxTail) * 0.12), 2.0));

    vec3 col = mix(wetShoreBase, refl, fresnel * 0.93);
    col *= (0.24 + 0.76 * contactAO);
    col += sunTrack * (0.35 + 0.65 * contactAO);
    col += vec3(0.90, 0.95, 1.0) * headPool * 0.14 * contactAO;
    col += vec3(1.0, 0.14, 0.08) * tailPool * 0.12 * contactAO;

    // Seamless distant horizon mist blend into the base of the alpine mountains (keep snow peaks reflected clearly!)
    float distFog = smoothstep(66.0, 165.0, dist);
    vec3 horizMist = mix(uFogColor, uSkyHorizon, 0.24);
    col = mix(col, horizMist * 0.68, distFog * 0.54);

    gl_FragColor = vec4(col, uOpacity);
  }
`;class Ql{constructor(e=null){this.group=new Q,this.group.visible=!1,this.opacity=0,this.moodIndex=0;const t=je[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uAurora:{value:t.aurora},uStarAlpha:{value:t.starAlpha},uSkyZenith:{value:new S(t.skyZenith)},uSkyMid:{value:new S(t.skyMid)},uSkyHorizon:{value:new S(t.skyHorizon)},uSunColor:{value:new S(t.sunColor)},uSunDir:{value:t.sunDir.clone()},uCloudLit:{value:new S(t.cloudLit)},uCloudDark:{value:new S(t.cloudDark)},uRockDark:{value:new S(t.rockDark)},uRockSun:{value:new S(t.rockSun)},uSnowLit:{value:new S(t.snowLit)},uSnowShade:{value:new S(t.snowShade)},uFogColor:{value:new S(t.fogColor)},uWaterBase:{value:new S(t.waterBase)},tMirror:{value:null},uHead:{value:new F(4.6,-.45,1.31)},uHubs:{value:new Je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6}},this.target={aurora:t.aurora,starAlpha:t.starAlpha,skyZenith:new S(t.skyZenith),skyMid:new S(t.skyMid),skyHorizon:new S(t.skyHorizon),sunColor:new S(t.sunColor),sunDir:t.sunDir.clone(),cloudLit:new S(t.cloudLit),cloudDark:new S(t.cloudDark),rockDark:new S(t.rockDark),rockSun:new S(t.rockSun),snowLit:new S(t.snowLit),snowShade:new S(t.snowShade),fogColor:new S(t.fogColor),waterBase:new S(t.waterBase),rimLight:new S(t.rimLight),rimIntensity:t.rimIntensity},this.skyMesh=new Y(new Ra(155,48,32),new te({uniforms:this.uniforms,vertexShader:Xl,fragmentShader:Kl,side:Ea,transparent:!0,depthWrite:!1})),this.skyMesh.renderOrder=-2,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh);const a=new Ee(240,240).rotateX(-Math.PI/2).translate(0,Ma,0);this.waterMesh=new Y(a,new te({uniforms:this.uniforms,vertexShader:Yl,fragmentShader:jl,transparent:!0,depthWrite:!1})),this.waterMesh.renderOrder=1,this.waterMesh.frustumCulled=!1,this.group.add(this.waterMesh),this.light=e||new Gt(t.rimLight,0,34,1.3),this.lightPos=new F(-4.2,2.8,-7.8),e||(this.light.position.copy(this.lightPos),this.group.add(this.light)),this.mirrorTarget=new Qe(768,512,{minFilter:Te,magFilter:Te,depthBuffer:!0,type:Ze}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Ht(45,1,.1,240),this._camDir=new F,this._camTgt=new F,this.setModel("su7")}setModel(e){const t=Ve[e]||Ve.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track}setSize(e,t,a){const s=Math.min(a,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*s))),o=Math.max(384,Math.min(1280,Math.floor(t*s)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return je[this.moodIndex]}setMood(e,t=!1){const a=(e%je.length+je.length)%je.length;this.moodIndex=a;const s=je[a];if(this.target.aurora=s.aurora,this.target.starAlpha=s.starAlpha,this.target.skyZenith.set(s.skyZenith),this.target.skyMid.set(s.skyMid),this.target.skyHorizon.set(s.skyHorizon),this.target.sunColor.set(s.sunColor),this.target.sunDir.copy(s.sunDir),this.target.cloudLit.set(s.cloudLit),this.target.cloudDark.set(s.cloudDark),this.target.rockDark.set(s.rockDark),this.target.rockSun.set(s.rockSun),this.target.snowLit.set(s.snowLit),this.target.snowShade.set(s.snowShade),this.target.fogColor.set(s.fogColor),this.target.waterBase.set(s.waterBase),this.target.rimLight.set(s.rimLight),this.target.rimIntensity=s.rimIntensity,t){const i=this.uniforms;i.uAurora.value=s.aurora,i.uStarAlpha.value=s.starAlpha,i.uSkyZenith.value.copy(this.target.skyZenith),i.uSkyMid.value.copy(this.target.skyMid),i.uSkyHorizon.value.copy(this.target.skyHorizon),i.uSunColor.value.copy(this.target.sunColor),i.uSunDir.value.copy(this.target.sunDir),i.uCloudLit.value.copy(this.target.cloudLit),i.uCloudDark.value.copy(this.target.cloudDark),i.uRockDark.value.copy(this.target.rockDark),i.uRockSun.value.copy(this.target.rockSun),i.uSnowLit.value.copy(this.target.snowLit),i.uSnowShade.value.copy(this.target.snowShade),i.uFogColor.value.copy(this.target.fogColor),i.uWaterBase.value.copy(this.target.waterBase),this.light.color.copy(this.target.rimLight)}return s}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,a){const s=a?1:0,i=a?3.2:5.5;this.opacity+=(s-this.opacity)*Math.min(1,e*i),Math.abs(this.opacity-s)<.003&&(this.opacity=s);const o=this.opacity>.004;if(this.group.visible=o,!o)return;const r=this.uniforms,l=Math.min(1,e*2.5);r.uAurora.value=G.lerp(r.uAurora.value,this.target.aurora,l),r.uStarAlpha.value=G.lerp(r.uStarAlpha.value,this.target.starAlpha,l),r.uSkyZenith.value.lerp(this.target.skyZenith,l),r.uSkyMid.value.lerp(this.target.skyMid,l),r.uSkyHorizon.value.lerp(this.target.skyHorizon,l),r.uSunColor.value.lerp(this.target.sunColor,l),r.uSunDir.value.lerp(this.target.sunDir,l).normalize(),r.uCloudLit.value.lerp(this.target.cloudLit,l),r.uCloudDark.value.lerp(this.target.cloudDark,l),r.uRockDark.value.lerp(this.target.rockDark,l),r.uRockSun.value.lerp(this.target.rockSun,l),r.uSnowLit.value.lerp(this.target.snowLit,l),r.uSnowShade.value.lerp(this.target.snowShade,l),r.uFogColor.value.lerp(this.target.fogColor,l),r.uWaterBase.value.lerp(this.target.waterBase,l),r.uTime.value=t,r.uOpacity.value=this.opacity,this.light.color.lerp(this.target.rimLight,l),this.lightPos.copy(r.uSunDir.value).multiplyScalar(11.5),this.lightPos.y=Math.max(2.1,this.lightPos.y+1.6),this.light.position.copy(this.lightPos),this.light.intensity=this.target.rimIntensity*this.opacity}renderReflection(e,t,a,s=[]){if(!this.group.visible||this.opacity<=.004||a.position.y<=Ma+.04)return;const i=this.mirrorCamera;if(i.fov=a.fov,i.aspect=a.aspect,i.near=a.near,i.far=240,i.zoom=a.zoom,a.getWorldDirection(this._camDir),this._camTgt.copy(a.position).addScaledVector(this._camDir,10),i.position.set(a.position.x,2*Ma-a.position.y,a.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*Ma-this._camTgt.y,this._camTgt.z),a.view&&a.view.enabled){const c=a.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=s.map(c=>c?c.visible:!1),l=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of s)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(l),this.waterMesh.visible=o,s.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.skyMesh.geometry.dispose(),this.skyMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}const at=-1.78,Zl=4.65,Oe=[{id:"ice",name:"冰雾白",wallEdge:"#3b5367",wallMid:"#7692a8",wallCore:"#cbd9e4",floorEdge:"#344b5e",floorMid:"#7c96aa",floorCore:"#c4d4e0",letterCore:"#ffffff",letterGlow:"#e8f4ff",rimLight:"#e8f3ff",rimIntensity:20,reflGain:.78,shadowDark:.9},{id:"obsidian",name:"暗夜钛",wallEdge:"#070a12",wallMid:"#182233",wallCore:"#36465e",floorEdge:"#060910",floorMid:"#131b29",floorCore:"#28364b",letterCore:"#fff8ec",letterGlow:"#9ec4f0",rimLight:"#d4e4ff",rimIntensity:16,reflGain:.88,shadowDark:.92},{id:"champagne",name:"暖砂金",wallEdge:"#29221d",wallMid:"#6e5c4e",wallCore:"#cbb7a2",floorEdge:"#26201b",floorMid:"#68574a",floorCore:"#bea994",letterCore:"#fffaf0",letterGlow:"#ffe4bc",rimLight:"#ffebd0",rimIntensity:17.5,reflGain:.76,shadowDark:.86}];function Jl(){const t=u=>{const k=[{ch:"X",w:232},{ch:"I",w:52},{ch:"A",w:252},{ch:"O",w:260},{ch:"M",w:300},{ch:"I",w:52}],b=74;let y=(2048-(k.reduce((E,C)=>E+C.w,0)+b*(k.length-1)))*.5;u.lineCap="butt",u.lineJoin="round";for(const E of k){const C=y,P=y+E.w,D=(C+P)*.5;if(E.ch==="X"){u.save(),u.beginPath(),u.rect(C-44,128,E.w+88,546),u.clip(),u.beginPath();const B=38,O=(E.w-16)/546;u.moveTo(C+8-B*O,128-B),u.lineTo(P-8+B*O,674+B),u.moveTo(P-8+B*O,128-B),u.lineTo(C+8-B*O,674+B),u.stroke(),u.restore(),y+=E.w+b;continue}u.beginPath(),E.ch==="I"?(u.moveTo(D,128),u.lineTo(D,674)):E.ch==="A"?(u.moveTo(C+24,674),u.lineTo(C+24,256),u.quadraticCurveTo(C+24,152,C+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,674),u.moveTo(C+24,376.43),u.lineTo(P-24,376.43)):E.ch==="O"?(u.moveTo(C+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,546),u.quadraticCurveTo(P-24,650,P-24-104,650),u.lineTo(C+24+104,650),u.quadraticCurveTo(C+24,650,C+24,546),u.lineTo(C+24,256),u.quadraticCurveTo(C+24,152,C+24+104,152),u.closePath()):E.ch==="M"&&(u.moveTo(C+24,674),u.lineTo(C+24,256),u.quadraticCurveTo(C+24,152,C+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,674),u.moveTo(D,166),u.lineTo(D,674)),u.stroke(),y+=E.w+b}},a=(u,p)=>{const g=document.createElement("canvas");g.width=2048,g.height=768;const x=g.getContext("2d");return x.clearRect(0,0,2048,768),x.strokeStyle="#ffffff",x.lineWidth=u,p>0&&(x.shadowColor="#ffffff",x.shadowBlur=p),t(x),p>0&&t(x),x.getImageData(0,0,2048,768).data},s=a(48,0),i=a(52,32),o=a(62,98),r=document.createElement("canvas");r.width=2048,r.height=768;const l=r.getContext("2d"),c=l.createImageData(2048,768),h=c.data;for(let u=0;u<h.length;u+=4)h[u]=s[u+3],h[u+1]=i[u+3],h[u+2]=o[u+3],h[u+3]=255;l.putImageData(c,0,0);const d=new Xa(r);return d.minFilter=Te,d.magFilter=Te,d.generateMipmaps=!1,d.needsUpdate=!0,d}const $l=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ec=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uWallEdge;
  uniform vec3 uWallMid;
  uniform vec3 uWallCore;
  uniform vec3 uLetterGlow;

  varying vec3 vWorldPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    vec3 dir = normalize(vWorldPos - vec3(0.0, ${(at+1.4).toFixed(2)}, 0.0));

    // Smooth vertical studio cyclorama gradation + soft horizontal vignette framing the car & sign!
    float elev = clamp(dir.y, -0.35, 1.0);
    float eBand = (elev - 0.06) / 0.34;
    float horizBand = exp(-eBand * eBand);
    // Strongest soft studio lightbox aura directly behind the car (along +Z, centered at x=0)
    float backCenter = max(0.0, dir.z);
    float gx = dir.x / 0.68;
    float gy = (elev - 0.07) / 0.30;
    float centerGlow = pow(backCenter, 2.6) * exp(-gx * gx) * exp(-gy * gy);

    vec3 col = mix(uWallEdge, uWallMid, smoothstep(-0.12, 0.22, horizBand));
    col = mix(col, uWallCore, clamp(centerGlow * 0.92 + horizBand * 0.28, 0.0, 1.0));
    col += uLetterGlow * pow(centerGlow, 1.5) * 0.22;

    // Darken gently toward high ceiling & outer flanks for genuine photographic studio vignette
    float topVig = smoothstep(0.24, 0.85, elev);
    col = mix(col, uWallEdge * 0.74, topVig * 0.72);

    gl_FragColor = vec4(col * uOpacity, uOpacity);
  }
`,tc=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ac=`
  precision highp float;
  uniform sampler2D tSign;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uLetterCore;
  uniform vec3 uLetterGlow;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    // Slice cleanly at the glossy epoxy floor plane so reflection carries it seamlessly downward
    float floorCut = smoothstep(${(at-.01).toFixed(3)}, ${(at+.03).toFixed(3)}, vWorldPos.y);
    if (floorCut <= 0.002) discard;

    vec3 m = texture2D(tSign, vUv).rgb;
    float core = m.r;
    float halo = m.g;
    float mist = m.b;

    // Gentle living studio ballast hum (barely perceptible 2% breath)
    float breath = 0.98 + 0.02 * sin(uTime * 1.1);

    // Additive volumetric backlight: crisp HDR pure white core (triggers velvety Bloom wrap around car!)
    // + rich frosted-ice fog haze diffusing outward into the studio cyclorama!
    vec3 col = uLetterCore * core * 1.95
             + uLetterGlow * halo * 0.56
             + uLetterGlow * mist * 0.34;
    float alpha = clamp((core + halo * 0.65 + mist * 0.42) * floorCut * uOpacity, 0.0, 1.0);
    if (alpha <= 0.003) discard;

    gl_FragColor = vec4(col * breath * floorCut * uOpacity, alpha);
  }
`,sc=`
  uniform vec2 uFlareSize;
  attribute vec3 aAnchor;
  attribute vec3 aNormal;
  varying vec2 vUv;
  varying float vVis;
  void main() {
    vUv = uv;
    // Smooth directional visibility: near headlamp glows naturally in side profile,
    // both headlamps glow symmetrically from front, and both fade to 0 behind the car (zero hood/bumper slicing!)
    vec3 worldAnchor = (modelMatrix * vec4(aAnchor, 1.0)).xyz;
    vec3 toCam = normalize(cameraPosition - worldAnchor);
    vec3 worldNorm = normalize(mat3(modelMatrix) * aNormal);
    vVis = smoothstep(0.10, 0.52, dot(toCam, worldNorm));

    // Pure view-space camera billboard so the mist quad NEVER intersects the fender or bumper at any 360° angle!
    vec4 mvCenter = modelViewMatrix * vec4(aAnchor, 1.0);
    mvCenter.xy += position.xy * uFlareSize;
    gl_Position = projectionMatrix * mvCenter;
  }
`,ic=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uLetterGlow;
  varying vec2 vUv;
  varying float vVis;
  void main() {
    float alphaVis = uOpacity * vVis;
    if (alphaVis <= 0.004) discard;
    vec2 p = vUv - vec2(0.5);
    float r = length(p);
    float win = smoothstep(0.49, 0.10, r);
    if (win <= 0.002) discard;
    // Soft photographic foggy lens aura: delicate optical halo + faint studio mist bloom
    float mist = exp(-dot(p * vec2(2.35, 3.15), p * vec2(2.35, 3.15)));
    float core = exp(-r * r * 54.0);
    vec3 col = mix(uLetterGlow, vec3(1.0), 0.62) * (mist * 0.28 + core * 0.48) * win;
    gl_FragColor = vec4(col * alphaVis, 1.0);
  }
`,oc=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,rc=`
  precision highp float;
  uniform sampler2D tMirror;
  uniform float uOpacity;
  uniform float uScroll;
  uniform float uReflGain;
  uniform float uShadowDark;
  uniform vec3 uFloorEdge;
  uniform vec3 uFloorMid;
  uniform vec3 uFloorCore;
  uniform vec3 uLetterGlow;
  uniform vec3 uHead;
  uniform vec4 uHubs;
  uniform float uTrack;

  varying vec3 vWorldPos;
  varying vec4 vClipPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 ndc = vClipPos.xy / max(0.0001, vClipPos.w);
    vec2 screenUv = ndc * 0.5 + 0.5;
    vec2 baseUv = vec2(screenUv.x, 1.0 - screenUv.y);

    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float ax = abs(x);
    float az = abs(z);
    float dist = length(vec2(x * 0.55, z * 0.72));

    // Subtle horizontal motion micro-sheen scrolling smoothly backward (-X) in sync with rolling wheels!
    float motionGrain = vnoise(vec2((x + uScroll) * 0.52, z * 3.8)) * 0.65
                      + vnoise(vec2((x + uScroll) * 1.45, z * 9.5)) * 0.35;
    float microWobble = (motionGrain - 0.5) * 0.0018;

    // 5-tap vertical frosted studio-epoxy reflection blur (milky glossy resin finish like Kevin's photo!)
    vec3 refl = texture2D(tMirror, clamp(baseUv + vec2(microWobble, 0.0), 0.002, 0.998)).rgb * 0.38
              + texture2D(tMirror, clamp(baseUv + vec2(microWobble, 0.0032), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv - vec2(microWobble, 0.0032), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv + vec2(microWobble, 0.0075), 0.002, 0.998)).rgb * 0.10
              + texture2D(tMirror, clamp(baseUv - vec2(microWobble, 0.0075), 0.002, 0.998)).rgb * 0.10;

    // Pale ice-mist studio epoxy floor gradient (brightest under backlit XIAOMI wall, slate at far corners)
    float lx = ax / 10.5;
    float lz = (z - 1.2) / 11.5;
    float ld = dist / 22.0;
    float centerLit = exp(-lx * lx) * exp(-lz * lz);
    vec3 floorCol = mix(uFloorEdge, uFloorMid, exp(-ld * ld));
    floorCol = mix(floorCol, uFloorCore, centerLit * 0.82);
    // Subtle rolling floor polish shimmer so the wheel motion reads tactilely along the ground!
    floorCol *= (0.94 + 0.12 * motionGrain);

    // Physical Fresnel studio resin reflectance
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(viewDir.y, 0.0, 1.0);
    float fresnel = clamp(0.42 + 0.52 * pow(1.0 - ndv, 2.1), 0.0, 0.96);

    // Signature tapered dark horizontal underbody contact shadow directly beneath the car & tires
    // (using strictly non-negative ax/az before pow() so Apple Metal GLSL is 100% symmetrical!)
    float carSpan = exp(-pow(ax / 4.75, 4.0));
    float longBar = exp(-pow(ax / 6.65, 2.4));
    float azUmbra = az / 1.12;
    float azBar = az / 0.68;
    float underUmbra = carSpan * exp(-azUmbra * azUmbra);
    float tightGroundBar = longBar * exp(-azBar * azBar);
    float tyreDX = min(abs(x - uHubs.x), abs(x - uHubs.y)) / 0.58;
    float tyreDZ = (az - uTrack * 0.85) / 0.48;
    float tyrePatch = exp(-tyreDX * tyreDX) * exp(-tyreDZ * tyreDZ);
    float shadowMask = clamp(underUmbra * 0.62 + tightGroundBar * 0.66 + tyrePatch * 0.88, 0.0, 0.95);
    float contactShadow = 1.0 - shadowMask * uShadowDark;

    // Soft milky reflection mix (attenuated only right inside the dark underbody occlusion strip)
    float reflVis = fresnel * uReflGain * mix(1.0, 0.24, clamp(tightGroundBar * 0.82 + tyrePatch * 0.95, 0.0, 1.0));
    vec3 col = mix(floorCol, refl, reflVis);

    // Ground the car with museum-grade horizontal contact shadow strip beneath tires & rocker panels
    col *= mix(1.0, contactShadow, 0.94);

    // Subtle soft headlamp floor pool ahead of the left-facing nose (+X)
    float dxHead = x - uHead.x;
    float hx = (dxHead - 2.6) / 4.8;
    float hz = az / (1.30 + max(0.0, dxHead) * 0.16);
    float headPool = smoothstep(-0.3, 1.4, dxHead) * exp(-hx * hx) * exp(-hz * hz);
    col += uLetterGlow * headPool * 0.13;

    // Seamless architectural infinity-cove dissolve: floor fades smoothly into the misty studio wall
    // behind the XIAOMI sign with ZERO hard horizontal horizon seam!
    float coveFade = 1.0 - smoothstep(4.2, 24.0, z);
    float radialFade = 1.0 - smoothstep(18.0, 62.0, dist);
    float floorAlpha = clamp(coveFade * radialFade, 0.0, 1.0) * uOpacity;
    if (floorAlpha <= 0.002) discard;

    gl_FragColor = vec4(col, floorAlpha);
  }
`;class nc{constructor(e=null){this.group=new Q,this.group.visible=!1,this.opacity=0,this.scroll=0,this.moodIndex=0;const t=Oe[this.moodIndex];this.signTexture=Jl(),this.uniforms={uOpacity:{value:0},uTime:{value:0},uScroll:{value:0},uReflGain:{value:t.reflGain},uShadowDark:{value:t.shadowDark},uWallEdge:{value:new S(t.wallEdge)},uWallMid:{value:new S(t.wallMid)},uWallCore:{value:new S(t.wallCore)},uFloorEdge:{value:new S(t.floorEdge)},uFloorMid:{value:new S(t.floorMid)},uFloorCore:{value:new S(t.floorCore)},uLetterCore:{value:new S(t.letterCore)},uLetterGlow:{value:new S(t.letterGlow)},tSign:{value:this.signTexture},tMirror:{value:null},uHead:{value:new F(4.6,-.45,1.31)},uHubs:{value:new Je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6},uFlareSize:{value:new Z(2.75,1.65)}},this.target={reflGain:t.reflGain,shadowDark:t.shadowDark,wallEdge:new S(t.wallEdge),wallMid:new S(t.wallMid),wallCore:new S(t.wallCore),floorEdge:new S(t.floorEdge),floorMid:new S(t.floorMid),floorCore:new S(t.floorCore),letterCore:new S(t.letterCore),letterGlow:new S(t.letterGlow),rimLight:new S(t.rimLight),rimIntensity:t.rimIntensity},this.cycMesh=new Y(new Ra(128,48,32),new te({uniforms:this.uniforms,vertexShader:$l,fragmentShader:ec,side:Ea,transparent:!0,depthWrite:!1})),this.cycMesh.renderOrder=-2,this.cycMesh.frustumCulled=!1,this.group.add(this.cycMesh),this.signMesh=new Y(new Ee(16.6,7.1),new te({uniforms:this.uniforms,vertexShader:tc,fragmentShader:ac,transparent:!0,depthWrite:!1,blending:Ae,side:$})),this.signMesh.position.set(0,at+2.68,Zl),this.signMesh.rotation.y=Math.PI,this.signMesh.renderOrder=0,this.signMesh.frustumCulled=!1,this.group.add(this.signMesh);const a=new ze,s=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0,-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0]),i=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]);this.flareAnchors=new Float32Array(36);const o=Math.hypot(.72,.06,.69),r=.72/o,l=.06/o,c=.69/o,h=new Float32Array(36);for(let u=0;u<6;u++)h.set([r,l,-c],u*3),h.set([r,l,c],(u+6)*3);a.setAttribute("position",new re(s,3)),a.setAttribute("uv",new re(i,2)),a.setAttribute("aAnchor",new re(this.flareAnchors,3)),a.setAttribute("aNormal",new re(h,3)),this.headMistMesh=new Y(a,new te({uniforms:this.uniforms,vertexShader:sc,fragmentShader:ic,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ae,side:$})),this.headMistMesh.renderOrder=5,this.headMistMesh.frustumCulled=!1,this.group.add(this.headMistMesh);const d=new Ee(180,180).rotateX(-Math.PI/2).translate(0,at,0);this.waterMesh=new Y(d,new te({uniforms:this.uniforms,vertexShader:oc,fragmentShader:rc,transparent:!0,depthWrite:!1})),this.waterMesh.renderOrder=1,this.waterMesh.frustumCulled=!1,this.group.add(this.waterMesh),this.light=e||new Gt(t.rimLight,0,32,1.25),this.lightPos=new F(0,3.1,4.2),e||(this.light.position.copy(this.lightPos),this.group.add(this.light)),this.mirrorTarget=new Qe(768,512,{minFilter:Te,magFilter:Te,depthBuffer:!0,type:Ze}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Ht(45,1,.1,200),this._camDir=new F,this._camTgt=new F,this.setModel("su7")}setModel(e){const t=Ve[e]||Ve.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track;for(let a=0;a<6;a++)this.flareAnchors.set([t.headX+.08,t.headY+.02,-t.headZ],a*3),this.flareAnchors.set([t.headX+.08,t.headY+.02,t.headZ],(a+6)*3);this.headMistMesh.geometry.attributes.aAnchor.needsUpdate=!0}setSize(e,t,a){const s=Math.min(a,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*s))),o=Math.max(384,Math.min(1280,Math.floor(t*s)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return Oe[this.moodIndex]}setMood(e,t=!1){const a=(e%Oe.length+Oe.length)%Oe.length;this.moodIndex=a;const s=Oe[a];if(this.target.reflGain=s.reflGain,this.target.shadowDark=s.shadowDark,this.target.wallEdge.set(s.wallEdge),this.target.wallMid.set(s.wallMid),this.target.wallCore.set(s.wallCore),this.target.floorEdge.set(s.floorEdge),this.target.floorMid.set(s.floorMid),this.target.floorCore.set(s.floorCore),this.target.letterCore.set(s.letterCore),this.target.letterGlow.set(s.letterGlow),this.target.rimLight.set(s.rimLight),this.target.rimIntensity=s.rimIntensity,t){const i=this.uniforms;i.uReflGain.value=s.reflGain,i.uShadowDark.value=s.shadowDark,i.uWallEdge.value.copy(this.target.wallEdge),i.uWallMid.value.copy(this.target.wallMid),i.uWallCore.value.copy(this.target.wallCore),i.uFloorEdge.value.copy(this.target.floorEdge),i.uFloorMid.value.copy(this.target.floorMid),i.uFloorCore.value.copy(this.target.floorCore),i.uLetterCore.value.copy(this.target.letterCore),i.uLetterGlow.value.copy(this.target.letterGlow),this.light.color.copy(this.target.rimLight)}return s}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,a,s=!0){const i=a?1:0,o=a?3.4:5.5;this.opacity+=(i-this.opacity)*Math.min(1,e*o),Math.abs(this.opacity-i)<.003&&(this.opacity=i);const r=this.opacity>.004;if(this.group.visible=r,!r)return;this.scroll=0;const l=this.uniforms,c=Math.min(1,e*2.8);l.uReflGain.value=G.lerp(l.uReflGain.value,this.target.reflGain,c),l.uShadowDark.value=G.lerp(l.uShadowDark.value,this.target.shadowDark,c),l.uWallEdge.value.lerp(this.target.wallEdge,c),l.uWallMid.value.lerp(this.target.wallMid,c),l.uWallCore.value.lerp(this.target.wallCore,c),l.uFloorEdge.value.lerp(this.target.floorEdge,c),l.uFloorMid.value.lerp(this.target.floorMid,c),l.uFloorCore.value.lerp(this.target.floorCore,c),l.uLetterCore.value.lerp(this.target.letterCore,c),l.uLetterGlow.value.lerp(this.target.letterGlow,c),l.uTime.value=t,l.uScroll.value=this.scroll,l.uOpacity.value=this.opacity,this.light.color.lerp(this.target.rimLight,c),this.light.position.copy(this.lightPos),this.light.intensity=this.target.rimIntensity*this.opacity}renderReflection(e,t,a,s=[]){if(!this.group.visible||this.opacity<=.004||a.position.y<=at+.04)return;const i=this.mirrorCamera;if(i.fov=a.fov,i.aspect=a.aspect,i.near=a.near,i.far=200,i.zoom=a.zoom,a.getWorldDirection(this._camDir),this._camTgt.copy(a.position).addScaledVector(this._camDir,10),i.position.set(a.position.x,2*at-a.position.y,a.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*at-this._camTgt.y,this._camTgt.z),a.view&&a.view.enabled){const c=a.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=s.map(c=>c?c.visible:!1),l=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of s)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(l),this.waterMesh.visible=o,s.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.signTexture.dispose(),this.cycMesh.geometry.dispose(),this.cycMesh.material.dispose(),this.signMesh.geometry.dispose(),this.signMesh.material.dispose(),this.headMistMesh.geometry.dispose(),this.headMistMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}function lc(){const n={path:{value:new Je},aspect:{value:1},age:{value:0}},e=new Y(new Ee(1,1),new te({uniforms:n,transparent:!0,depthWrite:!1,blending:Ae,vertexShader:`
      uniform vec4 path;
      uniform float aspect;
      varying vec2 v;
      void main(){
        v=vec2(uv.x*1.52-.5,uv.y-.5);
        vec2 p=path.xy+path.zw*v.x+normalize(vec2(-path.w,path.z))*.065*v.y;
        gl_Position=vec4(p.x/aspect,p.y,.9999,1.);
      }`,fragmentShader:`
      uniform float age;
      varying vec2 v;
      void main(){
        float d=age-v.x;
        float fade=smoothstep(0.,.16,v.x)*(1.-smoothstep(.74,1.,v.x));
        float tail=exp(-max(0.,d)*17.-abs(v.y)*75.)*smoothstep(-.003,.006,d);
        float head=exp(-d*d*85000.-v.y*v.y*540.);
        float mist=exp(-abs(d)*15.-abs(v.y)*10.);
        vec3 c=vec3(.68,.79,1.)*(tail*.34+mist*.024+head*.68);
        gl_FragColor=vec4(c*fade,1.);
      }`}));e.frustumCulled=!1;let t=0,a=-10;return e.tick=(s,i,o)=>{if(s>=t){a=s,t=s+4+Math.random()*3;const r=Math.random()<.5?-1:1;n.path.value.set(-r*(.5+Math.random()*.38),.94-Math.random()*.24,r*(.74+Math.random()*.38),-.28-Math.random()*.19)}n.aspect.value=i,n.age.value=(s-a)/1.18,e.visible=o&&n.age.value<1.5},e}function qs(n,e=450){const t=[],a=new F;n.rootGroup.updateMatrixWorld(!0);const s=n.rootGroup.matrixWorld.clone().invert(),i=new He,o=[];let r=0;n.solidGroup.traverse(c=>{var d,u;if(!c.isMesh||!((u=(d=c.geometry)==null?void 0:d.attributes)!=null&&u.position))return;const h=c.geometry.attributes.position.count;h>0&&(o.push(c),r+=h)});const l=Math.max(1,Math.floor(r/e));for(const c of o){i.multiplyMatrices(s,c.matrixWorld);const h=c.geometry.attributes.position;for(let d=0;d<h.count;d+=l)a.fromBufferAttribute(h,d).applyMatrix4(i),t.push(a.x,a.y,a.z)}return new Float32Array(t)}const Xs=n=>.38*n+.62*G.smoothstep(n,0,1);class cc{constructor(e,t={},{model:a="su7",theme:s,solid:i=!0,quality:o="medium"}={}){ma(this,"handleResize",()=>{this.onResize()});ma(this,"animate",()=>{var P,D,B,O,M,R,_,I,z,N;this.rafId=requestAnimationFrame(this.animate);const e=this.getActiveCarBundle(),t=!e.prepared&&!this.modelLoadFailed;if(t){const H=performance.now();if(H-this.lastLoadingRenderAt<66)return;this.lastLoadingRenderAt=H}const a=Math.min(this.clock.getDelta(),.05);this.elapsedTime+=a,this.introActive&&(this.introProgress=Math.min(1,this.introProgress+a/this.introDuration),this.shot.drive(this.introProgress),this.introProgress>=1&&(this.introActive=!1,this.shot.setLayout(this.layout,this.getActiveDriveInProfile(),!0),this.worldGroup.position.x=0,this.introCompletedNotified||(this.introCompletedNotified=!0,this.callbacks.onIntroComplete&&this.callbacks.onIntroComplete()))),this.metamorphosis.active&&(this.metamorphosis.update(a)||document.body.classList.remove("fw-show"));const s=this.metamorphosis.active;this.shot.fireworkSky=s?this.metamorphosis.skyCamera:0,this.introProgress===1&&this.shot.park(a,this.autoRotate),this.controls.update(),this.shot.frame(this.introProgress),this.pendingShow!=null&&!this.shot.glide&&this.triggerFireworks(this.pendingShow);const i=this.stage.uniforms;this.paintProgress===1&&this.queuedTheme&&this.applyTheme(this.queuedTheme);const o=i.uPaintPhase.value;this.paintProgress=Math.min(1,this.paintProgress+a/(this.queuedTheme?.18:1.05));const r=Xs(this.paintProgress);i.uPaintPhase.value=r;const l=o===1?0:(r-o)/(1-o);Object.keys(this.colorState).forEach(H=>{this.colorState[H].lerp(this.colorTarget[H],l)}),this.syncColorUniforms(),this.sparkleBoost>.001&&(this.sparkleBoost=Math.max(0,this.sparkleBoost-a*1.4)),this.clickAge<5&&(this.clickAge+=a),this.hoverStrength+=(this.hoverTargetStrength-this.hoverStrength)*Math.min(1,a*8);const c=this.introProgress,h=a/1.32;s?this.finishProgress=this.metamorphosis.solidOverride??0:this.finishProgress=this.carDisplayMode==="solid"?Math.min(1,this.finishProgress+h):Math.max(0,this.finishProgress-h);const d=s?this.metamorphosis.solidOverride??0:Xs(this.finishProgress),u=Math.min(e.prepared?d:0,G.smoothstep(c,.54,.94)),p=s?this.metamorphosis.carPresence:1;if(e.solidBlend=d,e.occluderGroup.visible=c>.26&&u<1&&p>.72,e.solidGroup.visible=u>0&&e.prepared===!0,e.loaded){for(const H of e.paintMaterials)Vt(H,e.targetPaintColor,e.targetPaintSpec,l);if(e.interiorAccentMaterials){const H=e.targetAccentColor.clone().multiplyScalar(.55);for(const ee of e.interiorAccentMaterials)ee.color.lerp(H,l)}this.solidFX.update(a,u,e)}if(this.bloomPass){const H=u,ee=s?this.metamorphosis.flashStrength*.1:0;this.bloomPass.threshold=G.lerp(s?.62:.48,.96,H),this.bloomPass.strength=G.lerp((s?.34:.43)+ee,.25,H),this.bloomPass.radius=G.lerp(.36,.3,H),this.bloomFireflyUniform&&(this.bloomFireflyUniform.value=Math.max(H,s?.65:0))}i.uFwActive.value=s?1:0,i.uFwTime.value=s?this.metamorphosis.time:0,i.uFwSpread.value=this.camera.aspect<1?.44:1,i.uFwFlash.value=s?this.metamorphosis.flashStrength:0,s&&(i.uFwFlashColor.value.setFromColor(this.metamorphosis.flashColor),i.uFwFlashPos.value.copy(this.metamorphosis.flashPos)),i.uSparkleBoost.value=this.sparkleBoost,i.uClickPos.value.copy(this.clickLocalPos),i.uClickAge.value=this.clickAge,i.uHoverPos.value.copy(this.hoverLocalPos),i.uHoverStrength.value=this.hoverStrength,this.cosmicEnv.update(a),this.stage.setTheme(this.theme,l);const g=this.layout==="clock",x=g&&this.screensaverMode==="studio",v=g&&this.screensaverMode==="portal",w=g&&this.screensaverMode==="alpine",A=g&&this.screensaverMode==="cinema",f=g&&this.screensaverMode==="galaxy",m=this.layout.startsWith("act"),k=(this.layout==="act2"||A)&&this.shot.motion,b=this.worldGroup.position.x-this.lastCarX;this.lastCarX=this.worldGroup.position.x;const T=Math.max(.5,i.uHubs.value.w||.72);if(k?this.wheelAngle+=a*(A?18.5:8.5):this.introActive&&b>0&&(this.wheelAngle+=b/T),i.uWheelAngle.value=this.wheelAngle,this.stage.group.visible=!0,this.stage.carEffects.visible=!!(e.prepared||this.modelLoadFailed),this.fireworks&&(this.fireworks.points.visible=!g),this.cosmicEnv.group.visible=!0,this.bloomPass.enabled=!t,this.stage.grade.uniforms.cutout.value=0,this.stage.uniforms.uCruise.value=k?1:0,this.stage.update(this.camera,c,this.elapsedTime,p,u,this.cosmicEnv,!m&&(!g||f)),this.stage.floor){const H=this.stage.floor.geometry.attributes.position.count;this.stage.floor.geometry.setDrawRange(0,t?Math.floor(H*.3):H)}const y=((P=this.midnightCruise)==null?void 0:P.opacity)||0,E=(((D=this.mirrorPortal)==null?void 0:D.opacity)||0)>.35||(((B=this.alpineLake)==null?void 0:B.opacity)||0)>.25||(((O=this.brandStudio)==null?void 0:O.opacity)||0)>.22||y>.22,C=(((M=this.alpineLake)==null?void 0:M.opacity)||0)>.22||(((R=this.brandStudio)==null?void 0:R.opacity)||0)>.22||y>.22;this.stage.floor&&(this.stage.floor.visible=!E),this.stage.road&&(this.stage.road.visible=!E&&c>.02),this.stage.sky&&(this.stage.sky.visible=!C),this.stage.glint&&(((_=this.brandStudio)==null?void 0:_.opacity)||0)>.22&&(this.stage.glint.visible=!1),this.cosmicEnv.group.visible=!C,this.scene.environmentIntensity=G.lerp(1.05,.56,y),this.studioLights&&(this.studioLights.keyLight.intensity=G.lerp(1.65,.54,y),this.studioLights.rimCool.intensity=G.lerp(1.02,.62,y),this.studioLights.rimWarm.intensity=G.lerp(.38,.72,y)),this.midnightCruise&&this.midnightCruise.update(a,this.elapsedTime,A&&c>.72,this.shot.motion),this.mirrorPortal&&this.mirrorPortal.update(a,this.elapsedTime,v&&c>.72),this.alpineLake&&this.alpineLake.update(a,this.elapsedTime,w&&c>.72),this.brandStudio&&this.brandStudio.update(a,this.elapsedTime,x&&c>.72,this.shot.motion),!x&&!v&&!w&&!A&&this.screensaverLight&&(this.screensaverLight.intensity=0),(z=(I=this.callbacks).onCinemaCut)==null||z.call(I,A?this.shot.clockCut:0),v&&this.shot.motion?this.meteor.tick(performance.now()*.001,this.camera.aspect,!0):this.meteor.visible=!1,(N=this.fireworks)==null||N.update(a,this.elapsedTime,this.camera),this.composer.render()});this.canvas=e,this.callbacks=t,this.layout="garage",this.carModel=Object.hasOwn(Zt,a)?a:"su7",this.carDisplayMode=i?"solid":"particles",this.qualityKey=Le[o]?o:"medium",this.theme=s||ni(this.carModel),this.autoRotate=!0,this.clock=new $s,this.elapsedTime=0,this.sampledCache=new Map,this.introProgress=1,this.introDuration=this.getActiveDriveInProfile().duration,this.introActive=!1,this.introWaitingForModel=!1,this.modelLoadFailed=!1,this.introCompletedNotified=!1,this.carSwitchSeq=0,this.sparkleBoost=0,this.carRaycaster=new Ro,this.floorPlane=new Qs(new F(0,1,0),-ot),this.clickLocalPos=new F(0,0,0),this.clickAge=99,this.hoverLocalPos=new F(0,0,0),this.hoverTargetStrength=0,this.hoverStrength=0,this.colorState=this.createColorBag(this.theme),this.colorTarget=this.createColorBag(this.theme),this.initRendererAndScene(),this.shot=new jr(this.camera,this.controls,this.worldGroup),this.cosmicEnv=new bl,this.scene.add(this.cosmicEnv.group),this.su7Bundle=new Qn,this.worldGroup.add(this.su7Bundle.rootGroup),this.ultraBundle=new tl,this.worldGroup.add(this.ultraBundle.rootGroup),this.yu7Bundle=new ol,this.worldGroup.add(this.yu7Bundle.rootGroup),this.skynomadBundle=new cl,this.worldGroup.add(this.skynomadBundle.rootGroup),this.visionGtBundle=new pl,this.worldGroup.add(this.visionGtBundle.rootGroup),this.bundles=[this.su7Bundle,this.ultraBundle,this.yu7Bundle,this.skynomadBundle,this.visionGtBundle],this.solidFX=new yl(this.stage.uniforms),this.finishProgress=i?1:0,this.paintProgress=1,this.queuedTheme=null,this.wheelAngle=0,this.lastCarX=0;for(const r of this.bundles)r.rootGroup.visible=!1;this.stage.setModel(this.carModel),this.screensaverMode="studio",this.midnightCruise=null,this.mirrorPortal=null,this.alpineLake=null,this.brandStudio=null,this.fireworks=null,this.metamorphosis=new an({onDissolveStart:()=>{var r,l;return(l=(r=this.callbacks).onParticleDissolve)==null?void 0:l.call(r)},onLaunch:()=>{var r,l;return(l=(r=this.callbacks).onFireworkLaunch)==null?void 0:l.call(r)},onDetonate:r=>{var l,c;return(c=(l=this.callbacks).onFireworkDetonate)==null?void 0:c.call(l,r)},onReassembleStart:()=>{var r,l;return(l=(r=this.callbacks).onParticleReassemble)==null?void 0:l.call(r)},onSolidifyStart:()=>{var r,l;return(l=(r=this.callbacks).onParticleSolidify)==null?void 0:l.call(r)},onComplete:()=>{var r,l;return(l=(r=this.callbacks).onFireworkShowComplete)==null?void 0:l.call(r)}}),this.pendingIdleParticles=null,this.particlesBuiltFor=null,this.shot.onClockShotChange=r=>{var l,c;(c=(l=this.callbacks).onCinemaShotChange)==null||c.call(l,r,tt[r])},this.meteor=lc(),this.meteor.visible=!1,this.scene.add(this.meteor),this.bindPointerInteractions(),this.applyTheme(this.theme,!0),this.onResize(),this.setLayout(this.layout),this.ready=this.setCarModel(this.carModel,!0,!0),window.addEventListener("resize",this.handleResize),this.lastLoadingRenderAt=0,this.rafId=requestAnimationFrame(this.animate)}ensureFireworks(){if(!this.fireworks){const e=this.qualityKey==="low"?8500:14e3;this.fireworks=new en(e,{onLaunch:()=>{var t,a;return(a=(t=this.callbacks).onFireworkLaunch)==null?void 0:a.call(t)},onDetonate:t=>{var a,s;return(s=(a=this.callbacks).onFireworkDetonate)==null?void 0:s.call(a,t)}}),this.fireworks.setTheme(this.theme),this.fireworks.setPixelRatio(this.renderer.getPixelRatio()),this.scene.add(this.fireworks.points)}return this.fireworks}ensureMidnightCruise(){return this.midnightCruise||(this.midnightCruise=new Il(this.screensaverLight),this.midnightCruise.setModel(this.carModel),this.midnightCruise.setTheme(this.theme),this.midnightCruise.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.midnightCruise.group)),this.midnightCruise}ensureMirrorPortal(){return this.mirrorPortal||(this.mirrorPortal=new ql(this.screensaverLight),this.mirrorPortal.setModel(this.carModel),this.mirrorPortal.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.mirrorPortal.group)),this.mirrorPortal}ensureAlpineLake(){return this.alpineLake||(this.alpineLake=new Ql(this.screensaverLight),this.alpineLake.setModel(this.carModel),this.alpineLake.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.alpineLake.group)),this.alpineLake}ensureBrandStudio(){return this.brandStudio||(this.brandStudio=new nc(this.screensaverLight),this.brandStudio.setModel(this.carModel),this.brandStudio.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.brandStudio.group)),this.brandStudio}getActiveDriveInProfile(){return Zt[this.carModel]||Zt.su7}setLayout(e){var a,s;const t=this.layout.startsWith("act")&&e.startsWith("act")&&this.introProgress===1&&this.layout!==e;this.layout!==e&&(this.pendingShow=null,(a=this.fireworks)==null||a.clear(),this.cancelFireworkShow()),this.layout=e,this.controls.enabled=!0,e==="clock"?this.screensaverMode==="studio"?this.ensureBrandStudio():this.screensaverMode==="portal"?this.ensureMirrorPortal():this.screensaverMode==="alpine"?this.ensureAlpineLake():this.screensaverMode==="cinema"?this.ensureMidnightCruise():this.ensureActiveCarParticles():e==="act1"?this.ensureActiveCarParticles():e==="garage"&&(this.carDisplayMode!=="solid"?this.ensureActiveCarParticles():(s=this.getActiveCarBundle())!=null&&s.prepared&&this.scheduleIdleParticles(160)),e!=="garage"&&e!=="clock"&&this.carDisplayMode!=="solid"&&this.setCarDisplayMode("solid"),e!=="garage"&&e!=="clock"&&(this.finishProgress=1),e!=="act2"&&e!=="clock"&&(this.wheelAngle=this.wheelAngle%(Math.PI*2)),this.introActive=!1,this.introWaitingForModel=!1,this.introProgress=1,this.solidFX.reset(),this.shot.setLayout(e,this.getActiveDriveInProfile(),t),this.controls.update(),this.shot.frame(1)}getActiveCarBundle(){return this.getBundleByKey(this.carModel)}getBundleByKey(e){return e==="ultra"?this.ultraBundle:e==="yu7"?this.yu7Bundle:e==="skynomad"?this.skynomadBundle:e==="visiongt"?this.visionGtBundle:this.su7Bundle}async setCarModel(e,t=!1,a=!1){var l,c,h,d,u,p,g,x,v,w,A,f,m,k,b,T;const s=Object.hasOwn(Zt,e)?e:"su7",i=this.getBundleByKey(s),o=++this.carSwitchSeq;if(!i.prepared){a||(c=(l=this.callbacks).onCarModelLoading)==null||c.call(l,s,!0);try{if(await i.load(),o!==this.carSwitchSeq)return null;i.setTheme(this.theme,!0),i.setDisplayMode(this.carDisplayMode),s===this.carModel&&(this.stage.setModel(s),(h=this.midnightCruise)==null||h.setModel(s),(d=this.mirrorPortal)==null||d.setModel(s),(u=this.alpineLake)==null||u.setModel(s),(p=this.brandStudio)==null||p.setModel(s),this.shot.positions||(this.shot.positions=qs(i))),await this.primeVehicle(i)}catch(y){return o!==this.carSwitchSeq?null:(this.stage.body||(this.modelLoadFailed=!0,this.buildParticles(this.qualityKey),this.introWaitingForModel=!1,this.introProgress=1),console.warn(s+" GLB load failed:",y),!1)}finally{!a&&o===this.carSwitchSeq&&((x=(g=this.callbacks).onCarModelLoading)==null||x.call(g,s,!1))}}if(o!==this.carSwitchSeq)return null;const r=s!==this.carModel;if(r&&this.cancelFireworkShow(),r||!i.rootGroup.visible||this.modelLoadFailed){this.carModel=s,this.stage.setModel(s),(v=this.midnightCruise)==null||v.setModel(s),(w=this.mirrorPortal)==null||w.setModel(s),(A=this.alpineLake)==null||A.setModel(s),(f=this.brandStudio)==null||f.setModel(s),this.carDisplayMode!=="solid"||this.layout==="act1"||this.layout==="clock"&&this.screensaverMode==="galaxy"||this.introWaitingForModel||!t&&this.layout!=="setup"&&this.layout!=="garage"?this.applyActiveCarParticlesToGeometry():(this.shot.positions=qs(i),this.particlesBuiltFor=null,this.layout==="garage"&&this.scheduleIdleParticles(180)),this.modelLoadFailed=!1;for(const E of this.bundles)E.rootGroup.visible=E===i;i.setTheme(this.theme,!0),i.setDisplayMode(this.carDisplayMode),this.introWaitingForModel||!t&&this.layout!=="setup"?this.startCarDriveIn(this.introWaitingForModel):this.setLayout(this.layout)}return a?(k=(m=this.callbacks).onModelReady)==null||k.call(m,s):r&&((T=(b=this.callbacks).onCarModelChange)==null||T.call(b,s)),!0}async primeVehicle(e){if(!e.prepared){if(e.preparing)return e.preparing;e.preparing=this.warmVehicle(e);try{await e.preparing,e.prepared=!0}finally{e.preparing=null}}}ensureStudioEnvironment(){return this.envRenderTarget||(this.envRenderTarget=hr(this.renderer),this.scene.environment=this.envRenderTarget.texture),this.envRenderTarget}async warmVehicle(e){this.ensureStudioEnvironment(),this.stage.bindShell(e),cr(e,this.stage.uniforms);const t=this.renderer,a=t.getRenderTarget();let s=null;try{s=new Qe(8,8,{type:Ze});const i=t.extensions.has("KHR_parallel_shader_compile"),o=h=>i?t.compileAsync(h,this.camera,this.scene):t.compile(h,this.camera,this.scene);let r;try{t.setRenderTarget(s),r=Promise.all([o(e.solidGroup),o(this.stage.group)])}finally{t.setRenderTarget(a)}await r;const l=[e.rootGroup.visible,e.solidGroup.visible],c=t.getRenderTarget();try{e.rootGroup.visible=!0,e.solidGroup.visible=!0,t.setRenderTarget(s),t.render(this.scene,this.camera)}finally{t.setRenderTarget(c),e.rootGroup.visible=l[0],e.solidGroup.visible=l[1]}}catch(i){t.setRenderTarget(a),console.warn("Offscreen vehicle warm-up skipped:",i)}finally{s==null||s.dispose()}}ensureActiveCarParticles(){const e=this.carModel+":"+Le[this.qualityKey].particleCount;this.particlesBuiltFor===e&&this.stage.body||this.applyActiveCarParticlesToGeometry()}scheduleIdleParticles(e=220){this.pendingIdleParticles&&(clearTimeout(this.pendingIdleParticles),this.pendingIdleParticles=null),this.pendingIdleParticles=setTimeout(()=>{this.pendingIdleParticles=null;const t=()=>{var a,s,i;(a=this.getActiveCarBundle())!=null&&a.prepared&&(this.ensureActiveCarParticles(),(i=(s=this.callbacks).onStageReady)==null||i.call(s))};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:1200}):t()},e)}applyActiveCarParticlesToGeometry(){var i,o,r,l;const e=this.getActiveCarBundle();if(!(e!=null&&e.loaded))return;const t=Le[this.qualityKey].particleCount,a=this.carModel+":"+t;let s=this.sampledCache.get(a);if(!s){if(s=e.sampleParticles(t),!s)return;this.sampledCache.set(a,s)}this.particlesBuiltFor=a,this.stage.setModel(this.carModel),(i=this.midnightCruise)==null||i.setModel(this.carModel),(o=this.mirrorPortal)==null||o.setModel(this.carModel),(r=this.alpineLake)==null||r.setModel(this.carModel),(l=this.brandStudio)==null||l.setModel(this.carModel),this.shot.positions=s.positions,this.stage.setShape(s),this.stage.bindShell(e)}createColorBag(e){return{primary:new S(e.primary),secondary:new S(e.secondary),deep:new S(e.deep),highlight:new S(e.highlight),stardust:new S(e.stardust),ribbon:new S(e.ribbon),halo:new S(e.halo),carBody:new S(e.carBody),carShadow:new S(e.carShadow),fog:new S(e.fogColor)}}initRendererAndScene(){this.scene=new Zs,this.scene.fog=new Eo(this.theme.fogColor,.011);const e=window.innerWidth,t=window.innerHeight;if(this.camera=new Ht(45,e/Math.max(1,t),.15,620),this.camera.position.copy(this.getActiveDriveInProfile().camEnd),this.renderer=new zo({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setSize(e,t,!1),this.renderer.toneMapping=Fo,this.renderer.toneMappingExposure=.96,this.renderer.outputColorSpace=Lt,this.envRenderTarget=null,this.scene.environment=null,this.scene.environmentIntensity=1.05,this.studioLights=dr(this.scene),this.screensaverLight=new Gt("#e8f1ff",0,28,1.35),this.screensaverLight.position.set(0,3.65,.72),this.scene.add(this.screensaverLight),this.controls=new jo(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.rotateSpeed=.65,this.controls.zoomSpeed=.85,this.controls.minDistance=4.8,this.controls.maxDistance=38,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.copy(this.getActiveDriveInProfile().tgtEnd),this.worldGroup=new Q,this.scene.add(this.worldGroup),this.composer=new gr(this.renderer),this.renderPass=new br(this.scene,this.camera),this.bloomPass=new Ot(new Z(e,t),.43,.42,.48),this.bloomFireflyUniform={value:0},this.bloomPass.materialHighPassFilter){const a=this.bloomPass.materialHighPassFilter;a.uniforms.uFireflyCap=this.bloomFireflyUniform,a.fragmentShader=a.fragmentShader.replace("uniform float smoothWidth;",`uniform float smoothWidth;
uniform float uFireflyCap;`).replace("gl_FragColor = mix( outputColor, texel, alpha );",`vec3 safeRgb = (any(isnan(texel.rgb)) || any(isinf(texel.rgb))) ? vec3(0.0) : max(texel.rgb, vec3(0.0));
vec3 bloomSrc = safeRgb / (1.0 + max(safeRgb.r, max(safeRgb.g, safeRgb.b)) * 0.48 * uFireflyCap);
gl_FragColor = mix( outputColor, vec4(bloomSrc, texel.a), alpha );`),a.needsUpdate=!0}this.stage=new Kr(this.scene,this.worldGroup,Le[this.qualityKey]),this.mirrorPass={enabled:!0,needsSwap:!1,clear:!1,renderToScreen:!1,setSize(){},render:a=>{var s,i,o,r;(s=this.mirrorPortal)!=null&&s.group.visible&&this.mirrorPortal.renderReflection(a,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.meteor]),(i=this.alpineLake)!=null&&i.group.visible&&this.alpineLake.renderReflection(a,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor]),(o=this.brandStudio)!=null&&o.group.visible&&this.brandStudio.renderReflection(a,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor]),(r=this.midnightCruise)!=null&&r.group.visible&&this.midnightCruise.renderReflection(a,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor])}},this.composer.addPass(this.mirrorPass),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.stage.grade)}buildParticles(e){var a;const t=Le[e]||Le.medium;if(!this.modelLoadFailed||(a=this.getActiveCarBundle())!=null&&a.loaded)this.applyActiveCarParticlesToGeometry();else{const s=Mr(t.particleCount);this.shot.positions=s.carPositions,this.stage.setShape({positions:s.carPositions,normals:s.carNormals,roles:s.carRoles})}}raycastCarAtNDC(e,t){const a=this.getActiveCarBundle();if(!(a!=null&&a.loaded)||a.raycastMeshes.length===0)return null;this.carRaycaster.setFromCamera(new Z(e,t),this.camera);const s=this.carRaycaster.intersectObjects(a.raycastMeshes,!1);if(s.length===0)return null;const i=s[0],o=i.point.clone(),r=this.worldGroup.worldToLocal(o.clone());return{worldPt:o,localPt:r,part:i.object.userData.su7Part||"body_paint"}}raycastFloorOrAirAtNDC(e,t){this.carRaycaster.setFromCamera(new Z(e,t),this.camera);const a=new F;if(this.carRaycaster.ray.intersectPlane(this.floorPlane,a)&&a.length()<34)return{worldPt:a,onFloor:!0};const s=new F;return this.carRaycaster.ray.at(12,s),{worldPt:s,onFloor:!1}}triggerSolidCarShowroomClick(e=new F(0,-.35,0)){this.solidFX.triggerClick(e),this.callbacks.onClickEffect&&this.callbacks.onClickEffect(!0)}triggerCarShockwave(e=new F(0,-.35,0),t=null){if(this.carDisplayMode==="solid"){this.triggerSolidCarShowroomClick(e);return}this.clickLocalPos.copy(e),this.clickAge=0;const a=t||this.worldGroup.localToWorld(e.clone());this.cosmicEnv&&this.cosmicEnv.triggerClickBurst(a,!0),this.callbacks.onClickEffect&&this.callbacks.onClickEffect(!0)}bindPointerInteractions(){let e=0,t=0,a=0,s=0;this.canvas.addEventListener("pointermove",i=>{var d,u,p,g,x;const o=performance.now();if(o-s<22)return;s=o;const r=this.canvas.getBoundingClientRect(),l=(i.clientX-r.left)/r.width*2-1,c=-((i.clientY-r.top)/r.height)*2+1;if(!this.introActive&&(!this.metamorphosis.active||this.metamorphosis.carPresence>.7)){const v=this.raycastCarAtNDC(l,c);if(v){this.canvas.style.cursor="pointer",this.carDisplayMode==="solid"?(this.hoverTargetStrength=0,this.solidFX.setHover(v.localPt),(d=this.cosmicEnv)==null||d.setFloorHover(null,!1)):(this.solidFX.setHover(null),this.hoverLocalPos.lerp(v.localPt,.45),this.hoverTargetStrength=1,(u=this.cosmicEnv)==null||u.setFloorHover(v.worldPt,!0),(p=this.cosmicEnv)==null||p.emitPointerTrail(v.worldPt));return}}this.hoverTargetStrength=0,this.solidFX.setHover(null);const h=this.raycastFloorOrAirAtNDC(l,c);(g=this.cosmicEnv)==null||g.setFloorHover(h.worldPt,h.onFloor),(x=this.cosmicEnv)==null||x.emitPointerTrail(h.worldPt),this.canvas.style.cursor="grab"}),this.canvas.addEventListener("pointerleave",()=>{var i;this.hoverTargetStrength=0,this.solidFX.setHover(null),(i=this.cosmicEnv)==null||i.setFloorHover(null,!1)}),this.canvas.addEventListener("pointerdown",i=>{e=i.clientX,t=i.clientY,a=performance.now()}),this.canvas.addEventListener("pointerup",i=>{var p,g,x;const o=Math.hypot(i.clientX-e,i.clientY-t),r=performance.now()-a;if(o>8||r>400)return;const l=this.canvas.getBoundingClientRect(),c=(i.clientX-l.left)/l.width*2-1,h=-((i.clientY-l.top)/l.height)*2+1,d=!this.metamorphosis.active||this.metamorphosis.carPresence>.7?this.raycastCarAtNDC(c,h):null;if(d){this.triggerCarShockwave(d.localPt,d.worldPt);return}const u=this.raycastFloorOrAirAtNDC(c,h);if((p=this.cosmicEnv)==null||p.triggerClickBurst(u.worldPt,!1),this.carDisplayMode!=="solid"){const v=this.worldGroup.worldToLocal(u.worldPt.clone()).clampLength(0,4.8);this.clickLocalPos.copy(v),this.clickAge=0}this.triggerSparkle(),(x=(g=this.callbacks).onClickEffect)==null||x.call(g,!1)})}setCarDisplayMode(e){this.cancelFireworkShow(),this.carDisplayMode=e==="solid"?"solid":"particles",this.carDisplayMode!=="solid"&&this.ensureActiveCarParticles();for(const t of this.bundles)t.setDisplayMode(this.carDisplayMode);this.solidFX.reset(),this.hoverTargetStrength=0,this.clickAge=99,this.callbacks.onCarDisplayModeChange&&this.callbacks.onCarDisplayModeChange(this.carDisplayMode)}setScreensaverMode(e){var s,i;const t=e==="studio"?"studio":e==="cinema"?"cinema":e==="galaxy"?"galaxy":e==="alpine"?"alpine":"portal";this.screensaverMode=t,this.layout==="clock"&&(t==="studio"?this.ensureBrandStudio():t==="portal"?this.ensureMirrorPortal():t==="alpine"?this.ensureAlpineLake():t==="cinema"?this.ensureMidnightCruise():this.ensureActiveCarParticles()),this.shot.setClockMode(t);const a=t==="studio"?this.brandStudio?this.brandStudio.getMood():Oe[0]:t==="alpine"?this.alpineLake?this.alpineLake.getMood():je[0]:t==="cinema"?this.midnightCruise?this.midnightCruise.getMood():Ye[0]:this.mirrorPortal?this.mirrorPortal.getMood():Fe[sa()];return(i=(s=this.callbacks).onScreensaverModeChange)==null||i.call(s,t,a),t}toggleScreensaverMode(){const e=["studio","portal","alpine","cinema","galaxy"],t=e.indexOf(this.screensaverMode);return this.setScreensaverMode(e[(t+1)%e.length])}cyclePortalMood(){var t,a;const e=this.screensaverMode==="studio"?this.ensureBrandStudio().cycleMood():this.screensaverMode==="alpine"?this.ensureAlpineLake().cycleMood():this.screensaverMode==="cinema"?this.ensureMidnightCruise().cycleMood():this.ensureMirrorPortal().cycleMood();return(a=(t=this.callbacks).onPortalMoodChange)==null||a.call(t,e),e}setPortalMood(e,t=!1){var i,o,r,l,c,h,d,u;if(this.screensaverMode==="studio"){const p=typeof e=="string"?Math.max(0,Oe.findIndex(x=>x.id===e)):e,g=this.ensureBrandStudio().setMood(p,t);return(o=(i=this.callbacks).onPortalMoodChange)==null||o.call(i,g),g}if(this.screensaverMode==="alpine"){const p=typeof e=="string"?Math.max(0,je.findIndex(x=>x.id===e)):e,g=this.ensureAlpineLake().setMood(p,t);return(l=(r=this.callbacks).onPortalMoodChange)==null||l.call(r,g),g}if(this.screensaverMode==="cinema"){const p=typeof e=="string"?Math.max(0,Ye.findIndex(x=>x.id===e)):e,g=this.ensureMidnightCruise().setMood(p,t);return(h=(c=this.callbacks).onPortalMoodChange)==null||h.call(c,g),g}const a=typeof e=="string"?Math.max(0,Fe.findIndex(p=>p.id===e)):e,s=this.ensureMirrorPortal().setMood(a,t);return(u=(d=this.callbacks).onPortalMoodChange)==null||u.call(d,s),s}nextClockShot(){this.screensaverMode==="cinema"&&this.shot.nextClockShot()}setClockShot(e,t=!1){this.screensaverMode!=="cinema"&&this.setScreensaverMode("cinema"),this.shot.setClockShot(e,t)}getCinemaState(){const e=tt[this.shot.clockShot]||tt[0],t=this.screensaverMode==="studio"?this.brandStudio?this.brandStudio.getMood():Oe[0]:this.screensaverMode==="alpine"?this.alpineLake?this.alpineLake.getMood():je[0]:this.screensaverMode==="cinema"?this.midnightCruise?this.midnightCruise.getMood():Ye[0]:this.mirrorPortal?this.mirrorPortal.getMood():Fe[sa()];return{mode:this.screensaverMode,mood:t.id,moodName:t.name,studioOpacity:this.brandStudio?this.brandStudio.opacity:0,portalOpacity:this.mirrorPortal?this.mirrorPortal.opacity:0,alpineOpacity:this.alpineLake?this.alpineLake.opacity:0,wheelAngle:this.wheelAngle,shot:this.shot.clockShot,code:e.code,name:e.name,cut:this.shot.clockCut,manual:this.shot.manual,cruiseOpacity:this.midnightCruise?this.midnightCruise.opacity:0,scroll:this.midnightCruise?this.midnightCruise.scroll:0}}resetCamera(){this.setLayout(this.layout)}applyTheme(e,t=!1){var i,o;if(!t&&this.paintProgress<1){this.queuedTheme=e.id===this.theme.id?null:e;return}if(this.queuedTheme=null,!t&&e.id===this.theme.id)return;const a=this.getActiveCarBundle().targetPaintColor,s=this.stage.uniforms;s.uPaintDelta.value.setFromColor(a).negate(),this.paintProgress=t?1:0,s.uPaintPhase.value=this.paintProgress,this.theme=e,this.colorTarget=this.createColorBag(e),t&&(Object.keys(this.colorState).forEach(r=>this.colorState[r].copy(this.colorTarget[r])),this.syncColorUniforms()),(i=this.fireworks)==null||i.setTheme(e);for(const r of this.bundles)r.setTheme(e,t);s.uPaintDelta.value.add(new F().setFromColor(this.getActiveCarBundle().targetPaintColor)),this.stage.setTheme(e,t?1:0),(o=this.midnightCruise)==null||o.setTheme(e)}syncColorUniforms(){this.cosmicEnv&&this.cosmicEnv.setColors(this.colorState.primary,this.colorState.secondary,this.colorState.highlight,this.colorState.stardust),this.scene&&this.scene.fog&&this.scene.fog.color.copy(this.colorState.fog)}setQuality(e){if(!Le[e]||e===this.qualityKey)return;this.qualityKey=e;const t=Le[e];this.buildParticles(e),this.stage.setQuality(t),this.syncColorUniforms(),this.onResize()}setAutoRotate(e){this.autoRotate=e}startCarDriveIn(e=!0){var a;this.ensureActiveCarParticles();const t=this.getActiveDriveInProfile();this.solidFX.reset(),this.pendingShow=null,(a=this.fireworks)==null||a.clear(),this.cancelFireworkShow(),this.shot.setLayout(this.layout,t,!1),this.introDuration=t.duration,this.introWaitingForModel=!this.getActiveCarBundle().prepared&&!this.modelLoadFailed,this.introProgress=0,this.introActive=!this.introWaitingForModel,this.introCompletedNotified=!e,this.clickAge=99,this.shot.drive(0)}replayIntro(){this.startCarDriveIn(!0)}snapIntroAt(e){this.introProgress=G.clamp(e,0,1),this.introWaitingForModel=!1,this.introActive=!1,this.shot.drive(this.introProgress)}triggerFireworks(e="你好 2027"){if(this.layout==="act4"&&this.shot.glide){this.pendingShow=e;return}this.pendingShow=null,this.ensureFireworks().launchShow(e,this.camera,this.controls.target,this.layout==="act4")}triggerFireworkMetamorphosis(){var t;if(this.layout==="clock")return!1;const e=this.getActiveCarBundle();return!(e!=null&&e.prepared)&&!this.modelLoadFailed?!1:(this.ensureActiveCarParticles(),this.pendingShow=null,(t=this.fireworks)==null||t.clear(),this.introActive=!1,this.introProgress=1,this.solidFX.reset(),this.hoverTargetStrength=0,this.clickAge=99,this.shot.manual=!1,this.metamorphosis.start({startSolid:this.carDisplayMode==="solid"&&e.prepared===!0,theme:this.theme}),document.body.classList.add("fw-show"),!0)}cancelFireworkShow(){var a,s;if(document.body.classList.remove("fw-show"),!((a=this.metamorphosis)!=null&&a.active))return;const e=this.metamorphosis.returnToSolid;this.metamorphosis.cancel(),this.shot.fireworkSky=0,this.finishProgress=this.carDisplayMode==="solid"||e?1:0;const t=(s=this.stage)==null?void 0:s.uniforms;t&&(t.uFwActive.value=0,t.uFwTime.value=0,t.uFwFlash.value=0)}snapFireworkShowAt(e,t=!0){var a;this.ensureActiveCarParticles(),(a=this.fireworks)==null||a.clear(),this.introActive=!1,this.introProgress=1,this.shot.manual=!1,this.metamorphosis.snapAt(e,{startSolid:t,theme:this.theme}),this.shot.fireworkSky=this.metamorphosis.skyCamera,this.shot.park(0,!1),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.shot.frame(1)}triggerSparkle(){this.sparkleBoost=1}applyHandOrbit(e,t,a){if(this.shot.manual=!0,this.worldGroup.rotation.y+=e*2.4,Math.abs(t)>.001||Math.abs(a)>.001){const s=this.camera.position.clone().sub(this.controls.target),i=new ta().setFromVector3(s);i.phi=G.clamp(i.phi-t*1.4,.35,Math.PI*.49),i.radius=G.clamp(i.radius+a*12,5.2,this.controls.maxDistance),s.setFromSpherical(i),this.camera.position.copy(this.controls.target).add(s)}}handlePinchAction(e,t){const a=this.raycastCarAtNDC(e,t);return this.triggerCarShockwave(a==null?void 0:a.localPt),this.triggerSparkle(),"sparkle"}onResize(){var o,r,l,c;const e=window.innerWidth,t=window.innerHeight,a=Le[this.qualityKey]||Le.medium,s=Math.min(window.devicePixelRatio||1,a.maxPixelRatio);this.shot.resize(),this.renderer.setPixelRatio(s),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(s),this.composer.setSize(e,t);const i=Math.min(.75*s,a.bloomResolutionScale*1.4);this.bloomPass.setSize(Math.max(1,Math.floor(e*i)),Math.max(1,Math.floor(t*i))),this.stage.setSize(e,t,s),(o=this.mirrorPortal)==null||o.setSize(e,t,s),(r=this.alpineLake)==null||r.setSize(e,t,s),(l=this.brandStudio)==null||l.setSize(e,t,s),(c=this.midnightCruise)==null||c.setSize(e,t,s),this.cosmicEnv&&this.cosmicEnv.setPixelRatio(s),this.fireworks&&this.fireworks.setPixelRatio(s)}capturePosterFrame(){const a=document.createElement("canvas");a.width=1440,a.height=1e3;const s=this.camera.clone();s.aspect=1440/1e3,s.position.sub(this.controls.target).setLength(this.shot.baseDistance).add(this.controls.target);const{renderer:i,stage:o,composer:r,fireworks:l}=this,c=i.getSize(new Z),h=i.getPixelRatio(),d=l?l.points.visible:!1,u=this.midnightCruise?this.midnightCruise.group.visible:!1,p=this.mirrorPortal?this.mirrorPortal.group.visible:!1,g=this.alpineLake?this.alpineLake.group.visible:!1,x=this.brandStudio?this.brandStudio.group.visible:!1,v=this.meteor.visible,w=this.introProgress,A=o.uniforms.uSolid.value,f=o.uniforms.uFwActive.value,m=o.uniforms.uFwFlash.value,k=this.worldGroup.position.x,b=this.getActiveCarBundle(),T=[b.solidGroup,b.occluderGroup,o.group,o.carEffects],y=T.map(E=>E.visible);try{this.worldGroup.position.x=0,o.uniforms.uFwActive.value=0,o.uniforms.uFwFlash.value=0,this.shot.frame(1,s),i.setDrawingBufferSize(1440,1e3,1),r.setSize(1440/h,1e3/h),this.renderPass.camera=s,l&&(l.points.visible=!1),this.midnightCruise&&(this.midnightCruise.group.visible=!1),this.mirrorPortal&&(this.mirrorPortal.group.visible=!1),this.alpineLake&&(this.alpineLake.group.visible=!1),this.brandStudio&&(this.brandStudio.group.visible=!1),this.meteor.visible=!1,b.solidGroup.visible=!!b.prepared,b.occluderGroup.visible=!b.prepared,o.group.visible=o.carEffects.visible=!0,o.setSize(1440,1e3,1),o.update(s,1,this.elapsedTime,1,b.prepared?1:0,this.cosmicEnv,!1),r.render(),a.getContext("2d").drawImage(this.canvas,0,0)}finally{this.midnightCruise&&(this.midnightCruise.group.visible=u),this.mirrorPortal&&(this.mirrorPortal.group.visible=p),this.alpineLake&&(this.alpineLake.group.visible=g),this.brandStudio&&(this.brandStudio.group.visible=x),this.meteor.visible=v,this.worldGroup.position.x=k,this.renderPass.camera=this.camera,l&&(l.points.visible=d),T.forEach((E,C)=>{E.visible=y[C]}),o.uniforms.uFwActive.value=f,o.uniforms.uFwFlash.value=m,i.setDrawingBufferSize(c.x,c.y,h),this.onResize(),o.update(this.camera,w,this.elapsedTime,1,A,this.cosmicEnv),r.render()}return a}dispose(){var e,t,a,s,i,o;this.pendingIdleParticles&&clearTimeout(this.pendingIdleParticles),cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),(e=this.fireworks)==null||e.dispose(),(t=this.midnightCruise)==null||t.dispose(),(a=this.mirrorPortal)==null||a.dispose(),(s=this.alpineLake)==null||s.dispose(),(i=this.brandStudio)==null||i.dispose(),this.meteor.geometry.dispose(),this.meteor.material.dispose(),(o=this.cosmicEnv)==null||o.dispose(),this.envRenderTarget&&this.envRenderTarget.dispose(),this.stage.dispose(),this.bloomPass.dispose(),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose()}}const oe={F1:43.65,G1:49,Ab1:51.91,A1:55,Bb1:58.27,B1:61.74,C2:65.41,Db2:69.3,D2:73.42,Eb2:77.78,E2:82.41,F2:87.31,"F#2":92.5,G2:98,Ab2:103.83,A2:110,Bb2:116.54,B2:123.47,C3:130.81,Db3:138.59,D3:146.83,Eb3:155.56,E3:164.81,F3:174.61,"F#3":185,G3:196,Ab3:207.65,A3:220,Bb3:233.08,B3:246.94,C4:261.63,Db4:277.18,D4:293.66,Eb4:311.13,E4:329.63,F4:349.23,"F#4":369.99,G4:392,Ab4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,Db5:554.37,D5:587.33,Eb5:622.25,E5:659.25,F5:698.46,"F#5":739.99,G5:783.99,Ab5:830.61,A5:880,Bb5:932.33,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51},qe=[{id:"soft",short:"柔和",name:"星野柔光 · 柔和舒缓",bpm:74,style:"soft",bars:[{bass:"D2",pad:["D3","A3","E4","F#4"],keys:{0:"F#4",3:"A4",6:"E5",10:"D5",14:"A4"},melody:{4:"A5",12:"F#5"}},{bass:"B1",pad:["B2","F#3","D4","A4"],keys:{0:"D4",3:"F#4",6:"A4",10:("C#5"in oe,"Db5"),14:"A4"},melody:{4:"E5",10:"D5"}},{bass:"G1",pad:["G2","D3","A3","B3","F#4"],keys:{0:"B4",3:"D5",6:"F#5",10:"A5",14:"F#5"},melody:{2:"B5",12:"A5"}},{bass:"A1",pad:["A2","E3","B3","Db4","F#4"],keys:{0:"Db5",3:"E5",6:"A5",10:"F#5",14:"E5"},melody:{6:"E5",12:"Db5"}},{bass:"D2",pad:["D3","F#3","A3","E4"],keys:{0:"A4",4:"E5",7:"F#5",10:"A5",14:"E5"},melody:{0:"D6",8:"A5",12:"F#5"}},{bass:"B1",pad:["B2","D3","F#3","A3","E4"],keys:{0:"F#4",3:"A4",6:"D5",10:"E5",14:"D5"},melody:{2:"A5",10:"F#5"}},{bass:"G1",pad:["G2","B2","D3","F#3","A3"],keys:{0:"D4",3:"A4",6:"B4",10:"D5",14:"F#5"},melody:{4:"A5",12:"B5"}},{bass:"A1",pad:["A2","E3","G3","B3","D4"],keys:{0:"E4",4:"A4",8:"B4",12:"E5"},melody:{0:"A5",8:"F#5",14:"E5"}}]},{id:"sport",short:"运动",name:"疾风赛道 · 运动燃感",bpm:124,style:"sport",bars:[{bass:"F1",bassHigh:"F2",pad:["F3","Ab3","C4","G4"],lead:{0:"C5",3:"Eb5",6:"F5",10:"G5",12:"Ab5",14:"G5"},arp:["F4","C5","Ab4","Eb5","F4","C5","G4","Eb5"]},{bass:"Db2",bassHigh:"Db3",pad:["Db3","F3","Ab3","C4"],lead:{0:"F5",3:"Eb5",6:"C5",10:"Ab4",14:"Bb4"},arp:["Db4","Ab4","F4","C5","Db4","Ab4","F4","Eb5"]},{bass:"Ab1",bassHigh:"Ab2",pad:["Ab2","Eb3","G3","C4"],lead:{0:"C5",3:"Eb5",6:"G5",10:"Ab5",12:"Bb5",14:"Ab5"},arp:["Ab4","Eb5","C5","G5","Ab4","Eb5","C5","F5"]},{bass:"Eb2",bassHigh:"Eb3",pad:["Eb3","G3","Bb3","F4"],lead:{0:"G5",4:"F5",8:"Eb5",12:("D5"in oe,"Bb4"),14:"C5"},arp:["Eb4","Bb4","G4","F5","Eb4","Bb4","G4","Eb5"]},{bass:"F1",bassHigh:"F2",pad:["F3","C4","Eb4","Ab4"],lead:{0:"Ab5",3:"G5",6:"F5",8:"C6",11:"Bb5",14:"Ab5"},arp:["F4","Ab4","C5","F5","Eb5","C5","Ab4","G4"]},{bass:"Db2",bassHigh:"Db3",pad:["Db3","Ab3","C4","F4"],lead:{0:"F5",3:"Ab5",6:"Bb5",10:"Ab5",14:"G5"},arp:["Db4","F4","Ab4","C5","F5","C5","Ab4","F4"]},{bass:"Bb1",bassHigh:"Bb2",pad:["Bb2","F3","Ab3","Db4"],lead:{0:"F5",3:"Eb5",6:"Db5",10:"Eb5",12:"F5",14:"G5"},arp:["Bb3","F4","Ab4","Db5","F5","Db5","Ab4","F4"]},{bass:"C2",bassHigh:"C3",pad:["C3","G3","Bb3","Eb4"],lead:{0:"G5",3:"Ab5",6:"Bb5",10:"C6",14:"G5"},arp:["C4","G4","Bb4","Eb5","G5","Eb5","C5","Bb4"],fill:!0}]},{id:"drive",short:"巡航",name:"午夜巡航 · 公路驾驶",bpm:104,style:"drive",bars:[{bass:"A1",bassOct:"A2",pad:["A3","C4","E4","B4"],arp:["E4","A4","C5","E5","B4","A4","E4","C5"],hook:{0:"E5",6:"D5",8:"C5",14:"B4"}},{bass:"F1",bassOct:"F2",pad:["F3","A3","C4","E4"],arp:["C4","F4","A4","C5","E5","C5","A4","G4"],hook:{0:"A4",6:"C5",8:"E5",14:"D5"}},{bass:"C2",bassOct:"C3",pad:["C3","G3","B3","E4"],arp:["G4","B4","C5","E5","G5","E5","D5","B4"],hook:{0:"G5",6:"E5",8:"D5",14:"C5"}},{bass:"G1",bassOct:"G2",pad:["G3","B3","D4","E4"],arp:["D4","G4","B4","D5","E5","D5","B4","A4"],hook:{0:"B4",6:"D5",10:"E5",14:"D5"}},{bass:"D2",bassOct:"D3",pad:["D3","F3","A3","E4"],arp:["A4","D5","E5","F5","A5","F5","E5","D5"],hook:{0:"F5",6:"E5",8:"D5",12:"C5",14:"A4"}},{bass:"F1",bassOct:"F2",pad:["F3","A3","C4","G4"],arp:["C4","F4","A4","E5","G5","E5","C5","A4"],hook:{0:"C5",6:"E5",10:"G5",14:"E5"}},{bass:"E2",bassOct:"E3",pad:["E3","G3","B3","D4"],arp:["B4","D5","E5","G5","B5","G5","E5","D5"],hook:{0:"E5",4:"G5",8:"B5",14:"A5"}},{bass:"G1",bassOct:"G2",pad:["G3","C4","D4","G4"],arp:["D4","G4","A4","B4","D5","B4","A4","G4"],hook:{0:"G5",6:"E5",10:"D5",14:"B4"},fill:!0}]}];qe.map((n,e)=>({index:e,id:n.id,short:n.short,name:n.name}));class hc{constructor(){this.ctx=null,this.masterGain=null,this.musicBus=null,this.compressor=null,this.reverbSend=null,this.delayLeft=null,this.delayRight=null,this.noiseBuffer=null,this.desiredOn=!0,this.enabled=!1,this.trackIndex=0,this.barIndex=0,this.stepInBar=0,this.timerId=null,this.nextStepTime=0}buildReverbImpulse(e,t=2.3,a=2.6){const s=e.sampleRate,i=Math.floor(s*t),o=e.createBuffer(2,i,s);for(let r=0;r<2;r++){const l=o.getChannelData(r);let c=0;for(let h=0;h<i;h++){const d=h/i,u=Math.pow(1-d,a)*Math.min(1,h/(s*.018)),p=Math.random()*2-1,g=.24+.55*d;c=c*g+p*(1-g),l[h]=c*u}}return o}buildNoiseBuffer(e){const t=Math.floor(e.sampleRate*1),a=e.createBuffer(1,t,e.sampleRate),s=a.getChannelData(0);for(let i=0;i<t;i++)s[i]=Math.random()*2-1;return a}ensureContext(){if(this.ctx)return!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;const t=new e;this.ctx=t,this.noiseBuffer=this.buildNoiseBuffer(t),this.masterGain=t.createGain(),this.masterGain.gain.value=1e-4,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=3.8,this.compressor.attack.value=.008,this.compressor.release.value=.18,this.musicBus=t.createGain(),this.musicBus.gain.value=1,this.musicBus.connect(this.masterGain),this.masterGain.connect(this.compressor),this.compressor.connect(t.destination);const a=t.createConvolver();a.buffer=this.buildReverbImpulse(t,2.35,2.5);const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=3200;const i=t.createGain();i.gain.value=.36,this.reverbSend=t.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(a),a.connect(s),s.connect(i),i.connect(this.musicBus),this.delayLeft=t.createDelay(1.2),this.delayRight=t.createDelay(1.2),this.delayLeft.delayTime.value=.36,this.delayRight.delayTime.value=.27;const o=t.createGain(),r=t.createGain();o.gain.value=.34,r.gain.value=.34;const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=2300;const c=t.createGain();c.gain.value=.28;const h=t.createStereoPanner?t.createStereoPanner():null,d=t.createStereoPanner?t.createStereoPanner():null;return h&&d?(h.pan.value=-.58,d.pan.value=.58,this.delayLeft.connect(l),l.connect(o),o.connect(this.delayRight),this.delayRight.connect(r),r.connect(this.delayLeft),this.delayLeft.connect(h),this.delayRight.connect(d),h.connect(c),d.connect(c)):(this.delayLeft.connect(l),l.connect(o),o.connect(this.delayLeft),l.connect(c)),c.connect(this.musicBus),!0}getCurrentTrackIndex(){return this.trackIndex}getCurrentTrack(){return qe[this.trackIndex]}getCurrentTrackName(){return qe[this.trackIndex].name}syncDelayToTrack(e){if(!this.ctx||!this.delayLeft||!this.delayRight)return;const t=60/e.bpm,a=this.ctx.currentTime;this.delayLeft.delayTime.setTargetAtTime(t*.75,a,.08),this.delayRight.delayTime.setTargetAtTime(t*.5,a,.08)}async tryAutoUnlock(){return!this.desiredOn||this.enabled?this.enabled:(await this.start(),this.enabled)}async toggle(){return this.enabled?(this.desiredOn=!1,this.stop(),!1):(this.desiredOn=!0,await this.start(),this.enabled)}async start(){if(!this.ensureContext())return!1;if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return!1}if(this.ctx.state!=="running")return!1;this.enabled=!0,this.syncDelayToTrack(qe[this.trackIndex]);const e=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.42,e,.28),this.nextStepTime=e+.06,this.timerId||(this.timerId=setInterval(()=>this.scheduler(),45)),!0}stop(){if(this.enabled=!1,this.timerId&&(clearInterval(this.timerId),this.timerId=null),this.ctx&&this.masterGain){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(1e-4,e,.14)}}async setTrack(e){const t=(e%qe.length+qe.length)%qe.length;if(this.trackIndex=t,this.barIndex=0,this.stepInBar=0,this.desiredOn=!0,!this.enabled)await this.start();else if(this.ctx){const a=this.ctx.currentTime;this.syncDelayToTrack(qe[this.trackIndex]),this.musicBus.gain.cancelScheduledValues(a),this.musicBus.gain.setTargetAtTime(.12,a,.035),this.musicBus.gain.setTargetAtTime(1,a+.09,.12),this.nextStepTime=a+.08}return this.getCurrentTrackName()}async nextTrack(){return this.setTrack(this.trackIndex+1)}routeTo(e,{dry:t=1,rev:a=0,delay:s=0,pan:i=0}={}){let o=e;if(i!==0&&this.ctx.createStereoPanner){const r=this.ctx.createStereoPanner();r.pan.value=i,e.connect(r),o=r}if(t>0)if(t===1)o.connect(this.musicBus);else{const r=this.ctx.createGain();r.gain.value=t,o.connect(r),r.connect(this.musicBus)}if(a>0&&this.reverbSend){const r=this.ctx.createGain();r.gain.value=a,o.connect(r),r.connect(this.reverbSend)}if(s>0&&this.delayLeft){const r=this.ctx.createGain();r.gain.value=s,o.connect(r),r.connect(this.delayLeft)}}scheduler(){if(!this.enabled||!this.ctx)return;const e=qe[this.trackIndex],t=60/e.bpm/4;for(;this.nextStepTime<this.ctx.currentTime+.22;){const a=e.bars[this.barIndex],s=this.stepInBar,i=this.nextStepTime;e.style==="soft"?this.scheduleSoftStep(a,s,i,t):e.style==="sport"?this.scheduleSportStep(a,s,i,t):this.scheduleDriveStep(a,s,i,t),this.nextStepTime+=t,this.stepInBar++,this.stepInBar>=16&&(this.stepInBar=0,this.barIndex=(this.barIndex+1)%e.bars.length)}}scheduleSoftStep(e,t,a,s){var l,c;const i=s*16;t===0&&(this.playVelvetPad(e.pad,a,i*1.12,540,.055),oe[e.bass]&&this.playWarmSub(oe[e.bass],a,i*.96,.14)),t===8&&oe[e.bass]&&this.playWarmSub(oe[e.bass],a,s*7.2,.085);const o=(l=e.keys)==null?void 0:l[t];if(o&&oe[o]){const h=(t%4-1.5)*.18;this.playFeltRhodes(oe[o],a,s*5.2,.125,h)}const r=(c=e.melody)==null?void 0:c[t];r&&oe[r]&&this.playFeltRhodes(oe[r],a,s*6.8,.082,-.22),(t===4||t===12)&&this.playSoftBrush(a,.015)}scheduleSportStep(e,t,a,s){var h,d;const i=s*16,o=t%4===0,r=t===4||t===12;if(t===0&&this.playSidechainPad(e.pad,a,i*1.04,1450,.052,s*4),o&&this.playPunchyKick(a,.34,152,44),r&&this.playTightClap(a,.155),t%2===0){const u=t%4===2;this.playHiHat(a,u?.095:.036,u?.062:.032,u?.22:-.15)}else(t===15||e.fill&&t>=12)&&this.playHiHat(a,.055,.038,.12);e.fill&&(t===13||t===14||t===15)&&this.playTightClap(a,.09+(t-12)*.035);const l=t%4===2||t===15?oe[e.bassHigh]:oe[e.bass];if(l){const u=o?.35:t%4===1?.82:1;this.playSportBass(l,a,s*.92,.165*u)}if(t%2===0){const u=(h=e.arp)==null?void 0:h[t>>1];if(u&&oe[u]){const p=t%4===0?-.35:.35;this.playSynthPluck(oe[u],a,s*1.9,.072,2900,p)}}const c=(d=e.lead)==null?void 0:d[t];c&&oe[c]&&this.playSportLead(oe[c],a,s*2.8,.105)}scheduleDriveStep(e,t,a,s){var r,l;const i=s*16;if(t===0&&this.playJunoPad(e.pad,a,i*1.08,980,.062),(t===0||t===8||t===10)&&this.playPunchyKick(a,t===10?.22:.32,128,42),(t===4||t===12)&&this.playGatedSnare(a,.21),e.fill&&(t===14||t===15)&&this.playGatedSnare(a,.14),t%2===0&&this.playHiHat(a,t%4===2?.075:.045,t%4===2?.048:.028,.18),t%2===0){const c=t===6||t===14,h=oe[c?e.bassOct:e.bass];h&&this.playMoogCruiseBass(h,a,s*1.85,c?.145:.175)}if(t%2===0){const c=(r=e.arp)==null?void 0:r[t>>1];if(c&&oe[c]){const h=(t>>1)%2===0?-.32:.32;this.playSynthPluck(oe[c],a,s*2.4,.078,2400,h)}}const o=(l=e.hook)==null?void 0:l[t];o&&oe[o]&&this.playDriveLead(oe[o],a,s*4.2,.092)}playVelvetPad(e,t,a,s,i){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(s*.65,t),o.frequency.linearRampToValueAtTime(s*1.35,t+a*.5),o.frequency.exponentialRampToValueAtTime(s*.55,t+a),o.Q.value=.7;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.85),r.gain.setValueAtTime(i*.9,t+a*.68),r.gain.exponentialRampToValueAtTime(5e-4,t+a),o.connect(r),this.routeTo(r,{dry:.75,rev:.65,delay:.15}),e.forEach((l,c)=>{const h=oe[l];if(!h)return;const d=this.ctx.createOscillator();d.type=c%2===0?"triangle":"sine",d.frequency.setValueAtTime(h,t),d.detune.setValueAtTime((c-1.5)*4,t),d.connect(o),d.start(t),d.stop(t+a+.08)})}playWarmSub(e,t,a,s){const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t),o.type="lowpass",o.frequency.setValueAtTime(160,t),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(s,t+.14),r.gain.exponentialRampToValueAtTime(6e-4,t+a),i.connect(o),o.connect(r),this.routeTo(r,{dry:1}),i.start(t),i.stop(t+a+.06)}playFeltRhodes(e,t,a,s,i=0){const o=this.ctx.createOscillator(),r=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,t),r.type="triangle",r.frequency.setValueAtTime(e*2,t),l.gain.setValueAtTime(.24,t),l.gain.exponentialRampToValueAtTime(.02,t+Math.min(.45,a*.5)),c.type="lowpass",c.frequency.setValueAtTime(2100,t),c.frequency.exponentialRampToValueAtTime(620,t+a),h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(s,t+.018),h.gain.exponentialRampToValueAtTime(5e-4,t+a),o.connect(c),r.connect(l),l.connect(c),c.connect(h),this.routeTo(h,{dry:.85,rev:.52,delay:.28,pan:i}),o.start(t),r.start(t),o.stop(t+a+.06),r.stop(t+a+.06)}playSoftBrush(e,t){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(4800,e),s.Q.value=1.4;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.025),i.gain.exponentialRampToValueAtTime(3e-4,e+.16),a.connect(s),s.connect(i),this.routeTo(i,{dry:.7,rev:.35,pan:.25}),a.start(e),a.stop(e+.18)}playPunchyKick(e,t,a=148,s=44){const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(a,e),i.frequency.exponentialRampToValueAtTime(s,e+.052),i.frequency.exponentialRampToValueAtTime(34,e+.22),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t,e+.005),o.gain.exponentialRampToValueAtTime(8e-4,e+.26),i.connect(o),this.routeTo(o,{dry:1}),i.start(e),i.stop(e+.28)}playTightClap(e,t){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1650,e),s.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.006),i.gain.exponentialRampToValueAtTime(t*.38,e+.032),i.gain.exponentialRampToValueAtTime(5e-4,e+.16),a.connect(s),s.connect(i),this.routeTo(i,{dry:.9,rev:.32}),a.start(e),a.stop(e+.18)}playGatedSnare(e,t){const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(210,e),a.frequency.exponentialRampToValueAtTime(118,e+.09),s.gain.setValueAtTime(t*.72,e),s.gain.exponentialRampToValueAtTime(6e-4,e+.14),a.connect(s),this.routeTo(s,{dry:.9,rev:.35}),a.start(e),a.stop(e+.16);const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2200,e),o.Q.value=.65;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(t*.85,e+.006),r.gain.setValueAtTime(t*.55,e+.11),r.gain.exponentialRampToValueAtTime(6e-4,e+.24),i.connect(o),o.connect(r),this.routeTo(r,{dry:.85,rev:.75}),i.start(e),i.stop(e+.26)}playHiHat(e,t,a,s=0){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(7600,e);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(a,e+.003),r.gain.exponentialRampToValueAtTime(4e-4,e+t),i.connect(o),o.connect(r),this.routeTo(r,{dry:.85,rev:.12,pan:s}),i.start(e),i.stop(e+t+.02)}playSportBass(e,t,a,s){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),l=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e*2,t),o.type="sine",o.frequency.setValueAtTime(e,t),r.type="lowpass",r.Q.value=3.2,r.frequency.setValueAtTime(180,t),r.frequency.linearRampToValueAtTime(980,t+.015),r.frequency.exponentialRampToValueAtTime(210,t+a),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(.001,t+a);const c=this.ctx.createGain();c.gain.value=.75,i.connect(r),o.connect(c),c.connect(r),r.connect(l),this.routeTo(l,{dry:1}),i.start(t),o.start(t),i.stop(t+a+.03),o.stop(t+a+.03)}playMoogCruiseBass(e,t,a,s){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),l=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e,t),o.type="sawtooth",o.frequency.setValueAtTime(e,t),o.detune.setValueAtTime(7.5,t),r.type="lowpass",r.Q.value=2.4,r.frequency.setValueAtTime(1150,t),r.frequency.exponentialRampToValueAtTime(260,t+a),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.01),l.gain.exponentialRampToValueAtTime(.001,t+a),i.connect(r),o.connect(r),r.connect(l),this.routeTo(l,{dry:1,rev:.08}),i.start(t),o.start(t),i.stop(t+a+.04),o.stop(t+a+.04)}playSidechainPad(e,t,a,s,i,o){const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(s*.65,t),r.frequency.linearRampToValueAtTime(s*1.25,t+a*.55),r.frequency.exponentialRampToValueAtTime(s*.55,t+a),r.Q.value=1.1;const l=this.ctx.createGain();for(let c=0;c<4;c++){const h=t+c*o;l.gain.setValueAtTime(i*.18,h),l.gain.linearRampToValueAtTime(i,h+o*.42),l.gain.setValueAtTime(i*.92,h+o*.88)}l.gain.exponentialRampToValueAtTime(6e-4,t+a),r.connect(l),this.routeTo(l,{dry:.8,rev:.45,delay:.18}),e.forEach((c,h)=>{const d=oe[c];if(!d)return;const u=this.ctx.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(d,t),u.detune.setValueAtTime((h-1.5)*6.5,t),u.connect(r),u.start(t),u.stop(t+a+.08)})}playJunoPad(e,t,a,s,i){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(s*.58,t),o.frequency.linearRampToValueAtTime(s*1.38,t+a*.48),o.frequency.exponentialRampToValueAtTime(s*.52,t+a),o.Q.value=1.3;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.36),r.gain.setValueAtTime(i*.88,t+a*.72),r.gain.exponentialRampToValueAtTime(6e-4,t+a),o.connect(r),this.routeTo(r,{dry:.78,rev:.58,delay:.22}),e.forEach((l,c)=>{const h=oe[l];if(!h)return;const d=this.ctx.createOscillator();d.type=c%2===0?"sawtooth":"triangle",d.frequency.setValueAtTime(h,t),d.detune.setValueAtTime((c-1.5)*7.5,t),d.connect(o),d.start(t),d.stop(t+a+.08)})}playSynthPluck(e,t,a,s,i=2800,o=0){const r=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(e,t),l.type="lowpass",l.Q.value=1.6,l.frequency.setValueAtTime(i,t),l.frequency.exponentialRampToValueAtTime(480,t+a),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(s,t+.008),c.gain.exponentialRampToValueAtTime(5e-4,t+a),r.connect(l),l.connect(c),this.routeTo(c,{dry:.8,rev:.35,delay:.45,pan:o}),r.start(t),r.stop(t+a+.05)}playSportLead(e,t,a,s){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),l=this.ctx.createGain();i.type="sawtooth",o.type="sawtooth",i.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e,t),i.detune.setValueAtTime(-7,t),o.detune.setValueAtTime(7,t),r.type="lowpass",r.Q.value=1.8,r.frequency.setValueAtTime(3400,t),r.frequency.exponentialRampToValueAtTime(1100,t+a),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.015),l.gain.exponentialRampToValueAtTime(6e-4,t+a),i.connect(r),o.connect(r),r.connect(l),this.routeTo(l,{dry:.82,rev:.42,delay:.42,pan:.12}),i.start(t),o.start(t),i.stop(t+a+.05),o.stop(t+a+.05)}playDriveLead(e,t,a,s){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),l=this.ctx.createGain();i.type="square",o.type="sawtooth",i.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e,t),o.detune.setValueAtTime(6,t),r.type="lowpass",r.Q.value=1.4,r.frequency.setValueAtTime(2200,t),r.frequency.exponentialRampToValueAtTime(780,t+a),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.032),l.gain.exponentialRampToValueAtTime(6e-4,t+a),i.connect(r),o.connect(r),r.connect(l),this.routeTo(l,{dry:.78,rev:.56,delay:.45,pan:-.14}),i.start(t),o.start(t),i.stop(t+a+.06),o.stop(t+a+.06)}playGlassPluck(e,t,a,s=.14){this.playFeltRhodes(e,t,a,s,0)}playClickSparkle(e=!1){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime;(e?[440,659.25,880,1318.5]:[523.25,783.99,1046.5]).forEach((s,i)=>{this.playFeltRhodes(s,t+i*.04,.72,.095,(i-1)*.22)})}playFireworkChime(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((t,a)=>{this.playFeltRhodes(t,e+a*.055,1.15,.11,(a-2)*.18)})}playParticleDissolve(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[587.33,739.99,880,1174.66,1479.98].forEach((i,o)=>{this.playFeltRhodes(i,e+o*.09,1.35,.085,(o-2)*.22)});const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=2.6,a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(3800,e+1.25);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+.45),s.gain.exponentialRampToValueAtTime(4e-4,e+1.35),t.connect(a),a.connect(s),this.routeTo(s,{dry:.65,rev:.72,delay:.3}),t.start(e),t.stop(e+1.4)}playParticleReassemble(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[293.66,440,587.33,739.99,880,1174.66].forEach((t,a)=>{this.playFeltRhodes(t,e+a*.14,1.85,.088,(a-2.5)*.18)})}playFireworkLaunch(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=3.4,a.frequency.setValueAtTime(520,e),a.frequency.exponentialRampToValueAtTime(2400,e+.55),a.frequency.exponentialRampToValueAtTime(1100,e+.95);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.058,e+.12),s.gain.exponentialRampToValueAtTime(4e-4,e+.98),t.connect(a),a.connect(s),this.routeTo(s,{dry:.75,rev:.55,pan:(Math.random()-.5)*.45}),t.start(e),t.stop(e+1.02)}playFireworkBoom(e=.85){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime,a=(Math.random()-.5)*.52,s=this.ctx.createOscillator(),i=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(106,t),s.frequency.exponentialRampToValueAtTime(32,t+.42),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.28*e,t+.016),i.gain.exponentialRampToValueAtTime(7e-4,t+.56),s.connect(i),this.routeTo(i,{dry:.92,rev:.48,pan:a*.4}),s.start(t),s.stop(t+.6);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1450,t),r.frequency.exponentialRampToValueAtTime(240,t+.55);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.18*e,t+.012),l.gain.exponentialRampToValueAtTime(6e-4,t+.62),o.connect(r),r.connect(l),this.routeTo(l,{dry:.85,rev:.65,delay:.22,pan:a}),o.start(t),o.stop(t+.66);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(4600,t+.14),h.frequency.exponentialRampToValueAtTime(2400,t+1.45),h.Q.value=1.25;const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.setValueAtTime(1e-4,t+.1),d.gain.linearRampToValueAtTime(.052*e,t+.24),d.gain.exponentialRampToValueAtTime(4e-4,t+1.48),c.connect(h),h.connect(d),this.routeTo(d,{dry:.62,rev:.78,delay:.32,pan:-a*.6}),c.start(t),c.stop(t+1.52)}}const Ks="https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240",dc=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];function uc(n){return new Promise((e,t)=>{const a=document.querySelector(`script[src="${n}"]`);if(a){if(a.dataset.loaded==="true")return e();a.addEventListener("load",()=>e(),{once:!0}),a.addEventListener("error",()=>t(new Error("CDN script failed")),{once:!0});return}const s=document.createElement("script");s.src=n,s.async=!0,s.crossOrigin="anonymous",s.onload=()=>{s.dataset.loaded="true",e()},s.onerror=()=>t(new Error("无法加载手势模型脚本")),document.head.appendChild(s)})}class fc{constructor(e,t){ma(this,"loop",async()=>{if(this.active){if(!this.processing&&this.video.readyState>=2&&this.hands){this.processing=!0;try{await this.hands.send({image:this.video})}catch{}this.processing=!1}this.rafId=requestAnimationFrame(this.loop)}});this.video=e.video,this.canvas=e.canvas,this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.callbacks=t,this.active=!1,this.stream=null,this.hands=null,this.rafId=0,this.processing=!1,this.lastPalm=null,this.lastPalmSize=null,this.holdGesture=null,this.holdSince=0,this.triggeredHold=!1,this.lastPinchTime=0,this.wasPinching=!1,this.countdownStage=0,this.countdownTs=0,this.lastFireworksTs=0}async start(){var t,a,s,i,o,r,l,c,h,d,u,p,g,x;if(this.active)return!0;if(!(window.isSecureContext||location.hostname==="localhost"||location.hostname==="127.0.0.1"))return(a=(t=this.callbacks).onError)==null||a.call(t,"摄像头手势需要 HTTPS 安全环境或 localhost 访问，请通过 HTTPS 打开后再启用。"),!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return(i=(s=this.callbacks).onError)==null||i.call(s,"当前浏览器或设备不支持摄像头访问，已为您保留完整触控与键鼠交互。"),!1;(r=(o=this.callbacks).onStatus)==null||r.call(o,"正在请求摄像头权限…",.2);try{this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:320},height:{ideal:240}},audio:!1})}catch(v){const w=(v==null?void 0:v.name)==="NotAllowedError"?"未获得摄像头授权，请在浏览器地址栏允许摄像头权限后重试。":(v==null?void 0:v.name)==="NotFoundError"?"未检测到可用摄像头设备，您可继续使用底部工具栏与鼠标体验全部玩法。":"无法打开摄像头，请检查系统权限或关闭占用摄像头的其他应用。";return(c=(l=this.callbacks).onError)==null||c.call(l,w),!1}this.video.srcObject=this.stream,await this.video.play(),(d=(h=this.callbacks).onStatus)==null||d.call(h,"正在按需加载 MediaPipe 手势模型…",.55);try{if(window.Hands||await uc(`${Ks}/hands.js`),!window.Hands)throw new Error("MediaPipe Hands 未就绪");this.hands=new window.Hands({locateFile:v=>`${Ks}/${v}`}),this.hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.65,minTrackingConfidence:.55}),this.hands.onResults(v=>this.handleResults(v))}catch{return this.stop(),(p=(u=this.callbacks).onError)==null||p.call(u,"AI 手势模型加载超时（需联网访问 jsDelivr CDN），请检查网络后重试。"),!1}return this.active=!0,(x=(g=this.callbacks).onStatus)==null||x.call(g,"手势就绪 · 伸出手掌即可操控",1),this.loop(),!0}stop(){var e,t;if(this.active=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.stream&&(this.stream.getTracks().forEach(a=>a.stop()),this.stream=null),this.video&&(this.video.srcObject=null),this.hands){try{this.hands.close()}catch{}this.hands=null}this.ctx&&this.canvas&&this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastPalm=null,this.lastPalmSize=null,this.countdownStage=0,(t=(e=this.callbacks).onReticle)==null||t.call(e,!1,0,0,!1)}drawLandmarks(e){if(!this.ctx||!this.canvas)return;const t=this.canvas.width,a=this.canvas.height;if(this.ctx.clearRect(0,0,t,a),!!e){this.ctx.save(),this.ctx.translate(t,0),this.ctx.scale(-1,1),this.ctx.strokeStyle="rgba(245, 197, 24, 0.82)",this.ctx.lineWidth=2;for(const[s,i]of dc){const o=e[s],r=e[i];this.ctx.beginPath(),this.ctx.moveTo(o.x*t,o.y*a),this.ctx.lineTo(r.x*t,r.y*a),this.ctx.stroke()}for(let s=0;s<e.length;s++){const i=e[s];this.ctx.fillStyle=s===4||s===8?"#ffffff":"#f5c518",this.ctx.beginPath(),this.ctx.arc(i.x*t,i.y*a,s===4||s===8?3.5:2.2,0,Math.PI*2),this.ctx.fill()}this.ctx.restore()}}analyzeHand(e){const t=(x,v)=>Math.hypot(e[x].x-e[v].x,e[x].y-e[v].y),a=Math.max(.06,t(0,9)),s=t(8,0)>t(6,0)*1.15,i=t(12,0)>t(10,0)*1.15,o=t(16,0)>t(14,0)*1.13,r=t(20,0)>t(18,0)*1.12,l=t(4,17)>a*.92,h=t(4,8)/a<.34,d=1-e[9].x,u=e[9].y,p=1-(e[4].x+e[8].x)*.5,g=(e[4].y+e[8].y)*.5;return{indexUp:s,middleUp:i,ringUp:o,pinkyUp:r,thumbOut:l,isPinch:h,palmX:d,palmY:u,tipX:p,tipY:g,palmSize:a}}handleResults(e){var c,h,d,u,p,g,x,v,w,A,f,m,k,b,T,y,E,C,P,D,B,O,M,R,_,I,z,N,H,ee,fe;const t=(c=e==null?void 0:e.multiHandLandmarks)==null?void 0:c[0];if(this.drawLandmarks(t),!t){this.lastPalm=null,this.lastPalmSize=null,this.holdGesture=null,this.wasPinching=!1,(d=(h=this.callbacks).onBadge)==null||d.call(h,"等待手掌入镜…"),(p=(u=this.callbacks).onReticle)==null||p.call(u,!1,0,0,!1);return}const a=performance.now(),s=this.analyzeHand(t);if((x=(g=this.callbacks).onReticle)==null||x.call(g,!0,s.tipX*window.innerWidth,s.tipY*window.innerHeight,s.isPinch),this.lastPalm){const q=s.palmX-this.lastPalm.x,ne=s.palmY-this.lastPalm.y,ke=this.lastPalmSize!==null?this.lastPalmSize-s.palmSize:0;(Math.abs(q)>.003||Math.abs(ne)>.003||Math.abs(ke)>.003)&&((w=(v=this.callbacks).onOrbit)==null||w.call(v,q,ne,ke))}if(this.lastPalm={x:s.palmX,y:s.palmY},this.lastPalmSize=s.palmSize,s.isPinch&&!this.wasPinching&&a-this.lastPinchTime>700){this.lastPinchTime=a;const q=s.tipX*2-1,ne=-(s.tipY*2-1);(f=(A=this.callbacks).onPinch)==null||f.call(A,q,ne),(k=(m=this.callbacks).onBadge)==null||k.call(m,"🤏 捏合触发 · 抓照 / 撒星光")}this.wasPinching=s.isPinch;const i=s.indexUp&&s.middleUp&&s.ringUp&&!s.pinkyUp,o=s.indexUp&&s.middleUp&&!s.ringUp&&!s.pinkyUp,r=s.indexUp&&!s.middleUp&&!s.ringUp&&!s.pinkyUp&&!s.isPinch;if(a-this.countdownTs>2600&&(this.countdownStage=0),i){this.countdownStage=3,this.countdownTs=a,(T=(b=this.callbacks).onBadge)==null||T.call(b,"🎆 烟花倒数：3 … (收无名指→2)");return}if(this.countdownStage===3&&o){this.countdownStage=2,this.countdownTs=a,(E=(y=this.callbacks).onBadge)==null||E.call(y,"🎆 烟花倒数：2 … (收中指→1)");return}if(this.countdownStage===2&&r){this.countdownStage=0,a-this.lastFireworksTs>3500&&(this.lastFireworksTs=a,(P=(C=this.callbacks).onFireworks)==null||P.call(C),(B=(D=this.callbacks).onBadge)==null||B.call(D,"🎆 3 → 2 → 1 · 定制文字烟花引爆！"));return}let l=null;if(!s.indexUp&&!s.middleUp&&!s.ringUp&&!s.pinkyUp&&!s.isPinch?l="fist":o&&this.countdownStage===0?l="victory":s.indexUp&&s.middleUp&&s.ringUp&&s.pinkyUp&&(l="palm"),l!==this.holdGesture&&(this.holdGesture=l,this.holdSince=a,this.triggeredHold=!1),l&&!this.triggeredHold&&a-this.holdSince>420)this.triggeredHold=!0,l==="fist"||l==="victory"?((M=(O=this.callbacks).onMode)==null||M.call(O,"su7"),(_=(R=this.callbacks).onBadge)==null||_.call(R,"⚡ 聚合成功 · 实体车模")):l==="palm"&&((z=(I=this.callbacks).onMode)==null||z.call(I,"particles"),(H=(N=this.callbacks).onBadge)==null||H.call(N,"✦ 散开成功 · 粒子车影"));else if(!this.triggeredHold&&!s.isPinch){const q={fist:"✊ 识别到握拳 → 实体车模…",victory:"✌️ 保持剪刀手 → 实体车模…",palm:"🖐 识别到张开手掌 → 粒子车影…"};(fe=(ee=this.callbacks).onBadge)==null||fe.call(ee,q[l]||"👋 移动手掌旋转 / 远近缩放视角")}}}function pc(){try{const n=localStorage.getItem(Wt.TITLE);return n&&n.trim()?n.trim():Bt}catch{return Bt}}function _i(n){try{localStorage.setItem(Wt.TITLE,n)}catch{}}function mc(){try{const n=localStorage.getItem(Wt.BLESSING);if(!n)return{...xe};const e=JSON.parse(n);return{to:typeof e.to=="string"?e.to:xe.to,body:typeof e.body=="string"?e.body:xe.body,signature:typeof e.signature=="string"?e.signature:xe.signature,fireworksText:typeof e.fireworksText=="string"&&e.fireworksText.trim()?e.fireworksText.trim():xe.fireworksText}}catch{return{...xe}}}function gc(n){try{localStorage.setItem(Wt.BLESSING,JSON.stringify(n))}catch{}}function bc(){try{const n=localStorage.getItem(Wt.QUALITY);if(n==="low"||n==="medium"||n==="high")return n;const e=window.innerWidth<768||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,t=typeof navigator<"u"&&navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4;return e||t?"low":"medium"}catch{return"low"}}function yc(n){try{localStorage.setItem(Wt.QUALITY,n)}catch{}}const L={canvas:document.getElementById("scene"),greeting:document.getElementById("greeting"),toolbar:document.getElementById("toolbar"),btnToolbarHide:document.getElementById("btn-toolbar-hide"),btnToolbarShow:document.getElementById("btn-toolbar-show"),btnRotate:document.getElementById("btn-rotate"),btnReplay:document.getElementById("btn-replay"),btnCarStyle:document.getElementById("btn-car-style"),carStyleLabel:document.getElementById("car-style-label"),carStyleSub:document.getElementById("car-style-sub"),rotateIcon:document.getElementById("rotate-icon"),rotateLabel:document.getElementById("rotate-label"),dockTabs:Array.from(document.querySelectorAll(".dock-tab")),qualitySegBtns:Array.from(document.querySelectorAll(".quality-seg-btn")),trackSegBtns:Array.from(document.querySelectorAll(".track-seg-btn")),carModelBtns:Array.from(document.querySelectorAll(".car-model-btn")),btnFireworks:document.getElementById("btn-fireworks"),paintActiveLabel:document.getElementById("paint-active-label"),themeGroup:document.getElementById("theme-group"),selectQuality:document.getElementById("select-quality"),btnCam:document.getElementById("btn-cam"),btnBlessing:document.getElementById("btn-blessing"),btnReset:document.getElementById("btn-reset"),btnFull:document.getElementById("btn-full"),btnMusicNext:document.getElementById("btn-music-next"),btnSound:document.getElementById("btn-sound"),introPoetry:document.getElementById("intro-poetry"),poetryLetter:document.getElementById("poetry-letter"),poetryTo:document.getElementById("poetry-to"),poetryLines:document.getElementById("poetry-lines"),poetrySign:document.getElementById("poetry-sign"),btnPoetryClose:document.getElementById("btn-poetry-close"),toast:document.getElementById("toast"),handReticle:document.getElementById("hand-reticle"),camHud:document.getElementById("cam-hud"),btnCamCollapse:document.getElementById("btn-cam-collapse"),btnCamClose:document.getElementById("btn-cam-close"),webcamVideo:document.getElementById("webcam-video"),webcamCanvas:document.getElementById("webcam-canvas"),gestureBadge:document.getElementById("gesture-badge"),camProgress:document.getElementById("cam-progress"),camProgressBar:document.getElementById("cam-progress-bar"),camError:document.getElementById("cam-error"),modalBlessing:document.getElementById("modal-blessing"),formBlessing:document.getElementById("form-blessing"),fieldTitle:document.getElementById("field-title"),fieldTo:document.getElementById("field-to"),fieldBody:document.getElementById("field-body"),fieldSignature:document.getElementById("field-signature"),fieldFireworks:document.getElementById("field-fireworks"),btnBlessingReset:document.getElementById("btn-blessing-reset"),btnBlessingFireworks:document.getElementById("btn-blessing-fireworks")};let vt=pc(),De=mc();const Ft=Object.keys(Nt),Pa=Object.fromEntries(Ft.map(n=>[n,ni(n).id]));let de=ls.model,be=os(ls.paint);Pa[de]=be.id;let Dt=bc();Vn(de).catch(()=>{});let ut=!0,da=!0,Ys=null;function ye(n,e=2400){L.toast.textContent=n,L.toast.classList.remove("hidden"),clearTimeout(Ys),Ys=setTimeout(()=>{L.toast.classList.add("hidden")},e)}const ge=new hc;function ua(){const n=ge.enabled,e=!n&&ge.desiredOn;L.btnSound.classList.toggle("playing",n),L.btnSound.classList.toggle("pending",e),L.btnSound.setAttribute("aria-pressed",String(n||e)),L.btnSound.title=n?`正在播放：${ge.getCurrentTrackName()}（点击静音 / M）`:e?"音乐已默认就绪，点击任意处即刻响起 (M)":"开启背景音乐 (M)";const t=ge.getCurrentTrackIndex();for(const a of L.trackSegBtns){const s=Number(a.dataset.track)===t;a.classList.toggle("active",s),a.setAttribute("aria-pressed",String(s))}}async function Ri(n){var e,t;if(!((t=(e=n.target).closest)!=null&&t.call(e,"#btn-sound")||ge.enabled||!ge.desiredOn))try{await ge.tryAutoUnlock()&&ua()}catch{}}window.addEventListener("pointerdown",Ri,{passive:!0});window.addEventListener("keydown",Ri,{passive:!0});function Ei(n){const e=n==="solid";L.carStyleLabel.textContent=e?"实体车模":"纯粒子",L.carStyleSub&&(L.carStyleSub.textContent=e?"点击切纯粒子":"点击切实体车"),L.btnCarStyle.classList.toggle("solid-active",e),L.btnCarStyle.setAttribute("aria-pressed",String(e))}const U=new cc(L.canvas,{onStageReady(){me==null||me.activity()},onCarDisplayModeChange:Ei,onClickEffect(n){ge.playClickSparkle(n)},onParticleDissolve(){ge.playParticleDissolve()},onFireworkLaunch(){ge.playFireworkLaunch()},onFireworkDetonate(n){ge.playFireworkBoom(n)},onParticleReassemble(){ge.playParticleReassemble()},onFireworkShowComplete(){me==null||me.activity()},onIntroComplete(){da||L.introPoetry.classList.remove("hidden")},onCinemaShotChange(n,e){var s,i;const t=document.getElementById("clock-face");t&&(t.dataset.shot=String(n));const a=document.getElementById("clock-shot-label");if(a&&e&&U.screensaverMode==="cinema"){const o=(i=(s=U.midnightCruise)==null?void 0:s.getMood())==null?void 0:i.name;a.textContent=o?`${e.code} / 04 · ${e.name} · ${o}`:`${e.code} / 04 · ${e.name}`}},onScreensaverModeChange(n,e){const t=document.getElementById("clock-face");t&&(t.dataset.mode=n,e&&(t.dataset.mood=e.id));const a=document.getElementById("clock-toggle-mode");a&&(a.textContent=n==="studio"?"品牌光墙 ↻":n==="portal"?"镜渊光门 ↻":n==="alpine"?"雪山镜湖 ↻":n==="cinema"?"海湾航拍 ↻":"原生星河 ↻");const s=document.getElementById("clock-mood"),i=document.getElementById("clock-next-shot");s&&(s.hidden=n!=="studio"&&n!=="portal"&&n!=="alpine"&&n!=="cinema"),i&&(i.hidden=n!=="cinema");const o=document.getElementById("clock-shot-label");o&&(n==="studio"&&e?o.textContent=`品牌光墙 · ${e.name}`:n==="portal"&&e?o.textContent=`镜渊光门 · ${e.name}`:n==="alpine"&&e?o.textContent=`雪山镜湖 · ${e.name}`:n==="cinema"?o.textContent=e?`01 / 04 · 无人机跟拍 · ${e.name}`:"01 / 04 · 无人机跟拍":o.textContent="")},onPortalMoodChange(n){const e=document.getElementById("clock-face");e&&n&&(e.dataset.mood=n.id);const t=document.getElementById("clock-shot-label");if(t&&n){if(U.screensaverMode==="studio")t.textContent=`品牌光墙 · ${n.name}`;else if(U.screensaverMode==="portal")t.textContent=`镜渊光门 · ${n.name}`;else if(U.screensaverMode==="alpine")t.textContent=`雪山镜湖 · ${n.name}`;else if(U.screensaverMode==="cinema"){const a=U.getCinemaState();t.textContent=`${a.code} / 04 · ${a.name} · ${n.name}`}}},onCinemaCut(n){const e=document.getElementById("clock-cut");if(!e)return;const t=Math.max(0,Math.min(1,n))*.86;e.style.opacity=t<.004?"0":t.toFixed(3)}},{model:de,theme:be,solid:!0,quality:Dt});{const n=U.screensaverMode==="studio"?Oe[0]:Fe[sa()],e=document.getElementById("clock-face"),t=document.getElementById("clock-shot-label");e&&n&&(e.dataset.mode=U.screensaverMode,e.dataset.mood=n.id),t&&n&&(t.textContent=U.screensaverMode==="studio"?`品牌光墙 · ${n.name}`:`镜渊光门 · ${n.name}`)}let Ge=U.ready;const yt=document.getElementById("vehicle-loading"),_a=document.createTextNode("正在准备车辆");if(yt){const n=yt.querySelector("i");yt.replaceChildren(...n?[n,_a]:[_a])}Nn((n,e)=>{if(!yt||yt.hidden||n!==(Ta[de]||Ta.su7))return;const t=Math.max(1,Math.min(99,Math.round(e*100)));_a.textContent=e>=1?"正在渲染实车…":`正在加载车型 · ${t}%`});const js=document.getElementById("paints"),vc=document.getElementById("model-list");function wc(){return{model:de,paint:be.id}}function zi(){const n=de==="ultra"?"SU7 Ultra":Nt[de],e=ks[de]||ks.su7;vt===Bt&&(L.greeting.textContent="Xiaomi "+n),document.getElementById("model-caption").textContent="Xiaomi "+n,document.getElementById("color-caption").textContent=be.name,document.getElementById("paint-name").textContent=be.name;const t=document.getElementById("garage-spec-paint"),a=document.getElementById("garage-spec-accel"),s=document.getElementById("garage-spec-power"),i=document.getElementById("garage-spec-drive");t&&(t.textContent=be.name),a&&(a.textContent=`${e.accel} 零百`),s&&(s.textContent=e.power),i&&(i.textContent=e.drive);const o=document.getElementById("spec-accel"),r=document.getElementById("spec-speed"),l=document.getElementById("spec-power"),c=document.getElementById("spec-drive");o&&(o.textContent=e.accel),r&&(r.textContent=e.speed),l&&(l.textContent=e.power),c&&(c.textContent=e.drive);const h=document.getElementById("clock-model");h&&(h.textContent=("XIAOMI "+n).toUpperCase()),L.paintActiveLabel.textContent=n+" · "+be.name;for(const d of document.querySelectorAll("[data-theme-id]")){const u=d.dataset.themeId===be.id;d.classList.toggle("active",u),d.setAttribute("aria-pressed",String(u))}document.body.style.setProperty("--garage-accent",be.accent),document.body.style.setProperty("--garage-soft",be.accentSoft)}function us(n,e=!1){const t=ia(de).find(a=>a.id===n);t&&(be=t,Pa[de]=t.id,U.carModel===de&&U.applyTheme(t,e),zi())}function fs(){for(const n of document.querySelectorAll("[data-car]")){const e=n.dataset.car===de;n.setAttribute("aria-pressed",String(e)),n.classList.toggle("active",e)}for(const n of[js,L.themeGroup]){n.replaceChildren();for(const e of ia(de)){const t=document.createElement("button");t.type="button",t.dataset.themeId=e.id,t.title=t.dataset.label=e.name,t.setAttribute("aria-label",e.name),n===js?(t.append(document.createElement("i")),t.style.setProperty("--swatch",e.swatch)):(t.className="theme-dot",t.style.background=e.swatch),t.onclick=()=>us(e.id),n.append(t)}}zi()}async function Fi(n){var t;const e=await n;return n!==Ge?!1:(yt.hidden=!0,me==null||me.activity(),e?(U.applyTheme(be,!0),!0):(de=U.carModel,be=U.theme,fs(),(t=U.getActiveCarBundle())!=null&&t.loaded&&(Ge=Promise.resolve(!0)),ye("车辆加载失败，请检查网络后重新选择车型"),!1))}function Ut(n,e,t=document.body.dataset.view!=="garage"){var s;if(!Ft.includes(n))return Promise.resolve(!1);const a=e||Pa[n];return n===de&&!U.modelLoadFailed&&U.carModel===n&&((s=U.getActiveCarBundle())!=null&&s.loaded)?(be.id!==a&&us(a,!0),Ge=Promise.resolve(!0),Ge):(de=n,Pa[n]=a,be=os(a),fs(),_a.textContent="正在准备车辆",yt.hidden=!1,Ge=U.setCarModel(n,t),Fi(Ge))}async function xc(){const n=Ge;let e=!1;try{e=await n}catch{e=!1}const t=U.getActiveCarBundle();if(t!=null&&t.loaded&&U.carModel===de){if(!t.prepared)try{await U.primeVehicle(t)}catch{}return Ge===n&&(Ge=Promise.resolve(!0)),!0}return e===!0?!0:Ut(de,be.id,!0)}for(const n of Ft){const e=document.createElement("button");e.dataset.car=n,e.type="button",e.textContent=Nt[n],e.onclick=()=>Ut(n),vc.append(e)}for(const n of L.carModelBtns)n.onclick=()=>Ut(n.dataset.car);function Di(){L.greeting.textContent=vt,L.poetryTo.textContent=De.to,L.poetryLines.textContent=De.body,L.poetrySign.textContent=De.signature}function Mc(){L.greeting.addEventListener("click",()=>{if(L.greeting.contentEditable==="true")return;L.greeting.contentEditable="true",L.greeting.focus();const e=document.createRange();e.selectNodeContents(L.greeting);const t=window.getSelection();t.removeAllRanges(),t.addRange(e)});const n=()=>{if(L.greeting.contentEditable!=="true")return;L.greeting.contentEditable="false";const e=L.greeting.textContent.trim().slice(0,40)||Bt;vt=e,L.greeting.textContent=e,_i(e)};L.greeting.addEventListener("blur",n),L.greeting.addEventListener("keydown",e=>{e.key==="Enter"?(e.preventDefault(),n()):e.key==="Escape"&&(L.greeting.textContent=vt,L.greeting.contentEditable="false")})}function kc(n){xt(),n.classList.remove("hidden")}function xt(){me==null||me.activity(),L.modalBlessing.classList.add("hidden")}function ps(){L.fieldTitle.value=vt,L.fieldTo.value=De.to,L.fieldBody.value=De.body,L.fieldSignature.value=De.signature,L.fieldFireworks.value=De.fireworksText,kc(L.modalBlessing)}let ea=!1;const is=new fc({video:L.webcamVideo,canvas:L.webcamCanvas},{onStatus(n,e){L.gestureBadge.textContent=n,L.camError.classList.add("hidden"),e<1?(L.camProgress.classList.remove("hidden"),L.camProgressBar.style.width=`${Math.round(e*100)}%`):L.camProgress.classList.add("hidden")},onBadge(n){L.gestureBadge.textContent=n},onError(n){L.camProgress.classList.add("hidden"),L.camError.textContent=n,L.camError.classList.remove("hidden"),L.gestureBadge.textContent="手势暂不可用",ea=!1,L.btnCam.classList.remove("active"),L.btnCam.setAttribute("aria-pressed","false")},onMode(n){document.body.dataset.view==="garage"&&U.setCarDisplayMode(n==="particles"?"particles":"solid")},onOrbit(n,e,t){U.applyHandOrbit(n,e,t)},onPinch(n,e){U.handlePinchAction(n,e)==="sparkle"&&ye("✦ 捏合触发星河粒子涟漪")},onFireworks(){Da()},onReticle(n,e,t,a){L.handReticle.classList.toggle("hidden",!n),n&&(L.handReticle.style.left=`${e}px`,L.handReticle.style.top=`${t}px`,L.handReticle.classList.toggle("pinching",a))}});async function Sc(){if(ea){is.stop(),ea=!1,L.btnCam.classList.remove("active"),L.btnCam.setAttribute("aria-pressed","false"),L.camHud.classList.add("hidden"),ye("已关闭摄像头手势");return}L.camHud.classList.remove("hidden"),L.camHud.classList.remove("collapsed"),L.btnCamCollapse.textContent="折叠",L.camError.classList.add("hidden");const n=await is.start();ea=n,L.btnCam.classList.toggle("active",n),L.btnCam.setAttribute("aria-pressed",String(n))}function Da(){if(U.triggerFireworkMetamorphosis()){rt(!0),ye("✦ 星车化烟 · 粒子重塑礼花秀",2600);return}const n=De.fireworksText||xe.fireworksText;U.triggerFireworks(n),ge.playFireworkChime(),ye(`正在燃放定制文字礼花：${n}`,2800)}function Li(){ut=!ut,U.setAutoRotate(ut),L.rotateIcon&&(L.rotateIcon.textContent=ut?"❚❚":"▶"),L.rotateLabel&&(L.rotateLabel.textContent=ut?"自动环绕":"已暂停"),L.btnRotate.classList.toggle("active",!ut),ye(ut?"已继续自动环绕":"已暂停自动环绕")}function Ac(n){L.toolbar.dataset.tab=n;for(const e of L.dockTabs){const t=e.dataset.dockTab===n;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}}function Bi(n){L.selectQuality.value=n;for(const e of L.qualitySegBtns){const t=e.dataset.quality===n;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))}}function Ii(n,e=!0){var t;if(Dt=n,Bi(n),yc(Dt),U.setQuality(Dt),e){const a=((t=L.selectQuality.options[L.selectQuality.selectedIndex])==null?void 0:t.text)||n;ye(`已切换渲染画质：${a}`)}}function rt(n){const e=typeof n=="boolean"?n:!L.toolbar.classList.contains("hidden");L.toolbar.classList.toggle("hidden",e),L.btnToolbarShow.classList.toggle("active",!e),L.btnToolbarShow.setAttribute("aria-expanded",String(!e)),document.body.classList.toggle("has-tools",!e),me==null||me.activity()}function Oi(){var n,e,t;document.fullscreenElement?(t=document.exitFullscreen)==null||t.call(document):(e=(n=document.documentElement).requestFullscreen)==null||e.call(n).catch(()=>{ye("当前环境暂不支持全屏")})}function Gi(){U.setCarDisplayMode(U.carDisplayMode==="particles"?"solid":"particles")}L.btnCarStyle.addEventListener("click",Gi);L.btnFireworks.addEventListener("click",Da);L.btnRotate.addEventListener("click",Li);L.btnReplay.addEventListener("click",()=>{da=document.body.dataset.view!=="garage",L.introPoetry.classList.add("hidden"),U.replayIntro(),ye(`✦ 正在重播 ${Nt[de]} 疾驰入场…`)});Bi(Dt);L.selectQuality.addEventListener("change",()=>Ii(L.selectQuality.value,!0));for(const n of L.qualitySegBtns)n.addEventListener("click",()=>Ii(n.dataset.quality,!0));for(const n of L.dockTabs)n.addEventListener("click",()=>Ac(n.dataset.dockTab));L.btnCam.addEventListener("click",Sc);L.btnCamClose.addEventListener("click",()=>{is.stop(),ea=!1,L.btnCam.classList.remove("active"),L.btnCam.setAttribute("aria-pressed","false"),L.camHud.classList.add("hidden")});L.btnCamCollapse.addEventListener("click",()=>{const n=L.camHud.classList.toggle("collapsed");L.btnCamCollapse.textContent=n?"展开":"折叠"});L.btnBlessing.addEventListener("click",ps);L.poetryLetter.addEventListener("click",ps);L.btnPoetryClose.addEventListener("click",()=>{da=!0,L.introPoetry.classList.add("hidden")});L.btnReset.addEventListener("click",()=>{U.resetCamera(),ye("视角已重置")});L.btnFull.addEventListener("click",Oi);L.btnSound.addEventListener("click",async()=>{const n=await ge.toggle();ua(),ye(n?`♪ 正在播放：${ge.getCurrentTrackName()}`:"背景音乐已静音")});L.btnMusicNext.addEventListener("click",async()=>{const n=await ge.nextTrack();ua(),ye(`♪ 切换配乐：${n}`)});for(const n of L.trackSegBtns)n.addEventListener("click",async()=>{const e=await ge.setTrack(Number(n.dataset.track));ua(),ye(`♪ 正在播放：${e}`)});L.btnToolbarHide.addEventListener("click",()=>rt(!0));L.btnToolbarShow.addEventListener("click",()=>rt());document.querySelectorAll("[data-close-modal]").forEach(n=>{n.addEventListener("click",xt)});L.modalBlessing.addEventListener("click",n=>{n.target===L.modalBlessing&&xt()});function Hi(){vt=L.fieldTitle.value.trim().slice(0,40)||Bt,De={to:L.fieldTo.value.trim()||xe.to,body:L.fieldBody.value.trim()||xe.body,signature:L.fieldSignature.value.trim()||xe.signature,fireworksText:L.fieldFireworks.value.trim()||xe.fireworksText},_i(vt),gc(De),Di()}L.formBlessing.addEventListener("submit",n=>{n.preventDefault(),Hi(),xt(),da=document.body.dataset.view!=="garage",L.introPoetry.classList.add("hidden"),U.replayIntro(),ye("文案已保存，正在重播开场 ✦")});L.btnBlessingFireworks.addEventListener("click",()=>{Hi(),xt(),Da()});L.btnBlessingReset.addEventListener("click",()=>{L.fieldTitle.value=Bt,L.fieldTo.value=xe.to,L.fieldBody.value=xe.body,L.fieldSignature.value=xe.signature,L.fieldFireworks.value=xe.fireworksText,ye("已恢复默认文案")});Di();Mc();fs();Ei(U.carDisplayMode);U.setQuality(Dt);Fi(Ge);ua();let me;me=Ko({scene:U,selectVehicle:Ut,vehicle:wc,waitReady:xc,toggleToolbar:rt,showToast:ye,clearOverlays(){da=!0,L.introPoetry.classList.add("hidden"),L.modalBlessing.classList.add("hidden"),L.toast.classList.add("hidden"),L.camHud.classList.contains("hidden")||L.btnCamClose.click()}});window.addEventListener("keydown",n=>{var a,s,i,o;if(n.defaultPrevented||n.repeat||n.metaKey||n.altKey||n.ctrlKey)return;if(n.key==="Escape"&&!L.modalBlessing.classList.contains("hidden"))return xt();if((s=(a=n.target).matches)!=null&&s.call(a,"input, textarea, select, [contenteditable=true]")||!L.modalBlessing.classList.contains("hidden")||!document.getElementById("poster-sheet").hidden)return;const e=n.key.toLowerCase();if(e==="s")return me.toggleClock();if(document.body.dataset.view==="clock")return;const t=document.body.dataset.view==="garage";t&&n.code==="Space"&&!((o=(i=n.target).matches)!=null&&o.call(i,"button"))?(n.preventDefault(),Li()):t&&(e==="x"||e==="v")?Gi():t&&e==="c"?Ut(Ft[(Ft.indexOf(de)+1)%Ft.length]):e==="r"?U.resetCamera():e==="f"?Oi():e==="h"?rt():e==="m"?L.btnSound.click():e==="n"?L.btnMusicNext.click():e==="i"?U.replayIntro():e==="escape"&&rt(!0)});window.__SU7_APP__={scene:U,THEMES:Ca,setThemeById:us,setCarDisplayMode:n=>U.setCarDisplayMode(n),setCarModel:(n,e=!0)=>Ut(n,null,e),snapIntroAt:n=>U.snapIntroAt(n),setToolbarVisible:n=>rt(!n),openBlessingModal:ps,closeModals:xt,triggerFireworks:n=>U.triggerFireworks(n||De.fireworksText),triggerFireworkMetamorphosis:()=>Da(),snapFireworkShowAt:(n,e=!0)=>{document.body.classList.add("fw-show"),rt(!0),U.snapFireworkShowAt(n,e)},hidePoetry(){L.btnPoetryClose.click()}};
