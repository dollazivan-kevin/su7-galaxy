var Ii=Object.defineProperty;var Gi=(l,e,t)=>e in l?Ii(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var ls=(l,e,t)=>Gi(l,typeof e!="symbol"?e+"":e,t);import{C as Oi,V as z,M as At,T as wt,Q as ys,S as Yt,a as Q,R as Hi,P as Wa,b as O,c as Ua,d as S,e as ks,f as ae,B as Ss,g as $,h as Ni,H as Wi,D as gs,i as U,j as J,O as Va,k as Ge,F as ct,U as Gs,W as Ke,l as Ye,N as Ui,m as qa,A as Pe,n as ht,G as j,o as je,L as Vi,p as Ee,I as qi,q as Ie,r as As,s as re,t as Xa,u as Xi,v as Ki,w as Os,E as Yi,x as ji,y as Qi,z as Hs,J as Ka,K as Zi,X as Xt,Y as Ya,Z as Qe,_ as _t,$ as Ji,a0 as zt,a1 as $i,a2 as eo,a3 as ja,a4 as to,a5 as so,a6 as ao,a7 as Qa,a8 as io,a9 as oo,aa as ro,ab as Se,ac as Za,ad as Ns,ae as no,af as lo,ag as co,ah as Ps,ai as ho,aj as Y,ak as uo,al as fo,am as po,an as mo,ao as Lt,ap as go,aq as bo,ar as yo,as as vo,at as Ja,au as wo,av as la,aw as ca,ax as ha,ay as da,az as ua,aA as et,aB as xo,aC as te,aD as Mo,aE as Oe,aF as Ws,aG as $a,aH as ko,aI as So,aJ as Ao,aK as To,aL as Co}from"./three-DjeKq3ni.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const Po="modulepreload",_o=function(l,e){return new URL(l,e).href},fa={},Ro=function(e,t,s){let a=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),n=document.querySelector("meta[property=csp-nonce]"),c=(n==null?void 0:n.nonce)||(n==null?void 0:n.getAttribute("nonce"));a=o(t.map(h=>{if(h=_o(h,s),h in fa)return;fa[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!s)for(let w=r.length-1;w>=0;w--){const v=r[w];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const y=document.createElement("link");if(y.rel=d?"stylesheet":Po,d||(y.as="script"),y.crossOrigin="",y.href=h,c&&y.setAttribute("nonce",c),document.head.appendChild(y),d)return new Promise((w,v)=>{y.addEventListener("load",w),y.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return a.then(o=>{for(const r of o||[])r.status==="rejected"&&i(r.reason);return e().catch(i)})},Dt={TITLE:"su7_galaxy_title_v2",BLESSING:"su7_galaxy_blessing_v2",THEME:"su7_galaxy_theme_v1",QUALITY:"su7_galaxy_quality_v1"},vs=[{id:"matte-white",name:"哑光白 · 卡钳黄",enName:"Matte White · Brembo Yellow",swatch:"linear-gradient(135deg, #f5f7fa 0%, #dbe1eb 52%, #f5c518 53%, #ffda44 100%)",accent:"#f5c518",accentSoft:"rgba(245, 197, 24, 0.22)",bgTop:"#05070d",bgBottom:"#0b101c",fogColor:263692,primary:"#eef2f7",secondary:"#bcc7d6",deep:"#4e5868",highlight:"#f5c518",stardust:"#ffe08a",ribbon:"#f5c518",topper:"#fff3c4",halo:"#f5c518",carBody:"#eff3f8",carShadow:"#8591a3",bloomStrength:.68},{id:"aqua-blue",name:"海湾蓝",enName:"Aqua Blue",coolTone:!0,swatch:"linear-gradient(135deg, #1b9dd4 0%, #3ec6f5 55%, #b8f1ff 100%)",accent:"#26b6e8",accentSoft:"rgba(38, 182, 232, 0.24)",bgTop:"#020711",bgBottom:"#061527",fogColor:198674,primary:"#26b6e8",secondary:"#7de3ff",deep:"#125a87",highlight:"#e6faff",stardust:"#a3ebff",ribbon:"#7de3ff",topper:"#e6faff",halo:"#26b6e8",carBody:"#2cc0f2",carShadow:"#126494",bloomStrength:.72},{id:"olive-green",name:"橄榄绿",enName:"Olive Green",swatch:"linear-gradient(135deg, #425c35 0%, #6d8b5a 58%, #d9e6c8 100%)",accent:"#8cb373",accentSoft:"rgba(140, 179, 115, 0.24)",bgTop:"#040805",bgBottom:"#0a160d",fogColor:264454,primary:"#6d8b5a",secondary:"#9ec286",deep:"#36522e",highlight:"#ffd573",stardust:"#ffe6a3",ribbon:"#f7c963",topper:"#ffe8a8",halo:"#d8b25a",carBody:"#7c9c68",carShadow:"#3f5734",bloomStrength:.68},{id:"elegant-gray",name:"雅灰",enName:"Elegant Gray",swatch:"linear-gradient(135deg, #656e78 0%, #8f98a3 58%, #d4dbe4 100%)",accent:"#a9b5c4",accentSoft:"rgba(169, 181, 196, 0.24)",bgTop:"#06070a",bgBottom:"#11141b",fogColor:395275,primary:"#9aa4b0",secondary:"#c8d1dc",deep:"#4c5460",highlight:"#f2f6fc",stardust:"#d9e2ee",ribbon:"#c4cedc",topper:"#f4f7fc",halo:"#a9b5c4",carBody:"#a4aebc",carShadow:"#4f5763",bloomStrength:.68},{id:"meteor-blue",name:"流星蓝",enName:"Meteor Blue",coolTone:!0,swatch:"linear-gradient(135deg, #6584a3 0%, #90b1cf 58%, #dceafa 100%)",accent:"#8ab4d8",accentSoft:"rgba(138, 180, 216, 0.24)",bgTop:"#04070e",bgBottom:"#0c1624",fogColor:264208,primary:"#86add0",secondary:"#b7d4ee",deep:"#3d5a78",highlight:"#edf6ff",stardust:"#cde4fa",ribbon:"#a7cae8",topper:"#eef7ff",halo:"#8ab4d8",carBody:"#95b9db",carShadow:"#435e7a",bloomStrength:.7},{id:"radiant-purple",name:"霞光紫",enName:"Radiant Purple",swatch:"linear-gradient(135deg, #6d40c4 0%, #9d6fe8 55%, #f4b8c8 100%)",accent:"#b48cff",accentSoft:"rgba(180, 140, 255, 0.24)",bgTop:"#060310",bgBottom:"#130a22",fogColor:459794,primary:"#9d6fe8",secondary:"#cba8ff",deep:"#543294",highlight:"#ffb8cc",stardust:"#ffd7c7",ribbon:"#f7b2c4",topper:"#ffe6f0",halo:"#b48cff",carBody:"#aa7ef2",carShadow:"#583794",bloomStrength:.74},{id:"lava-orange",name:"熔岩橙",enName:"Lava Orange",swatch:"linear-gradient(135deg, #d83b0b 0%, #ff5a1f 55%, #ffd257 100%)",accent:"#ff6b33",accentSoft:"rgba(255, 107, 51, 0.25)",bgTop:"#0b0403",bgBottom:"#1b0905",fogColor:787459,primary:"#ff5a1f",secondary:"#ff9657",deep:"#9e2609",highlight:"#ffd452",stardust:"#ffebb0",ribbon:"#ffc847",topper:"#fff0bd",halo:"#ff6b33",carBody:"#ff642b",carShadow:"#9e2c0b",bloomStrength:.74},{id:"basalt-gray",name:"寒武岩灰",enName:"Basalt Gray",swatch:"linear-gradient(135deg, #353a42 0%, #58606d 58%, #9aa4b2 100%)",accent:"#8d99ab",accentSoft:"rgba(141, 153, 171, 0.24)",bgTop:"#050609",bgBottom:"#0e1118",fogColor:329482,primary:"#7c8696",secondary:"#aeb8c7",deep:"#343b47",highlight:"#e2eaf5",stardust:"#d3dce8",ribbon:"#a7b2c2",topper:"#edf2fa",halo:"#8d99ab",carBody:"#8691a2",carShadow:"#373f4c",bloomStrength:.68},{id:"pearl-white",name:"珍珠白",enName:"Pearl White",swatch:"linear-gradient(135deg, #e2e8f2 0%, #ffffff 56%, #d6e2f0 100%)",accent:"#e6eef8",accentSoft:"rgba(230, 238, 248, 0.24)",bgTop:"#05070c",bgBottom:"#0c111d",fogColor:329484,primary:"#f4f8ff",secondary:"#cad6e8",deep:"#617087",highlight:"#ffffff",stardust:"#e8f0fc",ribbon:"#dbe6f5",topper:"#ffffff",halo:"#d8e6f8",carBody:"#f5f8fd",carShadow:"#8c9bb0",bloomStrength:.68},{id:"obsidian-black",name:"曜石黑",enName:"Obsidian Black",swatch:"linear-gradient(135deg, #0b0d12 0%, #232936 56%, #596375 100%)",accent:"#98a6bd",accentSoft:"rgba(152, 166, 189, 0.24)",bgTop:"#030407",bgBottom:"#0a0d14",fogColor:197639,primary:"#7b879c",secondary:"#b2bed1",deep:"#242b38",highlight:"#e6eefc",stardust:"#d6e1f2",ribbon:"#9eaac0",topper:"#f0f5ff",halo:"#98a6bd",carBody:"#758296",carShadow:"#232a36",bloomStrength:.7},{id:"brilliant-magenta",name:"璀璨洋红",enName:"Brilliant Magenta · 15th",swatch:"linear-gradient(135deg, #981349 0%, #d92670 56%, #ff9ec4 100%)",accent:"#f24c91",accentSoft:"rgba(242, 76, 145, 0.26)",bgTop:"#0d0308",bgBottom:"#1f0714",fogColor:852744,primary:"#e5357e",secondary:"#ff8ab8",deep:"#78103c",highlight:"#ffd1e4",stardust:"#ffc2dc",ribbon:"#ff70aa",topper:"#ffe3ef",halo:"#f24c91",carBody:"#eb3d85",carShadow:"#7a1440",bloomStrength:.74},{id:"capri-blue",name:"卡布里蓝",enName:"Capri Blue",coolTone:!0,swatch:"linear-gradient(135deg, #0b4a8c 0%, #1d7ed6 56%, #7cc4ff 100%)",accent:"#3b9eff",accentSoft:"rgba(59, 158, 255, 0.25)",bgTop:"#020612",bgBottom:"#07152e",fogColor:132883,primary:"#2482e0",secondary:"#7ec2ff",deep:"#0e3c78",highlight:"#d6eeff",stardust:"#9fd4ff",ribbon:"#62b2ff",topper:"#e3f4ff",halo:"#3b9eff",carBody:"#2b8ef0",carShadow:"#0f3f7a",bloomStrength:.72},{id:"crimson-red",name:"赤霞红",enName:"Crimson Red",swatch:"linear-gradient(135deg, #96141b 0%, #d9252e 56%, #ff8a7a 100%)",accent:"#f03e47",accentSoft:"rgba(240, 62, 71, 0.25)",bgTop:"#0d0304",bgBottom:"#1f0709",fogColor:852740,primary:"#e02d36",secondary:"#ff8580",deep:"#7d1117",highlight:"#ffd5c2",stardust:"#ffc8b8",ribbon:"#ff6660",topper:"#ffe5dc",halo:"#f03e47",carBody:"#e8353e",carShadow:"#7d151b",bloomStrength:.74},{id:"indigo-green",name:"靛石绿",enName:"Indigo Green",swatch:"linear-gradient(135deg, #163b36 0%, #2b665e 58%, #83bfb5 100%)",accent:"#49a698",accentSoft:"rgba(73, 166, 152, 0.24)",bgTop:"#030808",bgBottom:"#081817",fogColor:198921,primary:"#367d73",secondary:"#7cc2b7",deep:"#17403b",highlight:"#d4f5ee",stardust:"#b6ebe0",ribbon:"#68b8ab",topper:"#e3faf5",halo:"#49a698",carBody:"#418f84",carShadow:"#19453f",bloomStrength:.7},{id:"flowing-gold-pink",name:"流金粉",enName:"Flowing Gold Pink",swatch:"linear-gradient(135deg, #c78b94 0%, #ebb4bc 56%, #ffe8cf 100%)",accent:"#f0b6bf",accentSoft:"rgba(240, 182, 191, 0.25)",bgTop:"#0c0508",bgBottom:"#1c0e14",fogColor:787720,primary:"#e3a8b1",secondary:"#fad2d8",deep:"#87545d",highlight:"#fff0dc",stardust:"#ffe4d4",ribbon:"#f5c2c9",topper:"#fff3e8",halo:"#f0b6bf",carBody:"#ebb3bc",carShadow:"#8c5a63",bloomStrength:.7},{id:"lightning-yellow",name:"闪电黄",enName:"Lightning Yellow",swatch:"linear-gradient(135deg, #f5c816 0%, #ffe047 56%, #181c24 58%, #2e3440 100%)",accent:"#f5c816",accentSoft:"rgba(245, 200, 22, 0.25)",bgTop:"#0a0803",bgBottom:"#191406",fogColor:657411,primary:"#f5c816",secondary:"#ffe266",deep:"#856408",highlight:"#fff3a8",stardust:"#ffe88a",ribbon:"#ffd43b",topper:"#fff6c4",halo:"#f5c816",carBody:"#f2c618",carShadow:"#8c6908",bloomStrength:.72},{id:"space-silver",name:"太空银",enName:"Space Silver",swatch:"linear-gradient(135deg, #8e99a8 0%, #c6d0de 54%, #f4f8ff 100%)",accent:"#c8d4e6",accentSoft:"rgba(200, 212, 230, 0.25)",bgTop:"#05070c",bgBottom:"#0f141f",fogColor:329484,primary:"#c2cde0",secondary:"#e3ebf7",deep:"#5b6678",highlight:"#ffffff",stardust:"#dce6f5",ribbon:"#cfdbee",topper:"#ffffff",halo:"#c8d4e6",carBody:"#cdd7e6",carShadow:"#647082",bloomStrength:.7},{id:"parrot-green",name:"鹦鹉绿",enName:"Parrot Green",swatch:"linear-gradient(135deg, #1b543c 0%, #2f855e 56%, #8ce0b2 100%)",accent:"#42b883",accentSoft:"rgba(66, 184, 131, 0.25)",bgTop:"#030906",bgBottom:"#081b12",fogColor:198918,primary:"#359468",secondary:"#7bd9ab",deep:"#184d35",highlight:"#d6ffea",stardust:"#b8f5d6",ribbon:"#5ec996",topper:"#e3fff0",halo:"#42b883",carBody:"#3ca374",carShadow:"#1a5239",bloomStrength:.7},{id:"emerald-green",name:"宝石绿",enName:"Emerald Green",swatch:"linear-gradient(135deg, #0d523d 0%, #1c8566 56%, #7de6c3 100%)",accent:"#2ec497",accentSoft:"rgba(46, 196, 151, 0.25)",bgTop:"#020907",bgBottom:"#071b16",fogColor:133383,primary:"#249976",secondary:"#6de0bc",deep:"#0e4d3a",highlight:"#d4fff0",stardust:"#aef2dc",ribbon:"#54cfa9",topper:"#e3fff6",halo:"#2ec497",carBody:"#28a882",carShadow:"#115440",bloomStrength:.72},{id:"titanium-metal",name:"钛金属色",enName:"Titanium Metal",swatch:"linear-gradient(135deg, #6e747a 0%, #9fa5ab 55%, #e3e6e8 100%)",accent:"#b8bec4",accentSoft:"rgba(184, 190, 196, 0.24)",bgTop:"#060709",bgBottom:"#121418",fogColor:395017,primary:"#a5abb2",secondary:"#d1d6db",deep:"#51565c",highlight:"#f7f4eb",stardust:"#e6e3da",ribbon:"#c7ccd1",topper:"#faf8f2",halo:"#b8bec4",carBody:"#b0b6bc",carShadow:"#585e64",bloomStrength:.68},{id:"celadon-cyan",name:"影青色",enName:"Celadon Cyan",coolTone:!0,swatch:"linear-gradient(135deg, #6e9496 0%, #9ec2c4 56%, #e3f5f5 100%)",accent:"#98c7c9",accentSoft:"rgba(152, 199, 201, 0.25)",bgTop:"#04090a",bgBottom:"#0c191b",fogColor:264458,primary:"#93bfc2",secondary:"#c4e3e6",deep:"#476b6e",highlight:"#f0ffff",stardust:"#d4f2f2",ribbon:"#b2dbde",topper:"#f2ffff",halo:"#98c7c9",carBody:"#a0cacd",carShadow:"#4e7174",bloomStrength:.7},{id:"danxia-purple",name:"丹霞紫",enName:"Danxia Purple",swatch:"linear-gradient(135deg, #4b244e 0%, #7d4582 56%, #dfb0d9 100%)",accent:"#b475ba",accentSoft:"rgba(180, 117, 186, 0.25)",bgTop:"#09040b",bgBottom:"#180b1c",fogColor:590859,primary:"#915696",secondary:"#c792cc",deep:"#48244d",highlight:"#fad9f2",stardust:"#f0c7e6",ribbon:"#b87cbf",topper:"#fce8f7",halo:"#b475ba",carBody:"#9e62a3",carShadow:"#4f2954",bloomStrength:.72},{id:"deep-sea-blue",name:"深海蓝",enName:"Deep Sea Blue",coolTone:!0,swatch:"linear-gradient(135deg, #102a52 0%, #24508f 56%, #7da9e6 100%)",accent:"#548cd9",accentSoft:"rgba(84, 140, 217, 0.25)",bgTop:"#02050d",bgBottom:"#071124",fogColor:132365,primary:"#3569b0",secondary:"#7eaee8",deep:"#132f5c",highlight:"#d9ecff",stardust:"#b5d6fa",ribbon:"#6498db",topper:"#e6f3ff",halo:"#548cd9",carBody:"#4379c2",carShadow:"#163566",bloomStrength:.72},{id:"distant-mountain-cyan",name:"远山青",enName:"Distant Mountain Cyan",swatch:"linear-gradient(135deg, #355452 0%, #5b8280 56%, #b8d6d4 100%)",accent:"#79aba8",accentSoft:"rgba(121, 171, 168, 0.25)",bgTop:"#030808",bgBottom:"#0a1617",fogColor:198664,primary:"#638f8d",secondary:"#9ec4c2",deep:"#2b4746",highlight:"#e6f7f5",stardust:"#cde8e6",ribbon:"#87b5b3",topper:"#edfafa",halo:"#79aba8",carBody:"#6e9c9a",carShadow:"#304f4e",bloomStrength:.7},{id:"butterfly-valley-blue",name:"蝴蝶谷蓝",enName:"Butterfly Valley Blue",coolTone:!0,swatch:"linear-gradient(135deg, #1d446b 0%, #3770a6 56%, #9ac4eb 100%)",accent:"#5998d4",accentSoft:"rgba(89, 152, 212, 0.25)",bgTop:"#03060d",bgBottom:"#091524",fogColor:198157,primary:"#417bb3",secondary:"#86b8e6",deep:"#1d4066",highlight:"#e0f1ff",stardust:"#bddcfc",ribbon:"#6ca4db",topper:"#ebf6ff",halo:"#5998d4",carBody:"#4c88c2",carShadow:"#20456e",bloomStrength:.72},{id:"volcanic-gray",name:"火山灰",enName:"Volcanic Gray",swatch:"linear-gradient(135deg, #3b3d42 0%, #61646b 56%, #a6a9b0 100%)",accent:"#999da6",accentSoft:"rgba(153, 157, 166, 0.24)",bgTop:"#060608",bgBottom:"#111216",fogColor:394760,primary:"#80848c",secondary:"#b3b7bf",deep:"#3a3d42",highlight:"#edeae4",stardust:"#dbd8d0",ribbon:"#a6aab2",topper:"#f2f0eb",halo:"#999da6",carBody:"#8a8e96",carShadow:"#3e4147",bloomStrength:.68},{id:"cool-khaki",name:"冷卡其",enName:"Cool Khaki",swatch:"linear-gradient(135deg, #6e6858 0%, #9c9582 56%, #e0dac8 100%)",accent:"#bdb59f",accentSoft:"rgba(189, 181, 159, 0.24)",bgTop:"#080705",bgBottom:"#16140f",fogColor:526085,primary:"#a39c88",secondary:"#cfc8b4",deep:"#575245",highlight:"#faf4e6",stardust:"#ebe3cf",ribbon:"#c4bda8",topper:"#fcf8ed",halo:"#bdb59f",carBody:"#ada692",carShadow:"#5e584a",bloomStrength:.68},{id:"burgundy-red",name:"酒红 · 旗舰",enName:"Burgundy Red",swatch:"linear-gradient(135deg, #4f101a 0%, #872030 56%, #e38c99 100%)",accent:"#c9495c",accentSoft:"rgba(201, 73, 92, 0.26)",bgTop:"#0b0305",bgBottom:"#1a070b",fogColor:721669,primary:"#a62c3e",secondary:"#e07b8a",deep:"#54111c",highlight:"#ffd9df",stardust:"#f7c6cd",ribbon:"#d15a6c",topper:"#ffe8ec",halo:"#c9495c",carBody:"#b5384b",carShadow:"#59141f",bloomStrength:.72},{id:"glacier-blue-silver",name:"冰川蓝银 · 首发",enName:"Glacier Blue-Silver · MWC 2026",coolTone:!0,swatch:"linear-gradient(135deg, #3a919e 0%, #7ad3de 54%, #e8fcff 100%)",accent:"#68d6e6",accentSoft:"rgba(104, 214, 230, 0.26)",bgTop:"#02080d",bgBottom:"#061a24",fogColor:133134,primary:"#5ec9d9",secondary:"#a8edf7",deep:"#1f5e6b",highlight:"#f0feff",stardust:"#b8f3fc",ribbon:"#7de0ed",topper:"#f0feff",halo:"#68d6e6",carBody:"#6ad2e0",carShadow:"#236470",bloomStrength:.72},{id:"liquid-mercury",name:"液态汞银",enName:"Liquid Mercury Silver",swatch:"linear-gradient(135deg, #838f9e 0%, #d4deeb 52%, #ffffff 100%)",accent:"#d2deed",accentSoft:"rgba(210, 222, 237, 0.25)",bgTop:"#05070c",bgBottom:"#101521",fogColor:329484,primary:"#ccd7e6",secondary:"#eef4fc",deep:"#576273",highlight:"#ffffff",stardust:"#e4ecf7",ribbon:"#d7e2f2",topper:"#ffffff",halo:"#d2deed",carBody:"#d4dfed",carShadow:"#647082",bloomStrength:.7},{id:"carbon-stealth",name:"暗夜碳黑",enName:"Carbon Stealth",swatch:"linear-gradient(135deg, #0b0e14 0%, #262e3d 54%, #ff5a1f 58%, #262e3d 100%)",accent:"#ff6b33",accentSoft:"rgba(255, 107, 51, 0.25)",bgTop:"#030407",bgBottom:"#0b0e16",fogColor:197639,primary:"#788499",secondary:"#aeb9cc",deep:"#242b38",highlight:"#ff7d47",stardust:"#ffd7bd",ribbon:"#ff6b33",topper:"#fff0e6",halo:"#ff6b33",carBody:"#758296",carShadow:"#222936",bloomStrength:.72},{id:"gt-blaze-orange",name:"GT 炽焰橙",enName:"GT Blaze Orange",swatch:"linear-gradient(135deg, #d93e0b 0%, #ff6324 56%, #ffd666 100%)",accent:"#ff7338",accentSoft:"rgba(255, 115, 56, 0.26)",bgTop:"#0b0402",bgBottom:"#1c0a04",fogColor:721922,primary:"#ff6121",secondary:"#ffa066",deep:"#992808",highlight:"#ffe073",stardust:"#ffebc2",ribbon:"#ff9647",topper:"#fff4cc",halo:"#ff7338",carBody:"#ff6c2e",carShadow:"#992c0a",bloomStrength:.74},{id:"nebula-violet",name:"星耀极光紫",enName:"Nebula Violet",swatch:"linear-gradient(135deg, #3e2294 0%, #744ce6 56%, #9ee6ff 100%)",accent:"#9c78ff",accentSoft:"rgba(156, 120, 255, 0.26)",bgTop:"#050312",bgBottom:"#110929",fogColor:328466,primary:"#8057f2",secondary:"#b89eff",deep:"#3f2394",highlight:"#b8f0ff",stardust:"#d6c7ff",ribbon:"#9f82ff",topper:"#eef8ff",halo:"#9c78ff",carBody:"#8a63f5",carShadow:"#44269c",bloomStrength:.74}],pa={su7:["matte-white","aqua-blue","olive-green","elegant-gray","meteor-blue","radiant-purple","lava-orange","basalt-gray","pearl-white","obsidian-black","brilliant-magenta","capri-blue","crimson-red","indigo-green","flowing-gold-pink"],ultra:["lightning-yellow","space-silver","parrot-green","pearl-white","obsidian-black"],yu7:["emerald-green","lava-orange","titanium-metal","celadon-cyan","flowing-gold-pink","danxia-purple","deep-sea-blue","basalt-gray","pearl-white"],skynomad:["distant-mountain-cyan","butterfly-valley-blue","volcanic-gray","cool-khaki","burgundy-red","pearl-white","obsidian-black"],visiongt:["glacier-blue-silver","liquid-mercury","carbon-stealth","gt-blaze-orange","nebula-violet","pearl-white"]};function Js(l){return vs.find(e=>e.id===l)||vs[0]}function Zt(l){return(pa[l]||pa.su7).map(t=>Js(t))}function ei(l){return Zt(l)[0]||vs[0]}const Fe={low:{label:"流畅",particleCount:42e3,floorCount:26e3,ambientCount:6800,bokehCount:96,maxPixelRatio:1.35,bloomResolutionScale:.38},medium:{label:"标准",particleCount:92e3,floorCount:52e3,ambientCount:11500,bokehCount:140,maxPixelRatio:1.65,bloomResolutionScale:.55},high:{label:"精细",particleCount:135e3,floorCount:72e3,ambientCount:16e3,bokehCount:200,maxPixelRatio:2,bloomResolutionScale:.85}},Rt="Xiaomi SU7 · Galaxy",xe={to:"致星河同行者",body:`光影掠过流线，星尘落满长夜，
于无垠星野间驭电而行。
每一次点击与驻足，
都是速度与星河的共振。`,signature:"— Kevin · Xiaomi SU7",fireworksText:"XIAOMI SU7"},Bt={su7:"SU7",ultra:"Ultra",yu7:"YU7",skynomad:"澎程",visiongt:"Vision GT"},ma={su7:{accel:"2.78s",speed:"265 km/h",power:"673 PS",drive:"AWD",tag:"C级高性能生态科技轿车"},ultra:{accel:"1.98s",speed:"350 km/h",power:"1,548 PS",drive:"TRI-MOTOR",tag:"纽北赛道基因三电机旗舰"},yu7:{accel:"3.23s",speed:"253 km/h",power:"691 PS",drive:"AWD",tag:"豪华高性能纯电 SUV"},skynomad:{accel:"3.60s",speed:"240 km/h",power:"650 PS",drive:"AWD",tag:"全地形星野旗舰 SUV"},visiongt:{accel:"1.65s",speed:"380 km/h",power:"1,900 PS",drive:"VGT",tag:"未来空气动力学概念超跑"}},ti=[["深夜听歌不下车","深夜电台主理人","深夜音乐厅","说好听完这首就下车，结果又听完了一张专辑。"],["智驾解放双脚","长途领航员","长途好搭档","辅助驾驶替你分担长途，你负责握稳方向，看好前路。"],["车里午睡续命","移动客厅原住民","午休头等舱","座椅往后一躺，二十分钟刚好够给自己充个电。"],["红绿灯起步第一名","贴地飞行艺术家","起步练习场","红灯是休止符，绿灯一亮，你就踩准了城市的节拍。"],["露营装满后备箱","山野漫游玩家","周末露营基地","后备箱里那顶小小的帐篷，撑起了好多大大的周末。"],["小爱喊到冒烟","小爱头号搭档","小爱脱口秀专场","你一句“小爱同学”，它就知道今天要听歌还是回家。"],["改装停不下来","限量版造车师","改装工作室","每次都说最后再改一件，这句话你也改了好多遍。"],["洗车店 VIP","车漆养护大师","街角穿衣镜","刚洗完车，总想多绕半圈，看看车身上的倒影。"],["车友群聚会常客","车友局召集人","车友会客厅","从群里的一句“走吗”，到停车场里一排熟悉的车。"]],Et=ti.map(([l])=>l),Eo=["明年，把收藏夹里的山海都开成实景。","多几次说走就走，少几次下次一定。","想和喜欢的人，去看海边的第一缕光。","给副驾留一束花，给周末留一条小路。","愿每次出发都有期待，每次回家都有灯。","开到地图上那条弯弯的路，听完整张专辑。","新的一年，让后备箱多装几次露营装备。","希望明年车友群里的头像，都能见上一面。"],dt={model:"su7",paint:"matte-white",dream:!1,name:"",city:"",date:"2026-01-01",club:"",plate:"",km:12680,far:"",tags:[],wish:""};function si(l){if(typeof l!="string")return!1;const e=l.normalize("NFKC").toUpperCase().replace(/[^A-Z0-9\u3400-\u9fff]/g,"");return/[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-Z][A-Z0-9]{4}[A-Z0-9挂学警港澳领使]/.test(e)}function bt(l,e){if(typeof l!="string")return"";const t=l.normalize("NFC").replace(/[<>\u0000-\u001f\u007f-\u009f\u200b\u202a-\u202e\u2066-\u2069\ufeff\ud800-\udfff]/gu,"").trim();return si(t)?"":Array.from(t).slice(0,e).join("").trim()}function Fo(l){if(typeof l!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(l))return!1;const e=new Date(l+"T00:00:00Z");return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===l}function jt(l){const e=l&&typeof l=="object"?l:{},t=Object.keys(Bt).includes(e.model)?e.model:dt.model,s=Zt(t),a=s.find(r=>r.id===e.paint)||s[0],i=typeof e.km=="string"&&e.km.trim()?Number(e.km):e.km,o=Array.isArray(e.tags)?e.tags.filter(r=>Et.includes(r)):[];return{model:t,paint:a.id,dream:e.dream===!0,name:bt(e.name,12),city:bt(e.city,12),date:Fo(e.date)?e.date:dt.date,club:bt(e.club,18),plate:bt(e.plate,14),km:Number.isFinite(i)?Math.min(3e5,Math.max(0,Math.round(i))):dt.km,far:bt(e.far,12),tags:[...new Set(o)].slice(0,3),wish:bt(e.wish,38)}}const ai=Date.UTC(2026,0,1),ii=864e5;function oi(l){if(Number.isInteger(l==null?void 0:l.asOf)&&l.asOf>=0&&l.asOf<=365)return l.asOf;const e=new Date,t=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.max(0,Math.min(365,(t-ai)/ii+1))}function zo(l,e){if(l.dream)return 365;const t=Date.parse(l.date+"T00:00:00Z"),s=Math.max(0,(t-ai)/ii);return Math.max(0,e-s)}const Lo={su7:"城市漫游家",ultra:"贴地飞行艺术家",yu7:"山野漫游玩家",skynomad:"移动客厅原住民",visiongt:"未来赛道领航员"};function Do(l,e){var t;return l.dream?"2027 精神赛车手":l.km>=40075?"环游地球驾驶员":l.km>=25e3?"星际巡航舰长":((t=e[0])==null?void 0:t[1])||Lo[l.model]}function Bo(l,e){if(!e.length)return l.dream?"第一站想去哪儿？这趟旅程，已经从心动开始了。":l.far?"那趟开往"+l.far+"的路，你还记得车里放的是哪首歌吗？":"里程表记得距离，你记得路上一起笑过的人。";if(!l.dream&&e.length===1)return e[0][3];const t=e.map(i=>i[2]),s=t.pop(),a=t.length?t.join("、")+"和"+s:s;return(l.dream?"已经想好，提车就把它变成":"这一年，你把一台车开成了")+a+"。"}function Us(l){const e=jt(l),t=e.tags.map(i=>ti[Et.indexOf(i)]),s={su7:3,ultra:5,yu7:4,skynomad:3,visiongt:5},a=e.tags.reduce((i,o)=>i+2+Et.indexOf(o)%3,s[e.model]);return{title:Do(e,t),percent:Math.min(99,Math.round(86*(1-Math.exp(-e.km/7800)))+a),days:zo(e,oi(l)),saved:Math.round(e.km*51/100),earth:e.km/40075,trips:e.km/2142,comment:Bo(e,t),modelName:Bt[e.model],paintName:Zt(e.model).find(i=>i.id===e.paint).name}}function ri(l,e){const t=[1,l.model,l.paint,Number(l.dream),l.name,l.city,l.date,l.club,l.plate,l.km,l.far,l.tags.map(a=>Et.indexOf(a)).join(""),l.wish];e!==void 0&&t.push(e);const s=new TextEncoder().encode(JSON.stringify(t));return btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function _s(l){return"https://dollazivan-kevin.github.io/su7-galaxy/?r="+ri(jt(l),oi(l))}function $s(l){if(typeof l!="string"||!l.length||l.length>768||/[^a-zA-Z0-9_-]/.test(l))return null;try{const e=atob(l.replace(/-/g,"+").replace(/_/g,"/")),t=Uint8Array.from(e,f=>f.charCodeAt(0)),s=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t));if(!Array.isArray(s)||![13,14].includes(s.length)||s[0]!==1)return null;const[,a,i,o,r,n,c,h,d,u,p,y,w,v]=s;if(v!==void 0&&(!Number.isInteger(v)||v<0||v>365)||typeof y!="string"||!/^[0-8]{0,3}$/.test(y))return null;const M=[...y].map(f=>Et[f]),T=jt({model:a,paint:i,dream:o===1,name:r,city:n,date:c,club:h,plate:d,km:u,far:p,tags:M,wish:w});return ri(T,v)!==l?null:v===void 0?T:Object.defineProperty(T,"asOf",{value:v})}catch{return null}}function Io(l,e,t){const s=new Set;let a,i;const o=(r,n)=>Math.hypot(r.clientX-n.clientX,r.clientY-n.clientY);window.addEventListener("pointerdown",r=>{if(s.add(r.pointerId),s.size!==1||r.button!==0||r.target!==l){a=i=null;return}a={point:r,drift:0}},!0),window.addEventListener("pointermove",r=>{(a==null?void 0:a.point.pointerId)===r.pointerId&&(a.drift=Math.max(a.drift,o(a.point,r)))},!0),window.addEventListener("pointercancel",r=>{s.delete(r.pointerId),a=i=null},!0),window.addEventListener("pointerup",r=>{if(s.delete(r.pointerId),(a==null?void 0:a.point.pointerId)!==r.pointerId)return;const{point:n,drift:c}=a;a=null;const h=r.clientX-n.clientX,d=r.clientY-n.clientY;if(c>8||o(n,r)>8||r.timeStamp-n.timeStamp>360||r.target!==l){i=null,Math.abs(h)>54&&Math.abs(h)>Math.abs(d)*1.6&&t(h<0?1:-1);return}i&&i.pointerType===r.pointerType&&r.timeStamp-i.timeStamp<=320&&o(i,r)<=24?(i=null,e()):i=r}),window.addEventListener("blur",()=>{s.clear(),a=i=null})}function Go(){let l,e,t,s=!1;const a=document.body,i=()=>a.dataset.view==="clock",o=document.getElementById("clock-date"),r=document.getElementById("clock-time"),n=document.getElementById("clock-sec"),c=document.getElementById("clock-sec-bar"),h=document.getElementById("clock-speed"),d=new Intl.DateTimeFormat("zh-CN",{month:"long",day:"numeric",weekday:"long"}),u=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function p(){if(!document.getElementById("poster-sheet").hidden||!document.getElementById("modal-blessing").classList.contains("hidden"))return!1;const b=document.getElementById("vehicle-loading");return b&&!b.hidden?!1:i()||a.classList.contains("has-tools")?!0:a.dataset.view!=="setup"}function y(){a.classList.remove("idle"),clearTimeout(l),l=setTimeout(()=>{p()&&a.classList.add("idle")},3e3)}function w(){const b=new Date,C=b.getSeconds();if(r.dateTime=b.toISOString(),r.textContent=u.format(b),n&&(n.textContent=":"+String(C).padStart(2,"0")),c&&(c.style.transform=`scaleX(${Math.max(.02,(C+1)/60)})`),o.textContent=d.format(b).replace("星期"," · 星期"),h){const g=118+Math.round(Math.sin(b.getTime()*55e-5)*3+Math.cos(b.getTime()*.0011)*1.5);h.textContent=`${g} KM/H`}}async function v(){if(!(s||t||!i()||document.hidden||!navigator.wakeLock)){s=!0;try{const b=await navigator.wakeLock.request("screen");!i()||document.hidden?await b.release():(t=b,b.addEventListener("release",()=>{t===b&&(t=null)}))}catch{}finally{s=!1}}}function M(){w(),e=setInterval(w,1e3),v(),y()}function T(){clearInterval(e),t==null||t.release().catch(()=>{}),t=null,y()}let f=null,m=null,A=null;return window.addEventListener("pointermove",b=>{var C,g;if(!(b.clientX===f&&b.clientY===m)){if(f=b.clientX,m=b.clientY,a.classList.contains("has-tools")){if(a.classList.contains("idle"))return;(g=(C=b.target)==null?void 0:C.closest)!=null&&g.call(C,"#toolbar, .top-right-controls")&&y();return}y()}},{passive:!0,capture:!0}),window.addEventListener("pointerdown",b=>{var C,g;if(a.classList.contains("has-tools")&&a.classList.contains("idle")){if(a.dataset.view==="setup"&&((g=(C=b.target)==null?void 0:C.closest)!=null&&g.call(C,"#profile"))){A=null;return}A={id:b.pointerId,x:b.clientX,y:b.clientY,t:b.timeStamp};return}A=null,y()},{passive:!0,capture:!0}),window.addEventListener("pointerup",b=>{if(A&&A.id===b.pointerId){const C=Math.hypot(b.clientX-A.x,b.clientY-A.y),g=b.timeStamp-A.t;A=null,C<=10&&g<=450&&setTimeout(y,0);return}a.classList.contains("idle")||y()},{passive:!0,capture:!0}),window.addEventListener("pointercancel",()=>{A=null},{passive:!0,capture:!0}),window.addEventListener("wheel",()=>{a.classList.contains("has-tools")&&a.classList.contains("idle")||y()},{passive:!0,capture:!0}),window.addEventListener("keydown",y,{passive:!0,capture:!0}),window.addEventListener("focusin",b=>{var C,g;a.classList.contains("has-tools")&&a.classList.contains("idle")&&(b.target===document.getElementById("scene")||a.dataset.view==="setup"&&((g=(C=b.target)==null?void 0:C.closest)!=null&&g.call(C,"#profile")))||y()},{passive:!0,capture:!0}),document.addEventListener("visibilitychange",v),y(),{activity:y,startClock:M,stopClock:T}}const N=l=>document.getElementById(l),ni="xiaomi-year-2026",ea=l=>l.toLocaleString("zh-CN"),li=l=>"¥"+ea(l),Rs=new Date,ga=[Rs.getFullYear(),String(Rs.getMonth()+1).padStart(2,"0"),String(Rs.getDate()).padStart(2,"0")].join("-"),Vs=new URLSearchParams(location.search).get("r");let We=$s(Vs),lt=null;try{lt=$s(localStorage.getItem(ni))}catch{}const ta=We||lt||dt;function ce(l,e,t){const s=document.createElement(l);return e!=null&&(s.textContent=e),t&&(s.className=t),s}function ba(l,e,t){const s=performance.now(),a=matchMedia("(prefers-reduced-motion:reduce)").matches?0:1200;function i(o){const r=a?Math.min(1,Math.max(0,(o-s)/a)):1;l.textContent=ea(Math.round(e*(1-(1-r)**3)))+t,r<1&&l.isConnected&&requestAnimationFrame(i)}i(s)}const Oo=["聚车登场","年度里程","年度名场面","年度称号"];function Ho(l,e,t){const s=Us(e),a=e.model==="ultra"?"SU7 Ultra":s.modelName,i="Xiaomi "+a+" · "+s.paintName,o=N("story-title"),r=N("story-detail");N("story").dataset.act=l,[...N("chapters").children].forEach((d,u)=>d.setAttribute("aria-current",String(u+1===l))),o.replaceChildren(),r.replaceChildren();const n=(d,u,p)=>{const y=ce("h2",u);return o.append(ce("div",d,"eyebrow"),y,ce("p",p)),y};function c(d){const u=ce("div",null,"metrics");for(const[p,y]of d){const w=ce("div");w.append(ce("b",y),ce("small",p)),u.append(w)}return r.append(u),u}const h=[e.name||"车友",e.city].filter(Boolean).join("  ·  ");if(l===1){n(h,"Xiaomi "+a,s.paintName);const d=ce("div",null,"first-line");d.append(ce("span",(e.dream?"期待相伴 ":"2026 相伴 ")+s.days+" 天")),e.plate&&d.append(ce("span",e.plate,"plate")),r.append(d),e.club&&r.append(ce("p",e.club))}else if(l===2){const d=n(e.dream?"2026 梦想里程":"2026 行驶里程","",i),u=ce("span");d.append(u,ce("small"," km")),ba(u,e.km,"");const p=c([["绕地球",s.earth.toFixed(2)+" 圈"],["川藏南线",s.trips.toFixed(2)+" 趟"],["预计省油费",""]]);ba(p.lastChild.firstChild,s.saved," 元"),r.append(ce("small","按百公里油费 60 元、电费 9 元估算","note"))}else if(l===3){const d=[e.city,e.far].filter(Boolean).join("  →  ");n(e.far?e.dream?"最想去的远方":"这一年，最远一程":"2026 年度名场面",d||a,e.club||i);const u=ce("div",null,"story-tags");for(const p of e.tags)u.append(ce("span",p));r.append(u,ce("p",s.comment,"comment"))}else{n((e.name||"我")+" 的 2026 "+(e.dream?"梦想":"车主")+"称号",s.title,"超越 "+s.percent+"% 的车友  ·  趣味估算");const d=ce("div",i,"final-car");r.append(d),c([[e.dream?"梦想里程":"年度里程",ea(e.km)+" km"],["预计省油费",li(s.saved)],[e.dream?"期待相伴":"相伴时光",s.days+" 天"]]),r.append(ce("small",t?"左右滑动相机，360° 欣赏座驾":"拖动车身选角度，定格此刻","note"))}N("prev").textContent=l===1?t?"查看称号":"修改资料":"上一幕",N("prev").hidden=t&&l===4,N("next").textContent=l<4?"下一幕　→":t?"我也要生成我的 2026 总结":"定格生成我的 2026 海报",N("edit").hidden=!t&&l===1,N("edit").textContent=t?"我也要生成我的 2026 总结":"重新编辑",l===4&&t&&(N("edit").hidden=!0),N("share").hidden=t||l!==4,N("play-again").hidden=l!==4;for(const d of[o,r])matchMedia("(prefers-reduced-motion:reduce)").matches||d.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:560,easing:"cubic-bezier(.2,1,.3,1)"})}function No({scene:l,vehicle:e,selectVehicle:t,waitReady:s,toggleToolbar:a,showToast:i,clearOverlays:o}){const r=Go(),{body:n}=document,c=N("profile"),h=_=>c.elements.namedItem(_),d=()=>n.dataset.view;let u,p=1,y=1,w=ta,v,M,T=0;const f=["name","city","date","club","plate","km","far","wish"],m=(_,I=_)=>{T++,o(),a(!0),n.dataset.view=_,l.setLayout(I),r.activity()};function A(_){p=_,N("step-heading").textContent=["选择你的座驾","记录用车轨迹","收藏你的名场面"][_-1],N("step-number").textContent="0"+_,document.querySelectorAll(".steps .step-pill").forEach((I,F)=>{I.classList.toggle("passed",F<_),I.classList.toggle("current",F+1===_)}),document.querySelectorAll("[data-step]").forEach(I=>I.hidden=Number(I.dataset.step)!==_),N("form-prev").hidden=_===1,N("form-next").firstElementChild.textContent=_===3?"生成我的 2026 总结":"下一步",c.scrollTop=0}function b(){const _=Math.max(0,Math.min(3e5,Number(h("km").value))),I=Us({km:_}),F=Math.max(6e4,Math.ceil(_/3e4)*3e4);N("mileage").max=F,N("mileage").value=_,N("mileage").style.setProperty("--pct",`${Math.min(100,Math.max(0,_/F*100)).toFixed(2)}%`),N("earth").textContent=I.earth.toFixed(2),N("trips").textContent=I.trips.toFixed(2),N("saved").textContent=li(I.saved)}function C(_){u.dream=_,document.querySelectorAll("[data-dream]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.dream===String(_)))),N("date-label").textContent=_?"预计提车日期（选填）":"提车日期",h("date").required=!_,h("date").max=_?"2100-01-01":ga<"2026-12-31"?ga:"2026-12-31",N("km-label").textContent=_?"2026 梦想里程":"2026 总里程",N("far-label").textContent=_?"最想去的城市":"最远去过的城市"}function g(){N("tag-count").textContent=u.tags.length?u.tags.length+" / 3":"最多选 3 个";for(const _ of N("tags").children)_.setAttribute("aria-pressed",String(u.tags.includes(_.textContent)))}function E(_){u=jt(_);for(const I of f)h(I).value=u[I];C(u.dream),b(),g(),A(1)}function k(){const _=lt||dt,I=We?_:e();Vs&&history.replaceState(null,"",location.pathname),We=null,m("setup"),E(_),t(I.model,I.paint,!0)}function P(){m("garage"),a(!1)}function L(_){if(_<1||_>4)return;y=_,m("story","act"+_),Ho(_,w,!!We);const I=T;_===1&&l.replayIntro(),_===4&&s().then(F=>{F&&I===T&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&l.triggerFireworks(w.wish||"你好 2027")})}function B(){if(!lt&&!We)return k();w=We||lt,t(w.model,w.paint,!0),L(4)}for(const _ of Et){const I=ce("button",_);I.type="button",I.onclick=()=>{if(u.tags.includes(_))u.tags=u.tags.filter(F=>F!==_);else if(u.tags.length<3)u.tags.push(_);else return i("最多选 3 个名场面，点已选标签可取消");g()},N("tags").append(I)}document.querySelectorAll("[data-dream]").forEach(_=>_.onclick=()=>{const I=_.dataset.dream==="true";I!==u.dream&&(h("date").value=I?"":dt.date),C(I)}),N("mileage").oninput=()=>{h("km").value=N("mileage").value,b()},h("km").oninput=b,N("random-wish").onclick=()=>{const _=Eo.filter(I=>I!==h("wish").value);h("wish").value=_[Math.floor(Math.random()*_.length)]},N("skip").onclick=P,N("form-prev").onclick=()=>A(p-1),document.querySelectorAll(".steps .step-pill").forEach(_=>{_.style.cursor="pointer",_.onclick=()=>{const I=Number(_.dataset.stepNav);I<p?A(I):I===p+1&&c.requestSubmit()}}),c.onsubmit=async _=>{if(_.preventDefault(),p===1)return A(2);for(const fe of f){const q=h(fe);if(!q.closest("section").hidden&&(q.setCustomValidity(si(q.value)?"请勿输入真实车牌":q.required&&!q.value.trim()?"请填写这一项":""),!q.reportValidity()))return}if(p===2)return A(3);const I=Object.fromEntries(f.map(fe=>[fe,h(fe).value])),F=jt({...I,...e(),tags:u.tags,dream:u.dream}),W=T;N("form-next").disabled=!0;const H=await s();if(N("form-next").disabled=!1,W!==T)return;if(!H)return i("车辆尚未就绪，请返回重新选车");const ee=new URL(_s(F)).searchParams.get("r");lt=w=$s(ee)||F;try{localStorage.setItem(ni,ee)}catch{}L(1)},Oo.forEach((_,I)=>{const F=ce("button",null);F.append(ce("em","0"+(I+1)),document.createTextNode(_)),F.onclick=()=>L(I+1),N("chapters").append(F)}),N("prev").onclick=()=>y>1?L(y-1):We?L(4):k(),N("next").onclick=()=>y<4?L(y+1):We?k():G(),N("edit").onclick=k,N("play-again").onclick=()=>L(1),N("to-garage").onclick=N("btn-garage").onclick=P,N("garage-recap").onclick=B;async function G(){const _=T,I=N("next"),F=I.textContent;I.disabled=!0,I.textContent="正在定格…";try{const W=l.capturePosterFrame(),{createPoster:H}=await Ro(async()=>{const{createPoster:fe}=await import("./poster-bGABFH0G.js");return{createPoster:fe}},[],import.meta.url),ee=await H({frame:W,profile:w,stats:Us(w),url:_s(w)});if(T!==_)return;N("poster-img").src=N("save-png").href=ee.toDataURL("image/png"),N("poster-sheet").hidden=!1,N("poster-close").focus({preventScroll:!0}),r.activity()}catch{i("海报生成失败，请重试")}finally{I.disabled=!1,_===T&&(I.textContent=F)}}function x(){N("poster-sheet").hidden=!0,N("poster-img").removeAttribute("src"),N("save-png").removeAttribute("href"),N("manual-copy").hidden=!0,N("next").focus({preventScroll:!0}),r.activity()}N("poster-close").onclick=x,N("poster-sheet").onclick=_=>{_.target===N("poster-sheet")&&x()},N("share").onclick=N("copy-url").onclick=async()=>{const _=_s(w);try{await navigator.clipboard.writeText(_),i("专属分享链接已复制")}catch{if(N("poster-sheet").hidden)return window.prompt("复制你的专属分享链接",_);const I=N("manual-copy");I.hidden=!1,I.value=_,I.select()}};function R(){d()==="clock"?(m(v,v==="story"?"act"+y:v),M==="particles"&&l.setCarDisplayMode("particles"),r.stopClock()):(v=d(),M=l.carDisplayMode,m("clock"),r.startClock())}return N("btn-screen").onclick=N("exit-clock").onclick=R,N("clock-toggle-mode").onclick=()=>{l.toggleScreensaverMode(),r.activity()},N("clock-mood").onclick=()=>{l.cyclePortalMood(),r.activity()},N("clock-next-shot").onclick=()=>{l.nextClockShot(),r.activity()},N("clock-settings").onclick=()=>{R(),a(!1)},Io(l.canvas,()=>l.replayIntro(),_=>{d()==="story"&&y<4&&N("poster-sheet").hidden&&L(y+_)}),window.addEventListener("keydown",_=>{var I,F;_.key==="Escape"&&(!N("poster-sheet").hidden||d()==="clock")?(_.preventDefault(),d()==="clock"?R():x()):d()==="story"&&N("poster-sheet").hidden&&!((F=(I=_.target).matches)!=null&&F.call(I,"input,select,textarea"))&&(_.key==="ArrowRight"&&L(y+1),_.key==="ArrowLeft"&&L(y-1))}),We?L(4):(E(lt||dt),P(),Vs&&i("分享链接无法读取，已为你打开自由车库")),{activity:r.activity,toggleClock:R}}const ya={type:"change"},sa={type:"start"},ci={type:"end"},cs=new Hi,va=new Wa,Wo=Math.cos(70*O.DEG2RAD),de=new z,Me=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Es=1e-6;class Uo extends Oi{constructor(e,t=null){super(e,t),this.state=se.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:At.ROTATE,MIDDLE:At.DOLLY,RIGHT:At.PAN},this.touches={ONE:wt.ROTATE,TWO:wt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new ys,this._lastTargetPosition=new z,this._quat=new ys().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yt,this._sphericalDelta=new Yt,this._scale=1,this._panOffset=new z,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new z,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qo.bind(this),this._onPointerDown=Vo.bind(this),this._onPointerUp=Xo.bind(this),this._onContextMenu=$o.bind(this),this._onMouseWheel=jo.bind(this),this._onKeyDown=Qo.bind(this),this._onTouchStart=Zo.bind(this),this._onTouchMove=Jo.bind(this),this._onMouseDown=Ko.bind(this),this._onMouseMove=Yo.bind(this),this._interceptControlDown=er.bind(this),this._interceptControlUp=tr.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ya),this.update(),this.state=se.NONE}update(e=null){const t=this.object.position;de.copy(t).sub(this.target),de.applyQuaternion(this._quat),this._spherical.setFromVector3(de),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(s)&&isFinite(a)&&(s<-Math.PI?s+=Me:s>Math.PI&&(s-=Me),a<-Math.PI?a+=Me:a>Math.PI&&(a-=Me),s<=a?this._spherical.theta=Math.max(s,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+a)/2?Math.max(s,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=o!=this._spherical.radius}if(de.setFromSpherical(this._spherical),de.applyQuaternion(this._quatInverse),t.copy(this.target).add(de),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=de.length();o=this._clampDistance(r*this._scale);const n=r-o;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){const r=new z(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=de.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(cs.origin.copy(this.object.position),cs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cs.direction))<Wo?this.object.lookAt(this.target):(va.setFromNormalAndCoplanarPoint(this.object.up,this.target),cs.intersectPlane(va,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Es||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Es||this._lastTargetPosition.distanceToSquared(this.target)>Es?(this.dispatchEvent(ya),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Me/60*this.autoRotateSpeed*e:Me/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){de.setFromMatrixColumn(t,0),de.multiplyScalar(-e),this._panOffset.add(de)}_panUp(e,t){this.screenSpacePanning===!0?de.setFromMatrixColumn(t,1):(de.setFromMatrixColumn(t,0),de.crossVectors(this.object.up,de)),de.multiplyScalar(e),this._panOffset.add(de)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;de.copy(a).sub(this.target);let i=de.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/s.clientHeight,this.object.matrix),this._panUp(2*t*i/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),a=e-s.left,i=t-s.top,o=s.width,r=s.height;this._mouse.x=a/o*2-1,this._mouse.y=-(i/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Me*this._rotateDelta.x/t.clientHeight),this._rotateUp(Me*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Me*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(s,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(s,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,a=e.pageY-t.y,i=Math.sqrt(s*s+a*a);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),a=.5*(e.pageX+s.x),i=.5*(e.pageY+s.y);this._rotateEnd.set(a,i)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Me*this._rotateDelta.x/t.clientHeight),this._rotateUp(Me*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(s,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,a=e.pageY-t.y,i=Math.sqrt(s*s+a*a);this._dollyEnd.set(0,i),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Vo(l){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(l.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(l)&&(this._addPointer(l),l.pointerType==="touch"?this._onTouchStart(l):this._onMouseDown(l)))}function qo(l){this.enabled!==!1&&(l.pointerType==="touch"?this._onTouchMove(l):this._onMouseMove(l))}function Xo(l){switch(this._removePointer(l),this._pointers.length){case 0:this.domElement.releasePointerCapture(l.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ci),this.state=se.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ko(l){let e;switch(l.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(l),this.state=se.DOLLY;break;case At.ROTATE:if(l.ctrlKey||l.metaKey||l.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(l),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(l),this.state=se.ROTATE}break;case At.PAN:if(l.ctrlKey||l.metaKey||l.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(l),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(l),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(sa)}function Yo(l){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(l);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(l);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(l);break}}function jo(l){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(l.preventDefault(),this.dispatchEvent(sa),this._handleMouseWheel(this._customWheelEvent(l)),this.dispatchEvent(ci))}function Qo(l){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(l)}function Zo(l){switch(this._trackPointer(l),this._pointers.length){case 1:switch(this.touches.ONE){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(l),this.state=se.TOUCH_ROTATE;break;case wt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(l),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case wt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(l),this.state=se.TOUCH_DOLLY_PAN;break;case wt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(l),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(sa)}function Jo(l){switch(this._trackPointer(l),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(l),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(l),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(l),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(l),this.update();break;default:this.state=se.NONE}}function $o(l){this.enabled!==!1&&l.preventDefault()}function er(l){l.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tr(l){l.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const hi=`
  float finishDistance(vec3 p, float phase) {
    return p.x + .38*p.y - .10*p.z*p.z + mix(-6.9, 7.65, phase);
  }
  float paintAmount(vec3 p, float phase) {
    return smoothstep(-1.2, 1.2, finishDistance(p, phase));
  }
`,aa=hi+`
  bool isCoated(vec3 p, float phase) {
    if (phase <= 0.) return false;
    if (phase >= 1.) return true;
    float d = finishDistance(p, phase);
    vec3 cell=fract(gl_FragCoord.xyx*vec3(.1031,.103,.0973));
    cell+=dot(cell,cell.yzx+33.33);
    float sampleAt=fract((cell.x+cell.y)*cell.z);
    return sampleAt < smoothstep(-.46, .46, d);
  }
`,sr=`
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
`;function ar(l,e){const t=new Set,s=new Set;l.solidGroup.traverse(i=>{var o;if(!(!i.isMesh||(o=i.userData)!=null&&o.spinWheel))for(const r of Array.isArray(i.material)?i.material:[i.material])s.add(r)});const a=new Map;l.solidGroup.traverse(i=>{var c;if(!i.isMesh)return;const o=!!((c=i.userData)!=null&&c.spinWheel),n=(Array.isArray(i.material)?i.material:[i.material]).map(h=>o&&s.has(h)?(a.has(h)||a.set(h,h.clone()),a.get(h)):h);o&&(i.material=Array.isArray(i.material)?n:n[0]);for(const h of n){if(t.has(h))continue;t.add(h);const d=l.glassMaterials.includes(h),u=l.paintMaterials.includes(h);h.transparent=d,h.opacity=d?h.userData.baseOpacity??h.opacity:1,h.depthWrite=!d,h.fog=!1,u&&(h.ior=1.52);const p=h.onBeforeCompile,y=h.customProgramCacheKey();h.customProgramCacheKey=()=>y+(u?":paint":o?":wheel":":finish"),h.onBeforeCompile=function(w,v){p.call(this,w,v);for(const M of["uCarInverse","uCarMatrix","uHubs","uAxleRadii","uWheelAngle","uSolid","uPaintPhase","uPaintDelta","uInspect","uTouch","uBelt"])w.uniforms[M]=e[M];o?w.vertexShader=`uniform mat4 uCarInverse, uCarMatrix;
uniform vec4 uHubs;
uniform vec2 uAxleRadii;
uniform float uWheelAngle;
varying vec3 vCarPoint;
`+w.vertexShader.replace("#include <normal_vertex>",`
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
              `):w.vertexShader=`uniform mat4 uCarInverse; varying vec3 vCarPoint;
`+w.vertexShader.replace("#include <project_vertex>",`
              #include <project_vertex>
              vCarPoint = (uCarInverse * modelMatrix * vec4(transformed,1.)).xyz;
            `),w.fragmentShader=`
          varying vec3 vCarPoint;
          uniform float uSolid, uPaintPhase, uBelt;
          uniform vec3 uPaintDelta;
          uniform vec4 uInspect, uTouch;
          ${aa}
        `+w.fragmentShader.replace("#include <clipping_planes_fragment>",`
            #include <clipping_planes_fragment>
            if (!isCoated(vCarPoint, uSolid)) discard;
          `),u&&(w.fragmentShader=w.fragmentShader.replace("#include <logdepthbuf_fragment>",`
              #include <logdepthbuf_fragment>
              diffuseColor.rgb = max(vec3(0.), diffuseColor.rgb +
                uPaintDelta*(paintAmount(vCarPoint, uPaintPhase)-uPaintPhase));
            `).replace("#include <opaque_fragment>",sr+`
#include <opaque_fragment>`))}}})}function ir(l){const e=new Ua;e.background=new S(131847);const t=new ks(40,64,32),s=new ae({side:Ss,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `}),a=new $(t,s);e.add(a);const i=new Ni(l),o=i.fromScene(e,.015);return i.dispose(),t.dispose(),s.dispose(),o}function Jt({tint:l="#060c16",baseOpacity:e=.42,edgeMultiplier:t=2.15,roughness:s=.042,metalness:a=.08,envMapIntensity:i=1.65}={}){const o=new U({color:new S(l),roughness:s,metalness:a,ior:1.52,clearcoat:.32,clearcoatRoughness:.036,specularIntensity:.77,envMapIntensity:i,side:J,transparent:!0,opacity:e+.085,depthWrite:!1});o.userData.baseOpacity=o.opacity;const r=t.toFixed(3);return o.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`
      {
        vec3 gN = normalize(vNormal);
        vec3 gV = normalize(vViewPosition);
        float gNdotV = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float gFresnel = pow(1.0 - gNdotV, 2.35);
        gl_FragColor.a = clamp(gl_FragColor.a * mix(1.0, ${r}, gFresnel), 0.0, 0.94);
      }
      #include <dithering_fragment>
      `)},o.customProgramCacheKey=()=>`automotive-fresnel-glass-v1-${r}`,o}const wa={"matte-white":{color:"#cfd7e3",metalness:.28,roughness:.34,clearcoat:.44,clearcoatRoughness:.24,envMapIntensity:1.28},"aqua-blue":{color:"#118dc4",metalness:.58,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65},"olive-green":{color:"#466138",metalness:.64,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.68},"elegant-gray":{color:"#69727d",metalness:.68,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65},"meteor-blue":{color:"#6b8fae",metalness:.56,roughness:.21,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6},"radiant-purple":{color:"#6b40bd",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7},"lava-orange":{color:"#db3d0e",metalness:.56,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.62},"basalt-gray":{color:"#3c424c",metalness:.72,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.72},"pearl-white":{color:"#dce3ee",metalness:.26,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.48},"obsidian-black":{color:"#0e1117",metalness:.58,roughness:.14,clearcoat:1,clearcoatRoughness:.028,envMapIntensity:1.98},"brilliant-magenta":{color:"#ad1856",metalness:.64,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.68},"capri-blue":{color:"#0d549e",metalness:.66,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.72},"crimson-red":{color:"#a8171e",metalness:.62,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.68},"indigo-green":{color:"#1b4741",metalness:.68,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.72},"flowing-gold-pink":{color:"#c98e97",metalness:.48,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.56},"lightning-yellow":{color:"#e2b20c",metalness:.4,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.55},"space-silver":{color:"#a8b4c4",metalness:.86,roughness:.16,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.78},"parrot-green":{color:"#216347",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"emerald-green":{color:"#115e46",metalness:.68,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.72},"titanium-metal":{color:"#80878e",metalness:.8,roughness:.18,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.74},"celadon-cyan":{color:"#7da3a6",metalness:.5,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.58},"danxia-purple":{color:"#572d5c",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"deep-sea-blue":{color:"#173866",metalness:.7,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.76},"distant-mountain-cyan":{color:"#416361",metalness:.62,roughness:.2,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.66},"butterfly-valley-blue":{color:"#255380",metalness:.66,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"volcanic-gray":{color:"#46484e",metalness:.7,roughness:.19,clearcoat:1,clearcoatRoughness:.038,envMapIntensity:1.7},"cool-khaki":{color:"#7d7766",metalness:.54,roughness:.22,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.58},"burgundy-red":{color:"#631521",metalness:.68,roughness:.18,clearcoat:1,clearcoatRoughness:.036,envMapIntensity:1.74},"glacier-blue-silver":{color:"#5ab4c4",metalness:.74,roughness:.17,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.76},"liquid-mercury":{color:"#bcc8d8",metalness:.92,roughness:.12,clearcoat:1,clearcoatRoughness:.028,envMapIntensity:1.88},"carbon-stealth":{color:"#10141c",metalness:.62,roughness:.14,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.92},"gt-blaze-orange":{color:"#e04510",metalness:.58,roughness:.18,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.68},"nebula-violet":{color:"#5a36c4",metalness:.72,roughness:.17,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.76}};function He(l){return l&&wa[l.id]?wa[l.id]:{color:(l==null?void 0:l.carBody)||"#cfd7e3",metalness:.58,roughness:.21,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.6}}function It(l,e,t,s){l.color.lerp(e,s),t&&(l.metalness+=(t.metalness-l.metalness)*s,l.roughness+=(t.roughness-l.roughness)*s,"clearcoat"in l&&(l.clearcoat+=(t.clearcoat-l.clearcoat)*s,l.clearcoatRoughness+=(t.clearcoatRoughness-l.clearcoatRoughness)*s),l.envMapIntensity+=(t.envMapIntensity-l.envMapIntensity)*s)}function or(l){const e=new Wi(12768496,461328,.1);l.add(e);const t=new gs(16775924,1.65);t.position.set(6.5,15,7.5),l.add(t);const s=new gs(11785215,1.02);s.position.set(-11,5.5,-9),l.add(s);const a=new gs(16769190,.38);return a.position.set(-7.5,2.6,11),l.add(a),{hemi:e,keyLight:t,rimCool:s,rimWarm:a}}const di={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $t{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rr=new Va(-1,1,1,-1,0,1);class nr extends Ge{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const lr=new nr;class ui{constructor(e){this._mesh=new $(lr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class fi extends $t{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ae?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gs.clone(e.uniforms),this.material=new ae({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ui(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xa extends $t{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,o,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class cr extends $t{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hr{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new Q);this._width=s.width,this._height=s.height,t=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fi(di),this.copyPass.material.blending=Ui,this.clock=new qa}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let a=0,i=this.passes.length;a<i;a++){const o=this.passes[a];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const r=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?s=!0:o instanceof cr&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(s,a),this.renderTarget2.setSize(s,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dr extends $t{constructor(e,t,s=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new S}render(e,t,s){const a=e.autoClear;e.autoClear=!1;let i,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=a}}const ur={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ft extends $t{constructor(e,t,s,a){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=a,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new S(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(i,o,{type:Ye}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Ke(i,o,{type:Ye});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new Ke(i,o,{type:Ye});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),i=Math.round(i/2),o=Math.round(o/2)}const r=ur;this.highPassUniforms=Gs.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ae({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const n=[3,5,7,9,11];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(n[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Q(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=di;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new S,this.oldClearAlpha=1,this.basic=new ht,this.fsQuad=new ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(s,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,a),this.renderTargetsVertical[i].setSize(s,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Q(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(e,t,s,a,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[n].uniforms.direction.value=Ft.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=Ft.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new ae({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ae({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ft.BlurDirectionX=new Q(1,0);Ft.BlurDirectionY=new Q(0,1);function fr(l=20261225){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function X(l,e){if(e<=l[0][0])return l[0][1];const t=l.length-1;if(e>=l[t][0])return l[t][1];let s=0;for(;s<t-1&&e>l[s+1][0];)s++;const[a,i]=l[s],[o,r]=l[s+1],n=(e-a)/Math.max(1e-6,o-a),c=s===0?(r-i)/(o-a):.5*((r-i)/(o-a)+(i-l[s-1][1])/(a-l[s-1][0])),h=s+1===t?(r-i)/(o-a):.5*((l[s+2][1]-r)/(l[s+2][0]-o)+(r-i)/(o-a)),d=n*n,u=d*n,p=2*u-3*d+1,y=u-2*d+n,w=-2*u+3*d,v=u-d,M=o-a;return p*i+y*M*c+w*r+v*M*h}const bs=10.6,ie=-1.75,xt=3.1,Mt=-3.22,Le=.74,Ce=ie+Le,Nt=1.94,ze=[[0,.86],[.022,1.62],[.055,1.9],[.135,2.04],[.24,2.46],[.37,2.86],[.48,3.02],[.54,3.04],[.62,2.94],[.71,2.4],[.765,1.88],[.85,1.62],[.935,1.32],[.982,1.02],[1,.62]],at=[[0,.86],[.025,1.68],[.08,1.88],[.2,2.04],[.36,1.93],[.56,1.81],[.74,1.75],[.83,1.72],[.915,1.44],[.975,1.06],[1,.62]],hs=[[0,.5],[.07,.34],[.18,.27],[.5,.26],[.84,.27],[.955,.25],[1,.36]],ve=[[0,1.24],[.03,1.72],[.1,1.97],[.21,2.09],[.36,2],[.52,1.94],[.7,1.98],[.81,2.05],[.9,1.89],[.96,1.5],[.99,1.04],[1,.48]],Fs=[[.11,.88],[.22,1.15],[.36,1.3],[.5,1.35],[.62,1.3],[.72,1.2],[.77,1.38]];function pe(l){return(l-.5)*bs}function pr(l,e){const t=Le*1.13,s=l-xt,a=e-Ce;if(s*s+a*a<t*t&&e<Ce+t*.96)return 1;const i=l-Mt,o=e-Ce;return i*i+o*o<t*t&&e<Ce+t*.96?-1:0}function Ma(l,e){const t=pr(l,e);if(t===0)return[l,e,!1];const s=t===1?xt:Mt,a=Le*1.15,i=Math.atan2(Math.max(.05,e-Ce),l-s),o=Math.max(-.18,Math.min(Math.PI+.18,i));return[s+Math.cos(o)*a,Ce+Math.sin(o)*a,!0]}function mr(l,e){const t=new Float32Array(l*3),s=new Float32Array(l),a=new Float32Array(l),i=Math.floor(l*.43),o=Math.floor(l*.14),r=Math.floor(l*.1),n=Math.floor(l*.055),c=Math.floor(l*.075),h=Math.floor(l*.032),d=Math.floor(l*.105),u=Math.floor(l*.025),p=l-i-o-r-n-c-h-d-u;let y=0;const w=(M,T,f,m,A)=>{y>=l||(t[y*3]=M,t[y*3+1]=T,t[y*3+2]=f,s[y]=m,a[y]=A,y++)};for(let M=0;M<i;M++){const T=e();if(T<.52){const f=e()<.5?1:-1,m=.012+e()*.976,A=pe(m),b=ie+X(hs,m),C=ie+X(at,m),g=e(),E=b+g*(C-b),[k,P,L]=Ma(A,E),B=Math.max(.005,Math.min(.995,k/bs+.5)),G=X(ve,B),x=Math.sin(g*Math.PI),R=g<.24?.87+.13*(g/.24):1,_=g>.82?1-.06*((g-.82)/.18):1,I=L?1.03:1,F=f*G*(.94+.06*x)*R*_*I;let W=0;g<.12&&B>.16&&B<.84?W=2:(L||g>.88)&&(W=1),w(k,P,F,W,L?.98:.82+e()*.45)}else if(T<.8){const f=e()<.78,m=f?.765+e()*.225:.025+e()*.125,A=pe(m),b=X(ve,m),C=e()*2-1,g=Math.abs(C),E=C*b*.96,k=ie+X(ze,m),P=ie+X(at,m);let L,B=0;if(f){const G=Math.pow(Math.sin(Math.min(1,g)*Math.PI*.88),1.6),x=Math.exp(-Math.pow(g/.46,2))*.1*(1-(m-.765)/.23);L=k+(P-k)*G*.85-x;const R=g<.56&&m>.78&&m<.955;Math.abs(g-.26)<.065&&m>.82&&m<.9?(L-=.045,B=1):R?B=2:B=0}else{const G=Math.cos(g*Math.PI*.5);L=P+(k-P)*G,B=0}w(A,L,E,B,B===2?.78+e()*.35:.82+e()*.42)}else if(T<.91){const f=e()*2-1,m=Math.abs(f),A=e(),b=.996-Math.pow(m,2.2)*.085-(1-A)*.018,C=pe(b),g=X(ve,Math.min(.995,b)),E=f*g*.95,k=ie+X(hs,b),P=ie+X(ze,b),L=k+A*(P-k),B=A<.46&&m<.55,G=A>.16&&A<.62&&m>.66&&m<.85;w(C,L,E,B||G?2:0,.84+e()*.4)}else{const f=e()*2-1,m=Math.abs(f),A=e(),b=.004+Math.pow(m,2.1)*.055+(1-A)*.012,C=pe(b),g=X(ve,Math.max(.005,b)),E=f*g*.95,k=ie+X(hs,b),P=ie+X(at,b),L=k+A*(P-k),G=A<.34&&m<.72?2:0;w(C,L,E,G,.84+e()*.4)}}for(let M=0;M<r;M++)if(e()<.56){const f=.135+e()*.63,m=pe(f),A=X(Fs,f),b=e()*2-1,C=b*A,g=ie+X(ze,f),E=-.1*b*b;w(m,g+E,C,3,.76+e()*.38)}else{const f=e()<.5?1:-1,m=.19+e()*.56,A=pe(m),b=e(),C=ie+X(at,m),g=ie+X(ze,m)-.1,E=X(ve,m)*.93,k=X(Fs,m),P=f*(E+(k-E)*Math.pow(b,.85)),L=C+(g-C)*b;w(A,L,P,3,.72+e()*.35)}for(let M=0;M<o;M++){const T=e(),f=e()<.5?1:-1;if(T<.22){const m=.15+e()*.62,A=pe(m),b=ie+X(ze,m)-.09,C=f*X(Fs,m);w(A,b,C,1,1.05+e()*.35)}else if(T<.42){const m=.05+e()*.91,A=pe(m),b=ie+X(at,m),C=f*X(ve,m)*.96;w(A,b,C,1,1+e()*.35)}else if(T<.56){const m=e(),A=.775+m*.18,b=pe(A),C=X(ve,A),g=.56*Math.pow(1-Math.max(0,(m-.7)/.3)*.35,.8),E=f*C*g,k=ie+X(ze,A),P=ie+X(at,A),L=k+(P-k)*.55;w(b,L,E,1,1.02+e()*.32)}else if(T<.72){const m=.02+e()*.96,A=pe(m),b=ie+X(hs,m)+.04,[C,g]=Ma(A,b),E=Math.max(.01,Math.min(.99,C/bs+.5)),k=f*X(ve,E)*.88;w(C,g,k,1,.95+e()*.3)}else if(T<.84){const A=e()<.5?xt:Mt,b=Le*1.15,C=-.14+e()*(Math.PI+.28),g=A+Math.cos(C)*b,E=Ce+Math.sin(C)*b,k=Math.max(.01,Math.min(.99,g/bs+.5)),P=f*(X(ve,k)*1.01);w(g,E,P,1,1.06+e()*.32)}else if(T<.93){const m=.02+e()*.97,A=pe(m),b=ie+X(ze,m)+.015;w(A,b,(e()-.5)*.06,1,.98+e()*.3)}else{const m=.675+(e()-.5)*.032,A=pe(m),b=ie+X(at,.675)+.06,C=X(ve,.675),g=e(),E=f*(C*.92+.08+g*.34),k=b+Math.sin(g*Math.PI)*.14+(e()-.5)*.09;w(A,k,E,2,.95+e()*.35)}}for(let M=0;M<n;M++){const T=M%2===0?1:-1,f=e(),m=e(),A=.962-m*.105,b=pe(A),C=X(ve,A),g=.6+Math.pow(m,.72)*.37,E=T*(C*g+.02),k=ie+X(ze,A)+.06,P=Math.sin(m*Math.PI);let L,B;if(f<.42)L=k+(e()-.5)*.025,B=1.45+e()*.55;else if(f<.72){const G=e()<.5?1:-1;L=k+G*(.04+.16*P),B=1.15+e()*.45}else{const G=(Math.floor(e()*2)===0?.32:.64)+(e()-.5)*.1,x=.962-G*.105,R=pe(x),_=X(ve,x),I=T*(_*(.6+Math.pow(G,.72)*.37)+.04),F=ie+X(ze,x)+.06+(e()<.5?.085:-.075)+(e()-.5)*.035;w(R,F,I,4,1.55+e()*.6);continue}w(b,L,E,4,B)}for(let M=0;M<c;M++){const T=e(),f=e()*2-1,m=Math.abs(f),A=.02+Math.pow(m,2.3)*.068,b=pe(A),C=X(ve,A),g=f*C*.96,E=ie+1.66+.05*Math.pow(m,1.8);if(T<.46){const k=E+(e()-.5)*.032;w(b,k,g,5,1.48+e()*.55)}else if(T<.86){const k=e()<.5?1:-1,P=e()*Math.PI*2,L=.72+Math.cos(P)*.25,B=.02+Math.pow(Math.min(1,L),2.3)*.072,G=pe(B),x=X(ve,B),R=k*x*Math.min(.985,L),_=ie+1.68+Math.sin(P)*.135;w(G,_,R,5,1.38+e()*.52)}else{const k=e()<.5?1:-1,L=.34+e()*.28,B=.012+L*L*.025,G=pe(B),x=X(ve,B);w(G,ie+.68+(e()-.5)*.025,k*x*L,5,1.05+e()*.3)}}for(let M=0;M<h;M++){const T=e()*2-1,f=Math.abs(T),A=T*1.46,b=e(),C=Math.exp(-Math.pow((f-.62)/.26,2))*.11,g=-Math.exp(-Math.pow(f/.22,2))*.045,E=.032+b*.068+f*f*.022,k=pe(E),L=ie+X(ze,E)+.18+(1-b)*.14+C+g-f*f*.08;w(k,L,A,9,b<.25?1.18+e()*.35:.92+e()*.3)}const v=[[xt,Ce,Nt,1,!0],[xt,Ce,-Nt,-1,!0],[Mt,Ce,Nt,1,!1],[Mt,Ce,-Nt,-1,!1]];for(let M=0;M<d;M++){const[T,f,m,A]=v[M%4],b=e(),C=e()*Math.PI*2;if(b<.36){const g=Le*(.8+e()*.2),E=A*(-.02-e()*.44);w(T+Math.cos(C)*g,f+Math.sin(C)*g,m+E,2,.78+e()*.32)}else if(b<.64){const g=Le*(.74+(e()-.5)*.05),E=A*(.01-e()*.08);w(T+Math.cos(C)*g,f+Math.sin(C)*g,m+E,6,1.05+e()*.35)}else if(b<.92){const E=Math.floor(e()*7)/7*Math.PI*2+.18+(e()-.5)*.095,k=.18+e()*.57,P=Le*k,L=-A*(1-k)*.09;w(T+Math.cos(E)*P,f+Math.sin(E)*P,m+L,6,1.02+e()*.32)}else{const g=Le*(e()<.45?.15*e():.54+(e()-.5)*.04),E=-A*.11;w(T+Math.cos(C)*g,f+Math.sin(C)*g,m+E,6,.85+e()*.28)}}for(let M=0;M<u;M++){const T=e()<.68,f=e()<.5?1:-1,m=T?xt:Mt,A=f*(Nt-.1);let b,C;T?(b=Math.PI+(e()-.52)*1.02,C=Le*(.44+e()*.24)):(b=(e()-.5)*.58,C=Le*(.46+e()*.15));const g=(e()-.5)*.08;w(m+Math.cos(b)*C,Ce+Math.sin(b)*C,A+g,7,T?1.48+e()*.45:1.25+e()*.35)}for(let M=0;M<p;M++){const T=e(),f=e()*Math.PI*2;if(T<.58){const m=5.95+(e()-.5)*.48,A=2.68+(e()-.5)*.32;w(Math.cos(f)*m,ie-.04+(e()-.5)*.04,Math.sin(f)*A,8,.85+e()*.55)}else{const m=Math.pow(e(),.6);w(Math.cos(f)*5.2*m,ie-.06,Math.sin(f)*2.25*m,8,.72+e()*.55)}}return{positions:t,roles:s,sizes:a}}function gr(l){const{positions:e,roles:t}=mr(l,fr(79290007)),s=new Float32Array(l*3);for(let a=0;a<e.length;a+=3){const i=e[a],o=e[a+1]+.8,r=e[a+2],n=Math.hypot(i,o,r)||1;s[a]=i/n,s[a+1]=o/n,s[a+2]=r/n}return{carPositions:e,carNormals:s,carRoles:t}}const Ne={su7:{frontX:3.0324,rearX:-2.91352,y:-1.06415,radius:.71585,track:1.60218,headX:4.60244,headY:-.44764,headZ:1.31201},ultra:{frontX:3.15416,rearX:-2.95723,y:-1.0572,radius:.7228,track:1.68583,headX:4.584,headY:-.42503,headZ:1.48457},yu7:{frontX:3.08186,rearX:-3.02583,y:-.99976,radius:.78024,track:1.72385,headX:4.54891,headY:-.21354,headZ:1.46953},skynomad:{frontX:3.3773,rearX:-2.85039,y:-.93516,radius:.84484,track:1.68493,headX:4.75233,headY:.36787,headZ:1.53234},visiongt:{axleRadii:[.7546,.812],frontX:3.04914,rearX:-2.68464,y:-.99672,radius:.78328,track:1.95635,headX:4.61332,headY:-.88516,headZ:1.76816}},Wt=(l,e,t,s,a,i)=>({duration:l,startX:e,brake:t,camStart:new z(6.4,-.36+s,2.05),camMid:new z(8.05+s,-.04+s,7.1+s),camEnd:new z(...a),tgtEnd:new z(0,i,0)}),qt={su7:Wt(4.8,-28,.3,0,[8.6,2.35,10.6],-.58),ultra:Wt(4.35,-34,.36,-.08,[8.6,2.35,10.6],-.58),yu7:Wt(4.9,-27,.29,.18,[8.8,2.45,10.9],-.46),skynomad:Wt(5.1,-26,.27,.38,[9.1,2.55,11.4],-.34),visiongt:Wt(4.1,-38,.38,-.14,[8.3,2.05,10.2],-.74)};function pi(l,e){const{startX:t,brake:s}=e,a=.84,i=O.clamp((l-s)/(a-s),0,1),o=Math.min(s,l)+(a-s)*(i-i**3+.5*i**4);return{x:l>=a?0:t*(1-o/((s+a)*.5)),speed:1-i*i*(3-2*i)}}function br(l,e,t,s,a,i){const o=O.smoothstep(l,.24,.68),r=O.smoothstep(l,.55,1);s.copy(e.camStart).lerp(e.camMid,o).lerp(e.camEnd,r);const n=O.smoothstep(l,.08,.52);a.set(O.lerp(-10,t+.52,n),e.tgtEnd.y+.22-.26*o,0).lerp(e.tgtEnd,r),s.sub(a).multiplyScalar(i).add(a)}const yr={su7:[1.6156,1.5887,.2924,.2924,.785],ultra:[1.6845,1.6852,.2913,.2913,.798],yu7:[1.7045,1.7432,.2604,.2604,.758],skynomad:[1.6849,1.6849,.2785,.2785,.752],visiongt:[1.9161,1.9979,.3551,.382,.832]},mi=`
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
`,vr=mi+`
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
`,wr=`
  uniform float uSolid;
  uniform vec3 uEye, uPaint, uGold;
  uniform vec4 uHubs;
  varying vec3 p, n, tread;
  varying float visibility;
  ${aa}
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
`,xr=mi+`
  varying vec2 footprint;
  void main() {
    float radius, halfWidth;
    vec3 centre = wheelCentre(radius, halfWidth);
    footprint = position.xz;
    vec3 p = centre + vec3(position.x * radius * 1.15, -radius + .024, position.z * halfWidth * 2.1);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,Mr=`
  uniform float uSolid;
  varying vec2 footprint;
  varying float visibility;
  void main() {
    vec2 d = footprint * vec2(1.,.79);
    float shadow = 1. - smoothstep(.03,.54,dot(d,d));
    gl_FragColor = vec4(vec3(0.), shadow * .94 * visibility * (1.-uSolid));
  }
`;function kr(l){const e=new j,t={...l,uTyreFit:{value:new je},uBead:{value:0}};e.setModel=r=>{const n=yr[r];t.uTyreFit.value.fromArray(n),t.uBead.value=n[4]};function s(r,n,c,h,d){const u=new qi().copy(r);u.instanceCount=4;const p=new ae({uniforms:t,vertexShader:n,fragmentShader:c,transparent:!0,depthWrite:d}),y=new $(u,p);y.frustumCulled=!1,y.renderOrder=h,e.add(y)}const a=[[.75,.93],[.8,.985],[.86,1],[.91,.995],[.948,.969],[.978,.904],[.997,.78]],i=[...a.map(([r,n])=>[r,-n]),[1,0],...a.reverse()],o=new Vi(i.map(([r,n])=>new Q(r,n)),72).rotateX(Math.PI/2);return s(new Ee(2,2).rotateX(-Math.PI/2),xr,Mr,1,!1),s(o,vr,wr,2,!0),e}const mt=`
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
`,gi=`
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
`,Sr=`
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
`,Ar=aa+`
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
`,Tr=mt+hi+`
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
`,Cr=mt+`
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
`,Pr=gi.replace("void main(){",`
  varying vec2 along;
  varying float stretch;
  void main(){`).replace("float r2=dot(uv,uv);",`
    uv=vec2(dot(uv,along),dot(uv,vec2(along.y,-along.x))*stretch);
    float r2=dot(uv,uv);`),_r=mt+`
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
`,Rr=mt+`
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
`,Er=mt+`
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
`,Fr=`
  varying vec3 light;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float r=dot(uv,uv);
    float lens=.091*exp(-r*23.)+.38*exp(-r*390.);
    float streak=exp(-abs(uv.x)*7.8-abs(uv.y)*225.);
    gl_FragColor=vec4(light*(lens+.40*streak),1.);
  }
`,zr=mt+`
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
`,Lr=`
  varying vec3 road;
  void main(){
    road=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Dr=`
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
`,Br=mt+`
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
`,Ir=`
  varying vec3 light;
  varying vec2 along;
  varying float stretch;
  void main(){
    vec2 p=gl_PointCoord-.5;
    float a=dot(p,along), b=dot(p,vec2(along.y,-along.x))*stretch;
    gl_FragColor=vec4(light*exp(-a*a*17.-b*b*24.),1.);
  }
`,K=l=>({value:l}),we=()=>K(new z),ut=(l,e,t,s=3)=>l.setAttribute(e,new re(t,s));function Ts(l){return()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296}function kt(l,e=65711){const t=new Ge;return ut(t,"position",l),ut(t,"aRand",Float32Array.from({length:l.length},Ts(e))),t}function Gr(l){const e=Ts(624),t=new Float32Array(l*3),s=new Float32Array(l);for(let a=0;a<l;a++){const i=e()<.26,o=i?-44+54*e():(e()+e()-1)*22,r=(e()+e()+e()-1.5)*(i?9.2:11.2);t.set([o,-1.78+e()*.022,r],a*3),s[a]=e()**4}return ut(kt(t),"aSpan",s,1)}function Or(l){const e=Ts(9841),t=()=>(e()+e()+e()+e()-2)*1.73,s=new Float32Array(l*3),a=new Float32Array(l*3),i=Array.from({length:63},(o,r)=>{const n=(e()-.5)*16;return[-7.1+t()*1.62,-.66+e()*(r<20?3:1.97),n,.56+e()*.87,e(),e()]});for(let o=0;o<l;o++){const[r,n,c,h,d,u]=i[o%i.length],p=r+h*t(),y=c+h*t(),w=n+h*.72*t(),v=.65*Math.sin(.84*y+.7*p)+.27*Math.sin(p*1.76+y*1.86);s.set([p+.52*Math.sin(y*.8+w),w+v,y+.44*Math.sin(w*2.2+p*.7)],o*3),a.set([d,u,.48+.36*t()],o*3)}return ut(kt(s,40551),"aCurl",a)}function Hr(){return new fi({uniforms:{tDiffuse:K(null),horizon:K(.5),cutout:K(!1),uBlue:K(0),uSolid:K(0)},vertexShader:`varying vec2 coord;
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
      }`})}class Nr{constructor(e,t,s){this.car=t,this.group=new j,this.carEffects=new j,e.add(this.group),t.add(this.carEffects),this.grade=Hr(),this.focus=new z,this.inverse=new Ie,this.uniforms={uTime:K(0),uCar:K(0),uSpeed:K(0),uScale:K(1),uAspect:K(1),uIntro:K(0),uCarWeight:K(1),uSolid:K(0),uDensity:K(1),uCarInverse:K(new Ie),uCarMatrix:K(new Ie),uAxleRadii:K(new Q),uWheelAngle:K(0),uInspect:K(new je(0,0,0,0)),uTouch:K(new je(0,0,0,1)),uBelt:K(0),uLampGlow:K(0),uPaintPhase:K(1),uPaintDelta:we(),uDustDelta:we(),uGoldDelta:we(),uShadeDelta:we(),uHubs:K(new je),uEye:we(),uHead:we(),uTrack:K(0),uBlue:this.grade.uniforms.uBlue,uPaint:we(),uGold:we(),uShade:we(),uFloorGain:K(1),uSkyGain:K(1),uFloorHover:we(),uFloorClick:we(),uFloorHoverStrength:K(0),uFloorClickAge:K(99),uClickPos:we(),uHoverPos:we(),uClickAge:K(99),uHoverStrength:K(0),uCruise:K(0),uSparkleBoost:K(0),uFwActive:K(0),uFwTime:K(0),uFwSpread:K(1),uFwFlash:K(0),uFwFlashColor:we(),uFwFlashPos:we()},this.shellMaterial=new ae({uniforms:this.uniforms,vertexShader:Sr,fragmentShader:Ar,polygonOffset:!0,polygonOffsetFactor:3.5,polygonOffsetUnits:3.5});const a=new Ee(94,62).rotateX(-Math.PI/2).translate(-12,-1.79,0);this.road=new $(a,this.material(Lr,Dr)),this.group.add(this.road),this.glint=this.points(this.carEffects,kt(new Float32Array(6)),Er,Fr),this.tyres=kr(this.uniforms),this.carEffects.add(this.tyres),this.setQuality(s),this.setModel("su7")}material(e,t=gi){return new ae({uniforms:this.uniforms,vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,blending:Pe})}points(e,t,s,a){const i=new As(t,this.material(s,a));return i.frustumCulled=!1,e.add(i),i}setQuality({floorCount:e,ambientCount:t,particleCount:s}){for(const r of[this.floor,this.mist,this.wake,this.sky])r&&(r.removeFromParent(),r.geometry.dispose(),r.material.dispose());const a=Ts(5179),i=new Float32Array(t*3);for(let r=0;r<i.length;r+=3){const n=a();if(n<.14){const c=a()*Math.PI*2,h=6.2+a()*12.5;i.set([Math.cos(c)*h,-1.35+a()*9.2,Math.sin(c)*h],r)}else if(n<.62)i.set([(a()-.54)*74,a()*21-1.65,(a()-.56)*70],r);else{const c=a()*Math.PI*2,h=Math.pow(a(),1.35)*Math.PI*.48-.04,d=30+a()*44,u=Math.cos(h);i.set([Math.cos(c)*u*d,-1.4+Math.sin(h)*d,Math.sin(c)*u*d],r)}}const o=new Float32Array(Math.round(e*.088)*3);for(let r=0;r<o.length;r+=3)o.set([a(),a()+a()+a()-1.5,a()<.5?-1:1],r);this.sky=this.points(this.group,kt(i),Cr,Pr),this.floor=this.points(this.group,Gr(e),Br,Ir),this.mist=this.points(this.group,Or(e),zr),this.wake=this.points(this.carEffects,kt(o),Rr),this.uniforms.uFloorGain.value=Math.pow(54e3/e,.82),this.uniforms.uSkyGain.value=Math.pow(11500/t,.32),this.uniforms.uDensity.value=Math.pow(105e3/s,.71)}setModel(e){if(e===this.key)return;this.key=e;const{frontX:t,rearX:s,y:a,radius:i,track:o,headX:r,headY:n,headZ:c}=Ne[e];this.tyres.setModel(e),this.uniforms.uAxleRadii.value.set(...Ne[e].axleRadii||[i,i]),this.uniforms.uBelt.value=e==="visiongt"?-.43:n+.32,this.uniforms.uHubs.value.set(t,s,a,i),this.uniforms.uHead.value.set(r,n,c),this.uniforms.uTrack.value=o;const h=this.glint.geometry.attributes.position;for(let d=0;d<2;d++)h.setXYZ(d,r+.07,n+.018,c*(d?1:-1));h.needsUpdate=!0}bindShell(e){for(const t of e.occluderGroup.children){if(t.material===this.shellMaterial)continue;const s=t.userData.su7Part,a=s==="body_paint"?0:s==="glass"?1:2,i=t.geometry.attributes.position.count;ut(t.geometry,"part",new Uint8Array(i).fill(a),1),t.material=this.shellMaterial}}setTheme(e,t=1){const s=e.id==="aqua-blue",a=!!(e.coolTone||s),i=e.id==="matte-white"||e.id==="pearl-white";if(this.theme!==e){this.theme=e;const r=(c,h=1)=>new z().setFromColor(new S(c)).multiplyScalar(h);this.paint=i?new z(.91,.931,1):s?new z(.092,.63,1):r(e.carBody,1.2),this.shade=i?new z(.23,.45,.7):s?new z(.032,.21,.48):r(e.carShadow),this.gold=i?new z(1,.638,.187):s?new z(.77,.92,1):r(e.stardust);const n=this.uniforms;n.uDustDelta.value.subVectors(this.paint,n.uPaint.value),n.uShadeDelta.value.subVectors(this.shade,n.uShade.value),n.uGoldDelta.value.subVectors(this.gold,n.uGold.value)}const o=this.uniforms;o.uPaint.value.lerp(this.paint,t),o.uShade.value.lerp(this.shade,t),o.uGold.value.lerp(this.gold,t),o.uBlue.value=O.lerp(o.uBlue.value,Number(a),t)}setShape({positions:e,normals:t,roles:s}){this.body&&(this.body.geometry.dispose(),this.reflection.geometry.dispose());const a=kt(e);ut(a,"aCarNormal",t),ut(a,"aCarRole",s,1);const i=new Ge;for(const o of["position","aRand","aCarRole"])i.setAttribute(o,a.attributes[o]);return i.setDrawRange(0,Math.min(46e3,Math.floor(s.length*.42))),this.body?(this.body.geometry=a,this.reflection.geometry=i):(this.body=this.points(this.carEffects,a,Tr),this.body.renderOrder=3,this.reflection=this.points(this.carEffects,i,_r)),this.body}setSize(e,t,s){this.uniforms.uScale.value=s*Math.max(.54,Math.min(1.2,Math.max(e/1320,t/970))),this.uniforms.uAspect.value=e/t}update(e,t,s,a=1,i=0,o=null,r=!0){const n=this.uniforms,{speed:c}=pi(t,qt[this.key]);this.group.quaternion.copy(this.car.quaternion),this.car.updateWorldMatrix(!0,!1),n.uCarMatrix.value.copy(this.car.matrixWorld),this.inverse.copy(this.car.matrixWorld).invert(),n.uCarInverse.value.copy(this.inverse),n.uEye.value.copy(e.position).applyMatrix4(this.inverse),n.uSpeed.value=c,n.uIntro.value=t,n.uCar.value=this.car.position.x,n.uTime.value=s,n.uCarWeight.value=a,n.uSolid.value=i,o&&(this.group.updateWorldMatrix(!0,!1),this.inverse.copy(this.group.matrixWorld).invert(),n.uFloorClick.value.copy(o.floorClickPos).applyMatrix4(this.inverse),n.uFloorClickAge.value=o.floorClickAge,n.uFloorHover.value.copy(o.floorHoverPos).applyMatrix4(this.inverse),n.uFloorHoverStrength.value=o.floorHoverStrength),this.tyres.visible=a>.7&&t>.26&&i<1,this.body&&(this.body.visible=i<1||a<.99999||n.uFwActive.value>.5),this.mist.visible=t<.76&&a>.01,this.wake.visible=c>.03&&t>.28,this.reflection&&(this.reflection.visible=r&&a>.04&&t>.19),this.road.visible=a>.02||n.uFwFlash.value>.001,this.glint.visible=a>.02,e.updateMatrixWorld(),this.grade.uniforms.horizon.value=this.focus.set(this.car.position.x,-1.68,0).project(e).y*.5+.5,this.grade.uniforms.uSolid.value=i}dispose(){this.shellMaterial.dispose(),this.grade.dispose();for(const e of[this.group,this.carEffects])e.removeFromParent(),e.traverse(t=>{var s,a;(s=t.geometry)==null||s.dispose(),(a=t.material)==null||a.dispose()})}}const Je=[{id:0,code:"01",name:"烟雾光廊",macro:!1}],Ut=10.5,ds=.28;function it(l,e,t,s=0,a="studio"){const i=e>t,o=e>=900&&i;switch(l){case"setup":return o?[.31,.54,.53,.56]:[.5,.26,.83,.27];case"clock":return a==="studio"?i?[.5,.57,.64,.39]:[.5,.55,.88,.32]:a==="portal"?i?[.5,.49,.48,.36]:[.5,.5,.84,.32]:a==="alpine"?i?[.5,.55,.47,.35]:[.5,.56,.84,.32]:a==="galaxy"?i?[.5,o?.54:.58,.48,.48]:[.5,.54,.78,.44]:a==="cinema"?i?[.47,.58,.48,.35]:[.48,.58,.82,.29]:i?[.5,.55,.48,.35]:[.5,.56,.82,.3];case"garage":return o?[.5,.51,.46,.46]:[.5,.48,.76,.44];case"poster":return[.5,.5,.82,.59];default:return[.5,.53,o?.52:.85,.38]}}function Wr(l,e,t,s){const a=new Ie().multiplyMatrices(l.matrixWorldInverse,e.matrixWorld).elements,i=.5/Math.tan(O.degToRad(l.fov*.5));let o=1/0,r=-1/0,n=1/0,c=-1/0;for(let h=0;h<t.length;h+=s){const d=t[h],u=t[h+1],p=t[h+2],y=-(d*a[2]+u*a[6]+p*a[10]+a[14]);if(y<.25)continue;const w=(d*a[0]+u*a[4]+p*a[8]+a[12])*i/y,v=(d*a[1]+u*a[5]+p*a[9]+a[13])*i/y;o=Math.min(o,w),r=Math.max(r,w),n=Math.min(n,v),c=Math.max(c,v)}return{width:r-o,height:c-n,x:(o+r)/2,y:(c+n)/2}}class Ur{constructor(e,t,s){this.camera=e,this.controls=t,this.model=s,this.offset=new z,this.target=new z,this.angle=new Yt,this.time=0,this.layout="garage",this.clockMode="studio",this.clockShot=0,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.manualIdle=0,this.manualZoomHold=null,this.onClockShotChange=null,this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.manual=!1,this.fireworkSky=0,this.controls.enablePan=!1,this.controls.addEventListener("start",()=>{if(this.manual=!0,this.manualIdle=0,this.glide=null,this.pendingShot=null,this.clockCut=0,this.layout==="clock"){const a=this.camera.position.distanceTo(this.controls.target);this.manualZoomHold={zoom:this.camera.zoom,dist:a}}})}resize(){this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.camera.aspect=innerWidth/Math.max(innerHeight,1)}setClockMode(e){var t;this.clockMode=e==="studio"?"studio":e==="cinema"?"cinema":e==="galaxy"?"galaxy":e==="alpine"?"alpine":"portal",this.manual=!1,this.manualIdle=0,this.manualZoomHold=null,this.glide=null,this.pendingShot=null,this.clockCut=0,this.clockShot=0,this.clockShotTime=0,this.time=0,this.model.rotation.y=0,this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),this.clockMode==="cinema"&&((t=this.onClockShotChange)==null||t.call(this,0)),this.profile&&this.layout==="clock"&&(this.park(0,!0),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.frame(1))}setClockShot(e,t=!1){var a;const s=(e%Je.length+Je.length)%Je.length;if(this.manual=!1,this.manualIdle=0,this.manualZoomHold=null,this.glide=null,t||!this.motion){this.clockShot=s,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(a=this.onClockShotChange)==null||a.call(this,this.clockShot),this.profile&&(this.park(0,!0),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.frame(1));return}this.pendingShot={target:s,phase:"out",t:0}}nextClockShot(){const e=this.pendingShot?this.pendingShot.target:this.clockShot;this.setClockShot(e+1,!1)}setLayout(e,t,s){var n;this.layout=e,this.profile=t,e==="clock"?(this.clockShot=0,this.clockShotTime=0,this.clockCut=0,this.pendingShot=null,this.manualIdle=0,this.manualZoomHold=null,(n=this.onClockShotChange)==null||n.call(this,0)):(this.clockCut=0,this.pendingShot=null,this.manualZoomHold=null),this.resize(),this.time=0,this.manual=!1;const{camera:a,controls:i,model:o}=this,r=new Yt().setFromVector3(this.offset.subVectors(a.position,i.target));r.theta-=o.rotation.y,this.glide=s&&this.motion?{start:r,subject:i.target.clone()}:null,o.rotation.y=0,o.position.x=0,this.baseDistance=t.camEnd.distanceTo(t.tgtEnd),i.enableDamping=!1,i.update(),i.enableDamping=!0,this.park(0,!0)}park(e,t){var p,y;const{layout:s,profile:a,controls:i,camera:o,angle:r}=this,n=this.motion&&(t||s==="clock"||s==="act2");if(s==="garage"&&t&&this.motion&&(this.model.rotation.y+=e*O.lerp(.14,.055,this.fireworkSky)),s==="clock"){if(this.clockMode==="galaxy"){if(this.clockCut=0,this.motion&&t&&(this.model.rotation.y+=e*.14),this.manual)return;r.setFromVector3(this.offset.subVectors(a.camEnd,a.tgtEnd)),this.target.copy(a.tgtEnd),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.clockMode==="studio"){if(this.clockCut=0,this.manual)return;r.set(this.baseDistance*1.12,Math.PI/2-.016,Math.PI),this.target.set(0,a.tgtEnd.y+.22,0),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.clockMode==="cinema"){if(this.clockCut=0,this.manual)return;n&&(this.time+=e);const w=this.time,v=-.84+.045*Math.sin(w*.15),M=.042+.008*Math.sin(w*.19),T=this.baseDistance*(1.06+.02*Math.sin(w*.13));r.set(T,Math.PI/2-M,v),this.target.set(.18,a.tgtEnd.y+.18,0),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.clockMode==="portal"||this.clockMode==="alpine"){if(this.clockCut=0,this.manual)return;n&&(this.time+=e);const w=this.time,v=this.clockMode==="alpine",M=.52-(v?.16:.14)*Math.sin(w*.14),T=(v?.036:.048)+.01*Math.sin(w*.19),f=this.baseDistance*((v?1.08:1.02)+.025*Math.sin(w*.17));r.set(f,Math.PI/2-T,M),this.target.set(0,a.tgtEnd.y+(v?.36:.24),0),o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target);return}if(this.pendingShot){this.pendingShot.t+=e;const w=.22;if(this.pendingShot.phase==="out"){if(this.clockCut=Math.min(1,this.pendingShot.t/w),this.pendingShot.t>=w){this.clockShot=this.pendingShot.target,this.clockShotTime=0,this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(p=this.onClockShotChange)==null||p.call(this,this.clockShot),this.pendingShot.phase="in",this.pendingShot.t=0,i.enableDamping=!1,this.applyClockShotPose(0),i.update(),i.enableDamping=!0;return}}else this.clockCut=Math.max(0,1-this.pendingShot.t/w),this.pendingShot.t>=w&&(this.clockCut=0,this.pendingShot=null)}if(this.manual){this.motion&&(this.manualIdle+=e,this.manualIdle>14&&this.nextClockShot());return}if(n){if(this.clockShotTime+=e,!this.pendingShot){if(this.clockShotTime>=Ut){this.clockShot=(this.clockShot+1)%Je.length,this.clockShotTime=0,this.box=it(this.layout,innerWidth,innerHeight,this.clockShot,this.clockMode),(y=this.onClockShotChange)==null||y.call(this,this.clockShot),i.enableDamping=!1,this.applyClockShotPose(0),i.update(),i.enableDamping=!0,this.clockCut=1;return}this.clockShotTime<ds?this.clockCut=1-O.smoothstep(this.clockShotTime,0,ds):this.clockShotTime>Ut-ds?this.clockCut=O.smoothstep(this.clockShotTime,Ut-ds,Ut):this.clockCut=0}}else this.pendingShot||(this.clockCut=0);this.applyClockShotPose(O.clamp(this.clockShotTime/Ut,0,1));return}if(this.manual)return;(n||this.glide)&&(this.time+=e);const c=this.time;let h=.685,d=.18,u=this.baseDistance;if(s==="setup"?(h=.66-.145*Math.sin(c*.24),d=.133+.019*Math.sin(c*.29)):s==="act2"?(h=.6-c*.24,d=.056):s==="act3"?(h=-.72,d=.23):s==="act4"?(h=.64,d=.17):(r.setFromVector3(this.offset.subVectors(a.camEnd,a.tgtEnd)),h=r.theta,d=Math.PI/2-r.phi),this.fireworkSky>.001&&(d=O.lerp(d,.028,this.fireworkSky),u=O.lerp(u,this.baseDistance*1.56,this.fireworkSky)),r.set(u,Math.PI/2-d,h),this.target.copy(a.tgtEnd),this.fireworkSky>.001&&(this.target.y+=2.25*this.fireworkSky),this.glide){const{start:w,subject:v}=this.glide,M=1-O.smoothstep(c,0,.88);r.theta+=M*Math.atan2(Math.sin(w.theta-h),Math.cos(w.theta-h)),r.phi=O.lerp(r.phi,w.phi,M),r.radius=O.lerp(u,w.radius,M),this.target.lerp(v,M),M||(this.glide=null)}o.position.setFromSpherical(r).add(this.target),i.target.copy(this.target)}applyClockShotPose(e){const{profile:t,camera:s,controls:a,angle:i}=this,o=e*e*(3-2*e),r=t.tgtEnd.y;let n=.6,c=.06,h=this.baseDistance;this.clockShot===0?(n=O.lerp(-1.14,-.8,o),c=O.lerp(.35,.25,o),h=this.baseDistance*O.lerp(1.26,1.18,o),this.target.set(O.lerp(.8,1.4,o),r+.35,0)):this.clockShot===1?(n=O.lerp(.34,-.18,o),c=O.lerp(.26,.2,o),h=this.baseDistance*O.lerp(1.36,1.26,o),this.target.set(O.lerp(.2,-.2,o),r+.32,0)):this.clockShot===2?(n=O.lerp(1.12,.78,o),c=O.lerp(.33,.24,o),h=this.baseDistance*O.lerp(1.24,1.16,o),this.target.set(O.lerp(-.4,.2,o),r+.3,0)):(n=O.lerp(-.76,-.32,o),c=O.lerp(.62,.48,o),h=this.baseDistance*O.lerp(1.42,1.3,o),this.target.set(O.lerp(.5,.9,o),r+.2,0));const d=this.motion?.018*Math.sin(this.clockShotTime*2.1)+.009*Math.sin(this.clockShotTime*3.7):0;this.target.y+=d,i.set(h,Math.PI/2-c,n),s.position.setFromSpherical(i).add(this.target),a.target.copy(this.target)}drive(e){const{camera:t,profile:s,controls:a,model:i}=this,{x:o}=pi(e,s);i.position.x=o,i.rotation.y=0,br(e,s,o,this.offset,this.target,1),this.manual?t.position.sub(a.target).add(this.target):t.position.copy(this.offset),a.target.copy(this.target)}frame(e,t=this.camera){var v;const s=t!==this.camera;let[a,i,o,r]=s?it("poster"):this.box;const n=t.aspect,c=s?0:this.fireworkSky;if(c>.001){const M=n>=1;i=O.lerp(i,M?.82:.78,c),o*=O.lerp(1,M?.56:.66,c),r*=O.lerp(1,M?.54:.62,c)}const h=O.smoothstep(e,.59,1);let d=Math.min(1,n*o/.84),u=0,p=0;this.model.updateWorldMatrix(!0,!1),t.updateMatrixWorld();const y=!s&&this.layout==="clock",w=y&&this.clockMode==="cinema"&&((v=Je[this.clockShot])==null?void 0:v.macro);if(y&&this.manual&&this.manualZoomHold){const M=Math.max(1,t.position.distanceTo(this.controls.target));d=this.manualZoomHold.zoom*(this.manualZoomHold.dist/M),t.zoom=d,t.setViewOffset(n,1,(.5-a)*n,.5-i,n,1);return}if(w){d=n>=1.05?1.04:O.clamp(n/.96,.44,.86),t.zoom=d,t.setViewOffset(n,1,(.5-a)*n,.5-i,n,1);return}if(this.positions&&h>0){const M=s?3:Math.max(3,Math.floor(this.positions.length/4500)*3),T=Wr(t,this.model,this.positions,M),f=t.position.distanceTo(this.controls.target),m=s?1:this.baseDistance/f,A=Math.min(o*n/Math.max(.01,T.width),r/Math.max(.01,T.height));d=O.lerp(d,A*m,h),u=h*T.x*d,p=h*T.y*d}t.zoom=d,t.setViewOffset(n,1,(.5-a)*n+u,.5-i-p,n,1)}}const Vr=`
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
`,qr=`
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
`,Xr=`
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Kr=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.008) discard;
    gl_FragColor = vec4(vColor * 1.15, clamp(vAlpha, 0.0, 1.0));
  }
`,ot=7;function ka(l,e,t,s){const a=new Q,i=new Q;return l.getViewBounds(s,a,i),new z(O.lerp(a.x,i.x,e),O.lerp(i.y,a.y,t),-s).applyMatrix4(l.matrixWorld)}class Yr{constructor(e=14e3,t={}){this.maxParticles=e,this.callbacks=t,this.group=new j,this.points=this.group,this.active=!1,this.elapsed=0,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.sparkles=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.tx=new Float32Array(e),this.ty=new Float32Array(e),this.tz=new Float32Array(e),this.drag=new Float32Array(e),this.gravity=new Float32Array(e),this.age=new Float32Array(e),this.life=new Float32Array(e),this.kind=new Uint8Array(e),this.hasTrail=new Uint8Array(e),this.willSplit=new Uint8Array(e),this.phase=new Float32Array(e),this.textOrderX=new Float32Array(e),this.maxTrails=4200,this.trailSlotOfParticle=new Int32Array(e).fill(-1),this.trailHistory=new Float32Array(this.maxTrails*ot*3),this.trailCursor=0;const s=ot-1,a=this.maxTrails*s*2;this.trailPos=new Float32Array(a*3),this.trailCol=new Float32Array(a*3),this.trailAlpha=new Float32Array(a),this.trailGeo=new Ge,this.trailGeo.setAttribute("position",new re(this.trailPos,3)),this.trailGeo.setAttribute("color",new re(this.trailCol,3)),this.trailGeo.setAttribute("aAlpha",new re(this.trailAlpha,1)),this.trailMat=new ae({vertexShader:Xr,fragmentShader:Kr,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Pe}),this.trailLines=new Xa(this.trailGeo,this.trailMat),this.trailLines.frustumCulled=!1,this.group.add(this.trailLines),this.geometry=new Ge,this.geometry.setAttribute("position",new re(this.positions,3)),this.geometry.setAttribute("color",new re(this.colors,3)),this.geometry.setAttribute("aSize",new re(this.sizes,1)),this.geometry.setAttribute("aAlpha",new re(this.alphas,1)),this.geometry.setAttribute("aSparkle",new re(this.sparkles,1)),this.material=new ae({vertexShader:Vr,fragmentShader:qr,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:Pe}),this.pointsMesh=new As(this.geometry,this.material),this.pointsMesh.frustumCulled=!1,this.group.add(this.pointsMesh),this.flashTex=this.createFlashTexture(),this.flashes=[];for(let i=0;i<12;i++){const o=new Xi({map:this.flashTex,color:16770206,transparent:!0,opacity:0,blending:Pe,depthWrite:!1}),r=new Ki(o);r.visible=!1,this.group.add(r),this.flashes.push({sprite:r,mat:o,age:99,life:.45,maxScale:4.5})}this.flashCursor=0,this.cursor=0,this.rockets=[],this.pendingText=null,this.textBurstDone=!1,this.textBurstAge=0,this.themeAccent=new S("#f5c518"),this.themePrimary=new S("#eef2f7")}createFlashTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d"),a=128/2,i=s.createRadialGradient(a,a,0,a,a,a);i.addColorStop(0,"rgba(255,255,255,1.0)"),i.addColorStop(.22,"rgba(255,235,175,0.75)"),i.addColorStop(.55,"rgba(255,165,70,0.22)"),i.addColorStop(1,"rgba(0,0,0,0.0)"),s.fillStyle=i,s.fillRect(0,0,128,128);const o=new Os(t);return o.needsUpdate=!0,o}spawnFlash(e,t,s,a,i=4.6){const o=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,o.sprite.position.set(e,t,s),o.sprite.visible=!0,o.sprite.scale.setScalar(.5),o.mat.color.copy(a),o.mat.opacity=.92,o.age=0,o.life=.48,o.maxScale=i}setPixelRatio(e){this.material.uniforms.uPixelRatio.value=e}setTheme(e){this.themeAccent.set(e.accent),this.themePrimary.set(e.primary)}sampleTextPoints(e,t=3900){const s=Array.from(e.trim()||"你好 2027").slice(0,38),a=[s.join("")];if(s.length>(innerWidth<innerHeight?11:19)){const k=Math.ceil(s.length/2),P=[0,-1,1,-2,2].map(L=>k+L).find(L=>/[\s，。,!?！？·]/u.test(s[L-1]))??k;a[0]=s.slice(0,P).join("").trim(),a[1]=s.slice(P).join("").trim()}const i=document.createElement("canvas"),o=1792,r=a.length*176;i.width=o,i.height=r;const n=i.getContext("2d");n.clearRect(0,0,o,r),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle";let c=132;const h='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "SF Pro Display", -apple-system, sans-serif';n.font=`700 ${c}px ${h}`;const d=Math.max(...a.map(k=>n.measureText(k).width));c*=Math.min(1,o*.94/d),n.font=`600 ${c}px ${h}`,a.forEach((k,P)=>n.fillText(k,o/2,r/2+(P-(a.length-1)*.5)*c*1.22));const u=n.getImageData(0,0,o,r).data,p=[],y=3;for(let k=0;k<r;k+=y)for(let P=0;P<o;P+=y)u[(k*o+P)*4+3]>105&&p.push([P,k]);if(!p.length)return null;let w=o,v=0,M=r,T=0;for(const[k,P]of p)k<w&&(w=k),k>v&&(v=k),P<M&&(M=P),P>T&&(T=P);const f=(w+v)*.5,m=(M+T)*.5,A=Math.max(1,v-w),C=Math.min(10.4,Math.max(7,s.length*.94))/A;for(let k=p.length-1;k>0;k--){const P=Math.floor(Math.random()*(k+1)),L=p[k];p[k]=p[P],p[P]=L}return{points:p.slice(0,t).map(([k,P])=>({x:(k-f)*C,y:-(P-m)*C,z:(Math.random()-.5)*.14,nx:(k-w)/A})),canvas:i,scale:C,cx:f,cy:m,multiline:a.length>1}}allocParticle(){const e=this.cursor;return this.cursor=(this.cursor+1)%this.maxParticles,this.trailSlotOfParticle[e]=-1,this.hasTrail[e]=0,this.willSplit[e]=0,e}allocTrailSlot(e,t,s,a){const i=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.maxTrails,this.trailSlotOfParticle[e]=i,this.hasTrail[e]=1;const o=i*ot*3;for(let r=0;r<ot;r++)this.trailHistory[o+r*3]=t,this.trailHistory[o+r*3+1]=s,this.trailHistory[o+r*3+2]=a;return i}spawnSpark({x:e,y:t,z:s,vx:a,vy:i,vz:o,color:r,size:n=1.2,life:c=2.4,drag:h=.96,gravity:d=1.45,kind:u=2,withTrail:p=!1,sparkle:y=.6,willSplit:w=!1}){const v=this.allocParticle(),M=v*3;return this.positions[M]=e,this.positions[M+1]=t,this.positions[M+2]=s,this.vx[v]=a,this.vy[v]=i,this.vz[v]=o,this.colors[M]=r.r,this.colors[M+1]=r.g,this.colors[M+2]=r.b,this.sizes[v]=n,this.alphas[v]=1,this.sparkles[v]=y,this.drag[v]=h,this.gravity[v]=d,this.age[v]=0,this.life[v]=c,this.kind[v]=u,this.willSplit[v]=w?1:0,this.phase[v]=Math.random()*Math.PI*2,p&&this.allocTrailSlot(v,e,t,s),v}spawnWillowShell(e,t,s,a){const i=new S("#ffd66b").lerp(a,.22),o=new S("#ff9d3b"),r=new S("#fff5d6");this.spawnFlash(e,t,s,i,5.4);for(let n=0;n<220;n++){const c=Math.random()*2-1,h=Math.random()*Math.PI*2,d=Math.sqrt(1-c*c),u=3.8+Math.random()*3.2,p=n%5===0?r:n%3===0?o:i;this.spawnSpark({x:e,y:t,z:s,vx:d*Math.cos(h)*u,vy:c*u+1.15,vz:d*Math.sin(h)*u,color:p,size:1.05+Math.random()*.75,life:2.8+Math.random()*1.4,drag:.945,gravity:2.35,kind:2,withTrail:!0,sparkle:.9,willSplit:n%11===0})}for(let n=0;n<120;n++){const c=Math.random()*2-1,h=Math.random()*Math.PI*2,d=Math.sqrt(1-c*c),u=1.4+Math.random()*1.8;this.spawnSpark({x:e,y:t,z:s,vx:d*Math.cos(h)*u,vy:c*u+.4,vz:d*Math.sin(h)*u,color:r,size:1.25+Math.random()*.6,life:1.5+Math.random()*.7,drag:.93,gravity:1.1,kind:2,withTrail:!1,sparkle:1})}}spawnChrysanthemumShell(e,t,s,a,i){this.spawnFlash(e,t,s,a,5);for(let o=0;o<240;o++){const r=Math.random()*2-1,n=Math.random()*Math.PI*2,c=Math.sqrt(1-r*r),h=5.4+Math.random()*1.6,d=a.clone().lerp(new S("#ffffff"),Math.random()*.25);this.spawnSpark({x:e,y:t,z:s,vx:c*Math.cos(n)*h,vy:r*h+.65,vz:c*Math.sin(n)*h,color:d,size:1.1+Math.random()*.75,life:2.2+Math.random()*1.1,drag:.948,gravity:1.45,kind:2,withTrail:!0,sparkle:.75,willSplit:o%14===0})}for(let o=0;o<130;o++){const r=Math.random()*2-1,n=Math.random()*Math.PI*2,c=Math.sqrt(1-r*r),h=2.3+Math.random()*1.2;this.spawnSpark({x:e,y:t,z:s,vx:c*Math.cos(n)*h,vy:r*h+.4,vz:c*Math.sin(n)*h,color:i,size:1.15+Math.random()*.65,life:1.7+Math.random()*.7,drag:.94,gravity:1.15,kind:2,withTrail:o%2===0,sparkle:1})}}spawnSaturnRingShell(e,t,s,a,i){this.spawnFlash(e,t,s,a,5.2);const o=(Math.random()-.5)*.75+.35,r=(Math.random()-.5)*.65,n=new Yi(o,0,r),c=new z;for(let h=0;h<160;h++){const d=h/160*Math.PI*2+(Math.random()-.5)*.04,u=5.6+(Math.random()-.5)*.5;c.set(Math.cos(d)*u,(Math.random()-.5)*.28,Math.sin(d)*u).applyEuler(n),this.spawnSpark({x:e,y:t,z:s,vx:c.x,vy:c.y+.5,vz:c.z,color:a,size:1.25+Math.random()*.55,life:2.3+Math.random()*.9,drag:.952,gravity:1.15,kind:2,withTrail:!0,sparkle:.95})}for(let h=0;h<120;h++){const d=Math.random()*2-1,u=Math.random()*Math.PI*2,p=Math.sqrt(1-d*d),y=2+Math.random()*1.4;this.spawnSpark({x:e,y:t,z:s,vx:p*Math.cos(u)*y,vy:d*y+.4,vz:p*Math.sin(u)*y,color:i,size:1.15+Math.random()*.6,life:1.9+Math.random()*.7,drag:.94,gravity:1.2,kind:2,withTrail:!1,sparkle:.9})}}spawnTextBurst(e,t,s){const a=this.sampleTextPoints(e,3800);if(!a)return;const{points:i,canvas:o,scale:r,cx:n,cy:c,multiline:h}=a,d=new z(0,0,-1).applyQuaternion(t.quaternion),u=new z(1,0,0).applyQuaternion(t.quaternion),p=new z(0,1,0).applyQuaternion(t.quaternion),y=s||new z(0,.8,0),w=t.position.distanceTo(y),v=t.getViewSize(w*.92,new Q);let M=.001,T=.001;for(const B of i)M=Math.max(M,Math.abs(B.x)),T=Math.max(T,Math.abs(B.y));const f=t.aspect<1,m=this.recap&&!f?.43:.7,A=this.recap?h?f?.097:.07:.051:.105,b=Math.min(v.x*m/(2*M),v.y*A/(2*T)),C=ka(t,.5,this.recap?f?.31:.335:.22,w*.92),g=C.clone().addScaledVector(p,-.45);this.spawnFlash(C.x,C.y,C.z,new S("#ffe48a"),6.8*b);const E=new S("#ffd85c"),k=new S("#fff7dc"),P=new S("#ff8c69"),L=this.themeAccent.clone().lerp(new S("#ffffff"),.45);for(let B=0;B<i.length;B++){const G=i[B],x=C.clone().addScaledVector(u,G.x*b).addScaledVector(p,G.y*b).addScaledVector(d,G.z*b),R=this.allocParticle(),_=R*3;this.positions[_]=g.x+(Math.random()-.5)*.55,this.positions[_+1]=g.y+(Math.random()-.5)*.55,this.positions[_+2]=g.z+(Math.random()-.5)*.55,this.tx[R]=x.x,this.ty[R]=x.y,this.tz[R]=x.z,this.vx[R]=(x.x-g.x)*1.3,this.vy[R]=(x.y-g.y)*1.3,this.vz[R]=(x.z-g.z)*1.3;const I=Math.random(),F=I<.48?E:I<.78?k:I<.9?L:P;this.colors[_]=F.r*1.32,this.colors[_+1]=F.g*1.32,this.colors[_+2]=F.b*1.32;const W=this.recap?f?.3:.61:O.clamp(b,.56,1);this.sizes[R]=(1.18+Math.random()*.52)*W,this.alphas[R]=1,this.sparkles[R]=.85,this.age[R]=0,this.life[R]=7.4+Math.random()*1.2,this.kind[R]=3,this.phase[R]=Math.random()*Math.PI*2,this.textOrderX[R]=G.nx}if(this.recap){const B=r*b,G=new Ee(o.width*B,o.height*B),x=new ht({map:new Os(o),color:16771241,transparent:!0,opacity:0,blending:Pe,depthWrite:!1});this.letters=new $(G,x),this.letters.quaternion.copy(t.quaternion),this.letters.position.copy(C).addScaledVector(u,(o.width*.5-n)*B).addScaledVector(p,(c-o.height*.5)*B),this.group.add(this.letters);return}for(let B=0;B<110;B++){const G=B/110*Math.PI*2,x=Math.cos(G)*6*b,R=Math.sin(G)*1.95*b,_=new z().addScaledVector(u,x).addScaledVector(p,R).multiplyScalar(.82);this.spawnSpark({x:C.x,y:C.y,z:C.z+.4,vx:_.x,vy:_.y,vz:_.z,color:E,size:.92+Math.random()*.42,life:2.2+Math.random()*.8,drag:.945,gravity:.55,kind:2,withTrail:!0,sparkle:.9})}}launchShow(e,t,s=new z(0,.8,0),a=!1){this.clear(),this.recap=a,this.active=!0,this.elapsed=0,this.pendingText=e||"你好 2027",this.textBurstDone=!1,this.textBurstAge=0,this.lastViewTarget=s.clone();const i=new z(1,0,0).applyQuaternion(t.quaternion),o=new z(0,1,0).applyQuaternion(t.quaternion),r=new z(0,0,-1).applyQuaternion(t.quaternion),n=t.position.distanceTo(s),c=O.clamp(n/16.8,.64,1.12),h=s.y-n*.28,d=new S("#ff2e4c"),u=new S("#3ad5ff"),p=new S("#ffd666"),y=new S("#c285ff"),w=new S("#ff7242"),v=new S("#fff8e6"),M=[{delay:0,offsetX:-6.2*c,targetUp:.22*n,depth:1.4,curveX:-1,shell:"willow",colA:p,colB:v},{delay:.06,offsetX:6.3*c,targetUp:.24*n,depth:1.4,curveX:1,shell:"willow",colA:p,colB:v},{delay:.14,offsetX:0,targetUp:.25*n,depth:-1.2,curveX:0,shell:"text",colA:p,colB:v},{delay:.34,offsetX:-7.8*c,targetUp:.31*n,depth:2.2,curveX:-.8,shell:"saturn",colA:d,colB:p},{delay:.4,offsetX:7.9*c,targetUp:.3*n,depth:2.2,curveX:.8,shell:"chrys",colA:u,colB:p},{delay:.68,offsetX:-5.4*c,targetUp:.15*n,depth:2.4,curveX:-.5,shell:"chrys",colA:y,colB:v},{delay:.74,offsetX:5.6*c,targetUp:.16*n,depth:2.4,curveX:.5,shell:"saturn",colA:w,colB:p},{delay:1.45,offsetX:-7*c,targetUp:.34*n,depth:2.8,curveX:-.6,shell:"willow",colA:this.themeAccent.clone(),colB:v},{delay:1.55,offsetX:7*c,targetUp:.33*n,depth:2.8,curveX:.6,shell:"willow",colA:p,colB:v}];for(const T of M){const f=t.aspect<1,m=T.offsetX/(18.8*c),A=a?ka(t,.5+(f?Math.sign(m)*(.26+.49*Math.abs(m)):m),T.shell==="text"?.31:.53-T.targetUp/n+(f&&T.targetUp/n<.25?.055:0),n+T.depth):s.clone().addScaledVector(i,T.offsetX).addScaledVector(o,T.targetUp).addScaledVector(r,T.depth),b=new z(A.x,h,A.z).addScaledVector(i,-T.curveX*.45);this.rockets.push({delay:T.delay,launched:!1,pos:b,vel:new z(0,(19.5+Math.random()*2.5)*c,0).addScaledVector(i,T.curveX),targetY:A.y,shell:T.shell,colA:T.colA,colB:T.colB})}}releaseLetters(){this.letters&&(this.group.remove(this.letters),this.letters.geometry.dispose(),this.letters.material.map.dispose(),this.letters.material.dispose(),this.letters=null)}clear(){if(this.releaseLetters(),!(!this.active&&!this.rockets.length)){this.active=!1,this.rockets.length=0,this.kind.fill(0),this.alphas.fill(0),this.trailAlpha.fill(0),this.geometry.attributes.aAlpha.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0;for(const e of this.flashes)e.sprite.visible=!1,e.age=e.life}}update(e,t,s){var o,r,n,c,h,d,u,p,y,w;if(!this.active&&this.rockets.length===0)return;if(this.elapsed+=e,this.textBurstDone&&(this.textBurstAge+=e),this.letters){const v=this.textBurstAge;this.letters.material.opacity=.86*O.smoothstep(v,.22,.54)*(1-O.smoothstep(v,4.9,5.5)),v>=5.5&&this.releaseLetters()}let a=0;for(const v of this.flashes){if(v.age>=v.life){v.sprite.visible=!1;continue}v.age+=e;const M=v.age/v.life;if(M>=1)v.sprite.visible=!1;else{a++;const T=.6+Math.pow(M,.45)*v.maxScale;v.sprite.scale.setScalar(T),v.mat.opacity=Math.pow(1-M,1.8)*.92}}for(let v=this.rockets.length-1;v>=0;v--){const M=this.rockets[v];if(this.elapsed<M.delay){a++;continue}M.launched||(M.launched=!0,(r=(o=this.callbacks).onLaunch)==null||r.call(o)),M.pos.addScaledVector(M.vel,e),M.vel.y=Math.max(9,M.vel.y-e*5.2);for(let T=0;T<4;T++)this.spawnSpark({x:M.pos.x+(Math.random()-.5)*.1,y:M.pos.y-Math.random()*.22,z:M.pos.z+(Math.random()-.5)*.1,vx:(Math.random()-.5)*.75,vy:-2.2-Math.random()*1.6,vz:(Math.random()-.5)*.75,color:T===0?new S("#fff5d6"):new S("#ffb84d"),size:.95+Math.random()*.5,life:.45+Math.random()*.28,drag:.94,gravity:1.8,kind:1,withTrail:!1,sparkle:.7});M.pos.y>=M.targetY?(M.shell==="text"?(this.spawnTextBurst(this.pendingText,s,this.lastViewTarget),this.textBurstDone=!0,this.textBurstAge=0,(c=(n=this.callbacks).onDetonate)==null||c.call(n,1)):M.shell==="willow"?(this.spawnWillowShell(M.pos.x,M.pos.y,M.pos.z,M.colA),(d=(h=this.callbacks).onDetonate)==null||d.call(h,.85)):M.shell==="saturn"?(this.spawnSaturnRingShell(M.pos.x,M.pos.y,M.pos.z,M.colA,M.colB),(p=(u=this.callbacks).onDetonate)==null||p.call(u,.9)):(this.spawnChrysanthemumShell(M.pos.x,M.pos.y,M.pos.z,M.colA,M.colB),(w=(y=this.callbacks).onDetonate)==null||w.call(y,.8)),this.rockets.splice(v,1)):a++}this.trailAlpha.fill(0);const i=ot-1;for(let v=0;v<this.maxParticles;v++){const M=this.kind[v];if(M===0)continue;this.age[v]+=e;const T=this.age[v],f=this.life[v];if(T>=f){this.kind[v]=0,this.alphas[v]=0,this.trailSlotOfParticle[v]=-1,this.hasTrail[v]=0;continue}a++;const m=v*3,A=T/f;if(M===1||M===2||M===4){const b=Math.pow(this.drag[v],e*60);if(this.vx[v]*=b,this.vy[v]=this.vy[v]*b-this.gravity[v]*e,this.vz[v]*=b,this.positions[m]+=this.vx[v]*e,this.positions[m+1]+=this.vy[v]*e,this.positions[m+2]+=this.vz[v]*e,this.willSplit[v]===1&&A>.56){this.willSplit[v]=0;const E=this.positions[m],k=this.positions[m+1],P=this.positions[m+2],L=new S("#fff0bd");for(let B=0;B<6;B++){const G=Math.random()*Math.PI*2,x=(Math.random()-.5)*Math.PI,R=1.6+Math.random()*1.4;this.spawnSpark({x:E,y:k,z:P,vx:Math.cos(G)*Math.cos(x)*R,vy:Math.sin(x)*R+.3,vz:Math.sin(G)*Math.cos(x)*R,color:L,size:.95,life:.45+Math.random()*.25,drag:.92,gravity:1.6,kind:4,withTrail:!1,sparkle:1})}}const C=A>.52?.45+.55*Math.pow(.5+.5*Math.sin(t*28+this.phase[v]),2):.85+.15*Math.sin(t*14+this.phase[v]),g=Math.max(0,(1-Math.pow(A,1.55))*C);if(this.alphas[v]=g,this.hasTrail[v]===1){const E=this.trailSlotOfParticle[v];if(E>=0){const k=E*ot*3;for(let x=ot-1;x>0;x--)this.trailHistory[k+x*3]=this.trailHistory[k+(x-1)*3],this.trailHistory[k+x*3+1]=this.trailHistory[k+(x-1)*3+1],this.trailHistory[k+x*3+2]=this.trailHistory[k+(x-1)*3+2];this.trailHistory[k]=this.positions[m],this.trailHistory[k+1]=this.positions[m+1],this.trailHistory[k+2]=this.positions[m+2];const P=this.colors[m],L=this.colors[m+1],B=this.colors[m+2],G=E*i*2;for(let x=0;x<i;x++){const R=G+x*2,_=R+1,I=k+x*3,F=k+(x+1)*3;this.trailPos[R*3]=this.trailHistory[I],this.trailPos[R*3+1]=this.trailHistory[I+1],this.trailPos[R*3+2]=this.trailHistory[I+2],this.trailPos[_*3]=this.trailHistory[F],this.trailPos[_*3+1]=this.trailHistory[F+1],this.trailPos[_*3+2]=this.trailHistory[F+2];const W=1-x/i,H=1-(x+1)/i;this.trailCol[R*3]=P,this.trailCol[R*3+1]=L*(.85+.15*W),this.trailCol[R*3+2]=B*(.72+.28*W),this.trailCol[_*3]=P*.92,this.trailCol[_*3+1]=L*(.7+.2*H),this.trailCol[_*3+2]=B*(.55+.3*H),this.trailAlpha[R]=g*W*W*.44,this.trailAlpha[_]=g*H*H*.44}}}}else if(M===3){if(T<.52){const b=Math.min(1,e*11.5);this.positions[m]+=(this.tx[v]-this.positions[m])*b,this.positions[m+1]+=(this.ty[v]-this.positions[m+1])*b,this.positions[m+2]+=(this.tz[v]-this.positions[m+2])*b,this.alphas[v]=Math.min(1,T/.16)}else if(T<5.4){this.positions[m]+=(this.tx[v]-this.positions[m])*Math.min(1,e*8),this.positions[m+1]+=(this.ty[v]+Math.sin(t*2.4+this.phase[v])*.025-this.positions[m+1])*Math.min(1,e*8),this.positions[m+2]+=(this.tz[v]-this.positions[m+2])*Math.min(1,e*8);const b=jr(t*.45),C=Math.exp(-Math.pow((this.textOrderX[v]-b)/.14,2)),g=.8+.2*Math.sin(t*14+this.phase[v]);this.alphas[v]=Math.min(1,g+C*.35),this.sparkles[v]=.65+C*.85}else{const b=(T-5.4)/Math.max(.1,f-5.4);this.positions[m+1]-=(.55+b*1.65)*e,this.positions[m]+=Math.sin(t*3.2+this.phase[v])*.28*e;const C=.6+.4*Math.sin(t*22+this.phase[v]);this.alphas[v]=Math.max(0,(1-b)*C)}this.recap&&(this.alphas[v]*=.32)}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.geometry.attributes.aSparkle.needsUpdate=!0,this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.attributes.color.needsUpdate=!0,this.trailGeo.attributes.aAlpha.needsUpdate=!0,a===0&&(this.active=!1)}dispose(){this.releaseLetters(),this.geometry.dispose(),this.material.dispose(),this.trailGeo.dispose(),this.trailMat.dispose(),this.flashTex.dispose(),this.flashes.forEach(e=>e.mat.dispose())}}function jr(l){return l-Math.floor(l)}const us=[{tDet:3.05,apex:new z(0,9.2,-.5),color:new S("#ffc43d"),intensity:1},{tDet:3.35,apex:new z(-8.6,7.6,-1.2),color:new S("#ff8e29"),intensity:.86},{tDet:3.6,apex:new z(8.6,7.9,1.1),color:new S("#30beff"),intensity:.9},{tDet:3.92,apex:new z(-4.8,10.6,1.5),color:new S("#ff3864"),intensity:.8},{tDet:4.18,apex:new z(4.9,10.4,-1.5),color:new S("#c878ff"),intensity:.84}],Sa=[1.48,1.76,2.02,2.3,2.56];class Qr{constructor(e={}){this.callbacks=e,this.active=!1,this.time=0,this.returnToSolid=!0,this.duration=12.65,this.launchedMask=0,this.detonatedMask=0,this.reassembleCueFired=!1,this.solidifyCueFired=!1,this.solidOverride=null,this.carPresence=1,this.skyCamera=0,this.flashStrength=0,this.flashColor=new S("#ffd87a"),this.flashPos=new z(0,5.4,0),this.themeColor=new S("#ffd87a")}start({startSolid:e=!0,theme:t=null}={}){var s,a;this.active=!0,this.returnToSolid=e,this.time=e?0:.55,this.duration=e?12.65:11.2,this.launchedMask=0,this.detonatedMask=0,this.reassembleCueFired=!1,this.solidifyCueFired=!1,this.flashStrength=0,t!=null&&t.carBody&&this.themeColor.set(t.carBody).lerp(new S("#fff1cc"),.25),(a=(s=this.callbacks).onDissolveStart)==null||a.call(s),this.evaluate()}cancel(){this.active&&(this.active=!1,this.time=0,this.solidOverride=null,this.carPresence=1,this.skyCamera=0,this.flashStrength=0)}snapAt(e,{startSolid:t=!0,theme:s=null}={}){this.active||(this.active=!0,this.returnToSolid=t,this.duration=t?12.65:11.2,s!=null&&s.carBody&&this.themeColor.set(s.carBody).lerp(new S("#fff1cc"),.25)),this.time=O.clamp(e,0,this.duration),this.launchedMask=31,this.detonatedMask=31,this.reassembleCueFired=!0,this.solidifyCueFired=!0,this.evaluate()}update(e){var t,s,a,i,o,r,n,c,h,d;if(!this.active)return!1;this.time+=e;for(let u=0;u<Sa.length;u++){const p=1<<u;!(this.launchedMask&p)&&this.time>=Sa[u]&&(this.launchedMask|=p,(s=(t=this.callbacks).onLaunch)==null||s.call(t,u))}for(let u=0;u<us.length;u++){const p=1<<u,y=us[u];!(this.detonatedMask&p)&&this.time>=y.tDet&&(this.detonatedMask|=p,(i=(a=this.callbacks).onDetonate)==null||i.call(a,y.intensity,u))}return!this.reassembleCueFired&&this.time>=8.35&&(this.reassembleCueFired=!0,(r=(o=this.callbacks).onReassembleStart)==null||r.call(o)),this.returnToSolid&&!this.solidifyCueFired&&this.time>=11.05&&(this.solidifyCueFired=!0,(c=(n=this.callbacks).onSolidifyStart)==null||c.call(n)),this.time>=this.duration?(this.cancel(),(d=(h=this.callbacks).onComplete)==null||d.call(h),!1):(this.evaluate(),!0)}evaluate(){const e=this.time;if(!this.returnToSolid)this.solidOverride=0;else if(e<1.32){const y=O.clamp(e/1.24,0,1);this.solidOverride=1-(.38*y+.62*O.smoothstep(y,0,1))}else if(e<11.05)this.solidOverride=0;else{const y=O.clamp((e-11.05)/1.48,0,1);this.solidOverride=.38*y+.62*O.smoothstep(y,0,1)}const t=1-O.smoothstep(e,1.42,2.35),s=O.smoothstep(e,9.25,10.65);this.carPresence=Math.max(t,s);const a=O.smoothstep(e,1.2,2.85),i=1-O.smoothstep(e,8.4,10.45);this.skyCamera=a*i;let o=0,r=0,n=0,c=0,h=0,d=0,u=0;for(let y=0;y<us.length;y++){const w=us[y],v=e-w.tDet;if(v<0||v>2.8)continue;const M=Math.exp(-v*5.2)*.92,T=Math.exp(-Math.pow((v-.55)/.95,2))*.42,f=(M+T)*w.intensity,m=y===2?this.themeColor:w.color;r+=m.r*f,n+=m.g*f,c+=m.b*f,h+=w.apex.x*f,d+=w.apex.y*f,u+=w.apex.z*f,o+=f}const p=O.smoothstep(e,6.2,7.6)*(1-O.smoothstep(e,8.8,10.4))*.34;p>.001&&(r+=1*p,n+=.78*p,c+=.38*p,d+=1*p,o+=p),this.flashStrength=Math.min(1.25,o),o>.001?(this.flashColor.setRGB(r/o,n/o,c/o),this.flashPos.set(h/o,d/o,u/o)):(this.flashColor.set("#ffd87a"),this.flashPos.set(0,5.4,0))}getPhaseLabel(){if(!this.active)return"";const e=this.time;return e<1.45?"粒子解构":e<3.1?"星流升空":e<6.5?"苍穹绽放":e<8.75?"落尘归海":e<11.05?"万粒重塑":"实车归位"}}const le=new ji,fs=new z,Aa=new Q,Ta=new Q,Ca=new Q;class es{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){const e=this.indexAttribute,t=this.positionAttribute,s=this.weightAttribute,a=e?e.count/3:t.count/3,i=new Float32Array(a);for(let n=0;n<a;n++){let c=1,h=3*n,d=3*n+1,u=3*n+2;e&&(h=e.getX(h),d=e.getX(d),u=e.getX(u)),s&&(c=s.getX(h)+s.getX(d)+s.getX(u)),le.a.fromBufferAttribute(t,h),le.b.fromBufferAttribute(t,d),le.c.fromBufferAttribute(t,u),c*=le.getArea(),i[n]=c}const o=new Float32Array(a);let r=0;for(let n=0;n<a;n++)r+=i[n],o[n]=r;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,s,a){const i=this.sampleFaceIndex();return this.sampleFace(i,e,t,s,a)}sampleFaceIndex(){const e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){const t=this.distribution;let s=0,a=t.length-1,i=-1;for(;s<=a;){const o=Math.ceil((s+a)/2);if(o===0||t[o-1]<=e&&t[o]>e){i=o;break}else e<t[o]?a=o-1:s=o+1}return i}sampleFace(e,t,s,a,i){let o=this.randomFunction(),r=this.randomFunction();o+r>1&&(o=1-o,r=1-r);const n=this.indexAttribute;let c=e*3,h=e*3+1,d=e*3+2;return n&&(c=n.getX(c),h=n.getX(h),d=n.getX(d)),le.a.fromBufferAttribute(this.positionAttribute,c),le.b.fromBufferAttribute(this.positionAttribute,h),le.c.fromBufferAttribute(this.positionAttribute,d),t.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)),s!==void 0&&(this.normalAttribute!==void 0?(le.a.fromBufferAttribute(this.normalAttribute,c),le.b.fromBufferAttribute(this.normalAttribute,h),le.c.fromBufferAttribute(this.normalAttribute,d),s.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)).normalize()):le.getNormal(s)),a!==void 0&&this.colorAttribute!==void 0&&(le.a.fromBufferAttribute(this.colorAttribute,c),le.b.fromBufferAttribute(this.colorAttribute,h),le.c.fromBufferAttribute(this.colorAttribute,d),fs.set(0,0,0).addScaledVector(le.a,o).addScaledVector(le.b,r).addScaledVector(le.c,1-(o+r)),a.r=fs.x,a.g=fs.y,a.b=fs.z),i!==void 0&&this.uvAttribute!==void 0&&(Aa.fromBufferAttribute(this.uvAttribute,c),Ta.fromBufferAttribute(this.uvAttribute,h),Ca.fromBufferAttribute(this.uvAttribute,d),i.set(0,0).addScaledVector(Aa,o).addScaledVector(Ta,r).addScaledVector(Ca,1-(o+r))),this}}function Pa(l,e){if(e===Qi)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),l;if(e===Hs||e===Ka){let t=l.getIndex();if(t===null){const o=[],r=l.getAttribute("position");if(r!==void 0){for(let n=0;n<r.count;n++)o.push(n);l.setIndex(o),t=l.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),l}const s=t.count-2,a=[];if(e===Hs)for(let o=1;o<=s;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<s;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const i=l.clone();return i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),l}class Zr extends Zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sn(t)}),this.register(function(t){return new an(t)}),this.register(function(t){return new fn(t)}),this.register(function(t){return new pn(t)}),this.register(function(t){return new mn(t)}),this.register(function(t){return new rn(t)}),this.register(function(t){return new nn(t)}),this.register(function(t){return new ln(t)}),this.register(function(t){return new cn(t)}),this.register(function(t){return new tn(t)}),this.register(function(t){return new hn(t)}),this.register(function(t){return new on(t)}),this.register(function(t){return new un(t)}),this.register(function(t){return new dn(t)}),this.register(function(t){return new $r(t)}),this.register(function(t){return new gn(t)}),this.register(function(t){return new bn(t)})}load(e,t,s,a){const i=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Xt.extractUrlBase(e);o=Xt.resolveURL(c,this.path)}else o=Xt.extractUrlBase(e);this.manager.itemStart(e);const r=function(c){a?a(c):console.error(c),i.manager.itemError(e),i.manager.itemEnd(e)},n=new Ya(this.manager);n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(c){try{i.parse(c,o,function(h){t(h),i.manager.itemEnd(e)},r)}catch(h){r(h)}},s,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,s,a){let i;const o={},r={},n=new TextDecoder;if(typeof e=="string")i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(n.decode(new Uint8Array(e,0,4))===bi){try{o[Z.KHR_BINARY_GLTF]=new yn(e)}catch(d){a&&a(d);return}i=JSON.parse(o[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(n.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new En(i,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(i.extensionsUsed)for(let h=0;h<i.extensionsUsed.length;++h){const d=i.extensionsUsed[h],u=i.extensionsRequired||[];switch(d){case Z.KHR_MATERIALS_UNLIT:o[d]=new en;break;case Z.KHR_DRACO_MESH_COMPRESSION:o[d]=new vn(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:o[d]=new wn;break;case Z.KHR_MESH_QUANTIZATION:o[d]=new xn;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(r),c.parse(s,a)}parseAsync(e,t){const s=this;return new Promise(function(a,i){s.parse(e,t,a,i)})}}function Jr(){let l={};return{get:function(e){return l[e]},add:function(e,t){l[e]=t},remove:function(e){delete l[e]},removeAll:function(){l={}}}}const Z={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $r{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let s=0,a=t.length;s<a;s++){const i=t[s];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(e){const t=this.parser,s="light:"+e;let a=t.cache.get(s);if(a)return a;const i=t.json,n=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e];let c;const h=new S(16777215);n.color!==void 0&&h.setRGB(n.color[0],n.color[1],n.color[2],Qe);const d=n.range!==void 0?n.range:0;switch(n.type){case"directional":c=new gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zt(h),c.distance=d;break;case"spot":c=new Ji(h),c.distance=d,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,c.angle=n.spot.outerConeAngle,c.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return c.position.set(0,0,0),c.decay=2,Ve(c,n),n.intensity!==void 0&&(c.intensity=n.intensity),c.name=t.createUniqueName(n.name||"light_"+e),a=Promise.resolve(c),t.cache.add(s,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,s=this.parser,i=s.json.nodes[e],r=(i.extensions&&i.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(n){return s._getNodeRef(t.cache,r,n)})}}class en{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,s){const a=[];e.color=new S(1,1,1),e.opacity=1;const i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){const o=i.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qe),e.opacity=o[3]}i.baseColorTexture!==void 0&&a.push(s.assignTexture(e,"map",i.baseColorTexture,_t))}return Promise.all(a)}}class tn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=a.extensions[this.name].emissiveStrength;return i!==void 0&&(t.emissiveIntensity=i),Promise.resolve()}}class sn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&i.push(s.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&i.push(s.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(i.push(s.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Q(r,r)}return Promise.all(i)}}class an{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=a.extensions[this.name];return t.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}}class on{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&i.push(s.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&i.push(s.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(i)}}class rn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[];t.sheenColor=new S(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=a.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qe)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&i.push(s.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&i.push(s.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(i)}}class nn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&i.push(s.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(i)}}class ln{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&i.push(s.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return t.attenuationColor=new S().setRGB(r[0],r[1],r[2],Qe),Promise.all(i)}}class cn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=a.extensions[this.name];return t.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}}class hn{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&i.push(s.assignTexture(t,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return t.specularColor=new S().setRGB(r[0],r[1],r[2],Qe),o.specularColorTexture!==void 0&&i.push(s.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(i)}}class dn{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&i.push(s.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(i)}}class un{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:U}extendMaterialParams(e,t){const s=this.parser,a=s.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const i=[],o=a.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&i.push(s.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(i)}}class fn{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,s=t.json,a=s.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const i=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,i.source,o)}}class pn{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,a=s.json,i=a.textures[e];if(!i.extensions||!i.extensions[t])return null;const o=i.extensions[t],r=a.images[o.source];let n=s.textureLoader;if(r.uri){const c=s.options.manager.getHandler(r.uri);c!==null&&(n=c)}return this.detectSupport().then(function(c){if(c)return s.loadTextureImage(e,o.source,n);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class mn{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,a=s.json,i=a.textures[e];if(!i.extensions||!i.extensions[t])return null;const o=i.extensions[t],r=a.images[o.source];let n=s.textureLoader;if(r.uri){const c=s.options.manager.getHandler(r.uri);c!==null&&(n=c)}return this.detectSupport().then(function(c){if(c)return s.loadTextureImage(e,o.source,n);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class gn{constructor(e){this.name=Z.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,s=t.bufferViews[e];if(s.extensions&&s.extensions[this.name]){const a=s.extensions[this.name],i=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(r){const n=a.byteOffset||0,c=a.byteLength||0,h=a.count,d=a.byteStride,u=new Uint8Array(r,n,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,a.mode,a.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(p),h,d,u,a.mode,a.filter),p})})}else return null}}class bn{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,s=t.nodes[e];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const a=t.meshes[s.mesh];for(const c of a.primitives)if(c.mode!==Ae.TRIANGLES&&c.mode!==Ae.TRIANGLE_STRIP&&c.mode!==Ae.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=s.extensions[this.name].attributes,r=[],n={};for(const c in o)r.push(this.parser.getDependency("accessor",o[c]).then(h=>(n[c]=h,n[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const y of d){const w=new Ie,v=new z,M=new ys,T=new z(1,1,1),f=new $i(y.geometry,y.material,u);for(let m=0;m<u;m++)n.TRANSLATION&&v.fromBufferAttribute(n.TRANSLATION,m),n.ROTATION&&M.fromBufferAttribute(n.ROTATION,m),n.SCALE&&T.fromBufferAttribute(n.SCALE,m),f.setMatrixAt(m,w.compose(v,M,T));for(const m in n)if(m==="_COLOR_0"){const A=n[m];f.instanceColor=new eo(A.array,A.itemSize,A.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&y.geometry.setAttribute(m,n[m]);ja.prototype.copy.call(f,y),this.parser.assignFinalMaterial(f),p.push(f)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const bi="glTF",Vt=12,_a={JSON:1313821514,BIN:5130562};class yn{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vt),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bi)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Vt,i=new DataView(e,Vt);let o=0;for(;o<a;){const r=i.getUint32(o,!0);o+=4;const n=i.getUint32(o,!0);if(o+=4,n===_a.JSON){const c=new Uint8Array(e,Vt+o,r);this.content=s.decode(c)}else if(n===_a.BIN){const c=Vt+o;this.body=e.slice(c,c+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class vn{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const s=this.json,a=this.dracoLoader,i=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},n={},c={};for(const h in o){const d=qs[h]||h.toLowerCase();r[d]=o[h]}for(const h in e.attributes){const d=qs[h]||h.toLowerCase();if(o[h]!==void 0){const u=s.accessors[e.attributes[h]],p=Tt[u.componentType];c[d]=p.name,n[d]=u.normalized===!0}}return t.getDependency("bufferView",i).then(function(h){return new Promise(function(d,u){a.decodeDracoFile(h,function(p){for(const y in p.attributes){const w=p.attributes[y],v=n[y];v!==void 0&&(w.normalized=v)}d(p)},r,c,Qe,u)})})}}class wn{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xn{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}}class yi extends xo{constructor(e,t,s,a){super(e,t,s,a)}copySampleValue_(e){const t=this.resultBuffer,s=this.sampleValues,a=this.valueSize,i=e*a*3+a;for(let o=0;o!==a;o++)t[o]=s[i+o];return t}interpolate_(e,t,s,a){const i=this.resultBuffer,o=this.sampleValues,r=this.valueSize,n=r*2,c=r*3,h=a-t,d=(s-t)/h,u=d*d,p=u*d,y=e*c,w=y-c,v=-2*p+3*u,M=p-u,T=1-v,f=M-u+d;for(let m=0;m!==r;m++){const A=o[w+m+r],b=o[w+m+n]*h,C=o[y+m+r],g=o[y+m]*h;i[m]=T*A+f*b+v*C+M*g}return i}}const Mn=new ys;class kn extends yi{interpolate_(e,t,s,a){const i=super.interpolate_(e,t,s,a);return Mn.fromArray(i).normalize().toArray(i),i}}const Ae={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Tt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ra={9728:Za,9729:Se,9984:ro,9985:oo,9986:io,9987:Qa},Ea={33071:lo,33648:no,10497:Ns},zs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qs={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ze={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sn={CUBICSPLINE:void 0,LINEAR:Ja,STEP:vo},Ls={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function An(l){return l.DefaultMaterial===void 0&&(l.DefaultMaterial=new Y({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:et})),l.DefaultMaterial}function rt(l,e,t){for(const s in t.extensions)l[s]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[s]=t.extensions[s])}function Ve(l,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(l.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tn(l,e,t){let s=!1,a=!1,i=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(s=!0),d.NORMAL!==void 0&&(a=!0),d.COLOR_0!==void 0&&(i=!0),s&&a&&i)break}if(!s&&!a&&!i)return Promise.resolve(l);const o=[],r=[],n=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(s){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):l.attributes.position;o.push(u)}if(a){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):l.attributes.normal;r.push(u)}if(i){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):l.attributes.color;n.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n)]).then(function(c){const h=c[0],d=c[1],u=c[2];return s&&(l.morphAttributes.position=h),a&&(l.morphAttributes.normal=d),i&&(l.morphAttributes.color=u),l.morphTargetsRelative=!0,l})}function Cn(l,e){if(l.updateMorphTargets(),e.weights!==void 0)for(let t=0,s=e.weights.length;t<s;t++)l.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(l.morphTargetInfluences.length===t.length){l.morphTargetDictionary={};for(let s=0,a=t.length;s<a;s++)l.morphTargetDictionary[t[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pn(l){let e;const t=l.extensions&&l.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ds(t.attributes):e=l.indices+":"+Ds(l.attributes)+":"+l.mode,l.targets!==void 0)for(let s=0,a=l.targets.length;s<a;s++)e+=":"+Ds(l.targets[s]);return e}function Ds(l){let e="";const t=Object.keys(l).sort();for(let s=0,a=t.length;s<a;s++)e+=t[s]+":"+l[t[s]]+";";return e}function Xs(l){switch(l){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _n(l){return l.search(/\.jpe?g($|\?)/i)>0||l.search(/^data\:image\/jpeg/)===0?"image/jpeg":l.search(/\.webp($|\?)/i)>0||l.search(/^data\:image\/webp/)===0?"image/webp":l.search(/\.ktx2($|\?)/i)>0||l.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Rn=new Ie;class En{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jr,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,a=-1,i=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(r)===!0;const n=r.match(/Version\/(\d+)/);a=s&&n?parseInt(n[1],10):-1,i=r.indexOf("Firefox")>-1,o=i?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&a<17||i&&o<98?this.textureLoader=new to(this.options.manager):this.textureLoader=new so(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ya(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const s=this,a=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){const r={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:s,userData:{}};return rt(i,r,a),Ve(r,a),Promise.all(s._invokeAll(function(n){return n.afterRoot&&n.afterRoot(r)})).then(function(){for(const n of r.scenes)n.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],s=this.json.meshes||[];for(let a=0,i=t.length;a<i;a++){const o=t[a].joints;for(let r=0,n=o.length;r<n;r++)e[o[r]].isBone=!0}for(let a=0,i=e.length;a<i;a++){const o=e[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,s){if(e.refs[t]<=1)return s;const a=s.clone(),i=(o,r)=>{const n=this.associations.get(o);n!=null&&this.associations.set(r,n);for(const[c,h]of o.children.entries())i(h,r.children[c])};return i(s,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let s=0;s<t.length;s++){const a=e(t[s]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const s=[];for(let a=0;a<t.length;a++){const i=e(t[a]);i&&s.push(i)}return s}getDependency(e,t){const s=e+":"+t;let a=this.cache.get(s);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(i){return i.loadNode&&i.loadNode(t)});break;case"mesh":a=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(s,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const s=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(i,o){return s.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],s=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(i,o){s.load(Xt.resolveURL(t.uri,a.path),i,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(s){const a=t.byteLength||0,i=t.byteOffset||0;return s.slice(i,i+a)})}loadAccessor(e){const t=this,s=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const o=zs[a.type],r=Tt[a.componentType],n=a.normalized===!0,c=new r(a.count*o);return Promise.resolve(new re(c,o,n))}const i=[];return a.bufferView!==void 0?i.push(this.getDependency("bufferView",a.bufferView)):i.push(null),a.sparse!==void 0&&(i.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(i).then(function(o){const r=o[0],n=zs[a.type],c=Tt[a.componentType],h=c.BYTES_PER_ELEMENT,d=h*n,u=a.byteOffset||0,p=a.bufferView!==void 0?s.bufferViews[a.bufferView].byteStride:void 0,y=a.normalized===!0;let w,v;if(p&&p!==d){const M=Math.floor(u/p),T="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+M+":"+a.count;let f=t.cache.get(T);f||(w=new c(r,M*p,a.count*p/h),f=new ao(w,p/h),t.cache.add(T,f)),v=new wo(f,n,u%p/h,y)}else r===null?w=new c(a.count*n):w=new c(r,u,a.count*n),v=new re(w,n,y);if(a.sparse!==void 0){const M=zs.SCALAR,T=Tt[a.sparse.indices.componentType],f=a.sparse.indices.byteOffset||0,m=a.sparse.values.byteOffset||0,A=new T(o[1],f,a.sparse.count*M),b=new c(o[2],m,a.sparse.count*n);r!==null&&(v=new re(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let C=0,g=A.length;C<g;C++){const E=A[C];if(v.setX(E,b[C*n]),n>=2&&v.setY(E,b[C*n+1]),n>=3&&v.setZ(E,b[C*n+2]),n>=4&&v.setW(E,b[C*n+3]),n>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=y}return v})}loadTexture(e){const t=this.json,s=this.options,i=t.textures[e].source,o=t.images[i];let r=this.textureLoader;if(o.uri){const n=s.manager.getHandler(o.uri);n!==null&&(r=n)}return this.loadTextureImage(e,i,r)}loadTextureImage(e,t,s){const a=this,i=this.json,o=i.textures[e],r=i.images[t],n=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[n])return this.textureCache[n];const c=this.loadImageSource(t,s).then(function(h){h.flipY=!1,h.name=o.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const u=(i.samplers||{})[o.sampler]||{};return h.magFilter=Ra[u.magFilter]||Se,h.minFilter=Ra[u.minFilter]||Qa,h.wrapS=Ea[u.wrapS]||Ns,h.wrapT=Ea[u.wrapT]||Ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Za&&h.minFilter!==Se,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[n]=c,c}loadImageSource(e,t){const s=this,a=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=a.images[e],r=self.URL||self.webkitURL;let n=o.uri||"",c=!1;if(o.bufferView!==void 0)n=s.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return n=r.createObjectURL(u),n});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(n).then(function(d){return new Promise(function(u,p){let y=u;t.isImageBitmapLoader===!0&&(y=function(w){const v=new la(w);v.needsUpdate=!0,u(v)}),t.load(Xt.resolveURL(d,i.path),y,void 0,p)})}).then(function(d){return c===!0&&r.revokeObjectURL(n),Ve(d,o),d.userData.mimeType=o.mimeType||_n(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",n),d});return this.sourceCache[e]=h,h}assignTexture(e,t,s,a){const i=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){const r=s.extensions!==void 0?s.extensions[Z.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const n=i.associations.get(o);o=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),i.associations.set(o,n)}}return a!==void 0&&(o.colorSpace=a),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let s=e.material;const a=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+s.uuid;let n=this.cache.get(r);n||(n=new co,Ps.prototype.copy.call(n,s),n.color.copy(s.color),n.map=s.map,n.sizeAttenuation=!1,this.cache.add(r,n)),s=n}else if(e.isLine){const r="LineBasicMaterial:"+s.uuid;let n=this.cache.get(r);n||(n=new ho,Ps.prototype.copy.call(n,s),n.color.copy(s.color),n.map=s.map,this.cache.add(r,n)),s=n}if(a||i||o){let r="ClonedMaterial:"+s.uuid+":";a&&(r+="derivative-tangents:"),i&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let n=this.cache.get(r);n||(n=s.clone(),i&&(n.vertexColors=!0),o&&(n.flatShading=!0),a&&(n.normalScale&&(n.normalScale.y*=-1),n.clearcoatNormalScale&&(n.clearcoatNormalScale.y*=-1)),this.cache.add(r,n),this.associations.set(n,this.associations.get(s))),s=n}e.material=s}getMaterialType(){return Y}loadMaterial(e){const t=this,s=this.json,a=this.extensions,i=s.materials[e];let o;const r={},n=i.extensions||{},c=[];if(n[Z.KHR_MATERIALS_UNLIT]){const d=a[Z.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(r,i,t))}else{const d=i.pbrMetallicRoughness||{};if(r.color=new S(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],Qe),r.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",d.baseColorTexture,_t)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}i.doubleSided===!0&&(r.side=J);const h=i.alphaMode||Ls.OPAQUE;if(h===Ls.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Ls.MASK&&(r.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(r,"normalMap",i.normalTexture)),r.normalScale=new Q(1,1),i.normalTexture.scale!==void 0)){const d=i.normalTexture.scale;r.normalScale.set(d,d)}if(i.occlusionTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(r,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&o!==ht){const d=i.emissiveFactor;r.emissive=new S().setRGB(d[0],d[1],d[2],Qe)}return i.emissiveTexture!==void 0&&o!==ht&&c.push(t.assignTexture(r,"emissiveMap",i.emissiveTexture,_t)),Promise.all(c).then(function(){const d=new o(r);return i.name&&(d.name=i.name),Ve(d,i),t.associations.set(d,{materials:e}),i.extensions&&rt(a,d,i),d})}createUniqueName(e){const t=uo.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,s=this.extensions,a=this.primitiveCache;function i(r){return s[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(n){return Fa(n,r,t)})}const o=[];for(let r=0,n=e.length;r<n;r++){const c=e[r],h=Pn(c),d=a[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?u=i(c):u=Fa(new Ge,c,t),a[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,s=this.json,a=this.extensions,i=s.meshes[e],o=i.primitives,r=[];for(let n=0,c=o.length;n<c;n++){const h=o[n].material===void 0?An(this.cache):this.getDependency("material",o[n].material);r.push(h)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(n){const c=n.slice(0,n.length-1),h=n[n.length-1],d=[];for(let p=0,y=h.length;p<y;p++){const w=h[p],v=o[p];let M;const T=c[p];if(v.mode===Ae.TRIANGLES||v.mode===Ae.TRIANGLE_STRIP||v.mode===Ae.TRIANGLE_FAN||v.mode===void 0)M=i.isSkinnedMesh===!0?new fo(w,T):new $(w,T),M.isSkinnedMesh===!0&&M.normalizeSkinWeights(),v.mode===Ae.TRIANGLE_STRIP?M.geometry=Pa(M.geometry,Ka):v.mode===Ae.TRIANGLE_FAN&&(M.geometry=Pa(M.geometry,Hs));else if(v.mode===Ae.LINES)M=new Xa(w,T);else if(v.mode===Ae.LINE_STRIP)M=new po(w,T);else if(v.mode===Ae.LINE_LOOP)M=new mo(w,T);else if(v.mode===Ae.POINTS)M=new As(w,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(M.geometry.morphAttributes).length>0&&Cn(M,i),M.name=t.createUniqueName(i.name||"mesh_"+e),Ve(M,i),v.extensions&&rt(a,M,v),t.assignFinalMaterial(M),d.push(M)}for(let p=0,y=d.length;p<y;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return i.extensions&&rt(a,d[0],i),d[0];const u=new j;i.extensions&&rt(a,u,i),t.associations.set(u,{meshes:e});for(let p=0,y=d.length;p<y;p++)u.add(d[p]);return u})}loadCamera(e){let t;const s=this.json.cameras[e],a=s[s.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?t=new Lt(O.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):s.type==="orthographic"&&(t=new Va(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),s.name&&(t.name=this.createUniqueName(s.name)),Ve(t,s),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],s=[];for(let a=0,i=t.joints.length;a<i;a++)s.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",t.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(a){const i=a.pop(),o=a,r=[],n=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){r.push(d);const u=new Ie;i!==null&&u.fromArray(i.array,c*16),n.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new go(r,n)})}loadAnimation(e){const t=this.json,s=this,a=t.animations[e],i=a.name?a.name:"animation_"+e,o=[],r=[],n=[],c=[],h=[];for(let d=0,u=a.channels.length;d<u;d++){const p=a.channels[d],y=a.samplers[p.sampler],w=p.target,v=w.node,M=a.parameters!==void 0?a.parameters[y.input]:y.input,T=a.parameters!==void 0?a.parameters[y.output]:y.output;w.node!==void 0&&(o.push(this.getDependency("node",v)),r.push(this.getDependency("accessor",M)),n.push(this.getDependency("accessor",T)),c.push(y),h.push(w))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(n),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],p=d[1],y=d[2],w=d[3],v=d[4],M=[];for(let T=0,f=u.length;T<f;T++){const m=u[T],A=p[T],b=y[T],C=w[T],g=v[T];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();const E=s._createAnimationTracks(m,A,b,C,g);if(E)for(let k=0;k<E.length;k++)M.push(E[k])}return new bo(i,void 0,M)})}createNodeMesh(e){const t=this.json,s=this,a=t.nodes[e];return a.mesh===void 0?null:s.getDependency("mesh",a.mesh).then(function(i){const o=s._getNodeRef(s.meshCache,a.mesh,i);return a.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let n=0,c=a.weights.length;n<c;n++)r.morphTargetInfluences[n]=a.weights[n]}),o})}loadNode(e){const t=this.json,s=this,a=t.nodes[e],i=s._loadNodeShallow(e),o=[],r=a.children||[];for(let c=0,h=r.length;c<h;c++)o.push(s.getDependency("node",r[c]));const n=a.skin===void 0?Promise.resolve(null):s.getDependency("skin",a.skin);return Promise.all([i,Promise.all(o),n]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Rn)});for(let p=0,y=d.length;p<y;p++)h.add(d[p]);return h})}_loadNodeShallow(e){const t=this.json,s=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const i=t.nodes[e],o=i.name?a.createUniqueName(i.name):"",r=[],n=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return n&&r.push(n),i.camera!==void 0&&r.push(a.getDependency("camera",i.camera).then(function(c){return a._getNodeRef(a.cameraCache,i.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let h;if(i.isBone===!0?h=new yo:c.length>1?h=new j:c.length===1?h=c[0]:h=new ja,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(i.name&&(h.userData.name=i.name,h.name=o),Ve(h,i),i.extensions&&rt(s,h,i),i.matrix!==void 0){const d=new Ie;d.fromArray(i.matrix),h.applyMatrix4(d)}else i.translation!==void 0&&h.position.fromArray(i.translation),i.rotation!==void 0&&h.quaternion.fromArray(i.rotation),i.scale!==void 0&&h.scale.fromArray(i.scale);return a.associations.has(h)||a.associations.set(h,{}),a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,s=this.json.scenes[e],a=this,i=new j;s.name&&(i.name=a.createUniqueName(s.name)),Ve(i,s),s.extensions&&rt(t,i,s);const o=s.nodes||[],r=[];for(let n=0,c=o.length;n<c;n++)r.push(a.getDependency("node",o[n]));return Promise.all(r).then(function(n){for(let h=0,d=n.length;h<d;h++)i.add(n[h]);const c=h=>{const d=new Map;for(const[u,p]of a.associations)(u instanceof Ps||u instanceof la)&&d.set(u,p);return h.traverse(u=>{const p=a.associations.get(u);p!=null&&d.set(u,p)}),d};return a.associations=c(i),i})}_createAnimationTracks(e,t,s,a,i){const o=[],r=e.name?e.name:e.uuid,n=[];Ze[i.path]===Ze.weights?e.traverse(function(u){u.morphTargetInfluences&&n.push(u.name?u.name:u.uuid)}):n.push(r);let c;switch(Ze[i.path]){case Ze.weights:c=ha;break;case Ze.rotation:c=da;break;case Ze.position:case Ze.scale:c=ca;break;default:switch(s.itemSize){case 1:c=ha;break;case 2:case 3:default:c=ca;break}break}const h=a.interpolation!==void 0?Sn[a.interpolation]:Ja,d=this._getArrayFromAccessor(s);for(let u=0,p=n.length;u<p;u++){const y=new c(n[u]+"."+Ze[i.path],t.array,d,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const s=Xs(t.constructor),a=new Float32Array(t.length);for(let i=0,o=t.length;i<o;i++)a[i]=t[i]*s;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(s){const a=this instanceof da?kn:yi;return new a(this.times,this.values,this.getValueSize()/3,s)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Fn(l,e,t){const s=e.attributes,a=new te;if(s.POSITION!==void 0){const r=t.json.accessors[s.POSITION],n=r.min,c=r.max;if(n!==void 0&&c!==void 0){if(a.set(new z(n[0],n[1],n[2]),new z(c[0],c[1],c[2])),r.normalized){const h=Xs(Tt[r.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const i=e.targets;if(i!==void 0){const r=new z,n=new z;for(let c=0,h=i.length;c<h;c++){const d=i[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],p=u.min,y=u.max;if(p!==void 0&&y!==void 0){if(n.setX(Math.max(Math.abs(p[0]),Math.abs(y[0]))),n.setY(Math.max(Math.abs(p[1]),Math.abs(y[1]))),n.setZ(Math.max(Math.abs(p[2]),Math.abs(y[2]))),u.normalized){const w=Xs(Tt[u.componentType]);n.multiplyScalar(w)}r.max(n)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(r)}l.boundingBox=a;const o=new Mo;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,l.boundingSphere=o}function Fa(l,e,t){const s=e.attributes,a=[];function i(o,r){return t.getDependency("accessor",o).then(function(n){l.setAttribute(r,n)})}for(const o in s){const r=qs[o]||o.toLowerCase();r in l.attributes||a.push(i(s[o],r))}if(e.indices!==void 0&&!l.index){const o=t.getDependency("accessor",e.indices).then(function(r){l.setIndex(r)});a.push(o)}return ua.workingColorSpace!==Qe&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ua.workingColorSpace}" not supported.`),Ve(l,e),Fn(l,e,t),Promise.all(a).then(function(){return e.targets!==void 0?Tn(l,e.targets,t):l})}var Ks=(function(){var l="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?e:l,i,o=WebAssembly.instantiate(r(a),{}).then(function(M){i=M.instance,i.exports.__wasm_call_ctors()});function r(M){for(var T=new Uint8Array(M.length),f=0;f<M.length;++f){var m=M.charCodeAt(f);T[f]=m>96?m-97:m>64?m-39:m+4}for(var A=0,f=0;f<M.length;++f)T[A++]=T[f]<60?s[T[f]]:(T[f]-60)*64+T[++f];return T.buffer.slice(0,A)}function n(M,T,f,m,A,b){var C=i.exports.sbrk,g=f+3&-4,E=C(g*m),k=C(A.length),P=new Uint8Array(i.exports.memory.buffer);P.set(A,k);var L=M(E,f,m,k,A.length);if(L==0&&b&&b(E,g,m),T.set(P.subarray(E,E+f*m)),C(E-C(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(M){var T={object:new Worker(M),pending:0,requests:{}};return T.object.onmessage=function(f){var m=f.data;T.pending-=m.count,T.requests[m.id][m.action](m.value),delete T.requests[m.id]},T}function y(M){for(var T="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r(a))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+n.toString()+v.toString(),f=new Blob([T],{type:"text/javascript"}),m=URL.createObjectURL(f),A=0;A<M;++A)d[A]=p(m);URL.revokeObjectURL(m)}function w(M,T,f,m,A){for(var b=d[0],C=1;C<d.length;++C)d[C].pending<b.pending&&(b=d[C]);return new Promise(function(g,E){var k=new Uint8Array(f),P=u++;b.pending+=M,b.requests[P]={resolve:g,reject:E},b.object.postMessage({id:P,count:M,size:T,source:k,mode:m,filter:A},[k.buffer])})}function v(M){o.then(function(){var T=M.data;try{var f=new Uint8Array(T.count*T.size);n(i.exports[T.mode],f,T.count,T.size,T.source,i.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:f},[f.buffer])}catch(m){self.postMessage({id:T.id,count:T.count,action:"reject",value:m})}})}return{ready:o,supported:!0,useWorkers:function(M){y(M)},decodeVertexBuffer:function(M,T,f,m,A){n(i.exports.meshopt_decodeVertexBuffer,M,T,f,m,i.exports[c[A]])},decodeIndexBuffer:function(M,T,f,m){n(i.exports.meshopt_decodeIndexBuffer,M,T,f,m)},decodeIndexSequence:function(M,T,f,m){n(i.exports.meshopt_decodeIndexSequence,M,T,f,m)},decodeGltfBuffer:function(M,T,f,m,A,b){n(i.exports[h[A]],M,T,f,m,i.exports[c[b]])},decodeGltfBufferAsync:function(M,T,f,m,A){return d.length>0?w(M,T,f,h[m],c[A]):o.then(function(){var b=new Uint8Array(M*T);return n(i.exports[h[m]],b,M,T,f,i.exports[c[A]]),b})}}})();const zn="https://cdn.jsdelivr.net/gh/dollazivan-kevin/su7-galaxy@main/models/",vi="su7-galaxy-glb-v1",St=new Map,ws={su7:"./models/sm_car.glb",ultra:"./models/su7_ultra.glb",yu7:"./models/yu7_car.glb",skynomad:"./models/skynomad_car.glb",visiongt:"./models/vision_gt_car.glb"};function Bs(l,e=15e3,t=null,s=null){const a=typeof AbortController<"u"?new AbortController:null,i=a?setTimeout(()=>a.abort(),e):null,o=()=>a==null?void 0:a.abort();return t&&(t.aborted?a==null||a.abort():t.addEventListener("abort",o,{once:!0})),fetch(l,{mode:"cors",credentials:"same-origin",signal:a==null?void 0:a.signal}).then(async r=>{var h;if(!r.ok)throw new Error(`HTTP ${r.status} loading ${l}`);const n=Number(r.headers.get("content-length"))||0;let c;if(s&&n>0&&((h=r.body)!=null&&h.getReader)){const d=r.body.getReader(),u=[];let p=0;for(;;){const{done:v,value:M}=await d.read();if(v)break;u.push(M),p+=M.byteLength,s(Math.min(.99,p/n))}const y=new Uint8Array(p);let w=0;for(const v of u)y.set(v,w),w+=v.byteLength;c=y.buffer}else c=await r.arrayBuffer();if(!c||c.byteLength<1024)throw new Error(`Empty GLB response (${l})`);return s==null||s(1),c}).finally(()=>{i&&clearTimeout(i),t&&t.removeEventListener("abort",o)})}async function Ln(l){if(typeof caches>"u")return null;try{const t=await(await caches.open(vi)).match(l);if(!t)return null;const s=await t.arrayBuffer();return s&&s.byteLength>1024?s:null}catch{return null}}async function za(l,e){if(!(typeof caches>"u"))try{const t=await caches.open(vi),s=e.slice(0);await t.put(l,new Response(s,{headers:{"Content-Type":"model/gltf-binary","Cache-Control":"public, max-age=31536000"}}))}catch{}}function Dn(l){return new Promise(e=>setTimeout(e,l))}const Ys=new Set;function Bn(l){return Ys.add(l),()=>Ys.delete(l)}function Is(l,e){for(const t of Ys)try{t(l,e)}catch{}}async function wi(l){const e=l.split("/").pop(),t=e?`./models/${e}`:l,s=await Ln(t);if(s)return Is(l,1),s;if(!(typeof location<"u"&&location.hostname==="dollazivan-kevin.github.io"&&(typeof navigator>"u"||navigator.onLine!==!1)&&!!e)){let h;for(let d=0;d<2;d++){d>0&&await Dn(300);try{const u=await Bs(l,15e3,null,p=>Is(l,p));return za(t,u),u}catch(u){h=u}}throw h}const i=zn+e,o=typeof AbortController<"u"?new AbortController:null,r=typeof AbortController<"u"?new AbortController:null;let n=0;const c=h=>{h>n&&(n=h,Is(l,h))};return new Promise((h,d)=>{let u=!1,p=!1,y=0,w=null,v=null;const M=(m,A)=>{u||(u=!0,v&&clearTimeout(v),A==="primary"?r==null||r.abort():o==null||o.abort(),c(1),za(t,m),h(m))},T=(m,A)=>{if(!u){if(w=m,y++,console.warn(`GLB ${A} failed:`,(m==null?void 0:m.message)||m),A==="primary"&&!p){v&&clearTimeout(v),f();return}y>=2&&(u=!0,d(w))}},f=()=>{u||p||(p=!0,Bs(i,18e3,r==null?void 0:r.signal,c).then(m=>M(m,"mirror")).catch(m=>T(m,"mirror")))};Bs(l,14e3,o==null?void 0:o.signal,c).then(m=>M(m,"primary")).catch(m=>T(m,"primary")),v=setTimeout(f,1800)})}function In(l){const e=ws[l]||ws.su7;if(!St.has(e)){Ks.ready.catch(()=>{});const t=wi(e).catch(s=>{throw St.delete(e),s});St.set(e,t)}return St.get(e)}async function ts(l){const e=St.get(l)||wi(l);St.delete(l);const[t]=await Promise.all([e,Ks.ready]),s=new Zr;return s.setMeshoptDecoder(Ks),await new Promise((a,i)=>{s.parse(t,"./models/",a,i)})}const tt=-1.78,ss=10.2;function as(){return new ae({uniforms:{uWorldClipX:{value:-999}},vertexShader:`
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
    `,colorWrite:!1,depthWrite:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:3.5,polygonOffsetUnits:3.5,side:et})}function Gn(l=79292026){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function On(l,e){const t=l.index.array,s=l.attributes.position.count,a=new Set;for(let p=0;p<t.length;p+=3)for(let y=0;y<3;y++){const w=t[p+y],v=t[p+(y+1)%3];!e.has(w)||!e.has(v)||a.delete(v*s+w)||a.add(w*s+v)}const i=new Set,o=new Set;for(const p of a){const y=Math.floor(p/s),w=p%s;(e.get(y)>e.get(w)?i:o).add(y).add(w)}if(i.size<2||o.size<2)return;const r=(p,y)=>e.get(p)-e.get(y),n=[...i].sort(r),c=[...o].sort(r),h=new t.constructor(t.length+3*(i.size+o.size-2));h.set(t);let d=0,u=0;for(let p=t.length;p<h.length;p+=3){const y=e.get(n[d+1])??1/0,w=e.get(c[u+1])??1/0;h[p]=n[d],h[p+2]=c[u],h[p+1]=y<w?n[++d]:c[++u]}l.setIndex(new re(h,1))}function Hn(l){const e=l.geometry,{position:t,normal:s}=e.attributes,a=l.matrixWorld.clone().invert(),i=new Oe().setFromMatrix4(l.matrixWorld).transpose(),o=new z,r=new z,n=new z,c=new Map,h=new re(new Float32Array(t.count*3),3),d=new re(new Float32Array(t.count*3),3);for(let u=0;u<t.count;u++){o.fromBufferAttribute(t,u),r.fromBufferAttribute(s,u),h.setXYZ(u,o.x,o.y,o.z),d.setXYZ(u,r.x,r.y,r.z),o.applyMatrix4(l.matrixWorld);const{y:p,z:y}=o;if(o.x>.18&&o.x<.34&&p>.901&&(o.x<.27||Math.abs(y)>.31)&&c.set(u,y),o.x<0||o.x>.79||p<.8||Math.abs(y)>.9)continue;if(o.x>.5&&Math.abs(y)<.42){const f=(1-Math.pow(Math.abs(y)/.42,2.6))**2;o.x-=.045*f*O.smoothstep(o.x,.5,.72)}const w=o.x,v=O.smoothstep(w,0,.15)*(1-O.smoothstep(Math.abs(y),.46,.9)),M=1.0373-w*(.112+.176*w),T=.048+.026*w;o.y=O.lerp(p,M-T*y*y,v),o.applyMatrix4(a),h.setXYZ(u,o.x,o.y,o.z),n.set(.112+.352*w+.026*y*y,1,2*T*y).applyMatrix3(i).normalize(),r.lerp(n,v).normalize(),d.setXYZ(u,r.x,r.y,r.z)}e.index&&On(e,c),e.setAttribute("position",h),e.setAttribute("normal",d),e.computeBoundingBox(),e.computeBoundingSphere()}function Nn(l){const e=l.geometry,{position:t,normal:s}=e.attributes,a=new re(new Float32Array(s.count*3),3),i=new Oe().getNormalMatrix(l.matrixWorld),o=new Oe().setFromMatrix4(l.matrixWorld).transpose(),r=new z,n=new z,c=new z,{smoothstep:h,clamp:d}=O;for(let u=0;u<s.count;++u){n.fromBufferAttribute(s,u),r.fromBufferAttribute(t,u).applyMatrix4(l.matrixWorld);const{x:p,y,z:w}=r;if(p>1.35&&p<2.09&&Math.abs(w)>1.64&&y>-1.25&&y<.15){const v=y>.04?1.824-.88*y:1.89-.086*Math.exp(4.3*y),M=1-h(y,-.7,-.38),T=p<v?.3+.2*M:.22-.11*M,f=(1-h(Math.abs(p-v),.035,T))*h(y,-1.25,-1.08)*(1-h(y,.066,.15));if(n.applyMatrix3(i).normalize(),f&&n.z*Math.sign(w)>.72){const m=.41*h(y,-.255,-.008)+.085*d((y+.39)/.18,-1,1);c.set(-.01-.08*M,m,Math.sign(w)*Math.sqrt(1-m*m)),n.lerp(c,f).normalize()}n.applyMatrix3(o).normalize()}a.setXYZ(u,n.x,n.y,n.z)}e.setAttribute("normal",a)}function Wn(l,e){const t=l.attributes.position;if(!t)return 0;const s=l.index,a=new z,i=new z,o=new z,r=new z,n=new z,c=new z;let h=0;if(s)for(let d=0;d<s.count;d+=3)a.fromBufferAttribute(t,s.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,s.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,s.getX(d+2)).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;else for(let d=0;d<t.count;d+=3)a.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;return h}function xi(l){const e=[];let t=l;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function Un(l,e){var o;const s=xi(l).toLowerCase(),a=(((o=l.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new z);return s.includes("dingbuleida")||s.includes("lidar")?"lidar_hidden":s.includes("interior")?"interior":s.includes("lightglass")&&!a.includes("car_ight")&&i.x>.5?"light_lens_front":a.includes("car_ight")&&i.x>.5?"headlight":(s.includes("light002")||s.includes("light.002"))&&i.x>.5?"headlight_bezel":s.includes("light")&&i.x>.5?"headlight_chrome":s.includes("lightglass")&&i.x<-.5?"light_lens_rear":(s.includes("light003")||s.includes("light.003")||a.includes("car_ight"))&&i.x<-.5?"taillight":s.includes("shache")?"brake":s.includes("wheel")?i.x>0?"wheel_front":"wheel_rear":s.includes("glass")||a.includes("window")?"glass":s.includes("logo")?"logo":s.includes("chepai")?"plate":s.includes("houshijin")?"mirror":a.includes("car_body")||s.includes("body001")||s.includes("body.001")||/\bbody\b/.test(s)?a.includes("smoothblack")?"trim_black":"body_paint":"trim_black"}class Vn{constructor(){this.loaded=!1,this.loading=!1,this.rootGroup=new j,this.occluderGroup=new j,this.occluderGroup.renderOrder=0,this.solidGroup=new j,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.caliperMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.wheelHubs={frontX:3.03,rearX:-2.91,y:-.35,zOuter:1.77,radius:.72},this.targetPaintSpec=He({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=1,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await ts("./models/sm_car.glb")).scene;t.updateMatrixWorld(!0);const s=new te,a=new te;t.traverse(R=>{if(!R.isMesh)return;const _=xi(R).toLowerCase();_.includes("dingbuleida")||(s.expandByObject(R),_.includes("wheel")&&a.expandByObject(R))});const i=s.getSize(new z),o=s.getCenter(new z),r=ss/Math.max(.1,i.x),n=a.isEmpty()?s.min.y:a.min.y,c=new z(-o.x*r,tt-n*r,-o.z*r);(R=>{R.scale.setScalar(r),R.position.copy(c),R.updateMatrixWorld(!0)})(t);const d=as();this.occluderMat=d;const u=this.targetPaintSpec,p=new U({color:this.targetPaintColor.clone(),roughness:u.roughness,metalness:u.metalness,clearcoat:u.clearcoat,clearcoatRoughness:u.clearcoatRoughness,reflectivity:1,envMapIntensity:u.envMapIntensity,transparent:!0,opacity:1}),y=new U({color:new S("#06080d"),roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:J,transparent:!0,opacity:1}),w=new Y({color:new S("#0b0e14"),roughness:.72,metalness:.14,envMapIntensity:.75,side:J,transparent:!0,opacity:1}),v=new Y({color:new S("#252d38"),emissive:new S("#111a2c"),emissiveIntensity:.15,roughness:.56,metalness:.14,envMapIntensity:1.05,side:J,transparent:!1,opacity:1}),M=Jt({tint:"#050b16",baseOpacity:.46,edgeMultiplier:2.05,envMapIntensity:1.65}),T=new U({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.9,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:et});T.userData.baseOpacity=.14;const f=new U({color:new S("#22060c"),roughness:.06,metalness:.12,clearcoat:.95,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:et});f.userData.baseOpacity=.22;const m=new U({color:new S("#8896ac"),roughness:.2,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!0,opacity:1}),A=new U({color:new S("#080b12"),roughness:.24,metalness:.32,clearcoat:.45,clearcoatRoughness:.2,transparent:!0,opacity:1}),b=new Y({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.25,roughness:.14,metalness:.05,transparent:!0,opacity:1});b.userData.baseEmissiveIntensity=1.25;const C=new Y({color:new S("#ff1a2a"),emissive:new S("#ff1220"),emissiveIntensity:1.95,roughness:.16,metalness:.1,transparent:!0,opacity:1});C.userData.baseEmissiveIntensity=1.95;const g=new Y({color:new S("#c6cedb"),roughness:.18,metalness:.9,envMapIntensity:1.65,transparent:!0,opacity:1}),E=new Y({color:new S("#4d5666"),roughness:.26,metalness:.88,envMapIntensity:1.45,transparent:!0,opacity:1}),k=new U({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!0,opacity:1}),P=new Y({color:new S("#c8d2e0"),emissive:new S("#8092ad"),emissiveIntensity:.22,roughness:.28,metalness:.82,transparent:!0,opacity:1});this.paintMaterials.push(p),this.headlightMaterials.push(b),this.taillightMaterials.push(C),this.caliperMaterials.push(k),this.glassMaterials.push(M,T,f),this.solidFadeMaterials.push(p,y,w,v,M,T,f,m,A,b,C,g,E,k,P);const L=new te,B=new te;let G=!1,x=!1;if(t.traverse(R=>{if(!R.isMesh||!R.geometry)return;R.updateMatrixWorld(!0),R.geometry.attributes.normal||R.geometry.computeVertexNormals();const _=new te().setFromObject(R),I=Un(R,_);if(I==="lidar_hidden"){R.visible=!1;return}if(R.name==="body_smoothblack"&&Hn(R),R.name==="Object_37009"&&Nn(R),I==="body_paint"||I==="trim_black"||I==="headlight_bezel"||I==="glass"||I==="mirror"){const W=new $(R.geometry,d);W.applyMatrix4(R.matrixWorld),W.userData.su7Part=I,this.occluderGroup.add(W),this.raycastMeshes.push(W)}if(I==="body_paint"?R.material=p:I==="mirror"?R.material=y:I==="glass"?(R.material=M,R.renderOrder=2):I==="light_lens_front"?(R.material=T,R.renderOrder=2):I==="light_lens_rear"?(R.material=f,R.renderOrder=2):I==="headlight_chrome"?(R.material=m,R.renderOrder=1):I==="headlight_bezel"?(R.material=A,R.renderOrder=1):I==="headlight"?(R.material=b,R.renderOrder=1):I==="taillight"?(R.material=C,R.renderOrder=1):I==="brake"?(R.material=E,R.userData.spinWheel=!0):I==="wheel_front"||I==="wheel_rear"?(R.userData.spinWheel=!0,I==="wheel_front"?(L.union(_),G=!0):(B.union(_),x=!0),R.material&&R.material.map?(R.material.transparent=!0,R.material.opacity=1,R.material.color=new S("#cfd6e2"),R.material.roughness=.26,R.material.metalness=.68,R.material.envMapIntensity=1.5,this.solidFadeMaterials.push(R.material)):R.material=g):I==="logo"?R.material&&R.material.map?(R.material.transparent=!0,R.material.opacity=1,R.material.color=new S("#dfe6f0"),R.material.roughness=.24,R.material.metalness=.72,this.solidFadeMaterials.push(R.material)):R.material=P:I==="plate"?R.material&&(R.material.transparent=!0,R.material.opacity=1,this.solidFadeMaterials.push(R.material)):I==="interior"?(R.material=v,R.renderOrder=1):R.material=y,I==="interior"||I==="plate")return;const F=Wn(R.geometry,R.matrixWorld);F>1e-4&&this.sampleEntries.push({mesh:R,part:I,area:F,matrixWorld:R.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(R.matrixWorld)})}),G&&x){const R=L.getCenter(new z),_=B.getCenter(new z),I=L.getSize(new z);this.wheelHubs={frontX:R.x,rearX:_.x,y:R.y,zOuter:Math.max(Math.abs(L.max.z),Math.abs(L.min.z))-.14,radius:I.y*.5}}return this.addSolidBremboCalipers(k),this.addChassisSeals(w,d),this.carBounds=new te().setFromObject(t),this.solidGroup.add(t),this.loaded=!0,!0}addSolidBremboCalipers(e){const{frontX:t,rearX:s,y:a,zOuter:i,radius:o}=this.wheelHubs,r=new j,n=new Ws(o*.54,o*.105,10,20,Math.PI*.42);[-1,1].forEach(h=>{const d=new $(n,e);d.position.set(t,a,h*(i-.04)),d.rotation.z=Math.PI-Math.PI*.21,r.add(d)});const c=new Ws(o*.5,o*.068,8,16,Math.PI*.26);[-1,1].forEach(h=>{const d=new $(c,e);d.position.set(s,a,h*(i-.04)),d.rotation.z=-Math.PI*.13,r.add(d)}),this.solidGroup.add(r)}addChassisSeals(e,t){const s=new j,a=24,i=8,o=new Ge,r=[],n=[];for(let u=0;u<=a;u++){const y=(u/a*2-1)*1.48,w=y*y,v=1.62-.1*w,M=2.74-.17*w,T=.014-.036*w,f=-.058-.042*w;for(let m=0;m<=i;m++){const A=m/i,b=v+(M-v)*A,C=Math.sin(A*Math.PI)*.022,g=T+(f-T)*A-C;r.push(b,g,y)}}for(let u=0;u<a;u++)for(let p=0;p<i;p++){const y=u*(i+1)+p,w=y+1,v=y+(i+1),M=v+1;n.push(y,v,w,w,v,M)}o.setAttribute("position",new ct(r,3)),o.setIndex(n),o.computeVertexNormals();const c=new $(o,e);c.renderOrder=1,s.add(c);const h=new $a(2.75,.96,2.26),d=new $(h,e);if(d.position.set(2.65,-.66,0),d.renderOrder=1,s.add(d),t){const u=new $(o,t);this.occluderGroup.add(u);const p=new $(h,t);p.position.copy(d.position),this.occluderGroup.add(p)}this.solidGroup.add(s)}sampleParticles(e){const t=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e),i=new Float32Array(e);if(!this.loaded||this.sampleEntries.length===0)return null;const o=Gn(79292026+e),r={body:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],wheels:[],brakes:[]};for(const g of this.sampleEntries)g.part==="body_paint"||g.part==="logo"?r.body.push(g):g.part==="glass"||g.part==="light_lens_rear"||g.part==="light_lens_front"?r.glass.push(g):g.part==="headlight"?r.headlight.push(g):g.part==="headlight_chrome"?r.headlightChrome.push(g):g.part==="taillight"?r.taillight.push(g):g.part==="wheel_front"||g.part==="wheel_rear"?r.wheels.push(g):g.part==="brake"?r.brakes.push(g):r.trim.push(g);const n=[{key:"body",ratio:.48},{key:"trim",ratio:.095},{key:"glass",ratio:.085},{key:"headlight",ratio:.025},{key:"headlightChrome",ratio:.02},{key:"taillight",ratio:.055},{key:"wheels",ratio:.195},{key:"brakes",ratio:.025}],c=new z,h=new z;let d=0;const u=(g,E,k,P,L,B,G,x)=>{if(d>=e)return;const R=d*3;t[R]=g,t[R+1]=E,t[R+2]=k,s[R]=P,s[R+1]=L,s[R+2]=B,a[d]=G,i[d]=x,d++},p=(g,E,k)=>{if(g.length===0||E<=0)return;const P=g.reduce((L,B)=>L+B.area,0);if(!(P<=0))for(let L=0;L<g.length;L++){const B=g[L],G=L===g.length-1?Math.max(0,E-g.slice(0,L).reduce((R,_)=>R+Math.floor(_.area/P*E),0)):Math.floor(B.area/P*E);if(G<=0)continue;let x;try{x=new es(B.mesh).build()}catch{continue}for(let R=0;R<G;R++){x.sample(c,h),c.applyMatrix4(B.matrixWorld),h.applyMatrix3(B.normalMatrix).normalize();const{role:_,size:I}=k(c,h,B,o);u(c.x,c.y,c.z,h.x,h.y,h.z,_,I)}}},{frontX:y,rearX:w,y:v,zOuter:M,radius:T}=this.wheelHubs;for(const g of n){const E=Math.floor(e*g.ratio);g.key==="body"?p(r.body,E,(k,P,L,B)=>L.part==="logo"?{role:1,size:.78+B()*.22}:{role:0,size:.78+B()*.28}):g.key==="trim"?p(r.trim,E,(k,P,L,B)=>({role:2,size:.68+B()*.22})):g.key==="glass"?p(r.glass,E,(k,P,L,B)=>({role:3,size:.7+B()*.24})):g.key==="headlight"?p(r.headlight,E,(k,P,L,B)=>({role:4,size:.96+B()*.28})):g.key==="headlightChrome"?p(r.headlightChrome,E,(k,P,L,B)=>({role:6,size:.72+B()*.22})):g.key==="taillight"?p(r.taillight,E,(k,P,L,B)=>({role:5,size:1.12+B()*.34})):g.key==="wheels"?p(r.wheels,E,(k,P,L,B)=>{const G=L.part==="wheel_front"?y:w,x=Math.hypot(k.x-G,k.y-v),R=x<T*.8&&Math.abs(k.z)>M-.42;return Math.abs(x-T*.76)<.05&&Math.abs(k.z)>M-.25?{role:6,size:1.02+B()*.26}:R?{role:6,size:.9+B()*.26}:{role:2,size:.78+B()*.24}}):g.key==="brakes"&&p(r.brakes,E,(k,P,L,B)=>({role:6,size:.72+B()*.22}))}for(;d<e;){const g=o()<.68,E=o()<.5?1:-1,k=g?y:w,P=E*(M-.05),L=g?Math.PI+(o()-.5)*.96:(o()-.5)*.52,B=T*(g?.44+o()*.2:.44+o()*.13);u(k+Math.cos(L)*B,v+Math.sin(L)*B,P+(o()-.5)*.06,0,0,E,7,g?1.05+o()*.28:.9+o()*.24)}const f=new Uint32Array(e);for(let g=0;g<e;g++)f[g]=g;for(let g=e-1;g>0;g--){const E=Math.floor(o()*(g+1)),k=f[g];f[g]=f[E],f[E]=k}const m=new Float32Array(e*3),A=new Float32Array(e*3),b=new Float32Array(e),C=new Float32Array(e);for(let g=0;g<e;g++){const E=f[g],k=g*3,P=E*3;m[k]=t[P],m[k+1]=t[P+1],m[k+2]=t[P+2],A[k]=s[P],A[k+1]=s[P+1],A[k+2]=s[P+2],b[g]=a[E],C[g]=i[E]}return{positions:m,normals:A,roles:b,sizes:C}}setLampPulse(e=0,t=0){var s,a;for(const i of this.headlightMaterials){const o=((s=i.userData)==null?void 0:s.baseEmissiveIntensity)??1.25;i.emissiveIntensity=o*(1+e*1.65)}for(const i of this.taillightMaterials){const o=((a=i.userData)==null?void 0:a.baseEmissiveIntensity)??1.95;i.emissiveIntensity=o*(1+t*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=He(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(s=>It(s,this.targetPaintColor,this.targetPaintSpec,1))}}const qn=ss*1.022;function Xn(l=20251548){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function js(l){const e=[];let t=l;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function Kn(l,e){const t=l.attributes.position;if(!t)return 0;const s=l.index,a=new z,i=new z,o=new z,r=new z,n=new z,c=new z;let h=0;if(s)for(let d=0;d<s.count;d+=3)a.fromBufferAttribute(t,s.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,s.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,s.getX(d+2)).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;else for(let d=0;d<t.count;d+=3)a.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;return h}function Yn(l,e){var o;const s=js(l).toLowerCase(),a=(((o=l.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new z);return s.includes("carplate")||s.includes("empennage_img")?"plate_decal":s.includes("carinternal")||a.includes("seat_texture")||a.includes("sw_texture")||a.includes("dash_texture")||a.includes("door_r_texture")||a.includes("door_f_texture")||a.startsWith("console")||a==="phong21"||a==="trunk"?"interior":s.includes("logofont_golden")?"gold_logo":a==="caliper"||s.includes("carcaliper_1")?"caliper":a==="break_disk"||s.includes("brakedisc")?"brake":a==="tire"||s.includes("cartyre")?"wheel_tire":a==="color_rim"||s.includes("wheelhub")?"wheel_accent":a==="rim_1"||s.includes("wheelrim")?"wheel_rim":a==="d_glass"||s.includes("lightglass")?s.includes("front")||i.x>.4?"light_lens_front":"light_lens_rear":a==="details"||s.includes("light_bulb")?e.max.x>1.2&&e.min.x<-1.2?"light_mixed":i.x>=0?"headlight":"taillight":a.includes("light_chroam")||s.includes("chroming")?"headlight_chrome":a==="light_mate_black"||a==="plastic_light"||s.includes("lightplastic")?"headlight_bezel":s.includes("carspoilers")||s.includes("tailbracket")||s.includes("empennage")||s.includes("carairdam")||s.includes("carflankmesh")||a==="roof"||a==="sopiler_plastic"||a==="spoiler_metal"?"carbon_aero":a==="windows"||a==="roof_glass"||s.includes("carglass")?"glass":s.includes("rearviewmirror")?"mirror_glass":a==="chrome_logo"||a==="brilliant_silver"||a==="xiaomilambert261"||s.includes("carxiaomi")||s.includes("logofont")?"logo":a==="carpaint"?"body_paint":"trim_black"}class jn{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new j,this.rootGroup.visible=!1,this.occluderGroup=new j,this.occluderGroup.renderOrder=0,this.solidGroup=new j,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.mixedLightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=He({id:"lightning-yellow"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c816"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await ts("./models/su7_ultra.glb")).scene,s=new j;s.add(t),s.updateMatrixWorld(!0);const a=new te,i=new te;if(t.traverse(F=>{if(!F.isMesh)return;const W=js(F).toLowerCase();W.includes("lightglass_front")||W.includes("logofont_golden")?a.expandByObject(F):(W.includes("lightglass_back")||W.includes("carspoilers"))&&i.expandByObject(F)}),!a.isEmpty()&&!i.isEmpty()){const F=a.getCenter(new z),W=i.getCenter(new z),H=Math.atan2(F.z-W.z,F.x-W.x);s.rotation.y=H,s.updateMatrixWorld(!0)}const o=new te,r=new te;let n=null;t.traverse(F=>{var ee,fe;if(!F.isMesh)return;o.expandByObject(F);const W=js(F).toLowerCase(),H=(((ee=F.material)==null?void 0:ee.name)||"").toLowerCase();(H==="tire"||W.includes("cartyre"))&&r.expandByObject(F),!n&&H==="carpaint"&&((fe=F.material)!=null&&fe.map)&&(n=F.material.map)});const c=o.getSize(new z),h=o.getCenter(new z),d=qn/Math.max(1e-4,c.x),u=r.isEmpty()?o.min.y:r.min.y,p=new j;p.add(s),p.scale.setScalar(d),p.position.set(-h.x*d,tt-u*d,-h.z*d),p.updateMatrixWorld(!0);const y=as();this.occluderMat=y;const w=this.targetPaintSpec,v=new U({color:this.targetPaintColor.clone(),map:n||null,roughness:w.roughness,metalness:w.metalness,clearcoat:w.clearcoat,clearcoatRoughness:w.clearcoatRoughness,reflectivity:1,envMapIntensity:w.envMapIntensity,side:J,transparent:!1,opacity:1});n&&(v.onBeforeCompile=F=>{F.fragmentShader=F.fragmentShader.replace("#include <map_fragment>",`
          #ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D( map, vMapUv );
            // Yellow base pixels in CarPaint.webp have high (R+G)/2 - B; neutral silver stripes & black mask have ~0!
            float yellowMask = smoothstep(0.14, 0.34, (sampledDiffuseColor.r + sampledDiffuseColor.g) * 0.5 - sampledDiffuseColor.b);
            float darkMask = smoothstep(0.08, 0.22, max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)));
            vec3 decalCol = mix(vec3(0.05, 0.06, 0.08), vec3(0.66, 0.70, 0.76), darkMask);
            diffuseColor.rgb = mix(decalCol, diffuseColor.rgb, yellowMask);
          #endif
          `)},v.customProgramCacheKey=()=>"su7-ultra-stripe-paint-v1");const M=new U({color:new S("#0c0f16"),roughness:.16,metalness:.48,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),T=new U({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),f=new Y({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),m=new Y({color:new S("#28303e"),roughness:.18,metalness:.92,envMapIntensity:1.7,transparent:!1,opacity:1}),A=new U({color:new S("#f5c610"),emissive:new S("#7a5800"),emissiveIntensity:.08,roughness:.16,metalness:.42,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5,transparent:!1,opacity:1}),b=new U({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),C=new Y({color:new S("#5a6474"),roughness:.24,metalness:.9,envMapIntensity:1.5,transparent:!1,opacity:1}),g=new U({color:new S("#f7ca44"),emissive:new S("#b8840c"),emissiveIntensity:.28,roughness:.16,metalness:.94,clearcoat:.65,transparent:!1,opacity:1}),E=new Y({color:new S("#d2dce8"),emissive:new S("#6f829c"),emissiveIntensity:.18,roughness:.22,metalness:.88,transparent:!1,opacity:1}),k=new Y({color:new S("#8a98ab"),roughness:.08,metalness:.96,transparent:!1,opacity:1}),P=Jt({tint:"#050a14",baseOpacity:.42,edgeMultiplier:2.12,envMapIntensity:1.65}),L=new U({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:et});L.userData.baseOpacity=.14;const B=new U({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:et});B.userData.baseOpacity=.22;const G=new U({color:new S("#8d9bb0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!1,opacity:1}),x=new U({color:new S("#080b12"),roughness:.24,metalness:.34,clearcoat:.45,clearcoatRoughness:.2,transparent:!1,opacity:1}),R=new Y({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.28,roughness:.14,metalness:.06,transparent:!1,opacity:1});R.userData.baseEmissiveIntensity=1.28;const _=new Y({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.92,roughness:.16,metalness:.08,transparent:!1,opacity:1});_.userData.baseEmissiveIntensity=1.92,this.paintMaterials.push(v),this.headlightMaterials.push(R),this.taillightMaterials.push(_),this.glassMaterials.push(P,L,B),this.solidFadeMaterials.push(v,M,T,f,m,A,b,C,g,E,k,P,L,B,G,x,R,_);const I=new Set(this.solidFadeMaterials);return p.traverse(F=>{var fe;if(!F.isMesh||!F.geometry)return;F.updateMatrixWorld(!0),F.geometry.attributes.normal||F.geometry.computeVertexNormals();const W=new te().setFromObject(F),H=Yn(F,W);if(H==="body_paint"||H==="trim_black"||H==="carbon_aero"||H==="headlight_bezel"||H==="glass"){const q=new $(F.geometry,y);q.applyMatrix4(F.matrixWorld),q.userData.su7Part=H,this.occluderGroup.add(q),this.raycastMeshes.push(q)}if(H==="body_paint")F.material=v,F.renderOrder=1;else if(H==="carbon_aero")F.material=M,F.renderOrder=1;else if(H==="glass")F.material=P,F.renderOrder=2;else if(H==="light_lens_front")F.material=L,F.renderOrder=2;else if(H==="light_lens_rear")F.material=B,F.renderOrder=2;else if(H==="headlight_chrome")F.material=G,F.renderOrder=1;else if(H==="headlight_bezel")F.material=x,F.renderOrder=1;else if(H==="headlight")F.material=R,F.renderOrder=1;else if(H==="taillight")F.material=_,F.renderOrder=1;else if(H==="light_mixed"){const q=F.geometry;if(q!=null&&q.index&&((fe=q.attributes)!=null&&fe.position)){const ne=q.attributes.position,ke=q.index.array,Ot=new z,rs=[];for(let Ht=0;Ht<ke.length;Ht+=3){const na=ke[Ht],Di=ke[Ht+1],Bi=ke[Ht+2];Ot.fromBufferAttribute(ne,na).applyMatrix4(F.matrixWorld),!(Math.abs(Ot.x)<2.4)&&rs.push(na,Di,Bi)}const ns=q.clone();ns.setIndex(rs),F.geometry=ns}if(F.material){const ne=F.material.clone();ne.emissive=new S("#ffffff"),ne.emissiveIntensity=1.52,ne.userData.baseEmissiveIntensity=1.52,ne.roughness=.16,ne.metalness=.1,ne.transparent=!1,ne.opacity=1,F.material=ne,this.mixedLightMaterials.push(ne),I.add(ne),this.solidFadeMaterials.push(ne)}F.renderOrder=1}else if(H==="plate_decal"){if(F.material){const q=F.material.clone();q.emissive=new S("#000000"),q.emissiveIntensity=0,q.color=new S("#d4dbe6"),q.roughness=.34,q.metalness=.45,q.transparent=!1,q.opacity=1,F.material=q,I.add(q),this.solidFadeMaterials.push(q)}F.renderOrder=1}else if(H==="caliper")F.material=b,F.renderOrder=1;else if(H==="wheel_accent")F.material=A,F.userData.spinWheel=!0,F.renderOrder=1;else if(H==="wheel_rim")F.material=m,F.userData.spinWheel=!0,F.renderOrder=1;else if(H==="wheel_tire")F.material=f,F.userData.spinWheel=!0,F.renderOrder=1;else if(H==="brake")F.userData.spinWheel=!0,F.material&&F.material.map?(F.material.color=new S("#8e98a8"),F.material.roughness=.38,F.material.metalness=.72,F.material.transparent=!1,F.material.opacity=1,I.has(F.material)||(I.add(F.material),this.solidFadeMaterials.push(F.material))):F.material=C,F.renderOrder=1;else if(H==="gold_logo")F.material=g,F.renderOrder=1;else if(H==="logo")F.material=E,F.renderOrder=1;else if(H==="mirror_glass")F.material=k,F.renderOrder=1;else if(H==="interior"){if(F.material){const q=(F.material.name||"").toLowerCase();if(q.includes("yellow"))F.material.color=new S("#d6a818"),F.material.emissive=new S("#4a3704"),F.material.emissiveIntensity=.22,F.material.roughness=.58,F.material.metalness=.1,F.material.envMapIntensity=1.05;else if(F.material.map){const ne=q.includes("dash")||q.includes("console");F.material.color=new S("#c2ccd9"),F.material.emissive=new S("#c8ddf8"),F.material.emissiveMap=F.material.map,F.material.emissiveIntensity=ne?.26:.13,F.material.roughness=.62,F.material.metalness=.1,F.material.envMapIntensity=1}else F.material.color=new S("#485264"),F.material.emissive=new S("#1c2638"),F.material.emissiveIntensity=.22,F.material.roughness=.62,F.material.metalness=.14,F.material.envMapIntensity=1.05;F.material.transparent=!1,F.material.opacity=1,I.has(F.material)||(I.add(F.material),this.solidFadeMaterials.push(F.material))}F.renderOrder=1}else F.material=T,F.renderOrder=1;if(H==="interior"||H==="plate_decal")return;const ee=Kn(F.geometry,F.matrixWorld);ee>1e-4&&this.sampleEntries.push({mesh:F,part:H,area:ee,matrixWorld:F.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(F.matrixWorld)})}),this.carBounds=new te().setFromObject(p),this.solidGroup.add(p),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e),i=new Float32Array(e),o=Xn(20251549+e),r={body:[],carbonAero:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],lightMixed:[],wheelRim:[],wheelAccent:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"||f.part==="logo"||f.part==="gold_logo"?r.body.push(f):f.part==="carbon_aero"?r.carbonAero.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="headlight_chrome"?r.headlightChrome.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="light_mixed"?r.lightMixed.push(f):f.part==="wheel_accent"?r.wheelAccent.push(f):f.part==="wheel_rim"||f.part==="brake"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const n=[{key:"body",ratio:.42},{key:"carbonAero",ratio:.085},{key:"trim",ratio:.085},{key:"glass",ratio:.075},{key:"headlight",ratio:.02},{key:"headlightChrome",ratio:.022},{key:"taillight",ratio:.03},{key:"lightMixed",ratio:.048},{key:"wheelRim",ratio:.12},{key:"wheelAccent",ratio:.025},{key:"wheelTire",ratio:.05},{key:"calipers",ratio:.02}],c=new z,h=new z;let d=0;const u=(f,m,A,b,C,g,E,k)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=A,s[P]=b,s[P+1]=C,s[P+2]=g,a[d]=E,i[d]=k,d++},p=(f,m,A)=>{if(f.length===0||m<=0)return;const b=f.reduce((C,g)=>C+g.area,0);if(!(b<=0))for(let C=0;C<f.length;C++){const g=f[C],E=C===f.length-1?Math.max(0,m-f.slice(0,C).reduce((P,L)=>P+Math.floor(L.area/b*m),0)):Math.floor(g.area/b*m);if(E<=0)continue;let k;try{k=new es(g.mesh).build()}catch{continue}for(let P=0;P<E;P++){k.sample(c,h),c.applyMatrix4(g.matrixWorld),h.applyMatrix3(g.normalMatrix).normalize();const{role:L,size:B}=A(c,h,g,o);u(c.x,c.y,c.z,h.x,h.y,h.z,L,B)}}};for(const f of n){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(A,b,C,g)=>C.part==="gold_logo"?{role:7,size:.9+g()*.24}:C.part==="logo"?{role:1,size:.78+g()*.22}:{role:0,size:.78+g()*.28}):f.key==="carbonAero"?p(r.carbonAero,m,(A,b,C,g)=>({role:6,size:.8+g()*.24})):f.key==="trim"?p(r.trim,m,(A,b,C,g)=>({role:2,size:.68+g()*.22})):f.key==="glass"?p(r.glass,m,(A,b,C,g)=>({role:3,size:.7+g()*.24})):f.key==="headlight"?p(r.headlight,m,(A,b,C,g)=>({role:4,size:.96+g()*.28})):f.key==="headlightChrome"?p(r.headlightChrome,m,(A,b,C,g)=>({role:6,size:.72+g()*.22})):f.key==="taillight"?p(r.taillight,m,(A,b,C,g)=>({role:5,size:1.08+g()*.3})):f.key==="lightMixed"?p(r.lightMixed,m,(A,b,C,g)=>A.x>=0?{role:4,size:.96+g()*.26}:{role:5,size:1.08+g()*.3}):f.key==="wheelRim"?p(r.wheelRim,m,(A,b,C,g)=>({role:6,size:.88+g()*.24})):f.key==="wheelAccent"?p(r.wheelAccent,m,(A,b,C,g)=>({role:7,size:.86+g()*.22})):f.key==="wheelTire"?p(r.wheelTire,m,(A,b,C,g)=>({role:2,size:.78+g()*.24})):f.key==="calipers"&&p(r.calipers,m,(A,b,C,g)=>({role:7,size:.94+g()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,A,b)=>({role:0,size:.8+b()*.24}));const y=new Uint32Array(e);for(let f=0;f<e;f++)y[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),A=y[f];y[f]=y[m],y[m]=A}const w=new Float32Array(e*3),v=new Float32Array(e*3),M=new Float32Array(e),T=new Float32Array(e);for(let f=0;f<e;f++){const m=y[f],A=f*3,b=m*3;w[A]=t[b],w[A+1]=t[b+1],w[A+2]=t[b+2],v[A]=s[b],v[A+1]=s[b+1],v[A+2]=s[b+2],M[f]=a[m],T[f]=i[m]}return{positions:w,normals:v,roles:M,sizes:T}}setLampPulse(e=0,t=0){var a,i,o;for(const r of this.headlightMaterials){const n=((a=r.userData)==null?void 0:a.baseEmissiveIntensity)??1.28;r.emissiveIntensity=n*(1+e*1.65)}for(const r of this.taillightMaterials){const n=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??1.92;r.emissiveIntensity=n*(1+t*1.45)}const s=Math.max(e,t);for(const r of this.mixedLightMaterials){const n=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??1.52;r.emissiveIntensity=n*(1+s*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=He(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(s=>It(s,this.targetPaintColor,this.targetPaintSpec,1))}}function Qn(l=20250707){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Qs(l){const e=[];let t=l;for(;t;)t.name&&e.push(t.name),t=t.parent;return e.join(" / ")}function Zn(l,e){const t=l.attributes.position;if(!t)return 0;const s=l.index,a=new z,i=new z,o=new z,r=new z,n=new z,c=new z;let h=0;if(s)for(let d=0;d<s.count;d+=3)a.fromBufferAttribute(t,s.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,s.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,s.getX(d+2)).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;else for(let d=0;d<t.count;d+=3)a.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;return h}function Jn(l,e){var o;const s=Qs(l).toLowerCase(),a=(((o=l.material)==null?void 0:o.name)||"").toLowerCase(),i=e.getCenter(new z);return s.includes("carplate")||s.includes("plate_")?"plate":s.includes("carinternal")||a.startsWith("int_")||a.startsWith("int ")||a.includes("int_door")?"interior":a.includes("caliper_c2")||s.includes("caliper_main")&&!a.includes("c1")?"caliper":a==="disk"||s.includes("brakedisk")||s.includes("cardisk")?"brake":a.includes("tyre")||s.includes("cartyre")?"wheel_tire":a.includes("rim_")||a.includes("yu7rim")||s.includes("wheelrim")||s.includes("wheelhub")||s.includes("wheelairvent")?"wheel_rim":s.includes("carxiaomi")||s.includes("bonnetlogo")||s.includes("wheellogo")||a==="alum"?"logo":a.includes("light_glass")||s.includes("lightglass")?s.includes("front")||i.x>.4?"light_lens_front":"light_lens_rear":a==="car_l"||s.includes("light_bulb")||s.includes("backbulb")?e.max.x>1.2&&e.min.x<-1.2?"light_mixed":i.x>=0?"headlight":"taillight":a.includes("light_chrome")?"headlight_chrome":a.includes("light_plastic")?"headlight_bezel":a==="windows"||a==="d_glass"||s.includes("carglass")?"glass":a==="mirrors"?"mirror_glass":a==="carpaint"?"body_paint":"trim_black"}class $n{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new j,this.rootGroup.visible=!1,this.occluderGroup=new j,this.occluderGroup.renderOrder=0,this.solidGroup=new j,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.mixedLightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=He({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await ts("./models/yu7_car.glb")).scene,s=new j;s.add(t),s.updateMatrixWorld(!0);const a=new te,i=new te;if(t.traverse(x=>{if(!x.isMesh)return;const R=Qs(x).toLowerCase();R.includes("lightglass_front")||R.includes("bonnetlogo")?a.expandByObject(x):(R.includes("lightglass_back")||R.includes("backbulb"))&&i.expandByObject(x)}),!a.isEmpty()&&!i.isEmpty()){const x=a.getCenter(new z),R=i.getCenter(new z),_=x.x-R.x,I=x.z-R.z,F=Math.atan2(I,_);s.rotation.y=F,s.updateMatrixWorld(!0)}const o=new te,r=new te;t.traverse(x=>{var I;if(!x.isMesh)return;o.expandByObject(x);const R=Qs(x).toLowerCase();((((I=x.material)==null?void 0:I.name)||"").toLowerCase().includes("tyre")||R.includes("cartyre"))&&r.expandByObject(x)});const n=o.getSize(new z),c=o.getCenter(new z),h=ss/Math.max(1e-4,n.x),d=r.isEmpty()?o.min.y:r.min.y,u=new j;u.add(s),u.scale.setScalar(h),u.position.set(-c.x*h,tt-d*h,-c.z*h),u.updateMatrixWorld(!0);const p=as();this.occluderMat=p;const y=this.targetPaintSpec,w=new U({color:this.targetPaintColor.clone(),roughness:y.roughness,metalness:y.metalness,clearcoat:y.clearcoat,clearcoatRoughness:y.clearcoatRoughness,reflectivity:1,envMapIntensity:y.envMapIntensity,transparent:!1,opacity:1}),v=new U({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),M=new Y({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),T=new Y({color:new S("#c6cedb"),roughness:.18,metalness:.9,envMapIntensity:1.65,transparent:!1,opacity:1}),f=new Y({color:new S("#5a6474"),roughness:.24,metalness:.9,envMapIntensity:1.5,transparent:!1,opacity:1}),m=new U({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),A=new Y({color:new S("#d2dce8"),emissive:new S("#6f829c"),emissiveIntensity:.18,roughness:.24,metalness:.86,transparent:!1,opacity:1}),b=new Y({color:new S("#8a98ab"),roughness:.08,metalness:.96,transparent:!1,opacity:1}),C=Jt({tint:"#050a14",baseOpacity:.42,edgeMultiplier:2.12,envMapIntensity:1.65}),g=new U({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:et});g.userData.baseOpacity=.14;const E=new U({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.22,depthWrite:!1,side:et});E.userData.baseOpacity=.22;const k=new U({color:new S("#8d9bb0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,transparent:!1,opacity:1}),P=new U({color:new S("#080b12"),roughness:.24,metalness:.34,clearcoat:.45,clearcoatRoughness:.2,transparent:!1,opacity:1}),L=new Y({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.28,roughness:.14,metalness:.06,transparent:!1,opacity:1});L.userData.baseEmissiveIntensity=1.28;const B=new Y({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.92,roughness:.16,metalness:.08,transparent:!1,opacity:1});B.userData.baseEmissiveIntensity=1.92,this.paintMaterials.push(w),this.headlightMaterials.push(L),this.taillightMaterials.push(B),this.glassMaterials.push(C,g,E),this.solidFadeMaterials.push(w,v,M,T,f,m,A,b,C,g,E,k,P,L,B);const G=new Set(this.solidFadeMaterials);return u.traverse(x=>{var F;if(!x.isMesh||!x.geometry)return;x.updateMatrixWorld(!0),x.geometry.attributes.normal||x.geometry.computeVertexNormals();const R=new te().setFromObject(x),_=Jn(x,R);if(_==="body_paint"||_==="trim_black"||_==="headlight_bezel"||_==="glass"){const W=new $(x.geometry,p);W.applyMatrix4(x.matrixWorld),W.userData.su7Part=_,this.occluderGroup.add(W),this.raycastMeshes.push(W)}if(_==="body_paint")x.material=w,x.renderOrder=1;else if(_==="glass")x.material=C,x.renderOrder=2;else if(_==="light_lens_front")x.material=g,x.renderOrder=2;else if(_==="light_lens_rear")x.material=E,x.renderOrder=2;else if(_==="headlight_chrome")x.material=k,x.renderOrder=1;else if(_==="headlight_bezel")x.material=P,x.renderOrder=1;else if(_==="headlight")x.material=L,x.renderOrder=1;else if(_==="taillight")x.material=B,x.renderOrder=1;else if(_==="light_mixed"){const W=x.geometry;if(W!=null&&W.index&&((F=W.attributes)!=null&&F.position)){const H=W.attributes.position,ee=W.index.array,fe=new z,q=[];for(let ke=0;ke<ee.length;ke+=3){const Ot=ee[ke],rs=ee[ke+1],ns=ee[ke+2];fe.fromBufferAttribute(H,Ot).applyMatrix4(x.matrixWorld),!(Math.abs(fe.x)<2.4)&&q.push(Ot,rs,ns)}const ne=W.clone();ne.setIndex(q),x.geometry=ne}x.material&&(x.material.emissive=new S("#ffffff"),x.material.emissiveIntensity=1.55,x.material.userData.baseEmissiveIntensity=1.55,x.material.roughness=.16,x.material.metalness=.1,x.material.transparent=!1,x.material.opacity=1,this.mixedLightMaterials.includes(x.material)||this.mixedLightMaterials.push(x.material),G.has(x.material)||(G.add(x.material),this.solidFadeMaterials.push(x.material))),x.renderOrder=1}else if(_==="caliper")x.material=m,x.renderOrder=1;else if(_==="wheel_rim")x.material=T,x.userData.spinWheel=!0,x.renderOrder=1;else if(_==="wheel_tire")x.material=M,x.userData.spinWheel=!0,x.renderOrder=1;else if(_==="brake")x.userData.spinWheel=!0,x.material&&x.material.map?(x.material.color=new S("#8e98a8"),x.material.roughness=.36,x.material.metalness=.75,x.material.transparent=!1,x.material.opacity=1,G.has(x.material)||(G.add(x.material),this.solidFadeMaterials.push(x.material))):x.material=f,x.renderOrder=1;else if(_==="logo")x.material=A,x.renderOrder=1;else if(_==="mirror_glass")x.material=b,x.renderOrder=1;else if(_==="plate"||_==="interior"){if(x.material){if(_==="interior"){const W=(x.material.name||"").toLowerCase();if(x.material.map){const H=W.includes("dash")||W.includes("console");x.material.color=new S("#c2ccd9"),x.material.emissive=new S("#cde0fa"),x.material.emissiveMap=x.material.map,x.material.emissiveIntensity=H?.26:.13,x.material.roughness=.62,x.material.metalness=.1,x.material.envMapIntensity=1}else x.material.color=new S("#485264"),x.material.emissive=new S("#1c2638"),x.material.emissiveIntensity=.22,x.material.roughness=.62,x.material.metalness=.14,x.material.envMapIntensity=1.05}else x.material.emissive=new S("#000000"),x.material.emissiveIntensity=0;x.material.transparent=!1,x.material.opacity=1,G.has(x.material)||(G.add(x.material),this.solidFadeMaterials.push(x.material))}x.renderOrder=1}else x.material=v,x.renderOrder=1;if(_==="interior"||_==="plate")return;const I=Zn(x.geometry,x.matrixWorld);I>1e-4&&this.sampleEntries.push({mesh:x,part:_,area:I,matrixWorld:x.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(x.matrixWorld)})}),this.carBounds=new te().setFromObject(u),this.solidGroup.add(u),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e),i=new Float32Array(e),o=Qn(20250777+e),r={body:[],trim:[],glass:[],headlight:[],headlightChrome:[],taillight:[],lightMixed:[],wheelRim:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"||f.part==="logo"?r.body.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="headlight_chrome"?r.headlightChrome.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="light_mixed"?r.lightMixed.push(f):f.part==="wheel_rim"||f.part==="brake"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const n=[{key:"body",ratio:.453},{key:"trim",ratio:.12},{key:"glass",ratio:.085},{key:"headlight",ratio:.025},{key:"headlightChrome",ratio:.022},{key:"taillight",ratio:.042},{key:"lightMixed",ratio:.036},{key:"wheelRim",ratio:.14},{key:"wheelTire",ratio:.055},{key:"calipers",ratio:.022}],c=new z,h=new z;let d=0;const u=(f,m,A,b,C,g,E,k)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=A,s[P]=b,s[P+1]=C,s[P+2]=g,a[d]=E,i[d]=k,d++},p=(f,m,A)=>{if(f.length===0||m<=0)return;const b=f.reduce((C,g)=>C+g.area,0);if(!(b<=0))for(let C=0;C<f.length;C++){const g=f[C],E=C===f.length-1?Math.max(0,m-f.slice(0,C).reduce((P,L)=>P+Math.floor(L.area/b*m),0)):Math.floor(g.area/b*m);if(E<=0)continue;let k;try{k=new es(g.mesh).build()}catch{continue}for(let P=0;P<E;P++){k.sample(c,h),c.applyMatrix4(g.matrixWorld),h.applyMatrix3(g.normalMatrix).normalize();const{role:L,size:B}=A(c,h,g,o);u(c.x,c.y,c.z,h.x,h.y,h.z,L,B)}}};for(const f of n){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(A,b,C,g)=>C.part==="logo"?{role:1,size:.78+g()*.22}:{role:0,size:.78+g()*.28}):f.key==="trim"?p(r.trim,m,(A,b,C,g)=>({role:2,size:.68+g()*.22})):f.key==="glass"?p(r.glass,m,(A,b,C,g)=>({role:3,size:.7+g()*.24})):f.key==="headlight"?p(r.headlight,m,(A,b,C,g)=>({role:4,size:.96+g()*.28})):f.key==="headlightChrome"?p(r.headlightChrome,m,(A,b,C,g)=>({role:6,size:.72+g()*.22})):f.key==="taillight"?p(r.taillight,m,(A,b,C,g)=>({role:5,size:1.08+g()*.3})):f.key==="lightMixed"?p(r.lightMixed,m,(A,b,C,g)=>A.x>=0?{role:4,size:.96+g()*.26}:{role:5,size:1.08+g()*.3}):f.key==="wheelRim"?p(r.wheelRim,m,(A,b,C,g)=>({role:6,size:.9+g()*.26})):f.key==="wheelTire"?p(r.wheelTire,m,(A,b,C,g)=>({role:2,size:.78+g()*.24})):f.key==="calipers"&&p(r.calipers,m,(A,b,C,g)=>({role:7,size:.96+g()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,A,b)=>({role:0,size:.8+b()*.24}));const y=new Uint32Array(e);for(let f=0;f<e;f++)y[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),A=y[f];y[f]=y[m],y[m]=A}const w=new Float32Array(e*3),v=new Float32Array(e*3),M=new Float32Array(e),T=new Float32Array(e);for(let f=0;f<e;f++){const m=y[f],A=f*3,b=m*3;w[A]=t[b],w[A+1]=t[b+1],w[A+2]=t[b+2],v[A]=s[b],v[A+1]=s[b+1],v[A+2]=s[b+2],M[f]=a[m],T[f]=i[m]}return{positions:w,normals:v,roles:M,sizes:T}}setLampPulse(e=0,t=0){var a,i,o;for(const r of this.headlightMaterials){const n=((a=r.userData)==null?void 0:a.baseEmissiveIntensity)??1.28;r.emissiveIntensity=n*(1+e*1.65)}for(const r of this.taillightMaterials){const n=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??1.92;r.emissiveIntensity=n*(1+t*1.45)}const s=Math.max(e,t);for(const r of this.mixedLightMaterials){const n=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??1.55;r.emissiveIntensity=n*(1+s*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=He(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(s=>It(s,this.targetPaintColor,this.targetPaintSpec,1))}}const el=ss*1.048;function tl(l=20260990){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function La(l,e){const t=l.attributes.position;if(!t)return 0;const s=l.index,a=new z,i=new z,o=new z,r=new z,n=new z,c=new z;let h=0;if(s)for(let d=0;d<s.count;d+=3)a.fromBufferAttribute(t,s.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,s.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,s.getX(d+2)).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;else for(let d=0;d<t.count;d+=3)a.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;return h}function Da(l,e,t=0){const s=l.attributes.position;if(!s)return{front:null,rear:null};const a=l.index,i=new z,o=new z,r=new z,n=[],c=[];if(a){const h=a.array;for(let p=0;p<h.length;p+=3){const y=h[p],w=h[p+1],v=h[p+2];i.fromBufferAttribute(s,y).applyMatrix4(e),o.fromBufferAttribute(s,w).applyMatrix4(e),r.fromBufferAttribute(s,v).applyMatrix4(e),(i.x+o.x+r.x)/3>=t?n.push(y,w,v):c.push(y,w,v)}let d=null,u=null;return n.length>0&&(d=l.clone(),d.setIndex(n)),c.length>0&&(u=l.clone(),u.setIndex(c)),{front:d,rear:u}}return{front:l,rear:null}}function sl(l,e){var i;const t=(((i=l.material)==null?void 0:i.name)||"").toLowerCase(),s=e.getCenter(new z),a=e.getSize(new z);return t.startsWith("cheqi")?"body_paint":t.startsWith("pasted__lambert2")?"wheel_tire":t.startsWith("pasted__pasted__blinn2")?"wheel_rim":t==="pasted__jinshu"?"caliper":t==="blinn1"||t==="pasted__chedi2"?"interior":t==="lambert2"?"plate":t==="deng4"?e.max.x>1.5&&e.min.x<-1.5?"light_mixed":s.x>=0?"headlight":"taillight":t==="deng6"?s.x>=0?"headlight":"taillight":t==="deng3"?"light_optics":t==="boli2"?s.x>=0?"light_lens_front":"light_lens_rear":t==="boli1"?a.x>8&&a.y<1.2?"light_lens_mixed":"glass":t==="pasted__boli3"||t==="pasted__boli4"?"glass":t==="material"?"chrome_accent":t.includes("huijinshu")?"satin_metal":"trim_black"}class al{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new j,this.rootGroup.visible=!1,this.occluderGroup=new j,this.occluderGroup.renderOrder=0,this.solidGroup=new j,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=He({id:"matte-white"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#f5c518"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await ts("./models/skynomad_car.glb")).scene,s=new j;s.add(t),s.updateMatrixWorld(!0);const a=new te,i=new te;if(t.traverse(x=>{var F;if(!x.isMesh)return;const R=(((F=x.material)==null?void 0:F.name)||"").toLowerCase(),_=new te().setFromObject(x),I=_.getSize(new z);R==="deng4"&&I.x<1.5?a.union(_):(R==="deng6"||R==="boli2"||R==="pasted__boli3")&&i.union(_)}),!a.isEmpty()&&!i.isEmpty()){const x=a.getCenter(new z),R=i.getCenter(new z),_=Math.atan2(x.z-R.z,x.x-R.x);s.rotation.y=_,s.updateMatrixWorld(!0)}const o=new te,r=new te;t.traverse(x=>{var _;if(!x.isMesh)return;o.expandByObject(x),(((_=x.material)==null?void 0:_.name)||"").toLowerCase().startsWith("pasted__lambert2")&&r.expandByObject(x)});const n=o.getSize(new z),c=o.getCenter(new z),h=el/Math.max(1e-4,n.x),d=r.isEmpty()?o.min.y:r.min.y,u=new j;u.add(s),u.scale.setScalar(h),u.position.set(-c.x*h,tt-d*h,-c.z*h),u.updateMatrixWorld(!0);const p=as();this.occluderMat=p;const y=this.targetPaintSpec,w=new U({color:this.targetPaintColor.clone(),roughness:y.roughness,metalness:y.metalness,clearcoat:y.clearcoat,clearcoatRoughness:y.clearcoatRoughness,reflectivity:1,envMapIntensity:y.envMapIntensity,side:J,transparent:!1,opacity:1}),v=new U({color:new S("#06080d"),roughness:.08,metalness:.26,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),M=new Y({color:new S("#5a6476"),roughness:.22,metalness:.88,envMapIntensity:1.55,side:J,transparent:!1,opacity:1}),T=new U({color:new S("#dce4f0"),roughness:.1,metalness:.96,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.75,side:J,transparent:!1,opacity:1}),f=new Y({color:new S("#202632"),roughness:.42,metalness:.35,side:J,transparent:!1,opacity:1}),m=new Y({color:new S("#3f485a"),emissive:new S("#182334"),emissiveIntensity:.16,roughness:.56,metalness:.12,envMapIntensity:1.05,side:J,transparent:!1,opacity:1}),A=new Y({color:new S("#101319"),roughness:.86,metalness:.06,envMapIntensity:.55,transparent:!1,opacity:1}),b=new Y({color:new S("#c6cedb"),roughness:.18,metalness:.92,envMapIntensity:1.65,transparent:!1,opacity:1}),C=new U({color:new S("#f5c20c"),emissive:new S("#8a6200"),emissiveIntensity:.1,roughness:.18,metalness:.34,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45,transparent:!1,opacity:1}),g=Jt({tint:"#050b15",baseOpacity:.45,edgeMultiplier:2.08,envMapIntensity:1.65}),E=new U({color:new S("#060a12"),roughness:.04,metalness:.12,clearcoat:.92,clearcoatRoughness:.03,reflectivity:.95,transparent:!0,opacity:.14,depthWrite:!1,side:J});E.userData.baseOpacity=.14;const k=new U({color:new S("#24060c"),roughness:.06,metalness:.12,clearcoat:.94,clearcoatRoughness:.04,transparent:!0,opacity:.24,depthWrite:!1,side:J});k.userData.baseOpacity=.24;const P=new U({color:new S("#8c9ab0"),roughness:.18,metalness:.88,clearcoat:.65,clearcoatRoughness:.14,side:J,transparent:!1,opacity:1}),L=new Y({color:new S("#f4f9ff"),emissive:new S("#d8eeff"),emissiveIntensity:1.32,roughness:.14,metalness:.06,side:J,transparent:!1,opacity:1});L.userData.baseEmissiveIntensity=1.32;const B=new Y({color:new S("#ff1826"),emissive:new S("#ff1220"),emissiveIntensity:1.95,roughness:.16,metalness:.08,side:J,transparent:!1,opacity:1});B.userData.baseEmissiveIntensity=1.95,this.paintMaterials.push(w),this.headlightMaterials.push(L),this.taillightMaterials.push(B),this.glassMaterials.push(g,E,k),this.solidFadeMaterials.push(w,v,M,T,f,m,A,b,C,g,E,k,P,L,B);const G=[];u.traverse(x=>{if(!x.isMesh||!x.geometry)return;x.updateMatrixWorld(!0),x.geometry.attributes.normal||x.geometry.computeVertexNormals();const R=new te().setFromObject(x),_=sl(x,R);if(_==="body_paint"||_==="trim_black"||_==="satin_metal"||_==="chrome_accent"||_==="glass"){const W=new $(x.geometry,p);W.applyMatrix4(x.matrixWorld),W.userData.su7Part=_,this.occluderGroup.add(W),this.raycastMeshes.push(W)}if(_==="body_paint")x.material=w,x.renderOrder=1;else if(_==="glass")x.material=g,x.renderOrder=2;else if(_==="light_lens_front")x.material=E,x.renderOrder=2;else if(_==="light_lens_rear")x.material=k,x.renderOrder=2;else if(_==="light_lens_mixed"){const{front:W,rear:H}=Da(x.geometry,x.matrixWorld,0);if(W&&(x.geometry=W,x.material=E,x.renderOrder=2),H){const ee=new $(H,k);ee.applyMatrix4(x.matrixWorld),ee.renderOrder=2,G.push({mesh:ee,part:"light_lens_rear"})}}else if(_==="light_mixed"){const{front:W,rear:H}=Da(x.geometry,x.matrixWorld,0);if(W&&(x.geometry=W,x.material=L,x.renderOrder=1),H){const ee=new $(H,B);ee.applyMatrix4(x.matrixWorld),ee.renderOrder=1,G.push({mesh:ee,part:"taillight"})}}else _==="headlight"?(x.material=L,x.renderOrder=1):_==="taillight"?(x.material=B,x.renderOrder=1):_==="light_optics"?(x.material=P,x.renderOrder=1):_==="caliper"?(x.material=C,x.renderOrder=1):_==="wheel_rim"?(x.material=b,x.userData.spinWheel=!0,x.renderOrder=1):_==="wheel_tire"?(x.material=A,x.userData.spinWheel=!0,x.renderOrder=1):_==="chrome_accent"?(x.material=T,x.renderOrder=1):_==="satin_metal"?(x.material=M,x.renderOrder=1):_==="plate"?(x.material=f,x.renderOrder=1):_==="interior"?(x.material=m,x.renderOrder=1):(x.material=v,x.renderOrder=1);if(_==="interior"||_==="plate")return;const I=_==="light_mixed"?"headlight":_==="light_lens_mixed"?"light_lens_front":_,F=La(x.geometry,x.matrixWorld);F>1e-4&&this.sampleEntries.push({mesh:x,part:I,area:F,matrixWorld:x.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(x.matrixWorld)})});for(const x of G){x.mesh.updateMatrixWorld(!0);const R=x.mesh.matrixWorld.clone(),_=La(x.mesh.geometry,R);_>1e-4&&this.sampleEntries.push({mesh:x.mesh,part:x.part,area:_,matrixWorld:R,normalMatrix:new Oe().getNormalMatrix(R)}),this.solidGroup.add(x.mesh)}return this.carBounds=new te().setFromObject(u),this.solidGroup.add(u),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e),i=new Float32Array(e),o=tl(20260992+e),r={body:[],chromeAccent:[],trim:[],glass:[],headlight:[],lightOptics:[],taillight:[],wheelRim:[],wheelTire:[],calipers:[]};for(const f of this.sampleEntries)f.part==="body_paint"?r.body.push(f):f.part==="chrome_accent"||f.part==="satin_metal"?r.chromeAccent.push(f):f.part==="glass"||f.part==="light_lens_front"||f.part==="light_lens_rear"?r.glass.push(f):f.part==="headlight"?r.headlight.push(f):f.part==="light_optics"?r.lightOptics.push(f):f.part==="taillight"?r.taillight.push(f):f.part==="wheel_rim"?r.wheelRim.push(f):f.part==="wheel_tire"?r.wheelTire.push(f):f.part==="caliper"?r.calipers.push(f):r.trim.push(f);const n=[{key:"body",ratio:.445},{key:"chromeAccent",ratio:.055},{key:"trim",ratio:.11},{key:"glass",ratio:.085},{key:"headlight",ratio:.036},{key:"lightOptics",ratio:.022},{key:"taillight",ratio:.045},{key:"wheelRim",ratio:.13},{key:"wheelTire",ratio:.05},{key:"calipers",ratio:.022}],c=new z,h=new z;let d=0;const u=(f,m,A,b,C,g,E,k)=>{if(d>=e)return;const P=d*3;t[P]=f,t[P+1]=m,t[P+2]=A,s[P]=b,s[P+1]=C,s[P+2]=g,a[d]=E,i[d]=k,d++},p=(f,m,A)=>{if(f.length===0||m<=0)return;const b=f.reduce((C,g)=>C+g.area,0);if(!(b<=0))for(let C=0;C<f.length;C++){const g=f[C],E=C===f.length-1?Math.max(0,m-f.slice(0,C).reduce((P,L)=>P+Math.floor(L.area/b*m),0)):Math.floor(g.area/b*m);if(E<=0)continue;let k;try{k=new es(g.mesh).build()}catch{continue}for(let P=0;P<E;P++){k.sample(c,h),c.applyMatrix4(g.matrixWorld),h.applyMatrix3(g.normalMatrix).normalize();const{role:L,size:B}=A(c,h,g,o);u(c.x,c.y,c.z,h.x,h.y,h.z,L,B)}}};for(const f of n){const m=Math.floor(e*f.ratio);f.key==="body"?p(r.body,m,(A,b,C,g)=>({role:0,size:.78+g()*.28})):f.key==="chromeAccent"?p(r.chromeAccent,m,(A,b,C,g)=>({role:6,size:.76+g()*.22})):f.key==="trim"?p(r.trim,m,(A,b,C,g)=>({role:2,size:.68+g()*.22})):f.key==="glass"?p(r.glass,m,(A,b,C,g)=>({role:3,size:.7+g()*.24})):f.key==="headlight"?p(r.headlight,m,(A,b,C,g)=>({role:4,size:.96+g()*.26})):f.key==="lightOptics"?p(r.lightOptics,m,(A,b,C,g)=>({role:6,size:.72+g()*.22})):f.key==="taillight"?p(r.taillight,m,(A,b,C,g)=>({role:5,size:1.08+g()*.3})):f.key==="wheelRim"?p(r.wheelRim,m,(A,b,C,g)=>({role:6,size:.9+g()*.26})):f.key==="wheelTire"?p(r.wheelTire,m,(A,b,C,g)=>({role:2,size:.78+g()*.24})):f.key==="calipers"&&p(r.calipers,m,(A,b,C,g)=>({role:7,size:.94+g()*.24}))}d<e&&r.body.length>0&&p(r.body,e-d,(f,m,A,b)=>({role:0,size:.8+b()*.24}));const y=new Uint32Array(e);for(let f=0;f<e;f++)y[f]=f;for(let f=e-1;f>0;f--){const m=Math.floor(o()*(f+1)),A=y[f];y[f]=y[m],y[m]=A}const w=new Float32Array(e*3),v=new Float32Array(e*3),M=new Float32Array(e),T=new Float32Array(e);for(let f=0;f<e;f++){const m=y[f],A=f*3,b=m*3;w[A]=t[b],w[A+1]=t[b+1],w[A+2]=t[b+2],v[A]=s[b],v[A+1]=s[b+1],v[A+2]=s[b+2],M[f]=a[m],T[f]=i[m]}return{positions:w,normals:v,roles:M,sizes:T}}setLampPulse(e=0,t=0){var s,a;for(const i of this.headlightMaterials){const o=((s=i.userData)==null?void 0:s.baseEmissiveIntensity)??1.32;i.emissiveIntensity=o*(1+e*1.65)}for(const i of this.taillightMaterials){const o=((a=i.userData)==null?void 0:a.baseEmissiveIntensity)??1.95;i.emissiveIntensity=o*(1+t*1.45)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=He(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&this.paintMaterials.forEach(s=>It(s,this.targetPaintColor,this.targetPaintSpec,1))}}const il=ss*1.015;function ol(l=20260301){let e=l>>>0;return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Ba(l,e){const t=l.attributes.position;if(!t)return 0;const s=l.index,a=new z,i=new z,o=new z,r=new z,n=new z,c=new z;let h=0;if(s)for(let d=0;d<s.count;d+=3)a.fromBufferAttribute(t,s.getX(d)).applyMatrix4(e),i.fromBufferAttribute(t,s.getX(d+1)).applyMatrix4(e),o.fromBufferAttribute(t,s.getX(d+2)).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;else for(let d=0;d<t.count;d+=3)a.fromBufferAttribute(t,d).applyMatrix4(e),i.fromBufferAttribute(t,d+1).applyMatrix4(e),o.fromBufferAttribute(t,d+2).applyMatrix4(e),r.subVectors(i,a),n.subVectors(o,a),h+=c.crossVectors(r,n).length()*.5;return h}function rl(l,e,t=2.6){const s=l.attributes.position;if(!s)return{frontGeo:null,innerGeo:null};const a=l.index,i=a?a.count/3:s.count/3,o=new z,r=new z,n=new z,c=[],h=[];for(let u=0;u<i;u++){const p=a?a.getX(u*3):u*3,y=a?a.getX(u*3+1):u*3+1,w=a?a.getX(u*3+2):u*3+2;o.fromBufferAttribute(s,p).applyMatrix4(e),r.fromBufferAttribute(s,y).applyMatrix4(e),n.fromBufferAttribute(s,w).applyMatrix4(e),(o.x+r.x+n.x)/3>t?c.push(p,y,w):h.push(p,y,w)}const d=u=>{if(u.length===0)return null;const p=l.clone();return p.setIndex(u),p};return{frontGeo:d(c),innerGeo:d(h)}}function nl(l){var s;const e=(l.name||"").toLowerCase(),t=(((s=l.material)==null?void 0:s.name)||"").toLowerCase();return t==="accent"||e.includes("_accent_")?"body_paint":t==="carbon"||e.includes("_carbon_")?"carbon_aero":t==="material"||e.includes("_red_")?"taillight":t==="emit"||e.includes("_emit_")?"emit_mixed":t==="glass"||e.includes("_glass_")?"glass":t==="tire"||e.includes("_tire_")?"wheel_tire":t==="shine"||e.includes("_shine_")?"gloss_aero":t==="interior_accent"||e.includes("interior")?"interior_accent":t==="chrome"||e.includes("_chrome_")?"chrome_detail":t==="metal"||e.includes("_metal_")?"metal_detail":"trim_black"}class ll{constructor(){this.loaded=!1,this.loading=!1,this.loadPromise=null,this.rootGroup=new j,this.rootGroup.visible=!1,this.occluderGroup=new j,this.occluderGroup.renderOrder=0,this.solidGroup=new j,this.solidGroup.renderOrder=1,this.solidGroup.visible=!1,this.raycastMeshes=[],this.rootGroup.add(this.occluderGroup),this.rootGroup.add(this.solidGroup),this.paintMaterials=[],this.interiorAccentMaterials=[],this.headlightMaterials=[],this.taillightMaterials=[],this.cockpitMaterials=[],this.glassMaterials=[],this.solidFadeMaterials=[],this.sampleEntries=[],this.carBounds=null,this.targetPaintSpec=He({id:"glacier-blue-silver"}),this.targetPaintColor=new S(this.targetPaintSpec.color),this.targetAccentColor=new S("#64d8ea"),this.displayMode="particles",this.solidBlend=0,this.activeWeight=0,this.occluderMat=null}setIntroClipX(e){this.occluderMat&&(this.occluderMat.uniforms.uWorldClipX.value=e)}async load(){if(this.loaded)return!0;if(this.loadPromise)return this.loadPromise;this.loading=!0,this.loadPromise=this._loadInternal();try{return await this.loadPromise}finally{this.loading=!1,this.loadPromise=null}}async _loadInternal(){const t=(await ts("./models/vision_gt_car.glb")).scene,s=new j;s.add(t),s.updateMatrixWorld(!0);const a=new te,i=new te;t.traverse(k=>{var L;if(!k.isMesh)return;a.expandByObject(k),((((L=k.material)==null?void 0:L.name)||"").toLowerCase()==="tire"||(k.name||"").toLowerCase().includes("_tire_"))&&i.expandByObject(k)});const o=a.getSize(new z),r=a.getCenter(new z),n=il/Math.max(1e-4,o.x),c=i.isEmpty()?a.min.y:i.min.y,h=new j;h.add(s),h.scale.setScalar(n),h.position.set(-r.x*n,tt-c*n,-r.z*n),h.updateMatrixWorld(!0);const d=as();this.occluderMat=d;const u=this.targetPaintSpec,p=new U({color:this.targetPaintColor.clone(),roughness:u.roughness,metalness:u.metalness,clearcoat:u.clearcoat,clearcoatRoughness:u.clearcoatRoughness,reflectivity:1,envMapIntensity:u.envMapIntensity,side:J,transparent:!1,opacity:1}),y=new U({color:new S("#0c1018"),roughness:.16,metalness:.48,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),w=new U({color:new S("#07090f"),roughness:.08,metalness:.3,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.72,side:J,transparent:!1,opacity:1}),v=new Y({color:new S("#0e121a"),roughness:.52,metalness:.22,envMapIntensity:.95,side:J,transparent:!1,opacity:1}),M=Jt({tint:"#040914",baseOpacity:.48,edgeMultiplier:1.95,envMapIntensity:1.75}),T=new Y({color:new S("#e8faff"),emissive:new S("#7de8ff"),emissiveIntensity:2.1,roughness:.12,metalness:.05,side:J,transparent:!1,opacity:1});T.userData.baseEmissiveIntensity=2.1;const f=new Y({color:new S("#6cdfff"),emissive:new S("#28bfff"),emissiveIntensity:.85,roughness:.2,metalness:.1,side:J,transparent:!1,opacity:1});f.userData.baseEmissiveIntensity=.85;const m=new Y({color:new S("#ff1826"),emissive:new S("#ff1020"),emissiveIntensity:2.45,roughness:.12,metalness:.08,side:J,transparent:!1,opacity:1});m.userData.baseEmissiveIntensity=2.45;const A=new Y({color:new S("#2c8d8a"),roughness:.68,metalness:.12,envMapIntensity:.8,side:J,transparent:!1,opacity:1}),b=new Y({color:new S("#9ea9ba"),roughness:.22,metalness:.9,envMapIntensity:1.65,side:J,transparent:!1,opacity:1}),C=new U({color:new S("#e2eaf5"),roughness:.08,metalness:.96,clearcoat:.9,clearcoatRoughness:.03,envMapIntensity:1.85,side:J,transparent:!1,opacity:1}),g=new Y({color:new S("#11151d"),roughness:.82,metalness:.08,envMapIntensity:.6,side:J,transparent:!1,opacity:1});this.paintMaterials.push(p),this.interiorAccentMaterials.push(A),this.headlightMaterials.push(T),this.taillightMaterials.push(m),this.cockpitMaterials.push(f),this.glassMaterials.push(M),this.solidFadeMaterials.push(p,y,w,v,M,T,f,m,A,b,C,g);const E=[];return t.traverse(k=>{var B;if(!k.isMesh||!k.geometry)return;k.updateMatrixWorld(!0),k.geometry.attributes.normal||k.geometry.computeVertexNormals();const P=nl(k);if(P==="body_paint"||P==="carbon_aero"||P==="gloss_aero"||P==="trim_black"||P==="glass"){const G=new $(k.geometry,d);G.applyMatrix4(k.matrixWorld),G.userData.su7Part=P==="body_paint"?"body_paint":P==="glass"?"glass":"trim_black",this.occluderGroup.add(G),this.raycastMeshes.push(G)}if(P==="emit_mixed"){const{frontGeo:G,innerGeo:x}=rl(k.geometry,k.matrixWorld,2.6);if(k.visible=!1,G){const R=new $(G,T);R.applyMatrix4(k.matrixWorld),R.renderOrder=1,R.updateMatrixWorld(!0),E.push(R);const _=Ba(R.geometry,R.matrixWorld);_>1e-4&&this.sampleEntries.push({mesh:R,part:"headlight",area:_,matrixWorld:R.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(R.matrixWorld)})}if(x){const R=new $(x,f);R.applyMatrix4(k.matrixWorld),R.renderOrder=1,R.updateMatrixWorld(!0),E.push(R)}return}if(P==="body_paint"?k.material=p:P==="carbon_aero"?k.material=y:P==="gloss_aero"?k.material=w:P==="taillight"?(k.material=m,k.renderOrder=1):P==="glass"?(k.material=M,k.renderOrder=2):P==="wheel_tire"?(k.userData.spinWheel=!0,(B=k.material)!=null&&B.normalMap&&!g.normalMap&&(g.normalMap=k.material.normalMap,g.needsUpdate=!0),k.material=g):P==="interior_accent"?k.material=A:P==="chrome_detail"?k.material=C:P==="metal_detail"?k.material=b:k.material=v,P==="interior_accent"||P==="metal_detail")return;const L=Ba(k.geometry,k.matrixWorld);L>1e-4&&this.sampleEntries.push({mesh:k,part:P,area:L,matrixWorld:k.matrixWorld.clone(),normalMatrix:new Oe().getNormalMatrix(k.matrixWorld)})}),this.carBounds=new te().setFromObject(h),this.solidGroup.add(h),E.forEach(k=>this.solidGroup.add(k)),this.loaded=!0,this.loading=!1,!0}sampleParticles(e){if(!this.loaded||this.sampleEntries.length===0)return null;const t=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e),i=new Float32Array(e),o=ol(20260303+e),r={body:[],carbon:[],trim:[],glass:[],headlight:[],taillight:[],tires:[],gloss:[],chrome:[]};for(const b of this.sampleEntries)b.part==="body_paint"?r.body.push(b):b.part==="carbon_aero"?r.carbon.push(b):b.part==="glass"?r.glass.push(b):b.part==="headlight"?r.headlight.push(b):b.part==="taillight"?r.taillight.push(b):b.part==="wheel_tire"?r.tires.push(b):b.part==="gloss_aero"?r.gloss.push(b):b.part==="chrome_detail"?r.chrome.push(b):r.trim.push(b);const n=[{key:"body",ratio:.44},{key:"carbon",ratio:.14},{key:"gloss",ratio:.1},{key:"trim",ratio:.05},{key:"glass",ratio:.08},{key:"headlight",ratio:.032},{key:"taillight",ratio:.048},{key:"tires",ratio:.105},{key:"chrome",ratio:.005}],c=new z,h=new z;let d=0;const u=(b,C,g,E,k,P,L,B)=>{if(d>=e)return;const G=d*3;t[G]=b,t[G+1]=C,t[G+2]=g,s[G]=E,s[G+1]=k,s[G+2]=P,a[d]=L,i[d]=B,d++},p=(b,C,g)=>{if(b.length===0||C<=0)return;const E=b.reduce((k,P)=>k+P.area,0);if(!(E<=0))for(let k=0;k<b.length;k++){const P=b[k],L=k===b.length-1?Math.max(0,C-b.slice(0,k).reduce((G,x)=>G+Math.floor(x.area/E*C),0)):Math.floor(P.area/E*C);if(L<=0)continue;let B;try{B=new es(P.mesh).build()}catch{continue}for(let G=0;G<L;G++){B.sample(c,h),c.applyMatrix4(P.matrixWorld),h.applyMatrix3(P.normalMatrix).normalize();const{role:x,size:R}=g(c,h,P,o);u(c.x,c.y,c.z,h.x,h.y,h.z,x,R)}}},y=3.049,w=-2.685,v=-.997;for(const b of n){const C=Math.floor(e*b.ratio);b.key==="body"?p(r.body,C,(g,E,k,P)=>({role:0,size:.78+P()*.26})):b.key==="carbon"||b.key==="trim"?p(r[b.key],C,(g,E,k,P)=>({role:2,size:.68+P()*.22})):b.key==="gloss"?p(r.gloss,C,(g,E,k,P)=>{const L=g.x>0?y:w;return Math.hypot(g.x-L,g.y-v)<.78&&Math.abs(g.z)>1.55?{role:6,size:.9+P()*.24}:{role:2,size:.7+P()*.22}}):b.key==="glass"?p(r.glass,C,(g,E,k,P)=>({role:3,size:.68+P()*.24})):b.key==="headlight"?p(r.headlight,C,(g,E,k,P)=>({role:4,size:1+P()*.28})):b.key==="taillight"?p(r.taillight,C,(g,E,k,P)=>({role:5,size:1.12+P()*.34})):b.key==="tires"?p(r.tires,C,(g,E,k,P)=>{const L=g.x>0?y:w,B=Math.hypot(g.x-L,g.y-v);return B>.42&&B<.62&&Math.abs(g.z)>1.72?{role:6,size:.94+P()*.24}:{role:2,size:.74+P()*.22}}):b.key==="chrome"&&p(r.chrome,C,(g,E,k,P)=>({role:1,size:.8+P()*.22}))}d<e&&r.body.length>0&&p(r.body,e-d,(b,C,g,E)=>({role:0,size:.78+E()*.24}));const M=new Uint32Array(e);for(let b=0;b<e;b++)M[b]=b;for(let b=e-1;b>0;b--){const C=Math.floor(o()*(b+1)),g=M[b];M[b]=M[C],M[C]=g}const T=new Float32Array(e*3),f=new Float32Array(e*3),m=new Float32Array(e),A=new Float32Array(e);for(let b=0;b<e;b++){const C=M[b],g=b*3,E=C*3;T[g]=t[E],T[g+1]=t[E+1],T[g+2]=t[E+2],f[g]=s[E],f[g+1]=s[E+1],f[g+2]=s[E+2],m[b]=a[C],A[b]=i[C]}return{positions:T,normals:f,roles:m,sizes:A}}setLampPulse(e=0,t=0){var a,i,o;for(const r of this.headlightMaterials){const n=((a=r.userData)==null?void 0:a.baseEmissiveIntensity)??2.1;r.emissiveIntensity=n*(1+e*1.35)}for(const r of this.taillightMaterials){const n=((i=r.userData)==null?void 0:i.baseEmissiveIntensity)??2.45;r.emissiveIntensity=n*(1+t*1.25)}const s=Math.max(e,t);for(const r of this.cockpitMaterials){const n=((o=r.userData)==null?void 0:o.baseEmissiveIntensity)??.85;r.emissiveIntensity=n*(1+s*.75)}}setDisplayMode(e){this.displayMode=e==="solid"?"solid":"particles"}setTheme(e,t=!1){this.targetPaintSpec=He(e),this.targetPaintColor.set(this.targetPaintSpec.color),this.targetAccentColor.set(e.accent),t&&(this.paintMaterials.forEach(s=>It(s,this.targetPaintColor,this.targetPaintSpec,1)),this.interiorAccentMaterials.forEach(s=>s.color.copy(this.targetAccentColor).multiplyScalar(.55)))}}const cl=`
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
`,hl=`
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
`;class dl{constructor(){this.group=new j,this.colorPrimary=new S("#eef2f7"),this.colorSecondary=new S("#bcc7d6"),this.colorAccent=new S("#f5c518"),this.colorStardust=new S("#ffe08a"),this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.floorClickPos=new z(0,tt,0),this.floorClickAge=99,this.floorHoverPos=new z(0,tt,0),this.floorHoverTarget=0,this.floorHoverStrength=0,this.buildInteractiveBursts(3600)}buildInteractiveBursts(e){this.burstMax=e,this.burstCursor=0,this.burstPos=new Float32Array(e*3),this.burstCol=new Float32Array(e*3),this.burstSize=new Float32Array(e),this.burstAlpha=new Float32Array(e),this.burstVx=new Float32Array(e),this.burstVy=new Float32Array(e),this.burstVz=new Float32Array(e),this.burstAge=new Float32Array(e),this.burstLife=new Float32Array(e),this.burstActive=new Uint8Array(e),this.burstGeo=new Ge,this.burstGeo.setAttribute("position",new re(this.burstPos,3)),this.burstGeo.setAttribute("color",new re(this.burstCol,3)),this.burstGeo.setAttribute("aSize",new re(this.burstSize,1)),this.burstGeo.setAttribute("aAlpha",new re(this.burstAlpha,1)),this.burstMat=new ae({vertexShader:cl,fragmentShader:hl,uniforms:{uPixelRatio:{value:this.pixelRatio}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:Pe}),this.burstPoints=new As(this.burstGeo,this.burstMat),this.burstPoints.frustumCulled=!1,this.burstPoints.renderOrder=4,this.group.add(this.burstPoints)}spawnBurstParticle(e,t,s,a,i,o,r,n,c){const h=this.burstCursor;this.burstCursor=(this.burstCursor+1)%this.burstMax;const d=h*3;this.burstPos[d]=e,this.burstPos[d+1]=t,this.burstPos[d+2]=s,this.burstVx[h]=a,this.burstVy[h]=i,this.burstVz[h]=o,this.burstCol[d]=r.r,this.burstCol[d+1]=r.g,this.burstCol[d+2]=r.b,this.burstSize[h]=n,this.burstAlpha[h]=1,this.burstAge[h]=0,this.burstLife[h]=c,this.burstActive[h]=1}triggerClickBurst(e,t=!1){this.floorClickPos.copy(e),this.floorClickAge=0;const s=this.colorAccent.clone().multiplyScalar(1.35),a=new S("#fff9e8").multiplyScalar(1.3),i=this.colorPrimary.clone().multiplyScalar(1.2),o=t?180:140;for(let r=0;r<o;r++){const n=Math.random()*2-1,c=Math.random()*Math.PI*2,h=Math.sqrt(1-n*n),d=(t?2.5:2.1)+Math.random()*4.4,u=r%3===0?a:r%2===0?s:i;this.spawnBurstParticle(e.x,e.y,e.z,h*Math.cos(c)*d,n*d+.65,h*Math.sin(c)*d,u,1.15+Math.random()*1,.95+Math.random()*.85)}for(let r=0;r<48;r++){const n=r/48*Math.PI*2,c=4.8+Math.random()*.8;this.spawnBurstParticle(e.x,e.y,e.z,Math.cos(n)*c,.25,Math.sin(n)*c,s,1.05,.74+Math.random()*.25)}}emitPointerTrail(e){const t=Math.random()<.6?this.colorAccent:this.colorPrimary;for(let s=0;s<2;s++)this.spawnBurstParticle(e.x+(Math.random()-.5)*.18,e.y+(Math.random()-.5)*.18,e.z+(Math.random()-.5)*.18,(Math.random()-.5)*.6,.35+Math.random()*.55,(Math.random()-.5)*.6,t,.78+Math.random()*.52,.52+Math.random()*.35)}setFloorHover(e,t){t&&e?(this.floorHoverPos.lerp(e,.4),this.floorHoverTarget=1):this.floorHoverTarget=0}setColors(e,t,s,a){this.colorPrimary.copy(e),this.colorSecondary.copy(t),this.colorAccent.copy(s),this.colorStardust.copy(a)}setPixelRatio(e){this.pixelRatio=e,this.burstMat.uniforms.uPixelRatio.value=e}update(e){this.floorClickAge<5&&(this.floorClickAge+=e),this.floorHoverStrength+=(this.floorHoverTarget-this.floorHoverStrength)*Math.min(1,e*8);let t=!1;const s=Math.pow(.94,e*60);for(let a=0;a<this.burstMax;a++){if(this.burstActive[a]===0)continue;t=!0,this.burstAge[a]+=e;const i=this.burstAge[a],o=this.burstLife[a];if(i>=o){this.burstActive[a]=0,this.burstAlpha[a]=0;continue}const r=a*3;this.burstVx[a]*=s,this.burstVy[a]=this.burstVy[a]*s-.85*e,this.burstVz[a]*=s,this.burstPos[r]+=this.burstVx[a]*e,this.burstPos[r+1]+=this.burstVy[a]*e,this.burstPos[r+2]+=this.burstVz[a]*e;const n=i/o;this.burstAlpha[a]=Math.pow(1-n,1.5)}t&&(this.burstGeo.attributes.position.needsUpdate=!0,this.burstGeo.attributes.color.needsUpdate=!0,this.burstGeo.attributes.aSize.needsUpdate=!0,this.burstGeo.attributes.aAlpha.needsUpdate=!0)}dispose(){this.burstGeo.dispose(),this.burstMat.dispose()}}class ul{constructor(e){this.u=e,this.hoverStrength=0,this.clickAge=2,this.hoverPoint=null}setHover(e){this.hoverPoint=e}triggerClick(e){this.clickAge=0,this.u.uTouch.value.set(e.x,e.y,e.z,0)}reset(){this.hoverPoint=null,this.hoverStrength=0,this.clickAge=2,this.u.uInspect.value.w=0,this.u.uTouch.value.w=1,this.u.uLampGlow.value=0}update(e,t,s){const{uInspect:a,uTouch:i,uLampGlow:o}=this.u,r=this.hoverPoint,n=1-Math.exp(-e*12);if(this.hoverStrength=O.lerp(this.hoverStrength,r?t:0,n),r){const h=a.value.w<.005?1:n;for(const d of["x","y","z"])a.value[d]=O.lerp(a.value[d],r[d],h)}a.value.w=this.hoverStrength,this.clickAge=Math.min(2,this.clickAge+e),i.value.w=Math.min(1,this.clickAge/1.24);const c=h=>{const d=.52*Math.sqrt(Math.abs(h-i.value.x)/10.2),u=this.clickAge-d,p=O.smoothstep(u,0,.26)*(1-O.smoothstep(u,.34,1.22)),y=this.hoverStrength*O.smoothstep(a.value.x*Math.sign(h),2.6,4.4);return t*(p+.24*y)};o.value=c(4.8),s.setLampPulse(o.value,c(-4.8))}}const ue=-1.78,qe=[{id:"glacier",name:"冰蓝雾廊",wallDark:"#01050b",wallMid:"#092338",wallEdge:"#2c86b0",portalCore:"#e6fbff",portalGlow:"#6ed8ff",smokeLit:"#ccefff",smokeMid:"#4da8d4",smokeDeep:"#0d2e4a",floorBase:"#020710",floorTint:"#0b3a63",keyLight:"#b6ecff",keyIntensity:78,reflGain:.68},{id:"amber",name:"琥珀烟影",wallDark:"#090604",wallMid:"#24170f",wallEdge:"#8a5832",portalCore:"#fff8ea",portalGlow:"#ffb96e",smokeLit:"#ffe4c2",smokeMid:"#b57b4a",smokeDeep:"#2b190d",floorBase:"#080504",floorTint:"#4a2d17",keyLight:"#ffe2b8",keyIntensity:74,reflGain:.66},{id:"violet",name:"极夜暮光",wallDark:"#04040c",wallMid:"#131634",wallEdge:"#4f5cb2",portalCore:"#f0f2ff",portalGlow:"#8b9dff",smokeLit:"#d8deff",smokeMid:"#6878c4",smokeDeep:"#161a3f",floorBase:"#04050e",floorTint:"#222a63",keyLight:"#ced6ff",keyIntensity:74,reflGain:.68}],Mi=`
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

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(11.3, 7.1);
      a *= 0.48;
    }
    return v;
  }

  // Normalized high-contrast billowing dry-ice smoke: drifts strongly right-to-left (from bright portal past car!)
  // Returns vec2(broadPlume, wispyCurl) in [0, 1] for luminous photographic volumetric shading!
  vec2 smokePlume(vec2 p, float t) {
    // Positive +x in p shifts features toward -x on screen (smoke flowing right -> left out of the light portal!)
    vec2 flow = vec2(t * 0.46, -t * 0.06);
    vec2 q = vec2(
      fbm4(p * 0.90 + flow),
      fbm4(p * 0.90 + vec2(5.2, 1.3) + flow * 0.78)
    );
    vec2 warp = (q - 0.5) * 2.1;
    float n1 = fbm4(p * 1.05 + warp + flow * 1.15);
    float n2 = fbm4(p * 2.15 + warp * 1.35 + vec2(3.1, 7.7) + flow * 1.55);
    float broad = smoothstep(0.32, 0.76, n1);
    float curl = smoothstep(0.30, 0.78, n2);
    return vec2(broad, curl);
  }
`,fl=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,pl=`
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uWallDark;
  uniform vec3 uWallMid;
  uniform vec3 uPortalCore;
  uniform vec3 uPortalGlow;

  varying vec3 vWorldPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    vec3 dir = normalize(vWorldPos - vec3(0.0, ${(ue+3).toFixed(2)}, 0.0));
    // Rear-right 3/4 view looks along F=(+0.74, 0, -0.67); camera-right points along R=(+0.67, 0, +0.74)!
    float rightAxis = dot(dir.xz, normalize(vec2(0.67, 0.74)));
    float forwardAxis = dot(dir.xz, normalize(vec2(0.74, -0.67)));

    // Wide, uniform floor-to-ceiling luminous softbox atrium filling the entire right architectural opening
    float portalZone = smoothstep(-0.34, 0.14, rightAxis) * smoothstep(-0.55, 0.16, forwardAxis);
    float topGrad = 0.94 + 0.06 * smoothstep(0.65, -0.05, dir.y);
    float breath = 0.985 + 0.015 * sin(uTime * 0.65);

    vec3 darkHall = mix(uWallDark, uWallMid * 0.42, smoothstep(-0.2, 0.65, dir.y) * 0.32);
    // Clean, pure luminous pale glacier-cyan to ice-white top-to-bottom (zero grey corner dropoff!)
    float coreMix = clamp(smoothstep(-0.14, 0.42, rightAxis) * 0.72 + 0.28 * smoothstep(0.55, -0.10, dir.y), 0.0, 1.0);
    vec3 portalCol = mix(uPortalGlow * 1.18, uPortalCore, coreMix) * 1.46 * topGrad * breath;

    vec3 col = mix(darkHall, portalCol, portalZone);
    gl_FragColor = vec4(col, uOpacity);
  }
`,ml=`
  varying vec3 vWorldPos;
  varying vec3 vLocalNormal;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vLocalNormal = normal;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,gl=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uWallDark;
  uniform vec3 uWallMid;
  uniform vec3 uWallEdge;
  uniform vec3 uPortalCore;
  uniform vec3 uPortalGlow;

  varying vec3 vWorldPos;
  varying vec3 vLocalNormal;
  varying vec2 vUv;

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

    // Right return face (+X local normal) faces directly into the blazing light atrium:
    // bathe it in clean luminous glacier-cyan bounce light so there is ZERO dull grey band!
    if (vLocalNormal.x > 0.5) {
      vec3 returnCol = mix(uPortalGlow, uPortalCore, 0.72) * 1.28;
      gl_FragColor = vec4(returnCol, uOpacity);
      return;
    }

    // Front monumental matte concrete wall: vUv.x = 0 (obsidian far left) -> 1 (razor-sharp vertical edge!)
    float edgeProx = clamp(vUv.x, 0.0, 1.0);
    float yNorm = clamp(vUv.y, 0.0, 1.0);

    // Fine poured architectural concrete micro-grain + subtle hairline architectural reveal joints
    float grain = 0.92 + 0.11 * vnoise(vec2(vUv.x * 32.0, vUv.y * 22.0))
                + 0.05 * vnoise(vec2(vUv.x * 96.0, vUv.y * 64.0));
    float seam1 = smoothstep(0.0014, 0.0003, abs(vUv.x - 0.56));
    float seam2 = smoothstep(0.0014, 0.0003, abs(vUv.x - 0.78));
    float seam3 = smoothstep(0.0012, 0.00025, abs(vUv.x - 0.91));
    float panelJoint = max(max(seam1, seam2), seam3);

    // Dramatic museum chiaroscuro gradient matching Kevin's reference:
    // pitch obsidian-navy left -> deep petrol-blue mid -> crisp luminous cyan grazing rim right along the vertical edge!
    float midRamp = smoothstep(0.42, 0.96, edgeProx);
    float graze = pow(max(0.0, edgeProx - 0.35) / 0.65, 2.35);
    float razorRim = pow(edgeProx, 18.0);
    float verticalGrad = 0.76 + 0.24 * smoothstep(0.05, 0.78, yNorm);

    vec3 col = mix(uWallDark, uWallMid, midRamp * verticalGrad);
    col = mix(col, uWallEdge, graze * 0.85 * verticalGrad);
    col += uPortalGlow * razorRim * 0.42;

    col *= grain * (1.0 - 0.28 * panelJoint);

    // Soft glowing mist cushion right at the foot of the monolith wall
    float hAbove = max(0.0, vWorldPos.y - ${ue.toFixed(2)});
    float baseFog = exp(-(hAbove / 3.8) * (hAbove / 3.8));
    col = mix(col, mix(uWallMid * 0.62, uPortalGlow * 0.55, graze), baseFog * 0.34);

    gl_FragColor = vec4(col, uOpacity);
  }
`,bl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,yl=`
  precision highp float;

  uniform sampler2D tMirror;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uReflGain;
  uniform vec3 uFloorBase;
  uniform vec3 uFloorTint;
  uniform vec3 uPortalGlow;
  uniform vec3 uPortalCore;
  uniform vec3 uSmokeLit;
  uniform vec4 uHubs;
  uniform float uTrack;

  varying vec3 vWorldPos;
  varying vec4 vClipPos;

  ${Mi}

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 ndc = vClipPos.xy / max(0.0001, vClipPos.w);
    vec2 screenUv = ndc * 0.5 + 0.5;
    vec2 baseUv = vec2(screenUv.x, 1.0 - screenUv.y);

    float x = vWorldPos.x;
    float z = vWorldPos.z;
    float ax = abs(x);
    float az = abs(z);
    float dist = length(vec2(x, z));

    // Hand-troweled dark epoxy/concrete micro-texture creating rich vertical specular smear
    float trowel = vnoise(vec2(x * 0.52, z * 0.52)) * 0.60 + vnoise(vec2(x * 2.2, z * 2.2)) * 0.40;
    float wob = (trowel - 0.5) * 0.0030;
    float blurY = 0.0062;

    // 5-tap frosted dark-concrete planar reflection
    vec3 refl = texture2D(tMirror, clamp(baseUv + vec2(wob, 0.0), 0.002, 0.998)).rgb * 0.32
              + texture2D(tMirror, clamp(baseUv + vec2(wob, blurY), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv - vec2(wob, blurY), 0.002, 0.998)).rgb * 0.21
              + texture2D(tMirror, clamp(baseUv + vec2(wob, blurY * 2.4), 0.002, 0.998)).rgb * 0.13
              + texture2D(tMirror, clamp(baseUv - vec2(wob, blurY * 2.4), 0.002, 0.998)).rgb * 0.13;

    // Deep obsidian-sapphire gallery floor base (stays rich & dark on the left so glowing smoke pops!)
    float rightSpill = smoothstep(-3.0, 15.0, x * 0.70 + z * 0.65);
    vec3 floorCol = mix(uFloorBase, uFloorTint, rightSpill * 0.72) * (0.78 + 0.40 * trowel);

    // Physical Fresnel reflectance
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(viewDir.y, 0.0, 1.0);
    float fresnel = clamp(0.20 + 0.74 * pow(1.0 - ndv, 2.3), 0.0, 0.94);

    // Grounded symmetrical underbody & 4-wheel contact shadow (non-negative ax/az)
    float carSpan = exp(-pow(ax / 4.75, 4.0));
    float azBody = az / 1.56;
    float underShadow = carSpan * exp(-azBody * azBody);
    float tyreDX = min(abs(x - uHubs.x), abs(x - uHubs.y)) / 0.62;
    float tyreDZ = (az - uTrack) / 0.46;
    float tyreShadow = exp(-tyreDX * tyreDX) * exp(-tyreDZ * tyreDZ);
    float shadowMask = clamp(underShadow * 0.80 + tyreShadow * 0.95, 0.0, 0.96);
    float shadow = 1.0 - shadowMask * 0.90;

    float reflMix = fresnel * uReflGain * mix(1.0, 0.18, shadowMask);
    // Keep foreground reflection slightly moodier/deeper blue like Kevin's wet-gallery reference
    vec3 col = mix(floorCol, refl * 0.84, reflMix);
    col *= shadow;

    // Dramatic luminous glacier-cyan reflection pools under rear haunch & spilling from the right light portal
    float beamX = (x - 4.2) / 10.5;
    float beamZ = (z - 1.2) / 9.0;
    float portalPool = exp(-beamX * beamX) * exp(-beamZ * beamZ) * (0.65 + 0.55 * trowel);
    float rearGlowX = (x + 2.8) / 4.6;
    float rearGlowZ = (z - 1.4) / 4.2;
    float rearPool = exp(-rearGlowX * rearGlowX) * exp(-rearGlowZ * rearGlowZ) * (0.72 + 0.45 * trowel);
    col += uPortalGlow * (portalPool * 0.16 + rearPool * 0.13) * shadow;

    // Flowing low-lying dry-ice mist reflection directly kissing the dark glossy concrete!
    vec2 gFog = smokePlume(vec2(x * 0.15 + z * 0.12, -x * 0.11 + z * 0.15), uTime * 1.10);
    float fogAmt = gFog.x * (0.55 + 0.45 * gFog.y);
    float fogRing = exp(-(dist / 12.5) * (dist / 12.5));
    vec3 fogGlow = mix(uFloorTint * 1.15, uSmokeLit * 0.68, 0.30 + 0.65 * rightSpill);
    col += fogGlow * fogAmt * fogRing * 0.28;

    float farFade = 1.0 - smoothstep(24.0, 68.0, dist);
    gl_FragColor = vec4(col, uOpacity * farFade);
  }
`,vl=`
  attribute float aLayer; // 0 = floor-hugging dry-ice blanket, 1 = backlit mid/tall plumes behind car, 2 = foreground wisps sweeping across tires & lower bumper, 3 = portal volumetric beam haze
  attribute float aSeed;  // per-sheet phase offset so overlapping curtains never repeat!
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vLayer;
  varying float vSeed;
  void main() {
    vUv = uv;
    vLayer = aLayer;
    vSeed = aSeed;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,wl=`
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uPortalCore;
  uniform vec3 uPortalGlow;
  uniform vec3 uSmokeLit;
  uniform vec3 uSmokeMid;
  uniform vec3 uSmokeDeep;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vLayer;
  varying float vSeed;

  ${Mi}

  void main() {
    if (uOpacity <= 0.004) discard;
    vec2 p = vUv - vec2(0.5);

    // Directional illumination gradient from the blazing right architectural light portal!
    float rightLit = smoothstep(-6.8, 8.2, vWorldPos.x * 0.68 + vWorldPos.z * 0.72);

    if (vLayer > 2.5) {
      // Layer 3: Soft volumetric light-beam vapor pouring leftward out of the blazing right light atrium
      float ex = p.x / 0.42;
      float ey = p.y / 0.42;
      float win = exp(-ex * ex - ey * ey) * smoothstep(0.50, 0.14, max(abs(p.x), abs(p.y)));
      vec2 sp = smokePlume(vUv * vec2(2.6, 1.8) + vec2(vSeed * 4.3, vSeed * 2.1), uTime * 0.92 + vSeed);
      float wisp = 0.42 + 0.58 * (sp.x * 0.65 + sp.y * 0.35);
      vec3 col = mix(uPortalGlow, uPortalCore, 0.62);
      float a = clamp(win * wisp * 0.24 * uOpacity, 0.0, 0.38);
      if (a <= 0.002) discard;
      gl_FragColor = vec4(col, a);
      return;
    }

    // Ultra-silky elliptical-box feather envelope: ZERO visible quad borders from any angle!
    float rx = p.x / 0.41;
    float ry = p.y / 0.39;
    float softEnv = exp(-rx * rx - ry * ry) * smoothstep(0.495, 0.14, max(abs(p.x), abs(p.y)));
    if (softEnv <= 0.002) discard;

    // For horizontal floor carpets (Layer 0), softly avoid slicing inside solid tires/sill footprint!
    float bodyClear = 1.0;
    if (vLayer < 0.5) {
      float cx = vWorldPos.x / 4.85;
      float cz = vWorldPos.z / 2.05;
      float carFoot = cx * cx + cz * cz;
      // Softly feather down only right inside the car's solid lower body so zero sharp depth-cut ever appears!
      bodyClear = smoothstep(0.45, 1.18, carFoot);
    }

    // Gentle cushion right along the concrete floor plane
    float floorSoft = vLayer < 0.5
      ? 1.0
      : smoothstep(${(ue-.15).toFixed(2)}, ${(ue+.22).toFixed(2)}, vWorldPos.y);
    if (floorSoft <= 0.002) discard;

    // Distinct rolling flow speeds per depth plane for genuine 3D parallax smoke motion!
    float speed = vLayer < 0.5 ? 1.24 : vLayer < 1.5 ? 1.02 : 1.52;
    vec2 freq = vLayer < 0.5
      ? vec2(3.0, 2.2)
      : vLayer < 1.5
        ? vec2(2.4, 1.55)
        : vec2(3.1, 1.45);

    vec2 sp = smokePlume(vUv * freq + vec2(vSeed * 5.7, vSeed * 3.1), uTime * speed + vSeed * 1.4);
    float broad = sp.x;
    float curl = sp.y;

    // Billowy core + curling wispy filaments
    float plume = broad * (0.48 + 0.72 * curl) + curl * curl * 0.24;

    // Vertical falloff: thickest dry-ice blanket hugging the tires/lower bumper, feathering softly upward!
    float heightFade = vLayer < 0.5
      ? 1.0
      : smoothstep(1.0, 0.24, vUv.y) * smoothstep(0.0, 0.14, vUv.y);

    // Rich photographic visibility: clearly readable rolling dry-ice blanket & wispy backlit plumes!
    float strength = vLayer < 0.5 ? 0.36 : vLayer < 1.5 ? 0.48 : 0.44;
    float alpha = clamp(plume * softEnv * bodyClear * floorSoft * heightFade * strength * uOpacity, 0.0, 0.64);
    if (alpha <= 0.003) discard;

    // Physically plausible backlit studio smoke shading:
    // soft misty blue-teal wisps against the dark left wall -> luminous ice-blue mid -> bright silver-white near the blazing portal!
    float litFactor = clamp(0.22 + 0.78 * rightLit, 0.0, 1.0);
    vec3 shadowToMid = mix(uSmokeDeep * 1.35, uSmokeMid, clamp(litFactor * 1.28 + curl * 0.28, 0.0, 1.0));
    vec3 smokeCol = mix(shadowToMid, uSmokeLit, smoothstep(0.24, 0.90, litFactor) * (0.58 + 0.42 * curl));
    // Luminous silver-lining rim highlight where smoke edges catch the blazing portal light!
    float silverEdge = smoothstep(0.18, 0.72, curl) * (1.0 - broad * 0.42) * pow(rightLit, 1.5);
    smokeCol = mix(smokeCol, uPortalCore * 1.15, clamp(silverEdge * 0.72 + pow(rightLit, 2.3) * 0.36, 0.0, 0.92));

    // Standard non-premultiplied alpha output (NormalBlending blends crisp & bright without washing out!)
    gl_FragColor = vec4(smokeCol, alpha);
  }
`;function xl(){const l=[],e=[],t=[],s=[],n=(h,d,u,p,y,w,v,M)=>{const T=p*.5,f=y*.5;let m,A,b,C;w?(m=[h-.67*T-.74*f,d,u-.74*T- -.67*f],A=[h+.67*T-.74*f,d,u+.74*T- -.67*f],b=[h+.67*T+.74*f,d,u+.74*T+-.67*f],C=[h-.67*T+.74*f,d,u-.74*T+-.67*f]):(m=[h-.67*T,d-f,u-.74*T],A=[h+.67*T,d-f,u+.74*T],b=[h+.67*T,d+f,u+.74*T],C=[h-.67*T,d+f,u-.74*T]);const g=[m,A,b,m,b,C],E=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let k=0;k<6;k++)l.push(g[k][0],g[k][1],g[k][2]),e.push(E[k][0],E[k][1]),t.push(v),s.push(M)};n(.74*7.4+.67*6,ue+4.5,-.67*7.4+.74*6,18,14,!1,3,.7),n(.74*7.1-.67*.6,ue+2.95,-.67*7.1-.74*.6,26,6.8,!1,1,1.3),n(.74*5.9+.67*.4,ue+2.25,-.67*5.9+.74*.4,23,5.4,!1,1,2.9),n(.74*4.95-.67*1.1,ue+1.8,-.67*4.95-.74*1.1,21,4.3,!1,1,4.4),n(.67*.4,ue+.05,.74*.4,24,15.5,!0,0,5.1),n(-.67*.4,ue+.13,-.74*.4,22,14,!0,0,6.8),n(.67*.5,ue+.22,.74*.5,20,12.5,!0,0,8.2),n(-.74*4.85+.67*.4,ue+.82,.67*4.85+.74*.4,15.5,2.15,!1,2,11.2),n(-.74*5.75-.67*.5,ue+.56,.67*5.75-.74*.5,16.5,1.65,!1,2,12.9),n(-.74*6.75+.67*.2,ue+.38,.67*6.75+.74*.2,17.5,1.3,!1,2,14.5);const c=new Ge;return c.setAttribute("position",new ct(l,3)),c.setAttribute("uv",new ct(e,2)),c.setAttribute("aLayer",new ct(t,1)),c.setAttribute("aSeed",new ct(s,1)),c}class Ml{constructor(e=null){this.group=new j,this.group.visible=!1,this.opacity=0,this.scroll=0,this.moodIndex=0,this.modelKey=null;const t=qe[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uReflGain:{value:t.reflGain},uWallDark:{value:new S(t.wallDark)},uWallMid:{value:new S(t.wallMid)},uWallEdge:{value:new S(t.wallEdge)},uPortalCore:{value:new S(t.portalCore)},uPortalGlow:{value:new S(t.portalGlow)},uSmokeLit:{value:new S(t.smokeLit)},uSmokeMid:{value:new S(t.smokeMid)},uSmokeDeep:{value:new S(t.smokeDeep)},uFloorBase:{value:new S(t.floorBase)},uFloorTint:{value:new S(t.floorTint)},tMirror:{value:null},uHead:{value:new z(4.6,-.45,1.31)},uHubs:{value:new je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6}},this.target={reflGain:t.reflGain,wallDark:new S(t.wallDark),wallMid:new S(t.wallMid),wallEdge:new S(t.wallEdge),portalCore:new S(t.portalCore),portalGlow:new S(t.portalGlow),smokeLit:new S(t.smokeLit),smokeMid:new S(t.smokeMid),smokeDeep:new S(t.smokeDeep),floorBase:new S(t.floorBase),floorTint:new S(t.floorTint),keyLight:new S(t.keyLight),keyIntensity:t.keyIntensity},this.atriumMesh=new $(new ks(140,48,32),new ae({uniforms:this.uniforms,vertexShader:fl,fragmentShader:pl,side:Ss,transparent:!0,depthWrite:!1})),this.atriumMesh.renderOrder=-3,this.atriumMesh.frustumCulled=!1,this.group.add(this.atriumMesh);const s=new $a(36,32,.55);this.monolithMesh=new $(s,new ae({uniforms:this.uniforms,vertexShader:ml,fragmentShader:gl,transparent:!0,depthWrite:!0})),this.monolithMesh.rotation.y=-.835;const a=8.4,i=-14.55;this.monolithMesh.position.set(.74*a+.67*i,ue+15.8,-.67*a+.74*i),this.monolithMesh.renderOrder=-2,this.monolithMesh.frustumCulled=!1,this.group.add(this.monolithMesh),this.roadMesh=new $(new Ee(160,160).rotateX(-Math.PI/2).translate(0,ue,0),new ae({uniforms:this.uniforms,vertexShader:bl,fragmentShader:yl,transparent:!0,depthWrite:!1})),this.roadMesh.renderOrder=1,this.roadMesh.frustumCulled=!1,this.group.add(this.roadMesh),this.smokeMesh=new $(xl(),new ae({uniforms:this.uniforms,vertexShader:vl,fragmentShader:wl,transparent:!0,depthWrite:!1,blending:ko,side:J})),this.smokeMesh.renderOrder=4,this.smokeMesh.frustumCulled=!1,this.group.add(this.smokeMesh),this.sweepLight=e||new zt(t.keyLight,0,36,1.2),this.lightPos=new z(8.2,2.25,4.5),e||(this.sweepLight.position.copy(this.lightPos),this.group.add(this.sweepLight)),this.mirrorTarget=new Ke(768,512,{minFilter:Se,magFilter:Se,depthBuffer:!0,type:Ye}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Lt(45,1,.15,240),this._camDir=new z,this._camTgt=new z,this.setModel("su7")}setModel(e){const t=Ne[e]?e:"su7";if(this.modelKey===t)return;this.modelKey=t;const s=Ne[t];this.uniforms.uHead.value.set(s.headX,s.headY,s.headZ),this.uniforms.uHubs.value.set(s.frontX,s.rearX,s.y,s.radius),this.uniforms.uTrack.value=s.track}setTheme(){}setSize(e,t,s){const a=Math.min(s,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*a))),o=Math.max(384,Math.min(1280,Math.floor(t*a)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return qe[this.moodIndex]}setMood(e,t=!1){const s=(e%qe.length+qe.length)%qe.length;this.moodIndex=s;const a=qe[s];if(this.target.reflGain=a.reflGain,this.target.wallDark.set(a.wallDark),this.target.wallMid.set(a.wallMid),this.target.wallEdge.set(a.wallEdge),this.target.portalCore.set(a.portalCore),this.target.portalGlow.set(a.portalGlow),this.target.smokeLit.set(a.smokeLit),this.target.smokeMid.set(a.smokeMid),this.target.smokeDeep.set(a.smokeDeep),this.target.floorBase.set(a.floorBase),this.target.floorTint.set(a.floorTint),this.target.keyLight.set(a.keyLight),this.target.keyIntensity=a.keyIntensity,t){const i=this.uniforms;i.uReflGain.value=a.reflGain,i.uWallDark.value.copy(this.target.wallDark),i.uWallMid.value.copy(this.target.wallMid),i.uWallEdge.value.copy(this.target.wallEdge),i.uPortalCore.value.copy(this.target.portalCore),i.uPortalGlow.value.copy(this.target.portalGlow),i.uSmokeLit.value.copy(this.target.smokeLit),i.uSmokeMid.value.copy(this.target.smokeMid),i.uSmokeDeep.value.copy(this.target.smokeDeep),i.uFloorBase.value.copy(this.target.floorBase),i.uFloorTint.value.copy(this.target.floorTint),this.sweepLight.color.copy(this.target.keyLight)}return a}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,s,a=!0){const i=s?1:0,o=s?3.4:5.8;this.opacity+=(i-this.opacity)*Math.min(1,e*o),Math.abs(this.opacity-i)<.003&&(this.opacity=i);const r=this.opacity>.004;if(this.group.visible=r,!r)return;a&&(this.scroll+=e);const n=this.uniforms,c=Math.min(1,e*3);n.uReflGain.value=O.lerp(n.uReflGain.value,this.target.reflGain,c),n.uWallDark.value.lerp(this.target.wallDark,c),n.uWallMid.value.lerp(this.target.wallMid,c),n.uWallEdge.value.lerp(this.target.wallEdge,c),n.uPortalCore.value.lerp(this.target.portalCore,c),n.uPortalGlow.value.lerp(this.target.portalGlow,c),n.uSmokeLit.value.lerp(this.target.smokeLit,c),n.uSmokeMid.value.lerp(this.target.smokeMid,c),n.uSmokeDeep.value.lerp(this.target.smokeDeep,c),n.uFloorBase.value.lerp(this.target.floorBase,c),n.uFloorTint.value.lerp(this.target.floorTint,c),n.uTime.value=a?this.scroll:t*.001,n.uOpacity.value=this.opacity;const h=.92+.08*Math.sin(this.scroll*1.15)+.04*Math.sin(this.scroll*2.3);this.sweepLight.color.lerp(this.target.keyLight,c),this.sweepLight.position.copy(this.lightPos),this.sweepLight.intensity=this.target.keyIntensity*h*this.opacity}renderReflection(e,t,s,a=[]){if(!this.group.visible||this.opacity<=.004||s.position.y<=ue+.04)return;const i=this.mirrorCamera;if(i.fov=s.fov,i.aspect=s.aspect,i.near=s.near,i.far=240,i.zoom=s.zoom,s.getWorldDirection(this._camDir),this._camTgt.copy(s.position).addScaledVector(this._camDir,10),i.position.set(s.position.x,2*ue-s.position.y,s.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*ue-this._camTgt.y,this._camTgt.z),s.view&&s.view.enabled){const h=s.view;i.setViewOffset(h.fullWidth,h.fullHeight,h.offsetX,-h.offsetY,h.width,h.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.roadMesh.visible,r=this.smokeMesh.visible,n=a.map(h=>h?h.visible:!1),c=e.getRenderTarget();try{this.roadMesh.visible=!1,this.smokeMesh.visible=!1;for(const h of a)h&&(h.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(c),this.roadMesh.visible=o,this.smokeMesh.visible=r,a.forEach((h,d)=>{h&&(h.visible=n[d])})}}dispose(){this.atriumMesh.geometry.dispose(),this.atriumMesh.material.dispose(),this.monolithMesh.geometry.dispose(),this.monolithMesh.material.dispose(),this.roadMesh.geometry.dispose(),this.roadMesh.material.dispose(),this.smokeMesh.geometry.dispose(),this.smokeMesh.material.dispose(),this.mirrorTarget.dispose()}}const Te=-1.78,yt=.52,vt=6.9,ps=5.45,kl=1.15,_e=[{id:"dawn",name:"晨曦",hours:[5,10],core:"#fff1f6",glow:"#a7c8ff",horizon:"#58345c",accent:"#ff9ec4",waterTint:"#171022",rimLight:"#ebd8ff"},{id:"gallery",name:"银昼",hours:[10,17],core:"#fafbff",glow:"#b9cde8",horizon:"#273142",accent:"#e5dcd0",waterTint:"#0c1018",rimLight:"#eef3ff"},{id:"dusk",name:"暮色",hours:[17,20],core:"#ffe4c4",glow:"#ff9650",horizon:"#4e2018",accent:"#ff6438",waterTint:"#160d0e",rimLight:"#ffd2a6"},{id:"midnight",name:"星渊",hours:[20,5],core:"#dceeff",glow:"#5390ff",horizon:"#102247",accent:"#76b4ff",waterTint:"#070d1c",rimLight:"#a9ceff"}];function Qt(l=new Date){const e=l.getHours();return e>=5&&e<10?0:e>=10&&e<17?1:e>=17&&e<20?2:3}const Sl=`
  varying vec2 vLocal;
  varying vec3 vWorldPos;
  void main() {
    vLocal = position.xy;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Al=`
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
    float waterCut = smoothstep(${(Te-.015).toFixed(3)}, ${(Te+.035).toFixed(3)}, vWorldPos.y);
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
    float waterKiss = exp(-pow((vWorldPos.y - ${Te.toFixed(2)}) / 0.22, 2.0)) * exp(-pow(d / 0.95, 2.0));
    col += mix(uGlowColor, uCoreColor, 0.5) * waterKiss * 0.48;

    float radialMask = 1.0 - smoothstep(uRadius + 2.5, uRadius + 4.4, r);
    gl_FragColor = vec4(col * breath * waterCut * radialMask * uOpacity, 1.0);
  }
`,Tl=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Cl=`
  uniform float uOpacity;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  uniform vec3 uAccentColor;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    if (uOpacity <= 0.004) discard;
    float waterCut = smoothstep(${(Te-.05).toFixed(3)}, ${(Te+.12).toFixed(3)}, vWorldPos.y);
    if (waterCut <= 0.002) discard;
    vec2 p = (vUv - vec2(0.5, 0.14)) * vec2(1.9, 2.2);
    float radial = exp(-dot(p, p) * 1.65);
    float band = exp(-pow((vUv.y - 0.10) / 0.18, 2.0)) * exp(-pow((vUv.x - 0.5) / 0.38, 2.0));
    vec3 col = uHorizonColor * radial * 0.42 + mix(uGlowColor, uAccentColor, 0.35) * band * 0.16;
    gl_FragColor = vec4(col * waterCut * uOpacity, 1.0);
  }
`,Pl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,_l=`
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
`;class Rl{constructor(e=null){this.group=new j,this.group.visible=!1,this.opacity=0,this.moodIndex=Qt(),this.manualMood=!1;const t=Math.sin(yt),s=Math.cos(yt);this.portalOrigin=new z(-t*vt,kl,-s*vt),this.portalRightXZ=new Q(s,-t);const a=_e[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uSecPhase:{value:0},uBeat:{value:0},uRadius:{value:ps},uCoreColor:{value:new S(a.core)},uGlowColor:{value:new S(a.glow)},uHorizonColor:{value:new S(a.horizon)},uAccentColor:{value:new S(a.accent)},uWaterTint:{value:new S(a.waterTint)},tMirror:{value:null},uHead:{value:new z(4.6,-.45,1.31)},uHubs:{value:new je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6},uPortalOrigin:{value:this.portalOrigin.clone()},uPortalRightXZ:{value:this.portalRightXZ.clone()},uPortalRadius:{value:ps}},this.targetColors={core:new S(a.core),glow:new S(a.glow),horizon:new S(a.horizon),accent:new S(a.accent),waterTint:new S(a.waterTint),rimLight:new S(a.rimLight)};const i=(ps+4.8)*2;this.haloMesh=new $(new Ee(i,i),new ae({uniforms:this.uniforms,vertexShader:Sl,fragmentShader:Al,transparent:!0,depthWrite:!1,side:J,blending:Pe})),this.haloMesh.position.copy(this.portalOrigin),this.haloMesh.rotation.y=yt,this.haloMesh.renderOrder=1,this.group.add(this.haloMesh);const o=new Ws(ps+.14,.085,20,128),r=o.attributes.position,n=new z,c=new Ie().makeRotationY(yt);for(let d=0;d<r.count;d++)n.fromBufferAttribute(r,d).applyMatrix4(c).add(this.portalOrigin),n.y<Te&&r.setY(d,Te-this.portalOrigin.y);r.needsUpdate=!0,this.bezelMat=new Y({color:new S("#13161e"),metalness:.82,roughness:.28,transparent:!0,opacity:0}),this.bezelMesh=new $(o,this.bezelMat),this.bezelMesh.position.copy(this.portalOrigin),this.bezelMesh.rotation.y=yt,this.bezelMesh.renderOrder=1,this.group.add(this.bezelMesh),this.mistMesh=new $(new Ee(52,24),new ae({uniforms:this.uniforms,vertexShader:Tl,fragmentShader:Cl,transparent:!0,depthWrite:!1,side:J,blending:Pe})),this.mistMesh.position.set(-t*(vt+4.8),Te+9.2,-s*(vt+4.8)),this.mistMesh.rotation.y=yt,this.mistMesh.renderOrder=0,this.group.add(this.mistMesh);const h=new Ee(96,96).rotateX(-Math.PI/2).translate(0,Te,0);this.waterMesh=new $(h,new ae({uniforms:this.uniforms,vertexShader:Pl,fragmentShader:_l,transparent:!0,depthWrite:!1})),this.waterMesh.frustumCulled=!1,this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.portalLightPos=new z(-t*(vt-1.6),2.35,-s*(vt-1.6)),this.portalLight=e||new zt(a.rimLight,0,28,1.35),e||(this.portalLight.position.copy(this.portalLightPos),this.group.add(this.portalLight)),this.mirrorTarget=new Ke(768,512,{minFilter:Se,magFilter:Se,depthBuffer:!0,type:Ye}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Lt(45,1,.1,180),this._camDir=new z,this._camTgt=new z,this.setModel("su7")}setModel(e){const t=Ne[e]||Ne.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track}setSize(e,t,s){const a=Math.min(s,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*a))),o=Math.max(384,Math.min(1280,Math.floor(t*a)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return _e[this.moodIndex]}setMood(e,t=!1){const s=(e%_e.length+_e.length)%_e.length;this.moodIndex=s,this.manualMood=!0;const a=_e[s];return this.targetColors.core.set(a.core),this.targetColors.glow.set(a.glow),this.targetColors.horizon.set(a.horizon),this.targetColors.accent.set(a.accent),this.targetColors.waterTint.set(a.waterTint),this.targetColors.rimLight.set(a.rimLight),t&&(this.uniforms.uCoreColor.value.copy(this.targetColors.core),this.uniforms.uGlowColor.value.copy(this.targetColors.glow),this.uniforms.uHorizonColor.value.copy(this.targetColors.horizon),this.uniforms.uAccentColor.value.copy(this.targetColors.accent),this.uniforms.uWaterTint.value.copy(this.targetColors.waterTint),this.portalLight.color.copy(this.targetColors.rimLight)),a}cycleMood(){return this.setMood(this.moodIndex+1,!1)}syncAutoMood(){if(this.manualMood)return;const e=Qt();if(e!==this.moodIndex){this.moodIndex=e;const t=_e[e];this.targetColors.core.set(t.core),this.targetColors.glow.set(t.glow),this.targetColors.horizon.set(t.horizon),this.targetColors.accent.set(t.accent),this.targetColors.waterTint.set(t.waterTint),this.targetColors.rimLight.set(t.rimLight)}}update(e,t,s){const a=s?1:0,i=s?3.2:5.5;this.opacity+=(a-this.opacity)*Math.min(1,e*i),Math.abs(this.opacity-a)<.003&&(this.opacity=a);const o=this.opacity>.004;if(this.group.visible=o,!o){this.portalLight.intensity=0;return}this.syncAutoMood();const r=Math.min(1,e*2.6);this.uniforms.uCoreColor.value.lerp(this.targetColors.core,r),this.uniforms.uGlowColor.value.lerp(this.targetColors.glow,r),this.uniforms.uHorizonColor.value.lerp(this.targetColors.horizon,r),this.uniforms.uAccentColor.value.lerp(this.targetColors.accent,r),this.uniforms.uWaterTint.value.lerp(this.targetColors.waterTint,r),this.portalLight.color.lerp(this.targetColors.rimLight,r);const n=new Date,c=n.getMilliseconds(),h=(n.getSeconds()+c/1e3)/60;this.uniforms.uSecPhase.value=h,this.uniforms.uBeat.value=c/1e3,this.uniforms.uTime.value=t,this.uniforms.uOpacity.value=this.opacity,this.bezelMat.opacity=this.opacity*.92,this.portalLight.position.copy(this.portalLightPos),this.portalLight.intensity=15*this.opacity}renderReflection(e,t,s,a=[]){if(!this.group.visible||this.opacity<=.004||s.position.y<=Te+.04)return;const i=this.mirrorCamera;if(i.fov=s.fov,i.aspect=s.aspect,i.near=s.near,i.far=s.far,i.zoom=s.zoom,s.getWorldDirection(this._camDir),this._camTgt.copy(s.position).addScaledVector(this._camDir,10),i.position.set(s.position.x,2*Te-s.position.y,s.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*Te-this._camTgt.y,this._camTgt.z),s.view&&s.view.enabled){const c=s.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=a.map(c=>c?c.visible:!1),n=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of a)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(n),this.waterMesh.visible=o,a.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.haloMesh.geometry.dispose(),this.haloMesh.material.dispose(),this.bezelMesh.geometry.dispose(),this.bezelMat.dispose(),this.mistMesh.geometry.dispose(),this.mistMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}const ms=-1.78,Xe=[{id:"alpenglow",name:"日照金山",skyZenith:"#0a162c",skyMid:"#263b62",skyHorizon:"#e5864c",sunColor:"#ffe0a0",sunDir:new z(-.62,.145,-.771).normalize(),cloudLit:"#ffb577",cloudDark:"#2a3048",rockDark:"#121722",rockSun:"#5c3c31",snowLit:"#ffd296",snowShade:"#3b5884",fogColor:"#543c44",waterBase:"#0b101b",aurora:0,starAlpha:.25,rimLight:"#ffbe82",rimIntensity:18},{id:"aurora",name:"冰岛极光",skyZenith:"#030a18",skyMid:"#0b1f36",skyHorizon:"#1c4058",sunColor:"#9ce6ff",sunDir:new z(-.42,.2,-.885).normalize(),cloudLit:"#367584",cloudDark:"#0b1626",rockDark:"#0a1019",rockSun:"#182b3a",snowLit:"#8fe6d8",snowShade:"#1a314c",fogColor:"#112736",waterBase:"#050b14",aurora:1,starAlpha:.88,rimLight:"#7ce8cf",rimIntensity:15},{id:"morning",name:"晨雾雪岭",skyZenith:"#1a3154",skyMid:"#5f7ba0",skyHorizon:"#f2c8b2",sunColor:"#fff2da",sunDir:new z(-.32,.17,-.932).normalize(),cloudLit:"#ffe4d2",cloudDark:"#697e9c",rockDark:"#1a2232",rockSun:"#5c6678",snowLit:"#fff2e6",snowShade:"#5d7aa4",fogColor:"#8d8e9e",waterBase:"#152030",aurora:0,starAlpha:.05,rimLight:"#ffe3cc",rimIntensity:16.5}],El=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Fl=`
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
`,zl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,Ll=`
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
`;class Dl{constructor(e=null){this.group=new j,this.group.visible=!1,this.opacity=0,this.moodIndex=0;const t=Xe[this.moodIndex];this.uniforms={uOpacity:{value:0},uTime:{value:0},uAurora:{value:t.aurora},uStarAlpha:{value:t.starAlpha},uSkyZenith:{value:new S(t.skyZenith)},uSkyMid:{value:new S(t.skyMid)},uSkyHorizon:{value:new S(t.skyHorizon)},uSunColor:{value:new S(t.sunColor)},uSunDir:{value:t.sunDir.clone()},uCloudLit:{value:new S(t.cloudLit)},uCloudDark:{value:new S(t.cloudDark)},uRockDark:{value:new S(t.rockDark)},uRockSun:{value:new S(t.rockSun)},uSnowLit:{value:new S(t.snowLit)},uSnowShade:{value:new S(t.snowShade)},uFogColor:{value:new S(t.fogColor)},uWaterBase:{value:new S(t.waterBase)},tMirror:{value:null},uHead:{value:new z(4.6,-.45,1.31)},uHubs:{value:new je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6}},this.target={aurora:t.aurora,starAlpha:t.starAlpha,skyZenith:new S(t.skyZenith),skyMid:new S(t.skyMid),skyHorizon:new S(t.skyHorizon),sunColor:new S(t.sunColor),sunDir:t.sunDir.clone(),cloudLit:new S(t.cloudLit),cloudDark:new S(t.cloudDark),rockDark:new S(t.rockDark),rockSun:new S(t.rockSun),snowLit:new S(t.snowLit),snowShade:new S(t.snowShade),fogColor:new S(t.fogColor),waterBase:new S(t.waterBase),rimLight:new S(t.rimLight),rimIntensity:t.rimIntensity},this.skyMesh=new $(new ks(155,48,32),new ae({uniforms:this.uniforms,vertexShader:El,fragmentShader:Fl,side:Ss,transparent:!0,depthWrite:!1})),this.skyMesh.renderOrder=-2,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh);const s=new Ee(240,240).rotateX(-Math.PI/2).translate(0,ms,0);this.waterMesh=new $(s,new ae({uniforms:this.uniforms,vertexShader:zl,fragmentShader:Ll,transparent:!0,depthWrite:!1})),this.waterMesh.renderOrder=1,this.waterMesh.frustumCulled=!1,this.group.add(this.waterMesh),this.light=e||new zt(t.rimLight,0,34,1.3),this.lightPos=new z(-4.2,2.8,-7.8),e||(this.light.position.copy(this.lightPos),this.group.add(this.light)),this.mirrorTarget=new Ke(768,512,{minFilter:Se,magFilter:Se,depthBuffer:!0,type:Ye}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Lt(45,1,.1,240),this._camDir=new z,this._camTgt=new z,this.setModel("su7")}setModel(e){const t=Ne[e]||Ne.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track}setSize(e,t,s){const a=Math.min(s,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*a))),o=Math.max(384,Math.min(1280,Math.floor(t*a)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return Xe[this.moodIndex]}setMood(e,t=!1){const s=(e%Xe.length+Xe.length)%Xe.length;this.moodIndex=s;const a=Xe[s];if(this.target.aurora=a.aurora,this.target.starAlpha=a.starAlpha,this.target.skyZenith.set(a.skyZenith),this.target.skyMid.set(a.skyMid),this.target.skyHorizon.set(a.skyHorizon),this.target.sunColor.set(a.sunColor),this.target.sunDir.copy(a.sunDir),this.target.cloudLit.set(a.cloudLit),this.target.cloudDark.set(a.cloudDark),this.target.rockDark.set(a.rockDark),this.target.rockSun.set(a.rockSun),this.target.snowLit.set(a.snowLit),this.target.snowShade.set(a.snowShade),this.target.fogColor.set(a.fogColor),this.target.waterBase.set(a.waterBase),this.target.rimLight.set(a.rimLight),this.target.rimIntensity=a.rimIntensity,t){const i=this.uniforms;i.uAurora.value=a.aurora,i.uStarAlpha.value=a.starAlpha,i.uSkyZenith.value.copy(this.target.skyZenith),i.uSkyMid.value.copy(this.target.skyMid),i.uSkyHorizon.value.copy(this.target.skyHorizon),i.uSunColor.value.copy(this.target.sunColor),i.uSunDir.value.copy(this.target.sunDir),i.uCloudLit.value.copy(this.target.cloudLit),i.uCloudDark.value.copy(this.target.cloudDark),i.uRockDark.value.copy(this.target.rockDark),i.uRockSun.value.copy(this.target.rockSun),i.uSnowLit.value.copy(this.target.snowLit),i.uSnowShade.value.copy(this.target.snowShade),i.uFogColor.value.copy(this.target.fogColor),i.uWaterBase.value.copy(this.target.waterBase),this.light.color.copy(this.target.rimLight)}return a}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,s){const a=s?1:0,i=s?3.2:5.5;this.opacity+=(a-this.opacity)*Math.min(1,e*i),Math.abs(this.opacity-a)<.003&&(this.opacity=a);const o=this.opacity>.004;if(this.group.visible=o,!o)return;const r=this.uniforms,n=Math.min(1,e*2.5);r.uAurora.value=O.lerp(r.uAurora.value,this.target.aurora,n),r.uStarAlpha.value=O.lerp(r.uStarAlpha.value,this.target.starAlpha,n),r.uSkyZenith.value.lerp(this.target.skyZenith,n),r.uSkyMid.value.lerp(this.target.skyMid,n),r.uSkyHorizon.value.lerp(this.target.skyHorizon,n),r.uSunColor.value.lerp(this.target.sunColor,n),r.uSunDir.value.lerp(this.target.sunDir,n).normalize(),r.uCloudLit.value.lerp(this.target.cloudLit,n),r.uCloudDark.value.lerp(this.target.cloudDark,n),r.uRockDark.value.lerp(this.target.rockDark,n),r.uRockSun.value.lerp(this.target.rockSun,n),r.uSnowLit.value.lerp(this.target.snowLit,n),r.uSnowShade.value.lerp(this.target.snowShade,n),r.uFogColor.value.lerp(this.target.fogColor,n),r.uWaterBase.value.lerp(this.target.waterBase,n),r.uTime.value=t,r.uOpacity.value=this.opacity,this.light.color.lerp(this.target.rimLight,n),this.lightPos.copy(r.uSunDir.value).multiplyScalar(11.5),this.lightPos.y=Math.max(2.1,this.lightPos.y+1.6),this.light.position.copy(this.lightPos),this.light.intensity=this.target.rimIntensity*this.opacity}renderReflection(e,t,s,a=[]){if(!this.group.visible||this.opacity<=.004||s.position.y<=ms+.04)return;const i=this.mirrorCamera;if(i.fov=s.fov,i.aspect=s.aspect,i.near=s.near,i.far=240,i.zoom=s.zoom,s.getWorldDirection(this._camDir),this._camTgt.copy(s.position).addScaledVector(this._camDir,10),i.position.set(s.position.x,2*ms-s.position.y,s.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*ms-this._camTgt.y,this._camTgt.z),s.view&&s.view.enabled){const c=s.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=a.map(c=>c?c.visible:!1),n=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of a)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(n),this.waterMesh.visible=o,a.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.skyMesh.geometry.dispose(),this.skyMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}const $e=-1.78,Bl=4.65,De=[{id:"ice",name:"冰雾白",wallEdge:"#3b5367",wallMid:"#7692a8",wallCore:"#cbd9e4",floorEdge:"#344b5e",floorMid:"#7c96aa",floorCore:"#c4d4e0",letterCore:"#ffffff",letterGlow:"#e8f4ff",rimLight:"#e8f3ff",rimIntensity:20,reflGain:.78,shadowDark:.9},{id:"obsidian",name:"暗夜钛",wallEdge:"#070a12",wallMid:"#182233",wallCore:"#36465e",floorEdge:"#060910",floorMid:"#131b29",floorCore:"#28364b",letterCore:"#fff8ec",letterGlow:"#9ec4f0",rimLight:"#d4e4ff",rimIntensity:16,reflGain:.88,shadowDark:.92},{id:"champagne",name:"暖砂金",wallEdge:"#29221d",wallMid:"#6e5c4e",wallCore:"#cbb7a2",floorEdge:"#26201b",floorMid:"#68574a",floorCore:"#bea994",letterCore:"#fffaf0",letterGlow:"#ffe4bc",rimLight:"#ffebd0",rimIntensity:17.5,reflGain:.76,shadowDark:.86}];function Il(){const t=u=>{const A=[{ch:"X",w:232},{ch:"I",w:52},{ch:"A",w:252},{ch:"O",w:260},{ch:"M",w:300},{ch:"I",w:52}],b=74;let g=(2048-(A.reduce((E,k)=>E+k.w,0)+b*(A.length-1)))*.5;u.lineCap="butt",u.lineJoin="round";for(const E of A){const k=g,P=g+E.w,L=(k+P)*.5;if(E.ch==="X"){u.save(),u.beginPath(),u.rect(k-44,128,E.w+88,546),u.clip(),u.beginPath();const B=38,G=(E.w-16)/546;u.moveTo(k+8-B*G,128-B),u.lineTo(P-8+B*G,674+B),u.moveTo(P-8+B*G,128-B),u.lineTo(k+8-B*G,674+B),u.stroke(),u.restore(),g+=E.w+b;continue}u.beginPath(),E.ch==="I"?(u.moveTo(L,128),u.lineTo(L,674)):E.ch==="A"?(u.moveTo(k+24,674),u.lineTo(k+24,256),u.quadraticCurveTo(k+24,152,k+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,674),u.moveTo(k+24,376.43),u.lineTo(P-24,376.43)):E.ch==="O"?(u.moveTo(k+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,546),u.quadraticCurveTo(P-24,650,P-24-104,650),u.lineTo(k+24+104,650),u.quadraticCurveTo(k+24,650,k+24,546),u.lineTo(k+24,256),u.quadraticCurveTo(k+24,152,k+24+104,152),u.closePath()):E.ch==="M"&&(u.moveTo(k+24,674),u.lineTo(k+24,256),u.quadraticCurveTo(k+24,152,k+24+104,152),u.lineTo(P-24-104,152),u.quadraticCurveTo(P-24,152,P-24,256),u.lineTo(P-24,674),u.moveTo(L,166),u.lineTo(L,674)),u.stroke(),g+=E.w+b}},s=(u,p)=>{const y=document.createElement("canvas");y.width=2048,y.height=768;const w=y.getContext("2d");return w.clearRect(0,0,2048,768),w.strokeStyle="#ffffff",w.lineWidth=u,p>0&&(w.shadowColor="#ffffff",w.shadowBlur=p),t(w),p>0&&t(w),w.getImageData(0,0,2048,768).data},a=s(48,0),i=s(52,32),o=s(62,98),r=document.createElement("canvas");r.width=2048,r.height=768;const n=r.getContext("2d"),c=n.createImageData(2048,768),h=c.data;for(let u=0;u<h.length;u+=4)h[u]=a[u+3],h[u+1]=i[u+3],h[u+2]=o[u+3],h[u+3]=255;n.putImageData(c,0,0);const d=new Os(r);return d.minFilter=Se,d.magFilter=Se,d.generateMipmaps=!1,d.needsUpdate=!0,d}const Gl=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ol=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uWallEdge;
  uniform vec3 uWallMid;
  uniform vec3 uWallCore;
  uniform vec3 uLetterGlow;

  varying vec3 vWorldPos;

  void main() {
    if (uOpacity <= 0.004) discard;
    vec3 dir = normalize(vWorldPos - vec3(0.0, ${($e+1.4).toFixed(2)}, 0.0));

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
`,Hl=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Nl=`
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
    float floorCut = smoothstep(${($e-.01).toFixed(3)}, ${($e+.03).toFixed(3)}, vWorldPos.y);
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
`,Wl=`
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
`,Ul=`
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
`,Vl=`
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,ql=`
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
`;class Xl{constructor(e=null){this.group=new j,this.group.visible=!1,this.opacity=0,this.scroll=0,this.moodIndex=0;const t=De[this.moodIndex];this.signTexture=Il(),this.uniforms={uOpacity:{value:0},uTime:{value:0},uScroll:{value:0},uReflGain:{value:t.reflGain},uShadowDark:{value:t.shadowDark},uWallEdge:{value:new S(t.wallEdge)},uWallMid:{value:new S(t.wallMid)},uWallCore:{value:new S(t.wallCore)},uFloorEdge:{value:new S(t.floorEdge)},uFloorMid:{value:new S(t.floorMid)},uFloorCore:{value:new S(t.floorCore)},uLetterCore:{value:new S(t.letterCore)},uLetterGlow:{value:new S(t.letterGlow)},tSign:{value:this.signTexture},tMirror:{value:null},uHead:{value:new z(4.6,-.45,1.31)},uHubs:{value:new je(3.03,-2.91,-1.06,.72)},uTrack:{value:1.6},uFlareSize:{value:new Q(2.75,1.65)}},this.target={reflGain:t.reflGain,shadowDark:t.shadowDark,wallEdge:new S(t.wallEdge),wallMid:new S(t.wallMid),wallCore:new S(t.wallCore),floorEdge:new S(t.floorEdge),floorMid:new S(t.floorMid),floorCore:new S(t.floorCore),letterCore:new S(t.letterCore),letterGlow:new S(t.letterGlow),rimLight:new S(t.rimLight),rimIntensity:t.rimIntensity},this.cycMesh=new $(new ks(128,48,32),new ae({uniforms:this.uniforms,vertexShader:Gl,fragmentShader:Ol,side:Ss,transparent:!0,depthWrite:!1})),this.cycMesh.renderOrder=-2,this.cycMesh.frustumCulled=!1,this.group.add(this.cycMesh),this.signMesh=new $(new Ee(16.6,7.1),new ae({uniforms:this.uniforms,vertexShader:Hl,fragmentShader:Nl,transparent:!0,depthWrite:!1,blending:Pe,side:J})),this.signMesh.position.set(0,$e+2.68,Bl),this.signMesh.rotation.y=Math.PI,this.signMesh.renderOrder=0,this.signMesh.frustumCulled=!1,this.group.add(this.signMesh);const s=new Ge,a=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0,-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0]),i=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]);this.flareAnchors=new Float32Array(36);const o=Math.hypot(.72,.06,.69),r=.72/o,n=.06/o,c=.69/o,h=new Float32Array(36);for(let u=0;u<6;u++)h.set([r,n,-c],u*3),h.set([r,n,c],(u+6)*3);s.setAttribute("position",new re(a,3)),s.setAttribute("uv",new re(i,2)),s.setAttribute("aAnchor",new re(this.flareAnchors,3)),s.setAttribute("aNormal",new re(h,3)),this.headMistMesh=new $(s,new ae({uniforms:this.uniforms,vertexShader:Wl,fragmentShader:Ul,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pe,side:J})),this.headMistMesh.renderOrder=5,this.headMistMesh.frustumCulled=!1,this.group.add(this.headMistMesh);const d=new Ee(180,180).rotateX(-Math.PI/2).translate(0,$e,0);this.waterMesh=new $(d,new ae({uniforms:this.uniforms,vertexShader:Vl,fragmentShader:ql,transparent:!0,depthWrite:!1})),this.waterMesh.renderOrder=1,this.waterMesh.frustumCulled=!1,this.group.add(this.waterMesh),this.light=e||new zt(t.rimLight,0,32,1.25),this.lightPos=new z(0,3.1,4.2),e||(this.light.position.copy(this.lightPos),this.group.add(this.light)),this.mirrorTarget=new Ke(768,512,{minFilter:Se,magFilter:Se,depthBuffer:!0,type:Ye}),this.uniforms.tMirror.value=this.mirrorTarget.texture,this.mirrorCamera=new Lt(45,1,.1,200),this._camDir=new z,this._camTgt=new z,this.setModel("su7")}setModel(e){const t=Ne[e]||Ne.su7;this.uniforms.uHead.value.set(t.headX,t.headY,t.headZ),this.uniforms.uHubs.value.set(t.frontX,t.rearX,t.y,t.radius),this.uniforms.uTrack.value=t.track;for(let s=0;s<6;s++)this.flareAnchors.set([t.headX+.08,t.headY+.02,-t.headZ],s*3),this.flareAnchors.set([t.headX+.08,t.headY+.02,t.headZ],(s+6)*3);this.headMistMesh.geometry.attributes.aAnchor.needsUpdate=!0}setSize(e,t,s){const a=Math.min(s,2)*.85,i=Math.max(384,Math.min(1280,Math.floor(e*a))),o=Math.max(384,Math.min(1280,Math.floor(t*a)));(this.mirrorTarget.width!==i||this.mirrorTarget.height!==o)&&this.mirrorTarget.setSize(i,o)}getMood(){return De[this.moodIndex]}setMood(e,t=!1){const s=(e%De.length+De.length)%De.length;this.moodIndex=s;const a=De[s];if(this.target.reflGain=a.reflGain,this.target.shadowDark=a.shadowDark,this.target.wallEdge.set(a.wallEdge),this.target.wallMid.set(a.wallMid),this.target.wallCore.set(a.wallCore),this.target.floorEdge.set(a.floorEdge),this.target.floorMid.set(a.floorMid),this.target.floorCore.set(a.floorCore),this.target.letterCore.set(a.letterCore),this.target.letterGlow.set(a.letterGlow),this.target.rimLight.set(a.rimLight),this.target.rimIntensity=a.rimIntensity,t){const i=this.uniforms;i.uReflGain.value=a.reflGain,i.uShadowDark.value=a.shadowDark,i.uWallEdge.value.copy(this.target.wallEdge),i.uWallMid.value.copy(this.target.wallMid),i.uWallCore.value.copy(this.target.wallCore),i.uFloorEdge.value.copy(this.target.floorEdge),i.uFloorMid.value.copy(this.target.floorMid),i.uFloorCore.value.copy(this.target.floorCore),i.uLetterCore.value.copy(this.target.letterCore),i.uLetterGlow.value.copy(this.target.letterGlow),this.light.color.copy(this.target.rimLight)}return a}cycleMood(){return this.setMood(this.moodIndex+1,!1)}update(e,t,s,a=!0){const i=s?1:0,o=s?3.4:5.5;this.opacity+=(i-this.opacity)*Math.min(1,e*o),Math.abs(this.opacity-i)<.003&&(this.opacity=i);const r=this.opacity>.004;if(this.group.visible=r,!r)return;this.scroll=0;const n=this.uniforms,c=Math.min(1,e*2.8);n.uReflGain.value=O.lerp(n.uReflGain.value,this.target.reflGain,c),n.uShadowDark.value=O.lerp(n.uShadowDark.value,this.target.shadowDark,c),n.uWallEdge.value.lerp(this.target.wallEdge,c),n.uWallMid.value.lerp(this.target.wallMid,c),n.uWallCore.value.lerp(this.target.wallCore,c),n.uFloorEdge.value.lerp(this.target.floorEdge,c),n.uFloorMid.value.lerp(this.target.floorMid,c),n.uFloorCore.value.lerp(this.target.floorCore,c),n.uLetterCore.value.lerp(this.target.letterCore,c),n.uLetterGlow.value.lerp(this.target.letterGlow,c),n.uTime.value=t,n.uScroll.value=this.scroll,n.uOpacity.value=this.opacity,this.light.color.lerp(this.target.rimLight,c),this.light.position.copy(this.lightPos),this.light.intensity=this.target.rimIntensity*this.opacity}renderReflection(e,t,s,a=[]){if(!this.group.visible||this.opacity<=.004||s.position.y<=$e+.04)return;const i=this.mirrorCamera;if(i.fov=s.fov,i.aspect=s.aspect,i.near=s.near,i.far=200,i.zoom=s.zoom,s.getWorldDirection(this._camDir),this._camTgt.copy(s.position).addScaledVector(this._camDir,10),i.position.set(s.position.x,2*$e-s.position.y,s.position.z),i.up.set(0,1,0),i.lookAt(this._camTgt.x,2*$e-this._camTgt.y,this._camTgt.z),s.view&&s.view.enabled){const c=s.view;i.setViewOffset(c.fullWidth,c.fullHeight,c.offsetX,-c.offsetY,c.width,c.height)}else i.clearViewOffset();i.updateProjectionMatrix(),i.updateMatrixWorld();const o=this.waterMesh.visible,r=a.map(c=>c?c.visible:!1),n=e.getRenderTarget();try{this.waterMesh.visible=!1;for(const c of a)c&&(c.visible=!1);e.setRenderTarget(this.mirrorTarget),e.clear(!0,!0,!1),e.render(t,i)}finally{e.setRenderTarget(n),this.waterMesh.visible=o,a.forEach((c,h)=>{c&&(c.visible=r[h])})}}dispose(){this.signTexture.dispose(),this.cycMesh.geometry.dispose(),this.cycMesh.material.dispose(),this.signMesh.geometry.dispose(),this.signMesh.material.dispose(),this.headMistMesh.geometry.dispose(),this.headMistMesh.material.dispose(),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose(),this.mirrorTarget.dispose()}}function Kl(){const l={path:{value:new je},aspect:{value:1},age:{value:0}},e=new $(new Ee(1,1),new ae({uniforms:l,transparent:!0,depthWrite:!1,blending:Pe,vertexShader:`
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
      }`}));e.frustumCulled=!1;let t=0,s=-10;return e.tick=(a,i,o)=>{if(a>=t){s=a,t=a+4+Math.random()*3;const r=Math.random()<.5?-1:1;l.path.value.set(-r*(.5+Math.random()*.38),.94-Math.random()*.24,r*(.74+Math.random()*.38),-.28-Math.random()*.19)}l.aspect.value=i,l.age.value=(a-s)/1.18,e.visible=o&&l.age.value<1.5},e}function Ia(l,e=450){const t=[],s=new z;l.rootGroup.updateMatrixWorld(!0);const a=l.rootGroup.matrixWorld.clone().invert(),i=new Ie,o=[];let r=0;l.solidGroup.traverse(c=>{var d,u;if(!c.isMesh||!((u=(d=c.geometry)==null?void 0:d.attributes)!=null&&u.position))return;const h=c.geometry.attributes.position.count;h>0&&(o.push(c),r+=h)});const n=Math.max(1,Math.floor(r/e));for(const c of o){i.multiplyMatrices(a,c.matrixWorld);const h=c.geometry.attributes.position;for(let d=0;d<h.count;d+=n)s.fromBufferAttribute(h,d).applyMatrix4(i),t.push(s.x,s.y,s.z)}return new Float32Array(t)}const Ga=l=>.38*l+.62*O.smoothstep(l,0,1);class Yl{constructor(e,t={},{model:s="su7",theme:a,solid:i=!0,quality:o="medium"}={}){ls(this,"handleResize",()=>{this.onResize()});ls(this,"animate",()=>{var P,L,B,G,x,R,_,I,F,W;this.rafId=requestAnimationFrame(this.animate);const e=this.getActiveCarBundle(),t=!e.prepared&&!this.modelLoadFailed;if(t){const H=performance.now();if(H-this.lastLoadingRenderAt<66)return;this.lastLoadingRenderAt=H}const s=Math.min(this.clock.getDelta(),.05);this.elapsedTime+=s,this.introActive&&(this.introProgress=Math.min(1,this.introProgress+s/this.introDuration),this.shot.drive(this.introProgress),this.introProgress>=1&&(this.introActive=!1,this.shot.setLayout(this.layout,this.getActiveDriveInProfile(),!0),this.worldGroup.position.x=0,this.introCompletedNotified||(this.introCompletedNotified=!0,this.callbacks.onIntroComplete&&this.callbacks.onIntroComplete()))),this.metamorphosis.active&&(this.metamorphosis.update(s)||document.body.classList.remove("fw-show"));const a=this.metamorphosis.active;this.shot.fireworkSky=a?this.metamorphosis.skyCamera:0,this.introProgress===1&&this.shot.park(s,this.autoRotate),this.controls.update(),this.shot.frame(this.introProgress),this.pendingShow!=null&&!this.shot.glide&&this.triggerFireworks(this.pendingShow);const i=this.stage.uniforms;this.paintProgress===1&&this.queuedTheme&&this.applyTheme(this.queuedTheme);const o=i.uPaintPhase.value;this.paintProgress=Math.min(1,this.paintProgress+s/(this.queuedTheme?.18:1.05));const r=Ga(this.paintProgress);i.uPaintPhase.value=r;const n=o===1?0:(r-o)/(1-o);Object.keys(this.colorState).forEach(H=>{this.colorState[H].lerp(this.colorTarget[H],n)}),this.syncColorUniforms(),this.sparkleBoost>.001&&(this.sparkleBoost=Math.max(0,this.sparkleBoost-s*1.4)),this.clickAge<5&&(this.clickAge+=s),this.hoverStrength+=(this.hoverTargetStrength-this.hoverStrength)*Math.min(1,s*8);const c=this.introProgress,h=s/1.32;a?this.finishProgress=this.metamorphosis.solidOverride??0:this.finishProgress=this.carDisplayMode==="solid"?Math.min(1,this.finishProgress+h):Math.max(0,this.finishProgress-h);const d=a?this.metamorphosis.solidOverride??0:Ga(this.finishProgress),u=Math.min(e.prepared?d:0,O.smoothstep(c,.54,.94)),p=a?this.metamorphosis.carPresence:1;if(e.solidBlend=d,e.occluderGroup.visible=c>.26&&u<1&&p>.72,e.solidGroup.visible=u>0&&e.prepared===!0,e.loaded){for(const H of e.paintMaterials)It(H,e.targetPaintColor,e.targetPaintSpec,n);if(e.interiorAccentMaterials){const H=e.targetAccentColor.clone().multiplyScalar(.55);for(const ee of e.interiorAccentMaterials)ee.color.lerp(H,n)}this.solidFX.update(s,u,e)}if(this.bloomPass){const H=u,ee=a?this.metamorphosis.flashStrength*.1:0;this.bloomPass.threshold=O.lerp(a?.62:.48,.96,H),this.bloomPass.strength=O.lerp((a?.34:.43)+ee,.25,H),this.bloomPass.radius=O.lerp(.36,.3,H),this.bloomFireflyUniform&&(this.bloomFireflyUniform.value=Math.max(H,a?.65:0))}i.uFwActive.value=a?1:0,i.uFwTime.value=a?this.metamorphosis.time:0,i.uFwSpread.value=this.camera.aspect<1?.44:1,i.uFwFlash.value=a?this.metamorphosis.flashStrength:0,a&&(i.uFwFlashColor.value.setFromColor(this.metamorphosis.flashColor),i.uFwFlashPos.value.copy(this.metamorphosis.flashPos)),i.uSparkleBoost.value=this.sparkleBoost,i.uClickPos.value.copy(this.clickLocalPos),i.uClickAge.value=this.clickAge,i.uHoverPos.value.copy(this.hoverLocalPos),i.uHoverStrength.value=this.hoverStrength,this.cosmicEnv.update(s),this.stage.setTheme(this.theme,n);const y=this.layout==="clock",w=y&&this.screensaverMode==="studio",v=y&&this.screensaverMode==="portal",M=y&&this.screensaverMode==="alpine",T=y&&this.screensaverMode==="cinema",f=y&&this.screensaverMode==="galaxy",m=this.layout.startsWith("act"),A=this.layout==="act2"&&this.shot.motion,b=this.worldGroup.position.x-this.lastCarX;this.lastCarX=this.worldGroup.position.x;const C=Math.max(.5,i.uHubs.value.w||.72);if(A?this.wheelAngle+=s*8.5:this.introActive&&b>0&&(this.wheelAngle+=b/C),i.uWheelAngle.value=this.wheelAngle,this.stage.group.visible=!0,this.stage.carEffects.visible=!!(e.prepared||this.modelLoadFailed),this.fireworks&&(this.fireworks.points.visible=!y),this.cosmicEnv.group.visible=!0,this.bloomPass.enabled=!t,this.stage.grade.uniforms.cutout.value=0,this.stage.uniforms.uCruise.value=A?1:0,this.stage.update(this.camera,c,this.elapsedTime,p,u,this.cosmicEnv,!m&&(!y||f)),this.stage.floor){const H=this.stage.floor.geometry.attributes.position.count;this.stage.floor.geometry.setDrawRange(0,t?Math.floor(H*.3):H)}const g=((P=this.midnightCruise)==null?void 0:P.opacity)||0,E=(((L=this.mirrorPortal)==null?void 0:L.opacity)||0)>.35||(((B=this.alpineLake)==null?void 0:B.opacity)||0)>.25||(((G=this.brandStudio)==null?void 0:G.opacity)||0)>.22||g>.22,k=(((x=this.alpineLake)==null?void 0:x.opacity)||0)>.22||(((R=this.brandStudio)==null?void 0:R.opacity)||0)>.22||g>.22;this.stage.floor&&(this.stage.floor.visible=!E),this.stage.road&&(this.stage.road.visible=!E&&c>.02),this.stage.sky&&(this.stage.sky.visible=!k),this.stage.glint&&((((_=this.brandStudio)==null?void 0:_.opacity)||0)>.22||g>.22)&&(this.stage.glint.visible=!1),this.cosmicEnv.group.visible=!k,this.scene.environmentIntensity=O.lerp(1.05,.42,g),this.studioLights&&(this.studioLights.keyLight.intensity=O.lerp(1.65,.28,g),this.studioLights.rimCool.intensity=O.lerp(1.02,.56,g),this.studioLights.rimWarm.intensity=O.lerp(.38,.14,g)),this.midnightCruise&&this.midnightCruise.update(s,this.elapsedTime,T&&c>.72,this.shot.motion),this.mirrorPortal&&this.mirrorPortal.update(s,this.elapsedTime,v&&c>.72),this.alpineLake&&this.alpineLake.update(s,this.elapsedTime,M&&c>.72),this.brandStudio&&this.brandStudio.update(s,this.elapsedTime,w&&c>.72,this.shot.motion),!w&&!v&&!M&&!T&&this.screensaverLight&&(this.screensaverLight.intensity=0),(F=(I=this.callbacks).onCinemaCut)==null||F.call(I,T?this.shot.clockCut:0),v&&this.shot.motion?this.meteor.tick(performance.now()*.001,this.camera.aspect,!0):this.meteor.visible=!1,(W=this.fireworks)==null||W.update(s,this.elapsedTime,this.camera),this.composer.render()});this.canvas=e,this.callbacks=t,this.layout="garage",this.carModel=Object.hasOwn(qt,s)?s:"su7",this.carDisplayMode=i?"solid":"particles",this.qualityKey=Fe[o]?o:"medium",this.theme=a||ei(this.carModel),this.autoRotate=!0,this.clock=new qa,this.elapsedTime=0,this.sampledCache=new Map,this.introProgress=1,this.introDuration=this.getActiveDriveInProfile().duration,this.introActive=!1,this.introWaitingForModel=!1,this.modelLoadFailed=!1,this.introCompletedNotified=!1,this.carSwitchSeq=0,this.sparkleBoost=0,this.carRaycaster=new So,this.floorPlane=new Wa(new z(0,1,0),-tt),this.clickLocalPos=new z(0,0,0),this.clickAge=99,this.hoverLocalPos=new z(0,0,0),this.hoverTargetStrength=0,this.hoverStrength=0,this.colorState=this.createColorBag(this.theme),this.colorTarget=this.createColorBag(this.theme),this.initRendererAndScene(),this.shot=new Ur(this.camera,this.controls,this.worldGroup),this.cosmicEnv=new dl,this.scene.add(this.cosmicEnv.group),this.su7Bundle=new Vn,this.worldGroup.add(this.su7Bundle.rootGroup),this.ultraBundle=new jn,this.worldGroup.add(this.ultraBundle.rootGroup),this.yu7Bundle=new $n,this.worldGroup.add(this.yu7Bundle.rootGroup),this.skynomadBundle=new al,this.worldGroup.add(this.skynomadBundle.rootGroup),this.visionGtBundle=new ll,this.worldGroup.add(this.visionGtBundle.rootGroup),this.bundles=[this.su7Bundle,this.ultraBundle,this.yu7Bundle,this.skynomadBundle,this.visionGtBundle],this.solidFX=new ul(this.stage.uniforms),this.finishProgress=i?1:0,this.paintProgress=1,this.queuedTheme=null,this.wheelAngle=0,this.lastCarX=0;for(const r of this.bundles)r.rootGroup.visible=!1;this.stage.setModel(this.carModel),this.screensaverMode="studio",this.midnightCruise=null,this.mirrorPortal=null,this.alpineLake=null,this.brandStudio=null,this.fireworks=null,this.metamorphosis=new Qr({onDissolveStart:()=>{var r,n;return(n=(r=this.callbacks).onParticleDissolve)==null?void 0:n.call(r)},onLaunch:()=>{var r,n;return(n=(r=this.callbacks).onFireworkLaunch)==null?void 0:n.call(r)},onDetonate:r=>{var n,c;return(c=(n=this.callbacks).onFireworkDetonate)==null?void 0:c.call(n,r)},onReassembleStart:()=>{var r,n;return(n=(r=this.callbacks).onParticleReassemble)==null?void 0:n.call(r)},onSolidifyStart:()=>{var r,n;return(n=(r=this.callbacks).onParticleSolidify)==null?void 0:n.call(r)},onComplete:()=>{var r,n;return(n=(r=this.callbacks).onFireworkShowComplete)==null?void 0:n.call(r)}}),this.pendingIdleParticles=null,this.particlesBuiltFor=null,this.shot.onClockShotChange=r=>{var n,c;(c=(n=this.callbacks).onCinemaShotChange)==null||c.call(n,r,Je[r])},this.meteor=Kl(),this.meteor.visible=!1,this.scene.add(this.meteor),this.bindPointerInteractions(),this.applyTheme(this.theme,!0),this.onResize(),this.setLayout(this.layout),this.ready=this.setCarModel(this.carModel,!0,!0),window.addEventListener("resize",this.handleResize),this.lastLoadingRenderAt=0,this.rafId=requestAnimationFrame(this.animate)}ensureFireworks(){if(!this.fireworks){const e=this.qualityKey==="low"?8500:14e3;this.fireworks=new Yr(e,{onLaunch:()=>{var t,s;return(s=(t=this.callbacks).onFireworkLaunch)==null?void 0:s.call(t)},onDetonate:t=>{var s,a;return(a=(s=this.callbacks).onFireworkDetonate)==null?void 0:a.call(s,t)}}),this.fireworks.setTheme(this.theme),this.fireworks.setPixelRatio(this.renderer.getPixelRatio()),this.scene.add(this.fireworks.points)}return this.fireworks}ensureMidnightCruise(){return this.midnightCruise||(this.midnightCruise=new Ml(this.screensaverLight),this.midnightCruise.setModel(this.carModel),this.midnightCruise.setTheme(this.theme),this.midnightCruise.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.midnightCruise.group)),this.midnightCruise}ensureMirrorPortal(){return this.mirrorPortal||(this.mirrorPortal=new Rl(this.screensaverLight),this.mirrorPortal.setModel(this.carModel),this.mirrorPortal.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.mirrorPortal.group)),this.mirrorPortal}ensureAlpineLake(){return this.alpineLake||(this.alpineLake=new Dl(this.screensaverLight),this.alpineLake.setModel(this.carModel),this.alpineLake.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.alpineLake.group)),this.alpineLake}ensureBrandStudio(){return this.brandStudio||(this.brandStudio=new Xl(this.screensaverLight),this.brandStudio.setModel(this.carModel),this.brandStudio.setSize(window.innerWidth,window.innerHeight,this.renderer.getPixelRatio()),this.scene.add(this.brandStudio.group)),this.brandStudio}getActiveDriveInProfile(){return qt[this.carModel]||qt.su7}setLayout(e){var s,a;const t=this.layout.startsWith("act")&&e.startsWith("act")&&this.introProgress===1&&this.layout!==e;this.layout!==e&&(this.pendingShow=null,(s=this.fireworks)==null||s.clear(),this.cancelFireworkShow()),this.layout=e,this.controls.enabled=!0,e==="clock"?this.screensaverMode==="studio"?this.ensureBrandStudio():this.screensaverMode==="portal"?this.ensureMirrorPortal():this.screensaverMode==="alpine"?this.ensureAlpineLake():this.screensaverMode==="cinema"?this.ensureMidnightCruise():this.ensureActiveCarParticles():e==="act1"?this.ensureActiveCarParticles():e==="garage"&&(this.carDisplayMode!=="solid"?this.ensureActiveCarParticles():(a=this.getActiveCarBundle())!=null&&a.prepared&&this.scheduleIdleParticles(160)),e!=="garage"&&e!=="clock"&&this.carDisplayMode!=="solid"&&this.setCarDisplayMode("solid"),e!=="garage"&&e!=="clock"&&(this.finishProgress=1),e!=="act2"&&e!=="clock"&&(this.wheelAngle=this.wheelAngle%(Math.PI*2)),this.introActive=!1,this.introWaitingForModel=!1,this.introProgress=1,this.solidFX.reset(),this.shot.setLayout(e,this.getActiveDriveInProfile(),t),this.controls.update(),this.shot.frame(1)}getActiveCarBundle(){return this.getBundleByKey(this.carModel)}getBundleByKey(e){return e==="ultra"?this.ultraBundle:e==="yu7"?this.yu7Bundle:e==="skynomad"?this.skynomadBundle:e==="visiongt"?this.visionGtBundle:this.su7Bundle}async setCarModel(e,t=!1,s=!1){var n,c,h,d,u,p,y,w,v,M,T,f,m,A,b,C;const a=Object.hasOwn(qt,e)?e:"su7",i=this.getBundleByKey(a),o=++this.carSwitchSeq;if(!i.prepared){s||(c=(n=this.callbacks).onCarModelLoading)==null||c.call(n,a,!0);try{if(await i.load(),o!==this.carSwitchSeq)return null;i.setTheme(this.theme,!0),i.setDisplayMode(this.carDisplayMode),a===this.carModel&&(this.stage.setModel(a),(h=this.midnightCruise)==null||h.setModel(a),(d=this.mirrorPortal)==null||d.setModel(a),(u=this.alpineLake)==null||u.setModel(a),(p=this.brandStudio)==null||p.setModel(a),this.shot.positions||(this.shot.positions=Ia(i))),await this.primeVehicle(i)}catch(g){return o!==this.carSwitchSeq?null:(this.stage.body||(this.modelLoadFailed=!0,this.buildParticles(this.qualityKey),this.introWaitingForModel=!1,this.introProgress=1),console.warn(a+" GLB load failed:",g),!1)}finally{!s&&o===this.carSwitchSeq&&((w=(y=this.callbacks).onCarModelLoading)==null||w.call(y,a,!1))}}if(o!==this.carSwitchSeq)return null;const r=a!==this.carModel;if(r&&this.cancelFireworkShow(),r||!i.rootGroup.visible||this.modelLoadFailed){this.carModel=a,this.stage.setModel(a),(v=this.midnightCruise)==null||v.setModel(a),(M=this.mirrorPortal)==null||M.setModel(a),(T=this.alpineLake)==null||T.setModel(a),(f=this.brandStudio)==null||f.setModel(a),this.carDisplayMode!=="solid"||this.layout==="act1"||this.layout==="clock"&&this.screensaverMode==="galaxy"||this.introWaitingForModel||!t&&this.layout!=="setup"&&this.layout!=="garage"?this.applyActiveCarParticlesToGeometry():(this.shot.positions=Ia(i),this.particlesBuiltFor=null,this.layout==="garage"&&this.scheduleIdleParticles(180)),this.modelLoadFailed=!1;for(const E of this.bundles)E.rootGroup.visible=E===i;i.setTheme(this.theme,!0),i.setDisplayMode(this.carDisplayMode),this.introWaitingForModel||!t&&this.layout!=="setup"?this.startCarDriveIn(this.introWaitingForModel):this.setLayout(this.layout)}return s?(A=(m=this.callbacks).onModelReady)==null||A.call(m,a):r&&((C=(b=this.callbacks).onCarModelChange)==null||C.call(b,a)),!0}async primeVehicle(e){if(!e.prepared){if(e.preparing)return e.preparing;e.preparing=this.warmVehicle(e);try{await e.preparing,e.prepared=!0}finally{e.preparing=null}}}ensureStudioEnvironment(){return this.envRenderTarget||(this.envRenderTarget=ir(this.renderer),this.scene.environment=this.envRenderTarget.texture),this.envRenderTarget}async warmVehicle(e){this.ensureStudioEnvironment(),this.stage.bindShell(e),ar(e,this.stage.uniforms);const t=this.renderer,s=t.getRenderTarget();let a=null;try{a=new Ke(8,8,{type:Ye});const i=t.extensions.has("KHR_parallel_shader_compile"),o=h=>i?t.compileAsync(h,this.camera,this.scene):t.compile(h,this.camera,this.scene);let r;try{t.setRenderTarget(a),r=Promise.all([o(e.solidGroup),o(this.stage.group)])}finally{t.setRenderTarget(s)}await r;const n=[e.rootGroup.visible,e.solidGroup.visible],c=t.getRenderTarget();try{e.rootGroup.visible=!0,e.solidGroup.visible=!0,t.setRenderTarget(a),t.render(this.scene,this.camera)}finally{t.setRenderTarget(c),e.rootGroup.visible=n[0],e.solidGroup.visible=n[1]}}catch(i){t.setRenderTarget(s),console.warn("Offscreen vehicle warm-up skipped:",i)}finally{a==null||a.dispose()}}ensureActiveCarParticles(){const e=this.carModel+":"+Fe[this.qualityKey].particleCount;this.particlesBuiltFor===e&&this.stage.body||this.applyActiveCarParticlesToGeometry()}scheduleIdleParticles(e=220){this.pendingIdleParticles&&(clearTimeout(this.pendingIdleParticles),this.pendingIdleParticles=null),this.pendingIdleParticles=setTimeout(()=>{this.pendingIdleParticles=null;const t=()=>{var s,a,i;(s=this.getActiveCarBundle())!=null&&s.prepared&&(this.ensureActiveCarParticles(),(i=(a=this.callbacks).onStageReady)==null||i.call(a))};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:1200}):t()},e)}applyActiveCarParticlesToGeometry(){var i,o,r,n;const e=this.getActiveCarBundle();if(!(e!=null&&e.loaded))return;const t=Fe[this.qualityKey].particleCount,s=this.carModel+":"+t;let a=this.sampledCache.get(s);if(!a){if(a=e.sampleParticles(t),!a)return;this.sampledCache.set(s,a)}this.particlesBuiltFor=s,this.stage.setModel(this.carModel),(i=this.midnightCruise)==null||i.setModel(this.carModel),(o=this.mirrorPortal)==null||o.setModel(this.carModel),(r=this.alpineLake)==null||r.setModel(this.carModel),(n=this.brandStudio)==null||n.setModel(this.carModel),this.shot.positions=a.positions,this.stage.setShape(a),this.stage.bindShell(e)}createColorBag(e){return{primary:new S(e.primary),secondary:new S(e.secondary),deep:new S(e.deep),highlight:new S(e.highlight),stardust:new S(e.stardust),ribbon:new S(e.ribbon),halo:new S(e.halo),carBody:new S(e.carBody),carShadow:new S(e.carShadow),fog:new S(e.fogColor)}}initRendererAndScene(){this.scene=new Ua,this.scene.fog=new Ao(this.theme.fogColor,.011);const e=window.innerWidth,t=window.innerHeight;if(this.camera=new Lt(45,e/Math.max(1,t),.15,620),this.camera.position.copy(this.getActiveDriveInProfile().camEnd),this.renderer=new To({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setSize(e,t,!1),this.renderer.toneMapping=Co,this.renderer.toneMappingExposure=.96,this.renderer.outputColorSpace=_t,this.envRenderTarget=null,this.scene.environment=null,this.scene.environmentIntensity=1.05,this.studioLights=or(this.scene),this.screensaverLight=new zt("#e8f1ff",0,28,1.35),this.screensaverLight.position.set(0,3.65,.72),this.scene.add(this.screensaverLight),this.controls=new Uo(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.rotateSpeed=.65,this.controls.zoomSpeed=.85,this.controls.minDistance=4.8,this.controls.maxDistance=38,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.copy(this.getActiveDriveInProfile().tgtEnd),this.worldGroup=new j,this.scene.add(this.worldGroup),this.composer=new hr(this.renderer),this.renderPass=new dr(this.scene,this.camera),this.bloomPass=new Ft(new Q(e,t),.43,.42,.48),this.bloomFireflyUniform={value:0},this.bloomPass.materialHighPassFilter){const s=this.bloomPass.materialHighPassFilter;s.uniforms.uFireflyCap=this.bloomFireflyUniform,s.fragmentShader=s.fragmentShader.replace("uniform float smoothWidth;",`uniform float smoothWidth;
uniform float uFireflyCap;`).replace("gl_FragColor = mix( outputColor, texel, alpha );",`vec3 safeRgb = (any(isnan(texel.rgb)) || any(isinf(texel.rgb))) ? vec3(0.0) : max(texel.rgb, vec3(0.0));
vec3 bloomSrc = safeRgb / (1.0 + max(safeRgb.r, max(safeRgb.g, safeRgb.b)) * 0.48 * uFireflyCap);
gl_FragColor = mix( outputColor, vec4(bloomSrc, texel.a), alpha );`),s.needsUpdate=!0}this.stage=new Nr(this.scene,this.worldGroup,Fe[this.qualityKey]),this.mirrorPass={enabled:!0,needsSwap:!1,clear:!1,renderToScreen:!1,setSize(){},render:s=>{var a,i,o,r;(a=this.mirrorPortal)!=null&&a.group.visible&&this.mirrorPortal.renderReflection(s,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.meteor]),(i=this.alpineLake)!=null&&i.group.visible&&this.alpineLake.renderReflection(s,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor]),(o=this.brandStudio)!=null&&o.group.visible&&this.brandStudio.renderReflection(s,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor]),(r=this.midnightCruise)!=null&&r.group.visible&&this.midnightCruise.renderReflection(s,this.scene,this.renderPass.camera,[this.stage.floor,this.stage.road,this.stage.reflection,this.stage.mist,this.stage.sky,this.cosmicEnv.group,this.meteor])}},this.composer.addPass(this.mirrorPass),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.stage.grade)}buildParticles(e){var s;const t=Fe[e]||Fe.medium;if(!this.modelLoadFailed||(s=this.getActiveCarBundle())!=null&&s.loaded)this.applyActiveCarParticlesToGeometry();else{const a=gr(t.particleCount);this.shot.positions=a.carPositions,this.stage.setShape({positions:a.carPositions,normals:a.carNormals,roles:a.carRoles})}}raycastCarAtNDC(e,t){const s=this.getActiveCarBundle();if(!(s!=null&&s.loaded)||s.raycastMeshes.length===0)return null;this.carRaycaster.setFromCamera(new Q(e,t),this.camera);const a=this.carRaycaster.intersectObjects(s.raycastMeshes,!1);if(a.length===0)return null;const i=a[0],o=i.point.clone(),r=this.worldGroup.worldToLocal(o.clone());return{worldPt:o,localPt:r,part:i.object.userData.su7Part||"body_paint"}}raycastFloorOrAirAtNDC(e,t){this.carRaycaster.setFromCamera(new Q(e,t),this.camera);const s=new z;if(this.carRaycaster.ray.intersectPlane(this.floorPlane,s)&&s.length()<34)return{worldPt:s,onFloor:!0};const a=new z;return this.carRaycaster.ray.at(12,a),{worldPt:a,onFloor:!1}}triggerSolidCarShowroomClick(e=new z(0,-.35,0)){this.solidFX.triggerClick(e),this.callbacks.onClickEffect&&this.callbacks.onClickEffect(!0)}triggerCarShockwave(e=new z(0,-.35,0),t=null){if(this.carDisplayMode==="solid"){this.triggerSolidCarShowroomClick(e);return}this.clickLocalPos.copy(e),this.clickAge=0;const s=t||this.worldGroup.localToWorld(e.clone());this.cosmicEnv&&this.cosmicEnv.triggerClickBurst(s,!0),this.callbacks.onClickEffect&&this.callbacks.onClickEffect(!0)}bindPointerInteractions(){let e=0,t=0,s=0,a=0;this.canvas.addEventListener("pointermove",i=>{var d,u,p,y,w;const o=performance.now();if(o-a<22)return;a=o;const r=this.canvas.getBoundingClientRect(),n=(i.clientX-r.left)/r.width*2-1,c=-((i.clientY-r.top)/r.height)*2+1;if(!this.introActive&&(!this.metamorphosis.active||this.metamorphosis.carPresence>.7)){const v=this.raycastCarAtNDC(n,c);if(v){this.canvas.style.cursor="pointer",this.carDisplayMode==="solid"?(this.hoverTargetStrength=0,this.solidFX.setHover(v.localPt),(d=this.cosmicEnv)==null||d.setFloorHover(null,!1)):(this.solidFX.setHover(null),this.hoverLocalPos.lerp(v.localPt,.45),this.hoverTargetStrength=1,(u=this.cosmicEnv)==null||u.setFloorHover(v.worldPt,!0),(p=this.cosmicEnv)==null||p.emitPointerTrail(v.worldPt));return}}this.hoverTargetStrength=0,this.solidFX.setHover(null);const h=this.raycastFloorOrAirAtNDC(n,c);(y=this.cosmicEnv)==null||y.setFloorHover(h.worldPt,h.onFloor),(w=this.cosmicEnv)==null||w.emitPointerTrail(h.worldPt),this.canvas.style.cursor="grab"}),this.canvas.addEventListener("pointerleave",()=>{var i;this.hoverTargetStrength=0,this.solidFX.setHover(null),(i=this.cosmicEnv)==null||i.setFloorHover(null,!1)}),this.canvas.addEventListener("pointerdown",i=>{e=i.clientX,t=i.clientY,s=performance.now()}),this.canvas.addEventListener("pointerup",i=>{var p,y,w;const o=Math.hypot(i.clientX-e,i.clientY-t),r=performance.now()-s;if(o>8||r>400)return;const n=this.canvas.getBoundingClientRect(),c=(i.clientX-n.left)/n.width*2-1,h=-((i.clientY-n.top)/n.height)*2+1,d=!this.metamorphosis.active||this.metamorphosis.carPresence>.7?this.raycastCarAtNDC(c,h):null;if(d){this.triggerCarShockwave(d.localPt,d.worldPt);return}const u=this.raycastFloorOrAirAtNDC(c,h);if((p=this.cosmicEnv)==null||p.triggerClickBurst(u.worldPt,!1),this.carDisplayMode!=="solid"){const v=this.worldGroup.worldToLocal(u.worldPt.clone()).clampLength(0,4.8);this.clickLocalPos.copy(v),this.clickAge=0}this.triggerSparkle(),(w=(y=this.callbacks).onClickEffect)==null||w.call(y,!1)})}setCarDisplayMode(e){this.cancelFireworkShow(),this.carDisplayMode=e==="solid"?"solid":"particles",this.carDisplayMode!=="solid"&&this.ensureActiveCarParticles();for(const t of this.bundles)t.setDisplayMode(this.carDisplayMode);this.solidFX.reset(),this.hoverTargetStrength=0,this.clickAge=99,this.callbacks.onCarDisplayModeChange&&this.callbacks.onCarDisplayModeChange(this.carDisplayMode)}setScreensaverMode(e){var a,i;const t=e==="studio"?"studio":e==="cinema"?"cinema":e==="galaxy"?"galaxy":e==="alpine"?"alpine":"portal";this.screensaverMode=t,this.layout==="clock"&&(t==="studio"?this.ensureBrandStudio():t==="portal"?this.ensureMirrorPortal():t==="alpine"?this.ensureAlpineLake():t==="cinema"?this.ensureMidnightCruise():this.ensureActiveCarParticles()),this.shot.setClockMode(t);const s=t==="studio"?this.brandStudio?this.brandStudio.getMood():De[0]:t==="alpine"?this.alpineLake?this.alpineLake.getMood():Xe[0]:t==="cinema"?this.midnightCruise?this.midnightCruise.getMood():qe[0]:this.mirrorPortal?this.mirrorPortal.getMood():_e[Qt()];return(i=(a=this.callbacks).onScreensaverModeChange)==null||i.call(a,t,s),t}toggleScreensaverMode(){const e=["studio","portal","alpine","cinema","galaxy"],t=e.indexOf(this.screensaverMode);return this.setScreensaverMode(e[(t+1)%e.length])}cyclePortalMood(){var t,s;const e=this.screensaverMode==="studio"?this.ensureBrandStudio().cycleMood():this.screensaverMode==="alpine"?this.ensureAlpineLake().cycleMood():this.screensaverMode==="cinema"?this.ensureMidnightCruise().cycleMood():this.ensureMirrorPortal().cycleMood();return(s=(t=this.callbacks).onPortalMoodChange)==null||s.call(t,e),e}setPortalMood(e,t=!1){var i,o,r,n,c,h,d,u;if(this.screensaverMode==="studio"){const p=typeof e=="string"?Math.max(0,De.findIndex(w=>w.id===e)):e,y=this.ensureBrandStudio().setMood(p,t);return(o=(i=this.callbacks).onPortalMoodChange)==null||o.call(i,y),y}if(this.screensaverMode==="alpine"){const p=typeof e=="string"?Math.max(0,Xe.findIndex(w=>w.id===e)):e,y=this.ensureAlpineLake().setMood(p,t);return(n=(r=this.callbacks).onPortalMoodChange)==null||n.call(r,y),y}if(this.screensaverMode==="cinema"){const p=typeof e=="string"?Math.max(0,qe.findIndex(w=>w.id===e)):e,y=this.ensureMidnightCruise().setMood(p,t);return(h=(c=this.callbacks).onPortalMoodChange)==null||h.call(c,y),y}const s=typeof e=="string"?Math.max(0,_e.findIndex(p=>p.id===e)):e,a=this.ensureMirrorPortal().setMood(s,t);return(u=(d=this.callbacks).onPortalMoodChange)==null||u.call(d,a),a}nextClockShot(){this.screensaverMode==="cinema"&&this.shot.nextClockShot()}setClockShot(e,t=!1){this.screensaverMode!=="cinema"&&this.setScreensaverMode("cinema"),this.shot.setClockShot(e,t)}getCinemaState(){const e=Je[this.shot.clockShot]||Je[0],t=this.screensaverMode==="studio"?this.brandStudio?this.brandStudio.getMood():De[0]:this.screensaverMode==="alpine"?this.alpineLake?this.alpineLake.getMood():Xe[0]:this.screensaverMode==="cinema"?this.midnightCruise?this.midnightCruise.getMood():qe[0]:this.mirrorPortal?this.mirrorPortal.getMood():_e[Qt()];return{mode:this.screensaverMode,mood:t.id,moodName:t.name,studioOpacity:this.brandStudio?this.brandStudio.opacity:0,portalOpacity:this.mirrorPortal?this.mirrorPortal.opacity:0,alpineOpacity:this.alpineLake?this.alpineLake.opacity:0,wheelAngle:this.wheelAngle,shot:this.shot.clockShot,code:e.code,name:e.name,cut:this.shot.clockCut,manual:this.shot.manual,cruiseOpacity:this.midnightCruise?this.midnightCruise.opacity:0,scroll:this.midnightCruise?this.midnightCruise.scroll:0}}resetCamera(){this.setLayout(this.layout)}applyTheme(e,t=!1){var i,o;if(!t&&this.paintProgress<1){this.queuedTheme=e.id===this.theme.id?null:e;return}if(this.queuedTheme=null,!t&&e.id===this.theme.id)return;const s=this.getActiveCarBundle().targetPaintColor,a=this.stage.uniforms;a.uPaintDelta.value.setFromColor(s).negate(),this.paintProgress=t?1:0,a.uPaintPhase.value=this.paintProgress,this.theme=e,this.colorTarget=this.createColorBag(e),t&&(Object.keys(this.colorState).forEach(r=>this.colorState[r].copy(this.colorTarget[r])),this.syncColorUniforms()),(i=this.fireworks)==null||i.setTheme(e);for(const r of this.bundles)r.setTheme(e,t);a.uPaintDelta.value.add(new z().setFromColor(this.getActiveCarBundle().targetPaintColor)),this.stage.setTheme(e,t?1:0),(o=this.midnightCruise)==null||o.setTheme(e)}syncColorUniforms(){this.cosmicEnv&&this.cosmicEnv.setColors(this.colorState.primary,this.colorState.secondary,this.colorState.highlight,this.colorState.stardust),this.scene&&this.scene.fog&&this.scene.fog.color.copy(this.colorState.fog)}setQuality(e){if(!Fe[e]||e===this.qualityKey)return;this.qualityKey=e;const t=Fe[e];this.buildParticles(e),this.stage.setQuality(t),this.syncColorUniforms(),this.onResize()}setAutoRotate(e){this.autoRotate=e}startCarDriveIn(e=!0){var s;this.ensureActiveCarParticles();const t=this.getActiveDriveInProfile();this.solidFX.reset(),this.pendingShow=null,(s=this.fireworks)==null||s.clear(),this.cancelFireworkShow(),this.shot.setLayout(this.layout,t,!1),this.introDuration=t.duration,this.introWaitingForModel=!this.getActiveCarBundle().prepared&&!this.modelLoadFailed,this.introProgress=0,this.introActive=!this.introWaitingForModel,this.introCompletedNotified=!e,this.clickAge=99,this.shot.drive(0)}replayIntro(){this.startCarDriveIn(!0)}snapIntroAt(e){this.introProgress=O.clamp(e,0,1),this.introWaitingForModel=!1,this.introActive=!1,this.shot.drive(this.introProgress)}triggerFireworks(e="你好 2027"){if(this.layout==="act4"&&this.shot.glide){this.pendingShow=e;return}this.pendingShow=null,this.ensureFireworks().launchShow(e,this.camera,this.controls.target,this.layout==="act4")}triggerFireworkMetamorphosis(){var t;if(this.layout==="clock")return!1;const e=this.getActiveCarBundle();return!(e!=null&&e.prepared)&&!this.modelLoadFailed?!1:(this.ensureActiveCarParticles(),this.pendingShow=null,(t=this.fireworks)==null||t.clear(),this.introActive=!1,this.introProgress=1,this.solidFX.reset(),this.hoverTargetStrength=0,this.clickAge=99,this.shot.manual=!1,this.metamorphosis.start({startSolid:this.carDisplayMode==="solid"&&e.prepared===!0,theme:this.theme}),document.body.classList.add("fw-show"),!0)}cancelFireworkShow(){var s,a;if(document.body.classList.remove("fw-show"),!((s=this.metamorphosis)!=null&&s.active))return;const e=this.metamorphosis.returnToSolid;this.metamorphosis.cancel(),this.shot.fireworkSky=0,this.finishProgress=this.carDisplayMode==="solid"||e?1:0;const t=(a=this.stage)==null?void 0:a.uniforms;t&&(t.uFwActive.value=0,t.uFwTime.value=0,t.uFwFlash.value=0)}snapFireworkShowAt(e,t=!0){var s;this.ensureActiveCarParticles(),(s=this.fireworks)==null||s.clear(),this.introActive=!1,this.introProgress=1,this.shot.manual=!1,this.metamorphosis.snapAt(e,{startSolid:t,theme:this.theme}),this.shot.fireworkSky=this.metamorphosis.skyCamera,this.shot.park(0,!1),this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,this.shot.frame(1)}triggerSparkle(){this.sparkleBoost=1}applyHandOrbit(e,t,s){if(this.shot.manual=!0,this.worldGroup.rotation.y+=e*2.4,Math.abs(t)>.001||Math.abs(s)>.001){const a=this.camera.position.clone().sub(this.controls.target),i=new Yt().setFromVector3(a);i.phi=O.clamp(i.phi-t*1.4,.35,Math.PI*.49),i.radius=O.clamp(i.radius+s*12,5.2,this.controls.maxDistance),a.setFromSpherical(i),this.camera.position.copy(this.controls.target).add(a)}}handlePinchAction(e,t){const s=this.raycastCarAtNDC(e,t);return this.triggerCarShockwave(s==null?void 0:s.localPt),this.triggerSparkle(),"sparkle"}onResize(){var o,r,n,c;const e=window.innerWidth,t=window.innerHeight,s=Fe[this.qualityKey]||Fe.medium,a=Math.min(window.devicePixelRatio||1,s.maxPixelRatio);this.shot.resize(),this.renderer.setPixelRatio(a),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(a),this.composer.setSize(e,t);const i=Math.min(.75*a,s.bloomResolutionScale*1.4);this.bloomPass.setSize(Math.max(1,Math.floor(e*i)),Math.max(1,Math.floor(t*i))),this.stage.setSize(e,t,a),(o=this.mirrorPortal)==null||o.setSize(e,t,a),(r=this.alpineLake)==null||r.setSize(e,t,a),(n=this.brandStudio)==null||n.setSize(e,t,a),(c=this.midnightCruise)==null||c.setSize(e,t,a),this.cosmicEnv&&this.cosmicEnv.setPixelRatio(a),this.fireworks&&this.fireworks.setPixelRatio(a)}capturePosterFrame(){const s=document.createElement("canvas");s.width=1440,s.height=1e3;const a=this.camera.clone();a.aspect=1440/1e3,a.position.sub(this.controls.target).setLength(this.shot.baseDistance).add(this.controls.target);const{renderer:i,stage:o,composer:r,fireworks:n}=this,c=i.getSize(new Q),h=i.getPixelRatio(),d=n?n.points.visible:!1,u=this.midnightCruise?this.midnightCruise.group.visible:!1,p=this.mirrorPortal?this.mirrorPortal.group.visible:!1,y=this.alpineLake?this.alpineLake.group.visible:!1,w=this.brandStudio?this.brandStudio.group.visible:!1,v=this.meteor.visible,M=this.introProgress,T=o.uniforms.uSolid.value,f=o.uniforms.uFwActive.value,m=o.uniforms.uFwFlash.value,A=this.worldGroup.position.x,b=this.getActiveCarBundle(),C=[b.solidGroup,b.occluderGroup,o.group,o.carEffects],g=C.map(E=>E.visible);try{this.worldGroup.position.x=0,o.uniforms.uFwActive.value=0,o.uniforms.uFwFlash.value=0,this.shot.frame(1,a),i.setDrawingBufferSize(1440,1e3,1),r.setSize(1440/h,1e3/h),this.renderPass.camera=a,n&&(n.points.visible=!1),this.midnightCruise&&(this.midnightCruise.group.visible=!1),this.mirrorPortal&&(this.mirrorPortal.group.visible=!1),this.alpineLake&&(this.alpineLake.group.visible=!1),this.brandStudio&&(this.brandStudio.group.visible=!1),this.meteor.visible=!1,b.solidGroup.visible=!!b.prepared,b.occluderGroup.visible=!b.prepared,o.group.visible=o.carEffects.visible=!0,o.setSize(1440,1e3,1),o.update(a,1,this.elapsedTime,1,b.prepared?1:0,this.cosmicEnv,!1),r.render(),s.getContext("2d").drawImage(this.canvas,0,0)}finally{this.midnightCruise&&(this.midnightCruise.group.visible=u),this.mirrorPortal&&(this.mirrorPortal.group.visible=p),this.alpineLake&&(this.alpineLake.group.visible=y),this.brandStudio&&(this.brandStudio.group.visible=w),this.meteor.visible=v,this.worldGroup.position.x=A,this.renderPass.camera=this.camera,n&&(n.points.visible=d),C.forEach((E,k)=>{E.visible=g[k]}),o.uniforms.uFwActive.value=f,o.uniforms.uFwFlash.value=m,i.setDrawingBufferSize(c.x,c.y,h),this.onResize(),o.update(this.camera,M,this.elapsedTime,1,T,this.cosmicEnv),r.render()}return s}dispose(){var e,t,s,a,i,o;this.pendingIdleParticles&&clearTimeout(this.pendingIdleParticles),cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),(e=this.fireworks)==null||e.dispose(),(t=this.midnightCruise)==null||t.dispose(),(s=this.mirrorPortal)==null||s.dispose(),(a=this.alpineLake)==null||a.dispose(),(i=this.brandStudio)==null||i.dispose(),this.meteor.geometry.dispose(),this.meteor.material.dispose(),(o=this.cosmicEnv)==null||o.dispose(),this.envRenderTarget&&this.envRenderTarget.dispose(),this.stage.dispose(),this.bloomPass.dispose(),this.controls.dispose(),this.composer.dispose(),this.renderer.dispose()}}const oe={F1:43.65,G1:49,Ab1:51.91,A1:55,Bb1:58.27,B1:61.74,C2:65.41,Db2:69.3,D2:73.42,Eb2:77.78,E2:82.41,F2:87.31,"F#2":92.5,G2:98,Ab2:103.83,A2:110,Bb2:116.54,B2:123.47,C3:130.81,Db3:138.59,D3:146.83,Eb3:155.56,E3:164.81,F3:174.61,"F#3":185,G3:196,Ab3:207.65,A3:220,Bb3:233.08,B3:246.94,C4:261.63,Db4:277.18,D4:293.66,Eb4:311.13,E4:329.63,F4:349.23,"F#4":369.99,G4:392,Ab4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,Db5:554.37,D5:587.33,Eb5:622.25,E5:659.25,F5:698.46,"F#5":739.99,G5:783.99,Ab5:830.61,A5:880,Bb5:932.33,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51},Ue=[{id:"soft",short:"柔和",name:"星野柔光 · 柔和舒缓",bpm:74,style:"soft",bars:[{bass:"D2",pad:["D3","A3","E4","F#4"],keys:{0:"F#4",3:"A4",6:"E5",10:"D5",14:"A4"},melody:{4:"A5",12:"F#5"}},{bass:"B1",pad:["B2","F#3","D4","A4"],keys:{0:"D4",3:"F#4",6:"A4",10:("C#5"in oe,"Db5"),14:"A4"},melody:{4:"E5",10:"D5"}},{bass:"G1",pad:["G2","D3","A3","B3","F#4"],keys:{0:"B4",3:"D5",6:"F#5",10:"A5",14:"F#5"},melody:{2:"B5",12:"A5"}},{bass:"A1",pad:["A2","E3","B3","Db4","F#4"],keys:{0:"Db5",3:"E5",6:"A5",10:"F#5",14:"E5"},melody:{6:"E5",12:"Db5"}},{bass:"D2",pad:["D3","F#3","A3","E4"],keys:{0:"A4",4:"E5",7:"F#5",10:"A5",14:"E5"},melody:{0:"D6",8:"A5",12:"F#5"}},{bass:"B1",pad:["B2","D3","F#3","A3","E4"],keys:{0:"F#4",3:"A4",6:"D5",10:"E5",14:"D5"},melody:{2:"A5",10:"F#5"}},{bass:"G1",pad:["G2","B2","D3","F#3","A3"],keys:{0:"D4",3:"A4",6:"B4",10:"D5",14:"F#5"},melody:{4:"A5",12:"B5"}},{bass:"A1",pad:["A2","E3","G3","B3","D4"],keys:{0:"E4",4:"A4",8:"B4",12:"E5"},melody:{0:"A5",8:"F#5",14:"E5"}}]},{id:"sport",short:"运动",name:"疾风赛道 · 运动燃感",bpm:124,style:"sport",bars:[{bass:"F1",bassHigh:"F2",pad:["F3","Ab3","C4","G4"],lead:{0:"C5",3:"Eb5",6:"F5",10:"G5",12:"Ab5",14:"G5"},arp:["F4","C5","Ab4","Eb5","F4","C5","G4","Eb5"]},{bass:"Db2",bassHigh:"Db3",pad:["Db3","F3","Ab3","C4"],lead:{0:"F5",3:"Eb5",6:"C5",10:"Ab4",14:"Bb4"},arp:["Db4","Ab4","F4","C5","Db4","Ab4","F4","Eb5"]},{bass:"Ab1",bassHigh:"Ab2",pad:["Ab2","Eb3","G3","C4"],lead:{0:"C5",3:"Eb5",6:"G5",10:"Ab5",12:"Bb5",14:"Ab5"},arp:["Ab4","Eb5","C5","G5","Ab4","Eb5","C5","F5"]},{bass:"Eb2",bassHigh:"Eb3",pad:["Eb3","G3","Bb3","F4"],lead:{0:"G5",4:"F5",8:"Eb5",12:("D5"in oe,"Bb4"),14:"C5"},arp:["Eb4","Bb4","G4","F5","Eb4","Bb4","G4","Eb5"]},{bass:"F1",bassHigh:"F2",pad:["F3","C4","Eb4","Ab4"],lead:{0:"Ab5",3:"G5",6:"F5",8:"C6",11:"Bb5",14:"Ab5"},arp:["F4","Ab4","C5","F5","Eb5","C5","Ab4","G4"]},{bass:"Db2",bassHigh:"Db3",pad:["Db3","Ab3","C4","F4"],lead:{0:"F5",3:"Ab5",6:"Bb5",10:"Ab5",14:"G5"},arp:["Db4","F4","Ab4","C5","F5","C5","Ab4","F4"]},{bass:"Bb1",bassHigh:"Bb2",pad:["Bb2","F3","Ab3","Db4"],lead:{0:"F5",3:"Eb5",6:"Db5",10:"Eb5",12:"F5",14:"G5"},arp:["Bb3","F4","Ab4","Db5","F5","Db5","Ab4","F4"]},{bass:"C2",bassHigh:"C3",pad:["C3","G3","Bb3","Eb4"],lead:{0:"G5",3:"Ab5",6:"Bb5",10:"C6",14:"G5"},arp:["C4","G4","Bb4","Eb5","G5","Eb5","C5","Bb4"],fill:!0}]},{id:"drive",short:"巡航",name:"午夜巡航 · 公路驾驶",bpm:104,style:"drive",bars:[{bass:"A1",bassOct:"A2",pad:["A3","C4","E4","B4"],arp:["E4","A4","C5","E5","B4","A4","E4","C5"],hook:{0:"E5",6:"D5",8:"C5",14:"B4"}},{bass:"F1",bassOct:"F2",pad:["F3","A3","C4","E4"],arp:["C4","F4","A4","C5","E5","C5","A4","G4"],hook:{0:"A4",6:"C5",8:"E5",14:"D5"}},{bass:"C2",bassOct:"C3",pad:["C3","G3","B3","E4"],arp:["G4","B4","C5","E5","G5","E5","D5","B4"],hook:{0:"G5",6:"E5",8:"D5",14:"C5"}},{bass:"G1",bassOct:"G2",pad:["G3","B3","D4","E4"],arp:["D4","G4","B4","D5","E5","D5","B4","A4"],hook:{0:"B4",6:"D5",10:"E5",14:"D5"}},{bass:"D2",bassOct:"D3",pad:["D3","F3","A3","E4"],arp:["A4","D5","E5","F5","A5","F5","E5","D5"],hook:{0:"F5",6:"E5",8:"D5",12:"C5",14:"A4"}},{bass:"F1",bassOct:"F2",pad:["F3","A3","C4","G4"],arp:["C4","F4","A4","E5","G5","E5","C5","A4"],hook:{0:"C5",6:"E5",10:"G5",14:"E5"}},{bass:"E2",bassOct:"E3",pad:["E3","G3","B3","D4"],arp:["B4","D5","E5","G5","B5","G5","E5","D5"],hook:{0:"E5",4:"G5",8:"B5",14:"A5"}},{bass:"G1",bassOct:"G2",pad:["G3","C4","D4","G4"],arp:["D4","G4","A4","B4","D5","B4","A4","G4"],hook:{0:"G5",6:"E5",10:"D5",14:"B4"},fill:!0}]}];Ue.map((l,e)=>({index:e,id:l.id,short:l.short,name:l.name}));class jl{constructor(){this.ctx=null,this.masterGain=null,this.musicBus=null,this.compressor=null,this.reverbSend=null,this.delayLeft=null,this.delayRight=null,this.noiseBuffer=null,this.desiredOn=!0,this.enabled=!1,this.trackIndex=0,this.barIndex=0,this.stepInBar=0,this.timerId=null,this.nextStepTime=0}buildReverbImpulse(e,t=2.3,s=2.6){const a=e.sampleRate,i=Math.floor(a*t),o=e.createBuffer(2,i,a);for(let r=0;r<2;r++){const n=o.getChannelData(r);let c=0;for(let h=0;h<i;h++){const d=h/i,u=Math.pow(1-d,s)*Math.min(1,h/(a*.018)),p=Math.random()*2-1,y=.24+.55*d;c=c*y+p*(1-y),n[h]=c*u}}return o}buildNoiseBuffer(e){const t=Math.floor(e.sampleRate*1),s=e.createBuffer(1,t,e.sampleRate),a=s.getChannelData(0);for(let i=0;i<t;i++)a[i]=Math.random()*2-1;return s}ensureContext(){if(this.ctx)return!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;const t=new e;this.ctx=t,this.noiseBuffer=this.buildNoiseBuffer(t),this.masterGain=t.createGain(),this.masterGain.gain.value=1e-4,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=3.8,this.compressor.attack.value=.008,this.compressor.release.value=.18,this.musicBus=t.createGain(),this.musicBus.gain.value=1,this.musicBus.connect(this.masterGain),this.masterGain.connect(this.compressor),this.compressor.connect(t.destination);const s=t.createConvolver();s.buffer=this.buildReverbImpulse(t,2.35,2.5);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=3200;const i=t.createGain();i.gain.value=.36,this.reverbSend=t.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(s),s.connect(a),a.connect(i),i.connect(this.musicBus),this.delayLeft=t.createDelay(1.2),this.delayRight=t.createDelay(1.2),this.delayLeft.delayTime.value=.36,this.delayRight.delayTime.value=.27;const o=t.createGain(),r=t.createGain();o.gain.value=.34,r.gain.value=.34;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2300;const c=t.createGain();c.gain.value=.28;const h=t.createStereoPanner?t.createStereoPanner():null,d=t.createStereoPanner?t.createStereoPanner():null;return h&&d?(h.pan.value=-.58,d.pan.value=.58,this.delayLeft.connect(n),n.connect(o),o.connect(this.delayRight),this.delayRight.connect(r),r.connect(this.delayLeft),this.delayLeft.connect(h),this.delayRight.connect(d),h.connect(c),d.connect(c)):(this.delayLeft.connect(n),n.connect(o),o.connect(this.delayLeft),n.connect(c)),c.connect(this.musicBus),!0}getCurrentTrackIndex(){return this.trackIndex}getCurrentTrack(){return Ue[this.trackIndex]}getCurrentTrackName(){return Ue[this.trackIndex].name}syncDelayToTrack(e){if(!this.ctx||!this.delayLeft||!this.delayRight)return;const t=60/e.bpm,s=this.ctx.currentTime;this.delayLeft.delayTime.setTargetAtTime(t*.75,s,.08),this.delayRight.delayTime.setTargetAtTime(t*.5,s,.08)}async tryAutoUnlock(){return!this.desiredOn||this.enabled?this.enabled:(await this.start(),this.enabled)}async toggle(){return this.enabled?(this.desiredOn=!1,this.stop(),!1):(this.desiredOn=!0,await this.start(),this.enabled)}async start(){if(!this.ensureContext())return!1;if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return!1}if(this.ctx.state!=="running")return!1;this.enabled=!0,this.syncDelayToTrack(Ue[this.trackIndex]);const e=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.42,e,.28),this.nextStepTime=e+.06,this.timerId||(this.timerId=setInterval(()=>this.scheduler(),45)),!0}stop(){if(this.enabled=!1,this.timerId&&(clearInterval(this.timerId),this.timerId=null),this.ctx&&this.masterGain){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(1e-4,e,.14)}}async setTrack(e){const t=(e%Ue.length+Ue.length)%Ue.length;if(this.trackIndex=t,this.barIndex=0,this.stepInBar=0,this.desiredOn=!0,!this.enabled)await this.start();else if(this.ctx){const s=this.ctx.currentTime;this.syncDelayToTrack(Ue[this.trackIndex]),this.musicBus.gain.cancelScheduledValues(s),this.musicBus.gain.setTargetAtTime(.12,s,.035),this.musicBus.gain.setTargetAtTime(1,s+.09,.12),this.nextStepTime=s+.08}return this.getCurrentTrackName()}async nextTrack(){return this.setTrack(this.trackIndex+1)}routeTo(e,{dry:t=1,rev:s=0,delay:a=0,pan:i=0}={}){let o=e;if(i!==0&&this.ctx.createStereoPanner){const r=this.ctx.createStereoPanner();r.pan.value=i,e.connect(r),o=r}if(t>0)if(t===1)o.connect(this.musicBus);else{const r=this.ctx.createGain();r.gain.value=t,o.connect(r),r.connect(this.musicBus)}if(s>0&&this.reverbSend){const r=this.ctx.createGain();r.gain.value=s,o.connect(r),r.connect(this.reverbSend)}if(a>0&&this.delayLeft){const r=this.ctx.createGain();r.gain.value=a,o.connect(r),r.connect(this.delayLeft)}}scheduler(){if(!this.enabled||!this.ctx)return;const e=Ue[this.trackIndex],t=60/e.bpm/4;for(;this.nextStepTime<this.ctx.currentTime+.22;){const s=e.bars[this.barIndex],a=this.stepInBar,i=this.nextStepTime;e.style==="soft"?this.scheduleSoftStep(s,a,i,t):e.style==="sport"?this.scheduleSportStep(s,a,i,t):this.scheduleDriveStep(s,a,i,t),this.nextStepTime+=t,this.stepInBar++,this.stepInBar>=16&&(this.stepInBar=0,this.barIndex=(this.barIndex+1)%e.bars.length)}}scheduleSoftStep(e,t,s,a){var n,c;const i=a*16;t===0&&(this.playVelvetPad(e.pad,s,i*1.12,540,.055),oe[e.bass]&&this.playWarmSub(oe[e.bass],s,i*.96,.14)),t===8&&oe[e.bass]&&this.playWarmSub(oe[e.bass],s,a*7.2,.085);const o=(n=e.keys)==null?void 0:n[t];if(o&&oe[o]){const h=(t%4-1.5)*.18;this.playFeltRhodes(oe[o],s,a*5.2,.125,h)}const r=(c=e.melody)==null?void 0:c[t];r&&oe[r]&&this.playFeltRhodes(oe[r],s,a*6.8,.082,-.22),(t===4||t===12)&&this.playSoftBrush(s,.015)}scheduleSportStep(e,t,s,a){var h,d;const i=a*16,o=t%4===0,r=t===4||t===12;if(t===0&&this.playSidechainPad(e.pad,s,i*1.04,1450,.052,a*4),o&&this.playPunchyKick(s,.34,152,44),r&&this.playTightClap(s,.155),t%2===0){const u=t%4===2;this.playHiHat(s,u?.095:.036,u?.062:.032,u?.22:-.15)}else(t===15||e.fill&&t>=12)&&this.playHiHat(s,.055,.038,.12);e.fill&&(t===13||t===14||t===15)&&this.playTightClap(s,.09+(t-12)*.035);const n=t%4===2||t===15?oe[e.bassHigh]:oe[e.bass];if(n){const u=o?.35:t%4===1?.82:1;this.playSportBass(n,s,a*.92,.165*u)}if(t%2===0){const u=(h=e.arp)==null?void 0:h[t>>1];if(u&&oe[u]){const p=t%4===0?-.35:.35;this.playSynthPluck(oe[u],s,a*1.9,.072,2900,p)}}const c=(d=e.lead)==null?void 0:d[t];c&&oe[c]&&this.playSportLead(oe[c],s,a*2.8,.105)}scheduleDriveStep(e,t,s,a){var r,n;const i=a*16;if(t===0&&this.playJunoPad(e.pad,s,i*1.08,980,.062),(t===0||t===8||t===10)&&this.playPunchyKick(s,t===10?.22:.32,128,42),(t===4||t===12)&&this.playGatedSnare(s,.21),e.fill&&(t===14||t===15)&&this.playGatedSnare(s,.14),t%2===0&&this.playHiHat(s,t%4===2?.075:.045,t%4===2?.048:.028,.18),t%2===0){const c=t===6||t===14,h=oe[c?e.bassOct:e.bass];h&&this.playMoogCruiseBass(h,s,a*1.85,c?.145:.175)}if(t%2===0){const c=(r=e.arp)==null?void 0:r[t>>1];if(c&&oe[c]){const h=(t>>1)%2===0?-.32:.32;this.playSynthPluck(oe[c],s,a*2.4,.078,2400,h)}}const o=(n=e.hook)==null?void 0:n[t];o&&oe[o]&&this.playDriveLead(oe[o],s,a*4.2,.092)}playVelvetPad(e,t,s,a,i){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(a*.65,t),o.frequency.linearRampToValueAtTime(a*1.35,t+s*.5),o.frequency.exponentialRampToValueAtTime(a*.55,t+s),o.Q.value=.7;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.85),r.gain.setValueAtTime(i*.9,t+s*.68),r.gain.exponentialRampToValueAtTime(5e-4,t+s),o.connect(r),this.routeTo(r,{dry:.75,rev:.65,delay:.15}),e.forEach((n,c)=>{const h=oe[n];if(!h)return;const d=this.ctx.createOscillator();d.type=c%2===0?"triangle":"sine",d.frequency.setValueAtTime(h,t),d.detune.setValueAtTime((c-1.5)*4,t),d.connect(o),d.start(t),d.stop(t+s+.08)})}playWarmSub(e,t,s,a){const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t),o.type="lowpass",o.frequency.setValueAtTime(160,t),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(a,t+.14),r.gain.exponentialRampToValueAtTime(6e-4,t+s),i.connect(o),o.connect(r),this.routeTo(r,{dry:1}),i.start(t),i.stop(t+s+.06)}playFeltRhodes(e,t,s,a,i=0){const o=this.ctx.createOscillator(),r=this.ctx.createOscillator(),n=this.ctx.createGain(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,t),r.type="triangle",r.frequency.setValueAtTime(e*2,t),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.02,t+Math.min(.45,s*.5)),c.type="lowpass",c.frequency.setValueAtTime(2100,t),c.frequency.exponentialRampToValueAtTime(620,t+s),h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(a,t+.018),h.gain.exponentialRampToValueAtTime(5e-4,t+s),o.connect(c),r.connect(n),n.connect(c),c.connect(h),this.routeTo(h,{dry:.85,rev:.52,delay:.28,pan:i}),o.start(t),r.start(t),o.stop(t+s+.06),r.stop(t+s+.06)}playSoftBrush(e,t){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(4800,e),a.Q.value=1.4;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.025),i.gain.exponentialRampToValueAtTime(3e-4,e+.16),s.connect(a),a.connect(i),this.routeTo(i,{dry:.7,rev:.35,pan:.25}),s.start(e),s.stop(e+.18)}playPunchyKick(e,t,s=148,a=44){const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(s,e),i.frequency.exponentialRampToValueAtTime(a,e+.052),i.frequency.exponentialRampToValueAtTime(34,e+.22),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t,e+.005),o.gain.exponentialRampToValueAtTime(8e-4,e+.26),i.connect(o),this.routeTo(o,{dry:1}),i.start(e),i.stop(e+.28)}playTightClap(e,t){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1650,e),a.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.006),i.gain.exponentialRampToValueAtTime(t*.38,e+.032),i.gain.exponentialRampToValueAtTime(5e-4,e+.16),s.connect(a),a.connect(i),this.routeTo(i,{dry:.9,rev:.32}),s.start(e),s.stop(e+.18)}playGatedSnare(e,t){const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(210,e),s.frequency.exponentialRampToValueAtTime(118,e+.09),a.gain.setValueAtTime(t*.72,e),a.gain.exponentialRampToValueAtTime(6e-4,e+.14),s.connect(a),this.routeTo(a,{dry:.9,rev:.35}),s.start(e),s.stop(e+.16);const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2200,e),o.Q.value=.65;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(t*.85,e+.006),r.gain.setValueAtTime(t*.55,e+.11),r.gain.exponentialRampToValueAtTime(6e-4,e+.24),i.connect(o),o.connect(r),this.routeTo(r,{dry:.85,rev:.75}),i.start(e),i.stop(e+.26)}playHiHat(e,t,s,a=0){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(7600,e);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(s,e+.003),r.gain.exponentialRampToValueAtTime(4e-4,e+t),i.connect(o),o.connect(r),this.routeTo(r,{dry:.85,rev:.12,pan:a}),i.start(e),i.stop(e+t+.02)}playSportBass(e,t,s,a){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),n=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e*2,t),o.type="sine",o.frequency.setValueAtTime(e,t),r.type="lowpass",r.Q.value=3.2,r.frequency.setValueAtTime(180,t),r.frequency.linearRampToValueAtTime(980,t+.015),r.frequency.exponentialRampToValueAtTime(210,t+s),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(a,t+.008),n.gain.exponentialRampToValueAtTime(.001,t+s);const c=this.ctx.createGain();c.gain.value=.75,i.connect(r),o.connect(c),c.connect(r),r.connect(n),this.routeTo(n,{dry:1}),i.start(t),o.start(t),i.stop(t+s+.03),o.stop(t+s+.03)}playMoogCruiseBass(e,t,s,a){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),n=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(e,t),o.type="sawtooth",o.frequency.setValueAtTime(e,t),o.detune.setValueAtTime(7.5,t),r.type="lowpass",r.Q.value=2.4,r.frequency.setValueAtTime(1150,t),r.frequency.exponentialRampToValueAtTime(260,t+s),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(a,t+.01),n.gain.exponentialRampToValueAtTime(.001,t+s),i.connect(r),o.connect(r),r.connect(n),this.routeTo(n,{dry:1,rev:.08}),i.start(t),o.start(t),i.stop(t+s+.04),o.stop(t+s+.04)}playSidechainPad(e,t,s,a,i,o){const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(a*.65,t),r.frequency.linearRampToValueAtTime(a*1.25,t+s*.55),r.frequency.exponentialRampToValueAtTime(a*.55,t+s),r.Q.value=1.1;const n=this.ctx.createGain();for(let c=0;c<4;c++){const h=t+c*o;n.gain.setValueAtTime(i*.18,h),n.gain.linearRampToValueAtTime(i,h+o*.42),n.gain.setValueAtTime(i*.92,h+o*.88)}n.gain.exponentialRampToValueAtTime(6e-4,t+s),r.connect(n),this.routeTo(n,{dry:.8,rev:.45,delay:.18}),e.forEach((c,h)=>{const d=oe[c];if(!d)return;const u=this.ctx.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(d,t),u.detune.setValueAtTime((h-1.5)*6.5,t),u.connect(r),u.start(t),u.stop(t+s+.08)})}playJunoPad(e,t,s,a,i){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(a*.58,t),o.frequency.linearRampToValueAtTime(a*1.38,t+s*.48),o.frequency.exponentialRampToValueAtTime(a*.52,t+s),o.Q.value=1.3;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.36),r.gain.setValueAtTime(i*.88,t+s*.72),r.gain.exponentialRampToValueAtTime(6e-4,t+s),o.connect(r),this.routeTo(r,{dry:.78,rev:.58,delay:.22}),e.forEach((n,c)=>{const h=oe[n];if(!h)return;const d=this.ctx.createOscillator();d.type=c%2===0?"sawtooth":"triangle",d.frequency.setValueAtTime(h,t),d.detune.setValueAtTime((c-1.5)*7.5,t),d.connect(o),d.start(t),d.stop(t+s+.08)})}playSynthPluck(e,t,s,a,i=2800,o=0){const r=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(e,t),n.type="lowpass",n.Q.value=1.6,n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(480,t+s),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(a,t+.008),c.gain.exponentialRampToValueAtTime(5e-4,t+s),r.connect(n),n.connect(c),this.routeTo(c,{dry:.8,rev:.35,delay:.45,pan:o}),r.start(t),r.stop(t+s+.05)}playSportLead(e,t,s,a){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),n=this.ctx.createGain();i.type="sawtooth",o.type="sawtooth",i.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e,t),i.detune.setValueAtTime(-7,t),o.detune.setValueAtTime(7,t),r.type="lowpass",r.Q.value=1.8,r.frequency.setValueAtTime(3400,t),r.frequency.exponentialRampToValueAtTime(1100,t+s),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(a,t+.015),n.gain.exponentialRampToValueAtTime(6e-4,t+s),i.connect(r),o.connect(r),r.connect(n),this.routeTo(n,{dry:.82,rev:.42,delay:.42,pan:.12}),i.start(t),o.start(t),i.stop(t+s+.05),o.stop(t+s+.05)}playDriveLead(e,t,s,a){const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),n=this.ctx.createGain();i.type="square",o.type="sawtooth",i.frequency.setValueAtTime(e,t),o.frequency.setValueAtTime(e,t),o.detune.setValueAtTime(6,t),r.type="lowpass",r.Q.value=1.4,r.frequency.setValueAtTime(2200,t),r.frequency.exponentialRampToValueAtTime(780,t+s),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(a,t+.032),n.gain.exponentialRampToValueAtTime(6e-4,t+s),i.connect(r),o.connect(r),r.connect(n),this.routeTo(n,{dry:.78,rev:.56,delay:.45,pan:-.14}),i.start(t),o.start(t),i.stop(t+s+.06),o.stop(t+s+.06)}playGlassPluck(e,t,s,a=.14){this.playFeltRhodes(e,t,s,a,0)}playClickSparkle(e=!1){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime;(e?[440,659.25,880,1318.5]:[523.25,783.99,1046.5]).forEach((a,i)=>{this.playFeltRhodes(a,t+i*.04,.72,.095,(i-1)*.22)})}playFireworkChime(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((t,s)=>{this.playFeltRhodes(t,e+s*.055,1.15,.11,(s-2)*.18)})}playParticleDissolve(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[587.33,739.99,880,1174.66,1479.98].forEach((i,o)=>{this.playFeltRhodes(i,e+o*.09,1.35,.085,(o-2)*.22)});const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=2.6,s.frequency.setValueAtTime(620,e),s.frequency.exponentialRampToValueAtTime(3800,e+1.25);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.055,e+.45),a.gain.exponentialRampToValueAtTime(4e-4,e+1.35),t.connect(s),s.connect(a),this.routeTo(a,{dry:.65,rev:.72,delay:.3}),t.start(e),t.stop(e+1.4)}playParticleReassemble(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[293.66,440,587.33,739.99,880,1174.66].forEach((t,s)=>{this.playFeltRhodes(t,e+s*.14,1.85,.088,(s-2.5)*.18)})}playFireworkLaunch(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=3.4,s.frequency.setValueAtTime(520,e),s.frequency.exponentialRampToValueAtTime(2400,e+.55),s.frequency.exponentialRampToValueAtTime(1100,e+.95);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.058,e+.12),a.gain.exponentialRampToValueAtTime(4e-4,e+.98),t.connect(s),s.connect(a),this.routeTo(a,{dry:.75,rev:.55,pan:(Math.random()-.5)*.45}),t.start(e),t.stop(e+1.02)}playFireworkBoom(e=.85){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime,s=(Math.random()-.5)*.52,a=this.ctx.createOscillator(),i=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(106,t),a.frequency.exponentialRampToValueAtTime(32,t+.42),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.28*e,t+.016),i.gain.exponentialRampToValueAtTime(7e-4,t+.56),a.connect(i),this.routeTo(i,{dry:.92,rev:.48,pan:s*.4}),a.start(t),a.stop(t+.6);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1450,t),r.frequency.exponentialRampToValueAtTime(240,t+.55);const n=this.ctx.createGain();n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.18*e,t+.012),n.gain.exponentialRampToValueAtTime(6e-4,t+.62),o.connect(r),r.connect(n),this.routeTo(n,{dry:.85,rev:.65,delay:.22,pan:s}),o.start(t),o.stop(t+.66);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(4600,t+.14),h.frequency.exponentialRampToValueAtTime(2400,t+1.45),h.Q.value=1.25;const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.setValueAtTime(1e-4,t+.1),d.gain.linearRampToValueAtTime(.052*e,t+.24),d.gain.exponentialRampToValueAtTime(4e-4,t+1.48),c.connect(h),h.connect(d),this.routeTo(d,{dry:.62,rev:.78,delay:.32,pan:-s*.6}),c.start(t),c.stop(t+1.52)}}const Oa="https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240",Ql=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];function Zl(l){return new Promise((e,t)=>{const s=document.querySelector(`script[src="${l}"]`);if(s){if(s.dataset.loaded==="true")return e();s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>t(new Error("CDN script failed")),{once:!0});return}const a=document.createElement("script");a.src=l,a.async=!0,a.crossOrigin="anonymous",a.onload=()=>{a.dataset.loaded="true",e()},a.onerror=()=>t(new Error("无法加载手势模型脚本")),document.head.appendChild(a)})}class Jl{constructor(e,t){ls(this,"loop",async()=>{if(this.active){if(!this.processing&&this.video.readyState>=2&&this.hands){this.processing=!0;try{await this.hands.send({image:this.video})}catch{}this.processing=!1}this.rafId=requestAnimationFrame(this.loop)}});this.video=e.video,this.canvas=e.canvas,this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.callbacks=t,this.active=!1,this.stream=null,this.hands=null,this.rafId=0,this.processing=!1,this.lastPalm=null,this.lastPalmSize=null,this.holdGesture=null,this.holdSince=0,this.triggeredHold=!1,this.lastPinchTime=0,this.wasPinching=!1,this.countdownStage=0,this.countdownTs=0,this.lastFireworksTs=0}async start(){var t,s,a,i,o,r,n,c,h,d,u,p,y,w;if(this.active)return!0;if(!(window.isSecureContext||location.hostname==="localhost"||location.hostname==="127.0.0.1"))return(s=(t=this.callbacks).onError)==null||s.call(t,"摄像头手势需要 HTTPS 安全环境或 localhost 访问，请通过 HTTPS 打开后再启用。"),!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return(i=(a=this.callbacks).onError)==null||i.call(a,"当前浏览器或设备不支持摄像头访问，已为您保留完整触控与键鼠交互。"),!1;(r=(o=this.callbacks).onStatus)==null||r.call(o,"正在请求摄像头权限…",.2);try{this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:320},height:{ideal:240}},audio:!1})}catch(v){const M=(v==null?void 0:v.name)==="NotAllowedError"?"未获得摄像头授权，请在浏览器地址栏允许摄像头权限后重试。":(v==null?void 0:v.name)==="NotFoundError"?"未检测到可用摄像头设备，您可继续使用底部工具栏与鼠标体验全部玩法。":"无法打开摄像头，请检查系统权限或关闭占用摄像头的其他应用。";return(c=(n=this.callbacks).onError)==null||c.call(n,M),!1}this.video.srcObject=this.stream,await this.video.play(),(d=(h=this.callbacks).onStatus)==null||d.call(h,"正在按需加载 MediaPipe 手势模型…",.55);try{if(window.Hands||await Zl(`${Oa}/hands.js`),!window.Hands)throw new Error("MediaPipe Hands 未就绪");this.hands=new window.Hands({locateFile:v=>`${Oa}/${v}`}),this.hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.65,minTrackingConfidence:.55}),this.hands.onResults(v=>this.handleResults(v))}catch{return this.stop(),(p=(u=this.callbacks).onError)==null||p.call(u,"AI 手势模型加载超时（需联网访问 jsDelivr CDN），请检查网络后重试。"),!1}return this.active=!0,(w=(y=this.callbacks).onStatus)==null||w.call(y,"手势就绪 · 伸出手掌即可操控",1),this.loop(),!0}stop(){var e,t;if(this.active=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.stream&&(this.stream.getTracks().forEach(s=>s.stop()),this.stream=null),this.video&&(this.video.srcObject=null),this.hands){try{this.hands.close()}catch{}this.hands=null}this.ctx&&this.canvas&&this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastPalm=null,this.lastPalmSize=null,this.countdownStage=0,(t=(e=this.callbacks).onReticle)==null||t.call(e,!1,0,0,!1)}drawLandmarks(e){if(!this.ctx||!this.canvas)return;const t=this.canvas.width,s=this.canvas.height;if(this.ctx.clearRect(0,0,t,s),!!e){this.ctx.save(),this.ctx.translate(t,0),this.ctx.scale(-1,1),this.ctx.strokeStyle="rgba(245, 197, 24, 0.82)",this.ctx.lineWidth=2;for(const[a,i]of Ql){const o=e[a],r=e[i];this.ctx.beginPath(),this.ctx.moveTo(o.x*t,o.y*s),this.ctx.lineTo(r.x*t,r.y*s),this.ctx.stroke()}for(let a=0;a<e.length;a++){const i=e[a];this.ctx.fillStyle=a===4||a===8?"#ffffff":"#f5c518",this.ctx.beginPath(),this.ctx.arc(i.x*t,i.y*s,a===4||a===8?3.5:2.2,0,Math.PI*2),this.ctx.fill()}this.ctx.restore()}}analyzeHand(e){const t=(w,v)=>Math.hypot(e[w].x-e[v].x,e[w].y-e[v].y),s=Math.max(.06,t(0,9)),a=t(8,0)>t(6,0)*1.15,i=t(12,0)>t(10,0)*1.15,o=t(16,0)>t(14,0)*1.13,r=t(20,0)>t(18,0)*1.12,n=t(4,17)>s*.92,h=t(4,8)/s<.34,d=1-e[9].x,u=e[9].y,p=1-(e[4].x+e[8].x)*.5,y=(e[4].y+e[8].y)*.5;return{indexUp:a,middleUp:i,ringUp:o,pinkyUp:r,thumbOut:n,isPinch:h,palmX:d,palmY:u,tipX:p,tipY:y,palmSize:s}}handleResults(e){var c,h,d,u,p,y,w,v,M,T,f,m,A,b,C,g,E,k,P,L,B,G,x,R,_,I,F,W,H,ee,fe;const t=(c=e==null?void 0:e.multiHandLandmarks)==null?void 0:c[0];if(this.drawLandmarks(t),!t){this.lastPalm=null,this.lastPalmSize=null,this.holdGesture=null,this.wasPinching=!1,(d=(h=this.callbacks).onBadge)==null||d.call(h,"等待手掌入镜…"),(p=(u=this.callbacks).onReticle)==null||p.call(u,!1,0,0,!1);return}const s=performance.now(),a=this.analyzeHand(t);if((w=(y=this.callbacks).onReticle)==null||w.call(y,!0,a.tipX*window.innerWidth,a.tipY*window.innerHeight,a.isPinch),this.lastPalm){const q=a.palmX-this.lastPalm.x,ne=a.palmY-this.lastPalm.y,ke=this.lastPalmSize!==null?this.lastPalmSize-a.palmSize:0;(Math.abs(q)>.003||Math.abs(ne)>.003||Math.abs(ke)>.003)&&((M=(v=this.callbacks).onOrbit)==null||M.call(v,q,ne,ke))}if(this.lastPalm={x:a.palmX,y:a.palmY},this.lastPalmSize=a.palmSize,a.isPinch&&!this.wasPinching&&s-this.lastPinchTime>700){this.lastPinchTime=s;const q=a.tipX*2-1,ne=-(a.tipY*2-1);(f=(T=this.callbacks).onPinch)==null||f.call(T,q,ne),(A=(m=this.callbacks).onBadge)==null||A.call(m,"🤏 捏合触发 · 抓照 / 撒星光")}this.wasPinching=a.isPinch;const i=a.indexUp&&a.middleUp&&a.ringUp&&!a.pinkyUp,o=a.indexUp&&a.middleUp&&!a.ringUp&&!a.pinkyUp,r=a.indexUp&&!a.middleUp&&!a.ringUp&&!a.pinkyUp&&!a.isPinch;if(s-this.countdownTs>2600&&(this.countdownStage=0),i){this.countdownStage=3,this.countdownTs=s,(C=(b=this.callbacks).onBadge)==null||C.call(b,"🎆 烟花倒数：3 … (收无名指→2)");return}if(this.countdownStage===3&&o){this.countdownStage=2,this.countdownTs=s,(E=(g=this.callbacks).onBadge)==null||E.call(g,"🎆 烟花倒数：2 … (收中指→1)");return}if(this.countdownStage===2&&r){this.countdownStage=0,s-this.lastFireworksTs>3500&&(this.lastFireworksTs=s,(P=(k=this.callbacks).onFireworks)==null||P.call(k),(B=(L=this.callbacks).onBadge)==null||B.call(L,"🎆 3 → 2 → 1 · 定制文字烟花引爆！"));return}let n=null;if(!a.indexUp&&!a.middleUp&&!a.ringUp&&!a.pinkyUp&&!a.isPinch?n="fist":o&&this.countdownStage===0?n="victory":a.indexUp&&a.middleUp&&a.ringUp&&a.pinkyUp&&(n="palm"),n!==this.holdGesture&&(this.holdGesture=n,this.holdSince=s,this.triggeredHold=!1),n&&!this.triggeredHold&&s-this.holdSince>420)this.triggeredHold=!0,n==="fist"||n==="victory"?((x=(G=this.callbacks).onMode)==null||x.call(G,"su7"),(_=(R=this.callbacks).onBadge)==null||_.call(R,"⚡ 聚合成功 · 实体车模")):n==="palm"&&((F=(I=this.callbacks).onMode)==null||F.call(I,"particles"),(H=(W=this.callbacks).onBadge)==null||H.call(W,"✦ 散开成功 · 粒子车影"));else if(!this.triggeredHold&&!a.isPinch){const q={fist:"✊ 识别到握拳 → 实体车模…",victory:"✌️ 保持剪刀手 → 实体车模…",palm:"🖐 识别到张开手掌 → 粒子车影…"};(fe=(ee=this.callbacks).onBadge)==null||fe.call(ee,q[n]||"👋 移动手掌旋转 / 远近缩放视角")}}}function $l(){try{const l=localStorage.getItem(Dt.TITLE);return l&&l.trim()?l.trim():Rt}catch{return Rt}}function ki(l){try{localStorage.setItem(Dt.TITLE,l)}catch{}}function ec(){try{const l=localStorage.getItem(Dt.BLESSING);if(!l)return{...xe};const e=JSON.parse(l);return{to:typeof e.to=="string"?e.to:xe.to,body:typeof e.body=="string"?e.body:xe.body,signature:typeof e.signature=="string"?e.signature:xe.signature,fireworksText:typeof e.fireworksText=="string"&&e.fireworksText.trim()?e.fireworksText.trim():xe.fireworksText}}catch{return{...xe}}}function tc(l){try{localStorage.setItem(Dt.BLESSING,JSON.stringify(l))}catch{}}function sc(){try{const l=localStorage.getItem(Dt.QUALITY);if(l==="low"||l==="medium"||l==="high")return l;const e=window.innerWidth<768||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,t=typeof navigator<"u"&&navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4;return e||t?"low":"medium"}catch{return"low"}}function ac(l){try{localStorage.setItem(Dt.QUALITY,l)}catch{}}const D={canvas:document.getElementById("scene"),greeting:document.getElementById("greeting"),toolbar:document.getElementById("toolbar"),btnToolbarHide:document.getElementById("btn-toolbar-hide"),btnToolbarShow:document.getElementById("btn-toolbar-show"),btnRotate:document.getElementById("btn-rotate"),btnReplay:document.getElementById("btn-replay"),btnCarStyle:document.getElementById("btn-car-style"),carStyleLabel:document.getElementById("car-style-label"),carStyleSub:document.getElementById("car-style-sub"),rotateIcon:document.getElementById("rotate-icon"),rotateLabel:document.getElementById("rotate-label"),dockTabs:Array.from(document.querySelectorAll(".dock-tab")),qualitySegBtns:Array.from(document.querySelectorAll(".quality-seg-btn")),trackSegBtns:Array.from(document.querySelectorAll(".track-seg-btn")),carModelBtns:Array.from(document.querySelectorAll(".car-model-btn")),btnFireworks:document.getElementById("btn-fireworks"),paintActiveLabel:document.getElementById("paint-active-label"),themeGroup:document.getElementById("theme-group"),selectQuality:document.getElementById("select-quality"),btnCam:document.getElementById("btn-cam"),btnBlessing:document.getElementById("btn-blessing"),btnReset:document.getElementById("btn-reset"),btnFull:document.getElementById("btn-full"),btnMusicNext:document.getElementById("btn-music-next"),btnSound:document.getElementById("btn-sound"),introPoetry:document.getElementById("intro-poetry"),poetryLetter:document.getElementById("poetry-letter"),poetryTo:document.getElementById("poetry-to"),poetryLines:document.getElementById("poetry-lines"),poetrySign:document.getElementById("poetry-sign"),btnPoetryClose:document.getElementById("btn-poetry-close"),toast:document.getElementById("toast"),handReticle:document.getElementById("hand-reticle"),camHud:document.getElementById("cam-hud"),btnCamCollapse:document.getElementById("btn-cam-collapse"),btnCamClose:document.getElementById("btn-cam-close"),webcamVideo:document.getElementById("webcam-video"),webcamCanvas:document.getElementById("webcam-canvas"),gestureBadge:document.getElementById("gesture-badge"),camProgress:document.getElementById("cam-progress"),camProgressBar:document.getElementById("cam-progress-bar"),camError:document.getElementById("cam-error"),modalBlessing:document.getElementById("modal-blessing"),formBlessing:document.getElementById("form-blessing"),fieldTitle:document.getElementById("field-title"),fieldTo:document.getElementById("field-to"),fieldBody:document.getElementById("field-body"),fieldSignature:document.getElementById("field-signature"),fieldFireworks:document.getElementById("field-fireworks"),btnBlessingReset:document.getElementById("btn-blessing-reset"),btnBlessingFireworks:document.getElementById("btn-blessing-fireworks")};let pt=$l(),Re=ec();const Ct=Object.keys(Bt),xs=Object.fromEntries(Ct.map(l=>[l,ei(l).id]));let he=ta.model,be=Js(ta.paint);xs[he]=be.id;let Pt=sc();In(he).catch(()=>{});let nt=!0,is=!0,Ha=null;function ye(l,e=2400){D.toast.textContent=l,D.toast.classList.remove("hidden"),clearTimeout(Ha),Ha=setTimeout(()=>{D.toast.classList.add("hidden")},e)}const ge=new jl;function os(){const l=ge.enabled,e=!l&&ge.desiredOn;D.btnSound.classList.toggle("playing",l),D.btnSound.classList.toggle("pending",e),D.btnSound.setAttribute("aria-pressed",String(l||e)),D.btnSound.title=l?`正在播放：${ge.getCurrentTrackName()}（点击静音 / M）`:e?"音乐已默认就绪，点击任意处即刻响起 (M)":"开启背景音乐 (M)";const t=ge.getCurrentTrackIndex();for(const s of D.trackSegBtns){const a=Number(s.dataset.track)===t;s.classList.toggle("active",a),s.setAttribute("aria-pressed",String(a))}}async function Si(l){var e,t;if(!((t=(e=l.target).closest)!=null&&t.call(e,"#btn-sound")||ge.enabled||!ge.desiredOn))try{await ge.tryAutoUnlock()&&os()}catch{}}window.addEventListener("pointerdown",Si,{passive:!0});window.addEventListener("keydown",Si,{passive:!0});function Ai(l){const e=l==="solid";D.carStyleLabel.textContent=e?"实体车模":"纯粒子",D.carStyleSub&&(D.carStyleSub.textContent=e?"点击切纯粒子":"点击切实体车"),D.btnCarStyle.classList.toggle("solid-active",e),D.btnCarStyle.setAttribute("aria-pressed",String(e))}const V=new Yl(D.canvas,{onStageReady(){me==null||me.activity()},onCarDisplayModeChange:Ai,onClickEffect(l){ge.playClickSparkle(l)},onParticleDissolve(){ge.playParticleDissolve()},onFireworkLaunch(){ge.playFireworkLaunch()},onFireworkDetonate(l){ge.playFireworkBoom(l)},onParticleReassemble(){ge.playParticleReassemble()},onFireworkShowComplete(){me==null||me.activity()},onIntroComplete(){is||D.introPoetry.classList.remove("hidden")},onCinemaShotChange(l,e){var a,i;const t=document.getElementById("clock-face");t&&(t.dataset.shot=String(l));const s=document.getElementById("clock-shot-label");if(s&&e&&V.screensaverMode==="cinema"){const o=(i=(a=V.midnightCruise)==null?void 0:a.getMood())==null?void 0:i.name;s.textContent=o?`烟雾光廊 · ${o}`:"烟雾光廊"}},onScreensaverModeChange(l,e){const t=document.getElementById("clock-face");t&&(t.dataset.mode=l,e&&(t.dataset.mood=e.id));const s=document.getElementById("clock-toggle-mode");s&&(s.textContent=l==="studio"?"品牌光墙 ↻":l==="portal"?"镜渊光门 ↻":l==="alpine"?"雪山镜湖 ↻":l==="cinema"?"烟雾光廊 ↻":"原生星河 ↻");const a=document.getElementById("clock-mood"),i=document.getElementById("clock-next-shot");a&&(a.hidden=l!=="studio"&&l!=="portal"&&l!=="alpine"&&l!=="cinema"),i&&(i.hidden=!0);const o=document.getElementById("clock-shot-label");o&&(l==="studio"&&e?o.textContent=`品牌光墙 · ${e.name}`:l==="portal"&&e?o.textContent=`镜渊光门 · ${e.name}`:l==="alpine"&&e?o.textContent=`雪山镜湖 · ${e.name}`:l==="cinema"?o.textContent=e?`烟雾光廊 · ${e.name}`:"烟雾光廊":o.textContent="")},onPortalMoodChange(l){const e=document.getElementById("clock-face");e&&l&&(e.dataset.mood=l.id);const t=document.getElementById("clock-shot-label");t&&l&&(V.screensaverMode==="studio"?t.textContent=`品牌光墙 · ${l.name}`:V.screensaverMode==="portal"?t.textContent=`镜渊光门 · ${l.name}`:V.screensaverMode==="alpine"?t.textContent=`雪山镜湖 · ${l.name}`:V.screensaverMode==="cinema"&&(t.textContent=`烟雾光廊 · ${l.name}`))},onCinemaCut(l){const e=document.getElementById("clock-cut");if(!e)return;const t=Math.max(0,Math.min(1,l))*.86;e.style.opacity=t<.004?"0":t.toFixed(3)}},{model:he,theme:be,solid:!0,quality:Pt});{const l=V.screensaverMode==="studio"?De[0]:_e[Qt()],e=document.getElementById("clock-face"),t=document.getElementById("clock-shot-label");e&&l&&(e.dataset.mode=V.screensaverMode,e.dataset.mood=l.id),t&&l&&(t.textContent=V.screensaverMode==="studio"?`品牌光墙 · ${l.name}`:`镜渊光门 · ${l.name}`)}let Be=V.ready;const ft=document.getElementById("vehicle-loading"),Ms=document.createTextNode("正在准备车辆");if(ft){const l=ft.querySelector("i");ft.replaceChildren(...l?[l,Ms]:[Ms])}Bn((l,e)=>{if(!ft||ft.hidden||l!==(ws[he]||ws.su7))return;const t=Math.max(1,Math.min(99,Math.round(e*100)));Ms.textContent=e>=1?"正在渲染实车…":`正在加载车型 · ${t}%`});const Na=document.getElementById("paints"),ic=document.getElementById("model-list");function oc(){return{model:he,paint:be.id}}function Ti(){const l=he==="ultra"?"SU7 Ultra":Bt[he],e=ma[he]||ma.su7;pt===Rt&&(D.greeting.textContent="Xiaomi "+l),document.getElementById("model-caption").textContent="Xiaomi "+l,document.getElementById("color-caption").textContent=be.name,document.getElementById("paint-name").textContent=be.name;const t=document.getElementById("garage-spec-paint"),s=document.getElementById("garage-spec-accel"),a=document.getElementById("garage-spec-power"),i=document.getElementById("garage-spec-drive");t&&(t.textContent=be.name),s&&(s.textContent=`${e.accel} 零百`),a&&(a.textContent=e.power),i&&(i.textContent=e.drive);const o=document.getElementById("spec-accel"),r=document.getElementById("spec-speed"),n=document.getElementById("spec-power"),c=document.getElementById("spec-drive");o&&(o.textContent=e.accel),r&&(r.textContent=e.speed),n&&(n.textContent=e.power),c&&(c.textContent=e.drive);const h=document.getElementById("clock-model");h&&(h.textContent=("XIAOMI "+l).toUpperCase()),D.paintActiveLabel.textContent=l+" · "+be.name;for(const d of document.querySelectorAll("[data-theme-id]")){const u=d.dataset.themeId===be.id;d.classList.toggle("active",u),d.setAttribute("aria-pressed",String(u))}document.body.style.setProperty("--garage-accent",be.accent),document.body.style.setProperty("--garage-soft",be.accentSoft)}function ia(l,e=!1){const t=Zt(he).find(s=>s.id===l);t&&(be=t,xs[he]=t.id,V.carModel===he&&V.applyTheme(t,e),Ti())}function oa(){for(const l of document.querySelectorAll("[data-car]")){const e=l.dataset.car===he;l.setAttribute("aria-pressed",String(e)),l.classList.toggle("active",e)}for(const l of[Na,D.themeGroup]){l.replaceChildren();for(const e of Zt(he)){const t=document.createElement("button");t.type="button",t.dataset.themeId=e.id,t.title=t.dataset.label=e.name,t.setAttribute("aria-label",e.name),l===Na?(t.append(document.createElement("i")),t.style.setProperty("--swatch",e.swatch)):(t.className="theme-dot",t.style.background=e.swatch),t.onclick=()=>ia(e.id),l.append(t)}}Ti()}async function Ci(l){var t;const e=await l;return l!==Be?!1:(ft.hidden=!0,me==null||me.activity(),e?(V.applyTheme(be,!0),!0):(he=V.carModel,be=V.theme,oa(),(t=V.getActiveCarBundle())!=null&&t.loaded&&(Be=Promise.resolve(!0)),ye("车辆加载失败，请检查网络后重新选择车型"),!1))}function Gt(l,e,t=document.body.dataset.view!=="garage"){var a;if(!Ct.includes(l))return Promise.resolve(!1);const s=e||xs[l];return l===he&&!V.modelLoadFailed&&V.carModel===l&&((a=V.getActiveCarBundle())!=null&&a.loaded)?(be.id!==s&&ia(s,!0),Be=Promise.resolve(!0),Be):(he=l,xs[l]=s,be=Js(s),oa(),Ms.textContent="正在准备车辆",ft.hidden=!1,Be=V.setCarModel(l,t),Ci(Be))}async function rc(){const l=Be;let e=!1;try{e=await l}catch{e=!1}const t=V.getActiveCarBundle();if(t!=null&&t.loaded&&V.carModel===he){if(!t.prepared)try{await V.primeVehicle(t)}catch{}return Be===l&&(Be=Promise.resolve(!0)),!0}return e===!0?!0:Gt(he,be.id,!0)}for(const l of Ct){const e=document.createElement("button");e.dataset.car=l,e.type="button",e.textContent=Bt[l],e.onclick=()=>Gt(l),ic.append(e)}for(const l of D.carModelBtns)l.onclick=()=>Gt(l.dataset.car);function Pi(){D.greeting.textContent=pt,D.poetryTo.textContent=Re.to,D.poetryLines.textContent=Re.body,D.poetrySign.textContent=Re.signature}function nc(){D.greeting.addEventListener("click",()=>{if(D.greeting.contentEditable==="true")return;D.greeting.contentEditable="true",D.greeting.focus();const e=document.createRange();e.selectNodeContents(D.greeting);const t=window.getSelection();t.removeAllRanges(),t.addRange(e)});const l=()=>{if(D.greeting.contentEditable!=="true")return;D.greeting.contentEditable="false";const e=D.greeting.textContent.trim().slice(0,40)||Rt;pt=e,D.greeting.textContent=e,ki(e)};D.greeting.addEventListener("blur",l),D.greeting.addEventListener("keydown",e=>{e.key==="Enter"?(e.preventDefault(),l()):e.key==="Escape"&&(D.greeting.textContent=pt,D.greeting.contentEditable="false")})}function lc(l){gt(),l.classList.remove("hidden")}function gt(){me==null||me.activity(),D.modalBlessing.classList.add("hidden")}function ra(){D.fieldTitle.value=pt,D.fieldTo.value=Re.to,D.fieldBody.value=Re.body,D.fieldSignature.value=Re.signature,D.fieldFireworks.value=Re.fireworksText,lc(D.modalBlessing)}let Kt=!1;const Zs=new Jl({video:D.webcamVideo,canvas:D.webcamCanvas},{onStatus(l,e){D.gestureBadge.textContent=l,D.camError.classList.add("hidden"),e<1?(D.camProgress.classList.remove("hidden"),D.camProgressBar.style.width=`${Math.round(e*100)}%`):D.camProgress.classList.add("hidden")},onBadge(l){D.gestureBadge.textContent=l},onError(l){D.camProgress.classList.add("hidden"),D.camError.textContent=l,D.camError.classList.remove("hidden"),D.gestureBadge.textContent="手势暂不可用",Kt=!1,D.btnCam.classList.remove("active"),D.btnCam.setAttribute("aria-pressed","false")},onMode(l){document.body.dataset.view==="garage"&&V.setCarDisplayMode(l==="particles"?"particles":"solid")},onOrbit(l,e,t){V.applyHandOrbit(l,e,t)},onPinch(l,e){V.handlePinchAction(l,e)==="sparkle"&&ye("✦ 捏合触发星河粒子涟漪")},onFireworks(){Cs()},onReticle(l,e,t,s){D.handReticle.classList.toggle("hidden",!l),l&&(D.handReticle.style.left=`${e}px`,D.handReticle.style.top=`${t}px`,D.handReticle.classList.toggle("pinching",s))}});async function cc(){if(Kt){Zs.stop(),Kt=!1,D.btnCam.classList.remove("active"),D.btnCam.setAttribute("aria-pressed","false"),D.camHud.classList.add("hidden"),ye("已关闭摄像头手势");return}D.camHud.classList.remove("hidden"),D.camHud.classList.remove("collapsed"),D.btnCamCollapse.textContent="折叠",D.camError.classList.add("hidden");const l=await Zs.start();Kt=l,D.btnCam.classList.toggle("active",l),D.btnCam.setAttribute("aria-pressed",String(l))}function Cs(){if(V.triggerFireworkMetamorphosis()){st(!0),ye("✦ 星车化烟 · 粒子重塑礼花秀",2600);return}const l=Re.fireworksText||xe.fireworksText;V.triggerFireworks(l),ge.playFireworkChime(),ye(`正在燃放定制文字礼花：${l}`,2800)}function _i(){nt=!nt,V.setAutoRotate(nt),D.rotateIcon&&(D.rotateIcon.textContent=nt?"❚❚":"▶"),D.rotateLabel&&(D.rotateLabel.textContent=nt?"自动环绕":"已暂停"),D.btnRotate.classList.toggle("active",!nt),ye(nt?"已继续自动环绕":"已暂停自动环绕")}function hc(l){D.toolbar.dataset.tab=l;for(const e of D.dockTabs){const t=e.dataset.dockTab===l;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}}function Ri(l){D.selectQuality.value=l;for(const e of D.qualitySegBtns){const t=e.dataset.quality===l;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t))}}function Ei(l,e=!0){var t;if(Pt=l,Ri(l),ac(Pt),V.setQuality(Pt),e){const s=((t=D.selectQuality.options[D.selectQuality.selectedIndex])==null?void 0:t.text)||l;ye(`已切换渲染画质：${s}`)}}function st(l){const e=typeof l=="boolean"?l:!D.toolbar.classList.contains("hidden");D.toolbar.classList.toggle("hidden",e),D.btnToolbarShow.classList.toggle("active",!e),D.btnToolbarShow.setAttribute("aria-expanded",String(!e)),document.body.classList.toggle("has-tools",!e),me==null||me.activity()}function Fi(){var l,e,t;document.fullscreenElement?(t=document.exitFullscreen)==null||t.call(document):(e=(l=document.documentElement).requestFullscreen)==null||e.call(l).catch(()=>{ye("当前环境暂不支持全屏")})}function zi(){V.setCarDisplayMode(V.carDisplayMode==="particles"?"solid":"particles")}D.btnCarStyle.addEventListener("click",zi);D.btnFireworks.addEventListener("click",Cs);D.btnRotate.addEventListener("click",_i);D.btnReplay.addEventListener("click",()=>{is=document.body.dataset.view!=="garage",D.introPoetry.classList.add("hidden"),V.replayIntro(),ye(`✦ 正在重播 ${Bt[he]} 疾驰入场…`)});Ri(Pt);D.selectQuality.addEventListener("change",()=>Ei(D.selectQuality.value,!0));for(const l of D.qualitySegBtns)l.addEventListener("click",()=>Ei(l.dataset.quality,!0));for(const l of D.dockTabs)l.addEventListener("click",()=>hc(l.dataset.dockTab));D.btnCam.addEventListener("click",cc);D.btnCamClose.addEventListener("click",()=>{Zs.stop(),Kt=!1,D.btnCam.classList.remove("active"),D.btnCam.setAttribute("aria-pressed","false"),D.camHud.classList.add("hidden")});D.btnCamCollapse.addEventListener("click",()=>{const l=D.camHud.classList.toggle("collapsed");D.btnCamCollapse.textContent=l?"展开":"折叠"});D.btnBlessing.addEventListener("click",ra);D.poetryLetter.addEventListener("click",ra);D.btnPoetryClose.addEventListener("click",()=>{is=!0,D.introPoetry.classList.add("hidden")});D.btnReset.addEventListener("click",()=>{V.resetCamera(),ye("视角已重置")});D.btnFull.addEventListener("click",Fi);D.btnSound.addEventListener("click",async()=>{const l=await ge.toggle();os(),ye(l?`♪ 正在播放：${ge.getCurrentTrackName()}`:"背景音乐已静音")});D.btnMusicNext.addEventListener("click",async()=>{const l=await ge.nextTrack();os(),ye(`♪ 切换配乐：${l}`)});for(const l of D.trackSegBtns)l.addEventListener("click",async()=>{const e=await ge.setTrack(Number(l.dataset.track));os(),ye(`♪ 正在播放：${e}`)});D.btnToolbarHide.addEventListener("click",()=>st(!0));D.btnToolbarShow.addEventListener("click",()=>st());document.querySelectorAll("[data-close-modal]").forEach(l=>{l.addEventListener("click",gt)});D.modalBlessing.addEventListener("click",l=>{l.target===D.modalBlessing&&gt()});function Li(){pt=D.fieldTitle.value.trim().slice(0,40)||Rt,Re={to:D.fieldTo.value.trim()||xe.to,body:D.fieldBody.value.trim()||xe.body,signature:D.fieldSignature.value.trim()||xe.signature,fireworksText:D.fieldFireworks.value.trim()||xe.fireworksText},ki(pt),tc(Re),Pi()}D.formBlessing.addEventListener("submit",l=>{l.preventDefault(),Li(),gt(),is=document.body.dataset.view!=="garage",D.introPoetry.classList.add("hidden"),V.replayIntro(),ye("文案已保存，正在重播开场 ✦")});D.btnBlessingFireworks.addEventListener("click",()=>{Li(),gt(),Cs()});D.btnBlessingReset.addEventListener("click",()=>{D.fieldTitle.value=Rt,D.fieldTo.value=xe.to,D.fieldBody.value=xe.body,D.fieldSignature.value=xe.signature,D.fieldFireworks.value=xe.fireworksText,ye("已恢复默认文案")});Pi();nc();oa();Ai(V.carDisplayMode);V.setQuality(Pt);Ci(Be);os();let me;me=No({scene:V,selectVehicle:Gt,vehicle:oc,waitReady:rc,toggleToolbar:st,showToast:ye,clearOverlays(){is=!0,D.introPoetry.classList.add("hidden"),D.modalBlessing.classList.add("hidden"),D.toast.classList.add("hidden"),D.camHud.classList.contains("hidden")||D.btnCamClose.click()}});window.addEventListener("keydown",l=>{var s,a,i,o;if(l.defaultPrevented||l.repeat||l.metaKey||l.altKey||l.ctrlKey)return;if(l.key==="Escape"&&!D.modalBlessing.classList.contains("hidden"))return gt();if((a=(s=l.target).matches)!=null&&a.call(s,"input, textarea, select, [contenteditable=true]")||!D.modalBlessing.classList.contains("hidden")||!document.getElementById("poster-sheet").hidden)return;const e=l.key.toLowerCase();if(e==="s")return me.toggleClock();if(document.body.dataset.view==="clock")return;const t=document.body.dataset.view==="garage";t&&l.code==="Space"&&!((o=(i=l.target).matches)!=null&&o.call(i,"button"))?(l.preventDefault(),_i()):t&&(e==="x"||e==="v")?zi():t&&e==="c"?Gt(Ct[(Ct.indexOf(he)+1)%Ct.length]):e==="r"?V.resetCamera():e==="f"?Fi():e==="h"?st():e==="m"?D.btnSound.click():e==="n"?D.btnMusicNext.click():e==="i"?V.replayIntro():e==="escape"&&st(!0)});window.__SU7_APP__={scene:V,THEMES:vs,setThemeById:ia,setCarDisplayMode:l=>V.setCarDisplayMode(l),setCarModel:(l,e=!0)=>Gt(l,null,e),snapIntroAt:l=>V.snapIntroAt(l),setToolbarVisible:l=>st(!l),openBlessingModal:ra,closeModals:gt,triggerFireworks:l=>V.triggerFireworks(l||Re.fireworksText),triggerFireworkMetamorphosis:()=>Cs(),snapFireworkShowAt:(l,e=!0)=>{document.body.classList.add("fw-show"),st(!0),V.snapFireworkShowAt(l,e)},hidePoetry(){D.btnPoetryClose.click()}};
