const WeaponRules=[
 {name:'Assault rifle',mag:31,rof:.095,body:4,head:5,range:180,pellets:1,spread:.004,reload:1.7,zoom:.4,hip:.014,kick:.009,auto:true},
 {name:'Sniper',mag:5,rof:1.3,body:65,head:100,range:260,pellets:1,spread:.0007,reload:2.8,zoom:.83,hip:.045,kick:.045,auto:false},
 {name:'Shotgun',mag:8,rof:.85,body:9,head:11,range:38,pellets:10,spread:.085,reload:2.5,zoom:.18,hip:.08,kick:.04,auto:false},
 {name:'Pistol',mag:12,rof:.26,body:12,head:18,range:90,pellets:1,spread:.009,reload:1.4,zoom:.25,hip:.022,kick:.018,auto:false}
];
if(typeof module!=='undefined')module.exports=WeaponRules;
