import{A as e,D as t,K as n,M as r,N as i,O as a,S as o,_ as s,j as c,l,n as u,o as d,q as f}from"./surface-state-Bfsz6473.js";import{Ht as p}from"./toneMappingBits-B35PaAMp.js";var m={name:`inkline-structure-fire`,requires:[s],attributes:{aEffectAt:`float32x3`,aEffectScale:`float32x2`,aEffectSeed:`float32`},interStage:{vFireAge:`f32`,vFireSeed:`f32`},bindings:{material:{time:`f32`,power:`f32`,mode:`f32`}},gpu:{vertex:{afterTransform:`{
        let mode = material.mode; let seed = input.aEffectSeed;
        let life = select(select(2.8, 4.2, mode < 1.5), 1.8, mode < 0.5);
        let age = fract(material.time / life + seed);
        var c = camera.uViewMatrix * modelMatrix * vec4<f32>(input.aEffectAt, 1.0);
        c.y += select(select(age * 35.0, age * 32.0, mode < 1.5), 0.0, mode < 0.5);
        c.x += sin(seed * 43.0 + age * 4.0) * select(3.0, 0.7, mode < 0.5) * age;
        let size = select(select(1.0, 0.55 + age * 1.15, mode < 1.5), (0.8 + 0.2 * sin(material.time * 8.0 + seed * 31.0)) * material.power, mode < 0.5);
        if (mode < 0.5) { c.y += input.aEffectScale.y * size * 0.5; }
        c = vec4<f32>(c.xy + (position.xy * input.aEffectScale) * size, c.zw);
        clipPosition = camera.uProjectionMatrix * c;
        output.vFireAge = age; output.vFireSeed = seed;
      }`},fragment:{material:`{
        let p = input.vUV; var a = 0.0; var color = vec3<f32>(0.0); let mode = material.mode; let t = material.time;
        if (mode < 0.5) {
          let y = p.y; let curl = sin(y * 8.0 - t * 4.5 + input.vFireSeed * 39.0) * 0.11 * y;
          let body = abs(p.x - 0.5 - curl) / (0.46 * (1.0 - y * 0.86));
          let edge = 1.0 - smoothstep(0.45, 1.0, body + inkNoise(vec2<f32>(p.x * 6.0, y * 5.0 - t * 3.5) + input.vFireSeed * 10.0) * 0.27);
          a = edge * smoothstep(0.0, 0.10, y) * (1.0 - smoothstep(0.82, 1.0, y)) * 0.82;
          let core = (1.0 - body) * pow(1.0 - y, 0.7);
          color = mix(vec3<f32>(0.87, 0.33, 0.12), vec3<f32>(1.0, 0.83, 0.38), smoothstep(0.0, 0.8, core));
        } else if (mode < 1.5) {
          let d = length((p - 0.5) * vec2<f32>(2.0, 1.8));
          let cloud = inkNoise(p * 3.0 + vec2<f32>(input.vFireSeed * 9.0, t * 0.12)) * 0.65 + inkNoise(p * 7.0 + input.vFireSeed * 11.0) * 0.35;
          a = (1.0 - smoothstep(0.3, 1.0, d + cloud * 0.24)) * sin(input.vFireAge * 3.14159) * 0.24 * material.power;
          color = mix(vec3<f32>(0.35, 0.39, 0.33), vec3<f32>(0.64, 0.66, 0.58), input.vFireAge);
        } else {
          a = (1.0 - smoothstep(0.05, 0.5, length(p - 0.5))) * sin(input.vFireAge * 3.14159) * material.power;
          color = vec3<f32>(1.0, 0.67, 0.24);
        }
        if (a < 0.015) { discard; }
        alpha = a;
        albedo = inkToDisplay(inkRGB(color));
      }`}},gl:{vertex:{afterTransform:`{
        float mode = material.mode, seed = aEffectSeed;
        float life = mode < 0.5 ? 1.8 : mode < 1.5 ? 4.2 : 2.8;
        float age = fract(material.time / life + seed);
        vec4 c = uViewMatrix * modelMatrix * vec4(aEffectAt, 1.0);
        c.y += mode < 0.5 ? 0.0 : mode < 1.5 ? age * 32.0 : age * 35.0;
        c.x += sin(seed * 43.0 + age * 4.0) * (mode < 0.5 ? 0.7 : 3.0) * age;
        float size = mode < 0.5 ? (0.8 + 0.2 * sin(material.time * 8.0 + seed * 31.0)) * material.power : mode < 1.5 ? (0.55 + age * 1.15) : 1.0;
        if (mode < 0.5) c.y += aEffectScale.y * size * 0.5;
        c.xy += (position.xy * aEffectScale) * size;
        gl_Position = uProjectionMatrix * c;
        vFireAge = age; vFireSeed = seed;
      }`},fragment:{material:`{
        vec2 p = vUV; float a; vec3 color; float mode = material.mode, t = material.time;
        if (mode < 0.5) {
          float y = p.y; float curl = sin(y * 8.0 - t * 4.5 + vFireSeed * 39.0) * 0.11 * y;
          float body = abs(p.x - 0.5 - curl) / (0.46 * (1.0 - y * 0.86));
          float edge = 1.0 - smoothstep(0.45, 1.0, body + inkNoise(vec2(p.x * 6.0, y * 5.0 - t * 3.5) + vFireSeed * 10.0) * 0.27);
          a = edge * smoothstep(0.0, 0.10, y) * (1.0 - smoothstep(0.82, 1.0, y)) * 0.82;
          float core = (1.0 - body) * pow(1.0 - y, 0.7);
          color = mix(vec3(0.87, 0.33, 0.12), vec3(1.0, 0.83, 0.38), smoothstep(0.0, 0.8, core));
        } else if (mode < 1.5) {
          float d = length((p - 0.5) * vec2(2.0, 1.8));
          float cloud = inkNoise(p * 3.0 + vec2(vFireSeed * 9.0, t * 0.12)) * 0.65 + inkNoise(p * 7.0 + vFireSeed * 11.0) * 0.35;
          a = (1.0 - smoothstep(0.3, 1.0, d + cloud * 0.24)) * sin(vFireAge * 3.14159) * 0.24 * material.power;
          color = mix(vec3(0.35, 0.39, 0.33), vec3(0.64, 0.66, 0.58), vFireAge);
        } else {
          a = (1.0 - smoothstep(0.05, 0.5, length(p - 0.5))) * sin(vFireAge * 3.14159) * material.power;
          color = vec3(1.0, 0.67, 0.24);
        }
        if (a < 0.015) discard;
        alpha = a;
        albedo = inkToDisplay(inkRGB(color));
      }`}}},h=class{group=new p;made={};state=u();layers=[];asset;H;constructor(e,t){this.asset=e,this.H=t,this.group.visible=!1}set(e){this.state=e,this.group.visible=e.burning>0||e.fireRisk>0}build(){let s=32*Math.SQRT2,u=e=>[e[0]*s,e[2]/Math.cos(Math.PI/6),e[1]*s],p=this.asset.faces.filter(e=>e.points.every(e=>e[2]>=this.H-.01)&&e.points.length>=3).flatMap(t=>{let n=u(t.points[0]),r=[];for(let o=1;o<t.points.length-1;o++){let s=u(t.points[o]),l=u(t.points[o+1]),d=a(i(l,s),i(n,s));Math.abs(c(d)[1])>.15&&e(d)/2>2&&r.push([n,s,l])}return r});for(let[e,i]of[[0,16],[1,18],[2,14]]){let a=n=>{let i=p[n%p.length],a=.15+n*.37%.65,o=.12+n*.23%.6,s=a+o,c=a/Math.max(1,s),l=o/Math.max(1,s),u=i?t(t(r(i[0],1-c-l),r(i[1],c)),r(i[2],l)):[0,this.H/Math.cos(Math.PI/6),0];return t(u,[0,e===0?0:e===1?3:.5,0])},s=t=>e===0?[5+t%3,13+t%4*2.5]:e===1?[8+t%4,8+t%4]:[.7,.9],c=Array.from({length:i},(e,t)=>a(t)),u=e=>Math.min(...c.map(t=>t[e]))-20,h=e=>Math.max(...c.map(t=>t[e]))+20,g=[[u(0),u(1),u(2)],[h(0),h(1)+45,h(2)]],_=o(d(l(1,1),i,{aEffectAt:a,aEffectScale:s,aEffectSeed:e=>[e*.6180339%1]}),g),v=new n({alphaMode:`blend`,doubleSided:!0,extraBits:[m]});v.data.mode=e,v.data.time=0,v.data.power=0;let y=new f({geometry:_,material:v,castShadow:!1});this.layers.push({mesh:y,material:v}),this.group.addChild(y)}}update(e){if(this.group.visible){this.layers.length||this.build();for(let[t,{mesh:n,material:r}]of this.layers.entries())n.visible=t===1||this.state.burning>0,r.data.time=e,r.data.power=t===1?Math.max(this.state.burning,this.state.fireRisk*.42):this.state.burning}}dispose(){for(let{mesh:e,material:t}of this.layers)e.destroy({geometry:!0}),t.destroy();this.layers=[],this.group.removeFromParent()}};export{h as t};