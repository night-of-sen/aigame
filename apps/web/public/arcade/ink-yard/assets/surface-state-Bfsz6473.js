const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./init-CFa29cpS.js","./CanvasPool-jcrhxKSn.js","./toneMappingBits-B35PaAMp.js","./lib-tELsPBqG.js","./preload-helper-uBIymjUX.js","./init-JL1jHrv9.js","./Filter-BdQ6gCpf.js","./canvasUtils-CP-ErQcO.js","./Cache-OaQtakvC.js","./isMobile-CDZeHBYg.js","./RenderTargetSystem-Cf7TGUGG.js","./GCManagedHash-dxWE6Vrh.js","./getTexelRangeRects-ucpK6Fnr.js","./WebGLRenderer-Brtf1Cur.js","./WebGPURenderer-DZNqL9HI.js","./getTextureBatchBindGroup-DLO74B6K.js","./View3DGlobalData-DRzCw8kb.js","./init-WlCjoSVt.js","./CullResults-CGeHAY3n.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,G as r,H as i,I as a,K as o,M as s,T as c,W as l,X as u,Y as d,c as f,i as p,j as m,k as h,l as g,n as _,q as v,r as y,s as b,w as x}from"./CanvasPool-jcrhxKSn.js";import{Y as S}from"./wording-CwEqLlBU.js";import{V as C,v as w}from"./art-B3tKJvOp.js";import{A as T,At as ee,B as E,C as te,Ct as ne,Dt as D,E as re,Et as O,F as ie,Ft as ae,G as oe,Gt as se,Ht as k,I as ce,Jt as A,Kt as j,Mt as le,N as ue,Nt as de,O as fe,Ot as M,P as N,Qt as pe,R as me,St as he,Tt as ge,Ut as _e,Vt as ve,Wt as ye,Xt as be,Y as xe,Yt as P,Z as Se,Zt as F,_ as Ce,a as we,at as Te,b as Ee,bt as De,et as Oe,i as ke,it as Ae,j as je,jt as Me,k as Ne,l as Pe,n as Fe,o as Ie,p as Le,q as Re,qt as ze,rt as Be,s as Ve,t as He,tt as Ue,v as We,vt as Ge,w as Ke,wt as qe,xt as Je,yt as Ye}from"./toneMappingBits-B35PaAMp.js";import{t as Xe}from"./preload-helper-uBIymjUX.js";import"./lib-tELsPBqG.js";import{a as Ze,c as Qe,f as $e,i as et,r as tt,x as nt}from"./Filter-BdQ6gCpf.js";import{i as rt}from"./init-JL1jHrv9.js";import{n as it,t as at}from"./EventSystem-DxKQw2lt.js";import{g as I,i as ot}from"./RenderTargetSystem-Cf7TGUGG.js";import{n as st,o as ct}from"./getTexelRangeRects-ucpK6Fnr.js";import{n as lt}from"./WebGLRenderer-Brtf1Cur.js";import{n as ut,r as dt,t as ft}from"./CullResults-CGeHAY3n.js";var pt=class{label;tracks;duration=0;constructor(e){this.label=e.label,this.tracks=e.tracks||[],this.duration=e.duration??this._getDuration()}_getDuration(){let e=0;for(let t=0;t<this.tracks.length;t++){let n=this.tracks[t],r=n.times[n.times.length-1];r>e&&(e=r)}return e}};async function mt(e){if(`Image`in globalThis)return new Promise(t=>{let n=new Image;n.onload=()=>{t(!0)},n.onerror=()=>{t(!1)},n.src=e});if(`createImageBitmap`in globalThis&&`fetch`in globalThis){try{let t=await(await fetch(e)).blob();await createImageBitmap(t)}catch{return!1}return!0}return!1}var ht={extension:{type:d.DetectionParser,priority:1},test:async()=>mt(`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=`),add:async e=>[...e,`avif`],remove:async e=>e.filter(e=>e!==`avif`)};function gt(e,t){if(Array.isArray(t)){for(let n of t)if(e.startsWith(`data:${n}`))return!0;return!1}return e.startsWith(`data:${t}`)}function _t(e,t){let n=e.split(`?`)[0],r=rt.extname(n).toLowerCase();return Array.isArray(t)?t.includes(r):r===t}var vt=class extends e{constructor(e){super({...e,mipLevelCount:e.resource.length}),this.uploadMethodId=`compressed`}},L=class e extends _{static defaultOptions={topology:`triangle-list`,shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return e._empty??=(()=>{let t=new e({attributes:{}});return t.destroy=a,t})()}bounds3D;boundsSphere;get vertexCount(){return qe(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new ge(`_geometryMeshIndex`);_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,t=Object.keys(e).sort(),n=``;for(let r=0;r<t.length;r++){let i=t[r],a=e[i];a.instance||(n+=`${i}:${a.format}|`)}return this._attributeKey=n,n}constructor(t){t={...e.defaultOptions,...t};let{positions:n,uvs:r,normals:i,tangents:a,joints:o,weights:s,colors:c,colors1:l}=t,u=t.shrinkBuffersToFit,d={};if(t.attributes)d=t.attributes;else if(t.interleave)d=De(t,u);else{let e=(e,t,n,r,i)=>{let a=he(e,t,n,r,i);if(!a)return;let o=new y({data:a.data,label:`attribute-mesh-${t.toLowerCase().substring(1)}`,shrinkToFit:u,usage:p.VERTEX|p.COPY_DST});d[t]={buffer:o,format:a.format,stride:a.size*a.data.BYTES_PER_ELEMENT,offset:0}};e(n,`aPosition`,3),e(r,`aUV`,2),e(i,`aNormal`,3,`norm`,t.quantizeNormals??!0),e(a,`aTangent`,4,`norm`,t.quantizeTangents??!0),e(o,`aJoints`,4,`int`),e(s,`aWeights`,4,`norm`),e(c,`aColor`,4,`norm`),e(l,`aColor1`,4,`norm`)}if(super({attributes:d,indexBuffer:t.indices instanceof y?t.indices:Ye(t.indices,d,u),indexCount:t.indexCount,topology:t.topology}),this._morphTargets=t.morphTargets??null,this.morphTargetCount=t.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&t.morphTargets.every(e=>!!e.normals),this.dynamic=t.dynamic??!1,t.bounds3D)this.bounds3D=t.bounds3D;else if(n){let{data:e,format:t}=ne(n);if(t&&!t.startsWith(`float32`))throw Error(`[Geometry3D] ${t} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Ge(e)}else this.bounds3D=new j;this.boundsSphere=new O().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let t=this.buffers;for(let e=0;e<t.length;e++)t[e].unload();if(super.unload(),e===null&&!this.dynamic)return;let n=this._meshes.items;for(let e=0;e<n.length;e++)n[e]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function yt(e){return e.geometry instanceof L}function bt(e,t){return t===null?null:typeof t==`string`?t===`box`?yt(e)?e.geometry.bounds3D:_e(e,new j,!1):t===`geometry`?yt(e)?e.geometry:(x(`hitVolume: 'geometry' requires a Mesh3D — plain Container3D has no geometry; ignoring hitVolume`),null):(x(`hitVolume: unsupported string '${String(t)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):t instanceof j?t:t instanceof O?t.radius<0?(x(`hitVolume: Sphere has a negative radius (empty) — ignoring hitVolume. Did you omit the radius argument?`),null):t:t instanceof L||typeof t.raycast==`function`&&typeof t.boundingRadiusSq==`number`?t:(x(`hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume`),null)}var xt=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(e){this.weights=e}},St=new O,Ct=class e extends k{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:`none`};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(t={}){let{geometry:n=L.EMPTY,material:r=ce.EMPTY,skeleton:i,castShadow:a,receiveShadow:o,billboardMode:c,weights:l,hitVolume:u,width:d,height:f,depth:p,parent:m,...h}={...e.defaultOptions,...s(t)};super({label:`Mesh3D`,...h}),this._geometry=n,this._material=r,this._updatePlaceholderMask(),this.skeleton=i,a&&(this._enabledPassBits=M.SHADOW),this.receiveShadow=o,this._billboardMode=c,n.morphTargetCount>0&&(this._morph=new xt(l??new Float32Array(n.morphTargetCount))),u!==void 0&&(this.hitVolume=u),d!==void 0&&(this.width=d),f!==void 0&&(this.height=f),p!==void 0&&(this.depth=p),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput==`string`&&(this._hitVolumeResolved=bt(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let t=this._geometry.morphTargetCount,n=t>0?new xt(new Float32Array(t)):void 0;this._morph=n;let r=this._view3d;r&&(e&&!n?r._morphedMeshes.remove(this):!e&&n&&r._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===L.EMPTY||this._material===ce.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){!this.didRenderableUpdate&&this._view3d&&(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&M.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(M.SHADOW):this._disablePassBit(M.SHADOW)}enablePass(e){this._enablePassBit(ve.getOrAllocate(e))}disablePass(e){let t=ve.get(e);t!==void 0&&this._disablePassBit(t)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,t=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(M.TRANSPARENT|M.TRANSMISSION)?t&~M.SHADOW:t}get boundingSphere(){let e=this._worldBoundsSphere||=new O;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let t=this._geometry;t.dynamic?e.makeEmpty():this._morph&&t._morphBoundsExpansion>0?(St.copyFrom(t.boundsSphere),St.radius+=t._morphBoundsExpansion,St.applyMatrix4(this.worldTransform,e)):t.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let t=this._view3d._sceneBatch.storeBuffer,n=this.worldTransform;if(t.writeWorldTransform(e,n.elements64),t.writesSpheres){let r=this._geometry;t.writeBoundingSphere(e,n.elements,0,r,this._morph?r._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,ye(e,`geometry`)&&this._destroyGeometry(),ye(e,`material`)&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}},wt=class e{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(t,n){this.player=t,this.animation=n,this._trackIndices=new Int32Array(n.tracks.length);for(let t=0;t<n.tracks.length;t++)n.tracks[t].valueSize>e._scratchBuffer.length&&(e._scratchBuffer=new Float32Array(n.tracks[t].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed||(this._playing=!0,this.player._activate(this)),this}stop(){return this._playing&&(this._playing=!1,this.player._deactivate()),this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed||(this.stop(),this.time=e,this._applyPose()),this}_update(t){if(!this._playing)return;let n=this.animation.duration,r=this.time+t*this.animationSpeed;(r>=n||r<0)&&(this.loop?n>0?(r%=n,r<0&&(r+=n),this._looped=!0):r=0:(r=r<0?0:n,this._completed=!0,this.stop())),this.time=r;let i=this.weight;if(i===0)return;let a=e._scratchBuffer,o=this.animation.tracks,s=this._accumulators,c=this._trackIndices;if(s.length!==0)for(let e=0;e<o.length;e++){let t=o[e],n=s[e];if(!n)continue;let r=c[e];if(!n.dirty)c[e]=t.evaluate(this.time,r,n.values),n.weight=i,n.dirty=!0;else{c[e]=t.evaluate(this.time,r,a);let o=n.weight+i;o>0&&t.blendInto(n.values,a,i/o),n.weight=o}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,t=this._accumulators,n=this._trackIndices;for(let r=0;r<e.length;r++){let i=t[r];n[r]=e[r].evaluate(this.time,n[r],i.values),i.binding.apply(i.values)}}},R=class{},Tt=class extends R{_target;constructor(e){super(),this._target=e}apply(e){let t=this._target,n=e.length;for(let r=0;r<n;r++)t[r]=e[r]}},Et=class extends R{_target;_key;constructor(e,t){super(),this._target=e,this._key=t}apply(e){this._target[this._key]=e[0]}},Dt=class extends R{_target;constructor(e){super(),this._target=e}apply(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=t*t+n*n+r*r+i*i;if(a===0){this._target.set(0,0,0,1);return}let o=1/Math.sqrt(a);this._target.set(t*o,n*o,r*o,i*o)}},Ot=class extends R{_skel;_offset3;constructor(e,t){super(),this._skel=e,this._offset3=t}apply(e){let t=this._offset3,n=this._skel.localPosition;n[t]=e[0],n[t+1]=e[1],n[t+2]=e[2],this._skel.dirty=!0}},kt=class extends R{_skel;_offset4;constructor(e,t){super(),this._skel=e,this._offset4=t}apply(e){let t=this._offset4,n=this._skel.localRotation,r=e[0],i=e[1],a=e[2],o=e[3],s=r*r+i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):0;n[t]=r*c,n[t+1]=i*c,n[t+2]=a*c,n[t+3]=c===0?1:o*c,this._skel.dirty=!0}},At=class extends R{_skel;_offset3;constructor(e,t){super(),this._skel=e,this._offset3=t}apply(e){let t=this._offset3,n=this._skel.localScale;n[t]=e[0],n[t+1]=e[1],n[t+2]=e[2],this._skel.dirty=!0}},jt=class extends R{_target;constructor(e){super(),this._target=e}apply(e){this._target.set(e[0],e[1],e[2])}},Mt=class extends R{apply(){}};function Nt(e){if(e.skeleton&&e.boneIndex!==void 0&&e.boneIndex!==-1){let t=e.boneIndex;switch(e.channel){case`position`:return new Ot(e.skeleton,t*3);case`quaternion`:return new kt(e.skeleton,t*4);case`scale`:return new At(e.skeleton,t*3)}}let t=e.target;if(!t)return new Mt;let n=e.channel,r=t[n];return r instanceof F||r instanceof se?new jt(r):r instanceof A||r instanceof ze?new Dt(r):typeof r==`number`?new Et(t,n):Pt(r)?new Tt(r):new Mt}function Pt(e){return Array.isArray(e)||e instanceof Float32Array||e instanceof Float64Array}var Ft=class{binding;values;weight=0;dirty=!1;constructor(e,t){this.binding=e,this.values=new Float32Array(t)}},It=class e{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(t){let{target:n,animations:r,nodeMap:i,autoUpdate:a,autoPlay:o}={...e.defaultOptions,...s(t)};this.target=n,this._nodeMap=i,this._autoUpdate=a,r&&this.addAnimations(r);let c=o===!0?this.animationLabels[0]:o;typeof c==`string`&&this.play(c)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(e=>this._animations.set(e.label,e)):Object.entries(e).forEach(([e,t])=>this._animations.set(e,t)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,t=this._updating;this._updating=!0;for(let t=0;t<e.length;t++)e[t].stop();this._updating=t,t||this._removeStopped()}get playing(){let e=this._states;for(let t=0;t<e.length;t++)if(e[t].playing)return!0;return!1}getState(e){if(typeof e==`string`){let t=this._animations.get(e);if(!t)throw Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=t}let t=this._stateCache.get(e);return t||(t=new wt(this,e),this._stateCache.set(e,t)),t}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let t=e.animation.tracks;for(let n=0;n<t.length;n++)e._accumulators[n]=this._getAccumulator(t[n])}_deactivate(){this._updating||this._removeStopped()}update(e){let t=e?e.deltaMS/1e3:1/60,n=this._states,r=n.length;this._updating=!0;for(let e=0;e<r;e++)n[e]._update(t);let i=this._accumulatorList,a=i.length;for(let e=0;e<a;e++){let t=i[e];t.dirty&&(t.binding.apply(t.values),t.dirty=!1,t.weight=0)}for(let e=0;e<r;e++)if(n[e]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,t=0;for(let n=0;n<e.length;n++)e[n].playing&&(e[t++]=e[n]);e.length=t,t===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||=(et.shared.add(this._onTick,void 0,Ze.HIGH),!0)}_disconnectTicker(){this._isConnectedToTicker&&=(et.shared.remove(this._onTick),!1)}_getAccumulator(e){let t=e.label;if(this._accumulators[t])return this._accumulators[t];let n=t.split(`.`),r=n.pop(),i=n.join(`.`),a,o,s=-1;if(this._nodeMap){let e=parseInt(i,10);if(!isNaN(e)){let t=this._nodeMap[e];t&&(t instanceof k?a=t:(o=t.skeleton,s=t.boneIndex))}}if(!a&&!o){let e=Lt(this.target,i);a=e?.node,o=e?.skeleton,s=e?.boneIndex??-1}let c=new Ft(Nt({target:a,channel:r,skeleton:o,boneIndex:s}),e.valueSize);return this._accumulators[t]=c,this._accumulatorList.push(c),c}};function Lt(e,t){if(e.label===t)return{node:e};if(e instanceof Ct&&e.skeleton)try{return{skeleton:e.skeleton,boneIndex:e.skeleton.indexOf(t)}}catch{}for(let n of e.children){let e=Lt(n,t);if(e)return e}}function Rt(e,t,n){let r=0,i=n;for(;i-r>1;){let n=r+i>>1;e[n]<=t?r=n:i=n}return r}var zt=class{label;times;values;interpolation;valueSize=0;constructor(e){this.label=e.label,this.times=e.times instanceof Float32Array?e.times:new Float32Array(e.times),this.values=e.values instanceof Float32Array?e.values:new Float32Array(e.values),this.interpolation=e.interpolation||`LINEAR`,this.valueSize=e.valueSize??1}blendInto(e,t,n){let r=this.valueSize;for(let i=0;i<r;i++)e[i]+=(t[i]-e[i])*n}evaluate(e,t,n){let r=this.times,i=this.values,a=r.length,o=this.valueSize;if(e<=r[0]){if(this.interpolation===`CUBICSPLINE`){let e=o;for(let t=0;t<o;t++)n[t]=i[e+t]}else for(let e=0;e<o;e++)n[e]=i[e];return 0}if(e>=r[a-1]){if(this.interpolation===`CUBICSPLINE`){let e=(a-1)*3*o+o;for(let t=0;t<o;t++)n[t]=i[e+t]}else{let e=(a-1)*o;for(let t=0;t<o;t++)n[t]=i[e+t]}return a-2}for(r[t]>e&&(t=Rt(r,e,t));t<a-1&&r[t+1]<=e;)t++;let s=t+1;if(this.interpolation===`STEP`){let e=t*o;for(let t=0;t<o;t++)n[t]=i[e+t];return t}let c=r[t],l=r[s]-c,u=(e-c)/l;return this.interpolate(t,s,u,l,n),t}interpolate(e,t,n,r,i){let a=this.values,o=this.valueSize;if(this.interpolation===`CUBICSPLINE`){let s=o*3,c=e*s,l=t*s,u=n*n,d=u*n,f=3*u-2*d,p=d-u,m=1-f,h=p-u+n;for(let e=0;e<o;e++){let t=a[c+o+e],n=a[c+o*2+e]*r,s=a[l+e]*r,u=a[l+o+e];i[e]=m*t+h*n+f*u+p*s}}else{let r=e*o,s=t*o;for(let e=0;e<o;e++){let t=a[r+e],o=a[s+e];i[e]=t+(o-t)*n}}}},Bt=class extends zt{constructor(e){super({...e,valueSize:4})}blendInto(e,t,n){let r=e[0],i=e[1],a=e[2],o=e[3],s=t[0],c=t[1],l=t[2],u=t[3];r*s+i*c+a*l+o*u<0&&(s=-s,c=-c,l=-l,u=-u),e[0]=r+(s-r)*n,e[1]=i+(c-i)*n,e[2]=a+(l-a)*n,e[3]=o+(u-o)*n}interpolate(e,t,n,r,i){if(this.interpolation===`CUBICSPLINE`){super.interpolate(e,t,n,r,i);let a=i[0],o=i[1],s=i[2],c=i[3],l=1/Math.sqrt(a*a+o*o+s*s+c*c);i[0]*=l,i[1]*=l,i[2]*=l,i[3]*=l}else A.slerpFlat(i,0,this.values,e*4,this.values,t*4,n)}},Vt=class extends zt{constructor(e){super({...e,valueSize:3})}blendInto(e,t,n){e[0]+=(t[0]-e[0])*n,e[1]+=(t[1]-e[1])*n,e[2]+=(t[2]-e[2])*n}interpolate(e,t,n,r,i){if(this.interpolation===`CUBICSPLINE`){super.interpolate(e,t,n,r,i);return}let a=this.values,o=e*3,s=t*3,c=a[o],l=a[o+1],u=a[o+2];i[0]=c+(a[s]-c)*n,i[1]=l+(a[s+1]-l)*n,i[2]=u+(a[s+2]-u)*n}},Ht=[`right`,`left`,`top`,`bottom`,`front`,`back`],Ut={extension:{type:d.LoadParser,name:`loadCubemap`},name:`loadCubemap`,id:`cubemap`,test(e){return _t(e,`.cubemap`)},async load(e,t,n){let r=await(await fetch(e)).json(),i=e.substring(0,e.lastIndexOf(`/`)+1),a=await Promise.all(Ht.map(async e=>{let t=i+r[e];return[e,await n.load({src:t,parser:`texture`})]})),o=Object.fromEntries(a),s=rt.basename(e,`.cubemap`);return be.from({faces:o,label:s})},async unload(e,t,n){let r=e.source.faces,i=Ht.map(e=>r[e]._sourceOrigin);e.destroy(!0),await n.unload(i)}},Wt={POSITION:`positions`,NORMAL:`normals`,TEXCOORD_0:`uvs`,JOINTS_0:`joints`,WEIGHTS_0:`weights`,TANGENT:`tangents`,COLOR_0:`colors`,COLOR_1:`colors1`};function Gt(e,t){if(t!==3)return e;let n=e.constructor,r=e.length/3,i=new n(r*4),a=e instanceof Float32Array?1:e instanceof Uint8Array?255:65535;for(let t=0;t<r;t++){let n=t*3,r=t*4;i[r]=e[n],i[r+1]=e[n+1],i[r+2]=e[n+2],i[r+3]=a}return i}var Kt={jsUrl:`https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js`,wasmUrl:`https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm`},qt="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Jt;function Yt(){return Jt??=URL.createObjectURL(new Blob([qt],{type:`text/javascript;charset=utf-8`}))}var z,Xt=0,Zt={},Qt={};function $t(e){for(let t in Qt)Qt[t](Error(`Draco worker: ${e}`)),delete Zt[t],delete Qt[t];z?.terminate(),z=void 0}function en(){return z||(z=new Worker(Yt()),z.onmessage=e=>{let{id:t,success:n,indices:r,attributes:i,error:a}=e.data;n&&r&&i?Zt[t]?.({indices:r,attributes:i}):Qt[t]?.(Error(a??`Draco decode failed`)),delete Zt[t],delete Qt[t]},z.onerror=e=>$t(e.message||`uncaught error`),z.onmessageerror=()=>$t(`message deserialization failed`),z.postMessage({type:`init`,jsUrl:Kt.jsUrl,wasmUrl:Kt.wasmUrl})),z}function tn(e,t){let n=en(),r=Xt++;return new Promise((i,a)=>{Zt[r]=i,Qt[r]=a,n.postMessage({type:`decode`,id:r,bufferViewBytes:e,attributeIds:t},[e])})}async function nn(e,t,n,r){let i=e.bufferViews[r.bufferView],a=t[i.buffer],o=i.byteOffset??0,s=a.slice(o,o+i.byteLength),c={},l=Object.keys(r.attributes);for(let t=0;t<l.length;t++){let i=l[t],a=n.attributes[i];if(a===void 0)continue;let o=e.accessors[a];c[i]={dracoId:r.attributes[i],componentType:o.componentType}}let u=await tn(s,c),d={indices:u.indices};for(let t=0;t<l.length;t++){let r=l[t];if(!u.attributes[r])continue;let i=Wt[r];if(i){let t=u.attributes[r];d[i]=i===`colors`||i===`colors1`?Gt(t,e.accessors[n.attributes[r]].type===`VEC3`?3:4):t}else Oe(`pixijs-3d-custom-attribute-${r}`,`[@pixi/3d] custom attribute ${r} skipped`)}return d}var rn;function an(){return rn||=(async()=>{let{MeshoptDecoder:e}=await Xe(async()=>{let{MeshoptDecoder:e}=await import(`./meshopt_decoder-4Ef-c7zw.js`);return{MeshoptDecoder:e}},[],import.meta.url);await e.ready;let t=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return e.useWorkers(t),e})(),rn}async function on(e,t){let n=e.bufferViews;if(!n)return;let r=await an();await Promise.all(n.map(async e=>{let n=e.extensions?.EXT_meshopt_compression??e.extensions?.KHR_meshopt_compression;if(!n)return;let i=t[n.buffer],a=new Uint8Array(i,n.byteOffset??0,n.byteLength),o=await r.decodeGltfBufferAsync(n.count,n.byteStride,a,n.mode,n.filter??`NONE`),s=t.length;t.push(o.buffer),e.buffer=s,e.byteOffset=0,e.byteLength=n.count*n.byteStride,delete e.extensions?.EXT_meshopt_compression,delete e.extensions?.KHR_meshopt_compression}))}async function sn(e,t){if(!(e.extensionsUsed?.includes(`EXT_meshopt_compression`)||e.extensionsUsed?.includes(`KHR_meshopt_compression`)))return;await on(e,t);let n=e.bufferViews;if(!n){t.length=0;return}let r=new Map,i=[];for(let e=0;e<n.length;e++){let a=n[e].buffer;r.has(a)||(r.set(a,i.length),i.push(t[a]))}for(let e=0;e<n.length;e++)n[e].buffer=r.get(n[e].buffer);t.length=0;for(let e=0;e<i.length;e++)t.push(i[e])}var cn=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(e){this._descriptor=e,e.scenes&&e.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let e of this.geometries)if(e)for(let t of e)t.destroy(!0);for(let e of this.materials)e?.destroy();for(let e of this.textures)e&&!e.destroyed&&!Te.has(e)&&e.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}},ln=5120,un=5121,dn=5122,fn=5123,pn=5126,mn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},hn={[pn]:{raw:`float32`,normalized:`float32`},[ln]:{raw:`sint8`,normalized:`snorm8`},[un]:{raw:`uint8`,normalized:`unorm8`},[dn]:{raw:`sint16`,normalized:`snorm16`},[fn]:{raw:`uint16`,normalized:`unorm16`}},gn={[ln]:1/127,[un]:1/255,[dn]:1/32767,[fn]:1/65535};function _n(e){let t=mn[e.type];if(!t||t===1)throw Error(`[accessorToVertexFormat] Unsupported accessor type: ${e.type}`);let n=hn[e.componentType];if(!n)throw Error(`[accessorToVertexFormat] Unsupported componentType: ${e.componentType}`);let r=e.componentType===pn,i=t===3?r?`x3`:`x4`:`x${t}`;return`${e.normalized?n.normalized:n.raw}${i}`}var vn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yn={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},bn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function xn(e,t,n,r=!1){let i=e.accessors[n];if(i.sparse)return Sn(e,t,n);let a=e.bufferViews[i.bufferView],o=t[a.buffer],s=i.componentType,c=vn[s],l=bn[i.type],u=(a.byteOffset??0)+(i.byteOffset??0),d=yn[s],f=l*d,p=a.byteStride??f,m=i.count;if(p===f){let e=new c(o,u,m*l);return r?e.slice():e}let h=new c(o),g=u/d,_=p/d,v=new c(m*l),y=0;for(let e=0;e<m;e++){let t=g+e*_;for(let e=0;e<l;e++)v[y++]=h[t+e]}return v}function Sn(e,t,n){let r=e.accessors[n],i=r.sparse,a=vn[r.componentType],o=bn[r.type],s=r.count*o,c=new a(s);if(r.bufferView!==void 0){let n=e.bufferViews[r.bufferView],i=(n.byteOffset??0)+(r.byteOffset??0);c.set(new a(t[n.buffer],i,s))}let l=e.bufferViews[i.indices.bufferView],u=vn[i.indices.componentType],d=new u(t[l.buffer],(l.byteOffset??0)+(i.indices.byteOffset??0),i.count),f=e.bufferViews[i.values.bufferView],p=new a(t[f.buffer],(f.byteOffset??0)+(i.values.byteOffset??0),i.count*o);if(o===3)for(let e=0;e<i.count;e++){let t=d[e]*3,n=e*3;c[t]=p[n],c[t+1]=p[n+1],c[t+2]=p[n+2]}else for(let e=0;e<i.count;e++){let t=d[e]*o,n=e*o;for(let e=0;e<o;e++)c[t+e]=p[n+e]}return c}var Cn={translation:Vt,rotation:Bt,scale:Vt},wn={translation:`position`,rotation:`quaternion`,scale:`scale`,weights:`weights`};function Tn(e,t,n){e.animations&&e.animations.forEach((r,i)=>{let a=[];r.channels.forEach(n=>{let i=r.samplers[n.sampler],o=n.target,s=Dn(o,i,e,t);s&&a.push(s)});let o=r.name||`anim_${i}`;n.animations[o]=new pt({label:o,tracks:a})})}function En(e,t,n){let r=xn(e,t,n);if(r instanceof Float32Array)return r;let i=e.accessors[n],a=r,o=new Float32Array(a.length);if(i.normalized===!0){let e=gn[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let t=0;t<a.length;t++){let n=a[t]*e;o[t]=n<-1?-1:n}else for(let t=0;t<a.length;t++)o[t]=a[t]*e}else o.set(a);return o}function Dn(e,t,n,r){let i=En(n,r,t.input),a=En(n,r,t.output),o=`${e.node.toString()}.${wn[e.path]??e.path}`,s=t.interpolation??`LINEAR`;if(e.path===`weights`){let e=i.length>0?a.length/i.length:1;return new zt({label:o,times:i,values:a,interpolation:s,valueSize:s===`CUBICSPLINE`?e/3:e})}return new(Cn[e.path]??Vt)({label:o,times:i,values:a,interpolation:s})}function On(e,t){t.cameras=e.cameras?e.cameras.map(e=>{if(e.type===`perspective`){let t=e.perspective;return{fov:t.yfov*v,near:t.znear,far:t.zfar,mode:0}}let t=e.orthographic;return{orthographicSize:t.xmag,near:t.znear,far:t.zfar,mode:1}}):[]}var kn={name:`alphaMask`,bindings:{material:{alphaCutoff:`f32`}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}},An={name:`uvTransform`,bindings:{material:{uvOffset:`vec2<f32>`,uvTransformRow0:`vec4<f32>`}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}},jn={name:`flatMaterial`,textures:[`baseColor`],bindings:{material:{baseColor:`vec4<f32>`,displayBaseColor:`vec4<f32>`,alphaCutoff:`f32`}},gpu:{fragment:{material:`
  var baseColor = inputTint(material.baseColor, material.displayBaseColor);

  let baseTex = sampleBaseColor(input.vUV);
  baseColor *= vec4<f32>(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}},gl:{fragment:{material:`
  vec4 baseColor = inputTint(material.baseColor, material.displayBaseColor);

  vec4 baseTex = sampleBaseColor(vUV);
  baseColor *= vec4(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}}},Mn=class extends ce{colorSpace=`display`;lit=!1;constructor(e={}){super(e),this._descriptor=new ae({});let t=[jn,An,...this.extraBits];this._deriveLayoutFromBits(t,{baseColor:e.baseColorTexture,...e.textures})}getPrimaryDescriptor(e){if(!this._variantDirty)return this._descriptor;let t=[jn,An];for(let e=0;e<this.extraBits.length;e++)t.push(this.extraBits[e]);return this._alphaMode===`mask`&&t.push(kn),this._descriptor.update({bitsGpu:t,bitsGl:t}),this._variantDirty=!1,this._descriptor}},Nn={name:`emissive`,textures:[`emissive`],bindings:{material:{emissive:`vec3<f32>`,emissiveStrength:`f32`}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Pn(e){let t=Object.entries(e),n=t.filter(([,e])=>e.kind===`colour`);class r{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(e){this._material=e,this._data=e.data;for(let[e,t]of n){let n=this._data[t.field].subarray(0,3);this._colours[e]=n,this._tints[e]=c.shared.setValue([me(n[0]),me(n[1]),me(n[2])]).toNumber()}}}for(let[e,n]of t){let t;switch(n.kind){case`lane`:{let{field:e,lane:r}=n;t={get(){return this._data[e][r]},set(t){let n=this._data[e];n[r]!==Math.fround(t)&&(n[r]=t,this._material.update())}};break}case`scalar`:{let{field:e}=n;t={get(){return this._data[e]},set(t){this._data[e]=t}};break}case`colour`:t={get(){return this._tints[e]},set(t){let n=c.shared.setValue(t);this._tints[e]=n.toNumber(),E(this._colours[e],0,n),this._material.update()}};break;case`texture`:{let{slot:e}=n;t={get(){return this._material.textures[e]}},n.readonly||(t.set=function(t){this._material.textures[e]=t});break}}t.enumerable=!0,t.configurable=!1,Object.defineProperty(r.prototype,e,t)}return r}function Fn(e){let t={};for(let n of Object.keys(Object.getPrototypeOf(e)))t[n]=e[n];return t}var In=Pn({color:{kind:`colour`,field:`emissive`},strength:{kind:`scalar`,field:`emissiveStrength`},texture:{kind:`texture`,slot:`emissive`}}),Ln=`normalize(select(-input.vNormal, input.vNormal, input.frontFacing))`,Rn=`normalize(gl_FrontFacing ? vNormal : -vNormal)`;function zn(e){let t=e?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Ln}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Ln};
`,n=e?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${Rn}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${Rn};
`;return{name:e?`clearcoat:normalMap`:`clearcoat`,requires:e?[N,ie]:[N],textures:e?[`clearcoat`,`clearcoatRoughness`,`clearcoatNormal`]:[`clearcoat`,`clearcoatRoughness`],bindings:{material:{clearcoatParams:`vec4<f32>`}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
`,fragment:{lobePreLighting:`
  let ccFactor = material.clearcoatParams.x * sampleClearcoat(input.vUV).r;
  let ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(input.vUV).g;
  let ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  let ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${t}
  let ccA = ccRoughness * ccRoughness;
  let ccA2 = ccA * ccA;
  let ccA2InvPi = ccA2 * INV_PI;
  let ccOneMinusA = 1.0 - ccA;
  let ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  let ccVisV = ccNDotV * ccOneMinusA + ccA;

  var clearcoatLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let ccHalfVector = normalize(viewDir + lightDir);
      let ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        let ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        let ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        let ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        let ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        let ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        let ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        let ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  let ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  let ccR = reflect(-viewDir, ccNormal);
  let ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  let ccBrdf = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(ccNDotV, ccRoughnessIBL), 0.0).rg;
  let clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  let ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  let ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}},gl:{fragment:{header:`
#define CLEARCOAT_F0 0.04
`,lobePreLighting:`
  float ccFactor = material.clearcoatParams.x * sampleClearcoat(vUV).r;
  float ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(vUV).g;
  float ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  float ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${n}
  float ccA = ccRoughness * ccRoughness;
  float ccA2 = ccA * ccA;
  float ccA2InvPi = ccA2 * INV_PI;
  float ccOneMinusA = 1.0 - ccA;
  float ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  float ccVisV = ccNDotV * ccOneMinusA + ccA;

  vec3 clearcoatLight = vec3(0.0);
`,lobePerLight:`
    {
      vec3 ccHalfVector = normalize(viewDir + lightDir);
      float ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        float ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        float ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        float ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        float ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        float ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        float ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        float ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  float ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  vec3 ccR = reflect(-viewDir, ccNormal);
  vec3 ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  vec2 ccBrdf = texture(uBrdfLutTexture, vec2(ccNDotV, ccRoughnessIBL)).rg;
  vec3 clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  float ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  float ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}}}}var Bn=zn(!1),Vn=zn(!0),Hn={name:`ibl`,bindings:{global:{uBrdfLutTexture:`texture_2d<f32>`}},gpu:{fragment:{lighting:`
  {
    let NdotV_ibl = max(dot(normal, viewDir), 0.0);
    let R_ibl = reflect(-viewDir, specularNormal);

    let radiance = sampleEnvironment(R_ibl, roughness);
    let irradiance = sampleEnvironment(normal, 1.0);

    let f_ab = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(NdotV_ibl, roughness), 0.0).rg;

    let Fr = max(vec3<f32>(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    let k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    let FssEss = k_S * f_ab.x + f90 * f_ab.y;

    let Ems = 1.0 - (f_ab.x + f_ab.y);
    let F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    let Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    let FmsEms = Fms * Ems;

    let k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}},gl:{fragment:{lighting:`
  {
    float NdotV_ibl = max(dot(normal, viewDir), 0.0);
    vec3 R_ibl = reflect(-viewDir, specularNormal);

    vec3 radiance = sampleEnvironment(R_ibl, roughness);
    vec3 irradiance = sampleEnvironment(normal, 1.0);

    vec2 f_ab = texture(uBrdfLutTexture, vec2(NdotV_ibl, roughness)).rg;

    vec3 Fr = max(vec3(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    vec3 k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    vec3 FssEss = k_S * f_ab.x + f90 * f_ab.y;

    float Ems = 1.0 - (f_ab.x + f_ab.y);
    vec3 F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    vec3 Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    vec3 FmsEms = Fms * Ems;

    vec3 k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}}},Un={name:`iridescence`,requires:[N],textures:[`iridescence`],bindings:{material:{transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`,iridescenceThickness:`f32`,iridescenceThicknessMinimum:`f32`}},gpu:{header:`
const XYZ_TO_REC709 = mat3x3<f32>(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252,
);

fn evalSensitivity(OPD: f32, shift: vec3<f32>) -> vec3<f32> {
  let phase = 2.0 * PI * OPD * 1e-9;
  let val = vec3<f32>(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let pos = vec3<f32>(1.6810e+06, 1.7953e+06, 2.2084e+06);
  let vr  = vec3<f32>(4.3278e+09, 9.3046e+09, 6.6121e+09);
  var xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  let srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

fn IorToFresnel0(transmittedIor: f32, incidentIor: f32) -> f32 {
  let r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

fn IorToFresnel0v(transmittedIor: vec3<f32>, incidentIor: f32) -> vec3<f32> {
  let r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

fn Fresnel0ToIorV(f0: vec3<f32>) -> vec3<f32> {
  let sqrtF0 = sqrt(clamp(f0, vec3(0.0), vec3(0.9999)));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

fn F_Schlick_scalar(f0: f32, f90: f32, VdotH: f32) -> f32 {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

fn F_Schlick_v(f0: vec3<f32>, f90: f32, VdotH: f32) -> vec3<f32> {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

fn evalIridescence(outsideIor: f32, iridescenceIor: f32, cosTheta: f32,
                    thinFilmThickness: f32, baseF0: vec3<f32>) -> vec3<f32> {
  let iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  let sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                     * (1.0 - cosTheta * cosTheta);
  let cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3<f32>(1.0); }
  let cosTheta2 = sqrt(cosTheta2Sq);

  let R12 = IorToFresnel0(iridIor, outsideIor);
  let R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  let T121 = 1.0 - R12s;
  var phi12: f32 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  let phi21 = PI - phi12;

  let baseIor = Fresnel0ToIorV(baseF0);
  let R23 = IorToFresnel0v(baseIor, iridIor);
  let R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  var phi23 = vec3<f32>(0.0);
  if (baseIor.x < iridIor) { phi23.x = PI; }
  if (baseIor.y < iridIor) { phi23.y = PI; }
  if (baseIor.z < iridIor) { phi23.z = PI; }

  let OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  let phi = vec3<f32>(phi21) + phi23;

  let R123 = clamp(R12s * R23s, vec3(1e-5), vec3(0.9999));
  let r123 = sqrt(R123);
  let Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  var I = vec3<f32>(R12s) + Rs;

  var Cm = Rs - vec3<f32>(T121);
  for (var m: i32 = 1; m <= 2; m = m + 1) {
    Cm *= r123;
    let mf = f32(m);
    let Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I = I + Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    let iridTex = sampleIridescence(input.vUV);
    let iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    let iridescenceIor = material.attenuationColorIrid.w;
    let iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g,
    );
    let iridNdotV = max(dot(normal, viewDir), 0.001);
    let iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}},gl:{header:`
const mat3 XYZ_TO_REC709 = mat3(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252
);

vec3 evalSensitivity(float OPD, vec3 shift) {
  float phase = 2.0 * PI * OPD * 1e-9;
  vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
  vec3 vr  = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
  vec3 xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  vec3 srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

float IorToFresnel0(float transmittedIor, float incidentIor) {
  float r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

vec3 IorToFresnel0v(vec3 transmittedIor, float incidentIor) {
  vec3 r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

vec3 Fresnel0ToIorV(vec3 f0) {
  vec3 sqrtF0 = sqrt(clamp(f0, 0.0, 0.9999));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

float F_Schlick_scalar(float f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

vec3 F_Schlick_v(vec3 f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

vec3 evalIridescence(float outsideIor, float iridescenceIor, float cosTheta,
                      float thinFilmThickness, vec3 baseF0) {
  float iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  float sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                       * (1.0 - cosTheta * cosTheta);
  float cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3(1.0); }
  float cosTheta2 = sqrt(cosTheta2Sq);

  float R12 = IorToFresnel0(iridIor, outsideIor);
  float R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  float T121 = 1.0 - R12s;
  float phi12 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  float phi21 = PI - phi12;

  vec3 baseIor = Fresnel0ToIorV(baseF0);
  vec3 R23 = IorToFresnel0v(baseIor, iridIor);
  vec3 R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  vec3 phi23 = vec3(0.0);
  if (baseIor.x < iridIor) phi23.x = PI;
  if (baseIor.y < iridIor) phi23.y = PI;
  if (baseIor.z < iridIor) phi23.z = PI;

  float OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  vec3 phi = vec3(phi21) + phi23;

  vec3 R123 = clamp(R12s * R23s, 1e-5, 0.9999);
  vec3 r123 = sqrt(R123);
  vec3 Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  vec3 I = vec3(R12s) + Rs;

  vec3 Cm = Rs - vec3(T121);
  for (int m = 1; m <= 2; m++) {
    Cm *= r123;
    float mf = float(m);
    vec3 Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I += Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    vec4 iridTex = sampleIridescence(vUV);
    float iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    float iridescenceIor = material.attenuationColorIrid.w;
    float iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g
    );

    float iridNdotV = max(dot(normal, viewDir), 0.001);
    vec3 iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}}},Wn=`
#ifndef PIXIJS_3D_GET_LIGHT_DEFINED
#define PIXIJS_3D_GET_LIGHT_DEFINED
Light getLight(int index) {
  int offset = index * 4;
  vec4 d0 = uLightData[offset + 0];
  vec4 d1 = uLightData[offset + 1];
  vec4 d2 = uLightData[offset + 2];
  vec4 d3 = uLightData[offset + 3];

  Light l;
  l.position = d0.xyz;
  l.type = d0.w;
  l.color = d1.xyz;
  l.rangeSq = d1.w;
  l.direction = d2.xyz;
  l.coneCos = d2.w;
  l.innerConeCos = d3.x;
  l.shadowDataIndex = d3.y;
  l.radiusPow4 = d3.w;
  return l;
}
#endif
`;function Gn(e){let t=`
{
${e.preLighting?.gpu??``}
{{fragmentLobePreLighting}}

  let lightTile = clamp(
    vec2<i32>(input.position.xy * camera.uLightTileTransform.xy + camera.uLightTileTransform.zw),
    vec2<i32>(0),
    vec2<i32>(15, 8)
  );
  let lightTileIndex = lightTile.y * 16 + lightTile.x;
  let lightDepthIndex = i32(clamp(
    dot(camera.uLightDepthPlane, vec4<f32>(input.vPosition, 1.0)), 0.0, 31.0
  ));
  var lightMask = u32(camera.uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    u32(camera.uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (var n: i32 = 0; n < 32; n++) {
    if (lightMask == 0u) { break; }
    let i = i32(firstTrailingBit(lightMask));
    lightMask &= lightMask - 1u;

    let lightOffset = i * 4;
    let light0 = global.uLightData[lightOffset];
    let light1 = global.uLightData[lightOffset + 1];
    let light2 = global.uLightData[lightOffset + 2];
    let light3 = global.uLightData[lightOffset + 3];
    let light = Light(light0.xyz, light0.w, light1.xyz, light1.w, light2.xyz, light2.w, light3.x, light3.y, light3.z, light3.w);

    var lightDir: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (light.kind == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      let toLight = light.position - input.vPosition;
      let distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) { continue; }

        let distRatio = distanceSq / light.rangeSq;
        let windowFalloff = saturate(1.0 - distRatio * distRatio);
        attenuation = windowFalloff * windowFalloff * inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inverseSqrt(distanceSq);

      if (light.kind == LIGHT_SPOT) {
        let spotCos = dot(-lightDir, light.direction);
        let spotAtten = saturate((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6));
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) { continue; }

    let nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) { continue; }

    let shadow = calculateShadow(light.shadowDataIndex, light.cascadeCount, input.vPosition, normal, nDotL);

${e.perLight.gpu??``}
{{fragmentLobePerLight}}
  }

${e.postLighting?.gpu??``}
{{fragmentLobePostLighting}}
}
`,n=`
{
${e.preLighting?.gl??``}
{{lobePreLighting}}

  ivec2 lightTile = clamp(
    ivec2(gl_FragCoord.xy * uLightTileTransform.xy + uLightTileTransform.zw),
    ivec2(0),
    ivec2(15, 8)
  );
  int lightTileIndex = lightTile.y * 16 + lightTile.x;
  int lightDepthIndex = int(clamp(
    dot(uLightDepthPlane, vec4(vPosition, 1.0)), 0.0, 31.0
  ));
  uint lightMask = uint(uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    uint(uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (int n = 0; n < 32; n++) {
    if (lightMask == 0u) break;
    uint lowestBit = lightMask & (0u - lightMask);
    int i = int(floatBitsToUint(float(lowestBit)) >> 23u) - 127;
    lightMask &= lightMask - 1u;

    Light light = getLight(i);

    vec3 lightDir;
    float attenuation = 1.0;

    if (light.type == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      vec3 toLight = light.position - vPosition;
      float distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) continue;

        float distRatio = distanceSq / light.rangeSq;
        float windowFalloff = clamp(1.0 - distRatio * distRatio, 0.0, 1.0);
        attenuation = windowFalloff * windowFalloff * inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inversesqrt(distanceSq);

      if (light.type == LIGHT_SPOT) {
        float spotCos = dot(-lightDir, light.direction);
        float spotAtten = clamp((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6), 0.0, 1.0);
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) continue;

    float nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) continue;

    float shadow = calculateShadow(light, vPosition, normal, nDotL);

${e.perLight.gl??``}
{{lobePerLight}}
  }

${e.postLighting?.gl??``}
{{lobePostLighting}}
}
`;return{name:e.name,requires:e.requires,structs:e.structs,bindings:e.bindings,textures:e.textures,gpu:{header:e.header?.gpu,fragment:{lighting:t}},gl:{header:`${Wn}\n${e.header?.gl??``}`,fragment:{lighting:n}}}}var Kn=Gn({name:`pbrLighting`,requires:[N],preLighting:{gpu:`
  directLight = vec3<f32>(0.0);

  ambient += global.uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  let nDotV = max(dot(normal, viewDir), 0.0);
  let a = roughness * roughness;
  let a2 = a * a;
  let a2_inv_pi = a2 * INV_PI;
  let oneMinusA = 1.0 - a;
  let visV = nDotV * oneMinusA + a;
  let albedoOverPI = albedo * INV_PI;
`,gl:`
  directLight = vec3(0.0);

  ambient += uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  float nDotV = max(dot(normal, viewDir), 0.0);
  float a = roughness * roughness;
  float a2 = a * a;
  float a2_inv_pi = a2 * INV_PI;
  float oneMinusA = 1.0 - a;
  float visV = nDotV * oneMinusA + a;
  vec3 albedoOverPI = albedo * INV_PI;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let hDotV = max(dot(halfVector, viewDir), 0.0);

    let nDotH = max(dot(normal, halfVector), 0.0);
    let dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    let distribution = a2_inv_pi / (dDenom * dDenom);

    let vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    let fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    let fresnel = fresnelF0 + (vec3<f32>(f90) - fresnelF0) * fc5;

    let specular = distribution * fresnel * vis;
    let diffuseWeight = (vec3<f32>(1.0) - fresnel) * (1.0 - metallic);

    let radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float hDotV = max(dot(halfVector, viewDir), 0.0);

    float nDotH = max(dot(normal, halfVector), 0.0);
    float dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    float distribution = a2_inv_pi / (dDenom * dDenom);

    float vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    float fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    vec3 fresnel = fresnelF0 + (vec3(f90) - fresnelF0) * fc5;

    vec3 specular = distribution * fresnel * vis;
    vec3 diffuseWeight = (vec3(1.0) - fresnel) * (1.0 - metallic);

    vec3 radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`},postLighting:{gpu:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`,gl:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`}}),qn={name:`pbrMaterial`,textures:[`baseColor`,`metallicRoughness`,`occlusion`,`normal`],bindings:{material:{baseColor:`vec4<f32>`,alphaCutoff:`f32`,pbrParams:`vec4<f32>`,transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`,normalScale:`f32`}},gpu:{fragment:{material:`
  var viewDir: vec3<f32>;
  var metallic: f32 = 0.0;
  var roughness: f32 = 1.0;
  var fresnelF0: vec3<f32>;
  var f90: f32 = 1.0;
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var occlusion: f32 = 1.0;
  var directLight: vec3<f32> = vec3<f32>(0.0);
  var ambient: vec3<f32> = vec3<f32>(0.0);

  var baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  let ior = material.pbrParams.w;
  let iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3<f32>(iorRatio * iorRatio);

  var baseTex = sampleBaseColor(input.vUV);
  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex = vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);
  baseColor *= baseTex;

  let mrTex = sampleMetallicRoughness(input.vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(input.vUV).r;

  let dNdx = abs(dpdx(normal));
  let dNdy = abs(dpdy(normal));
  let dN = max(dNdx, dNdy);
  let geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  var specularNormal = normal;
`}},gl:{fragment:{material:`
  vec3 viewDir;
  float metallic = 0.0;
  float roughness = 1.0;
  vec3 fresnelF0;
  float f90 = 1.0;
  vec3 emissive = vec3(0.0);
  float occlusion = 1.0;
  vec3 directLight = vec3(0.0);
  vec3 ambient = vec3(0.0);

  vec4 baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  float ior = material.pbrParams.w;
  float iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3(iorRatio * iorRatio);

  vec4 baseTex = sampleBaseColor(vUV);
  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex.rgb = pow(baseTexLinear, vec3(2.2));
  baseColor *= baseTex;

  vec4 mrTex = sampleMetallicRoughness(vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(vUV).r;

  vec3 dNdx = abs(dFdx(normal));
  vec3 dNdy = abs(dFdy(normal));
  vec3 dN = max(dNdx, dNdy);
  float geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(uCameraPosition.xyz - vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  vec3 specularNormal = normal;
`}}},Jn={name:`sheen`,requires:[N],textures:[`sheen`],bindings:{material:{sheenParams:`vec4<f32>`}},gpu:{header:`
fn charlieD(charlieScale: f32, invAlphaHalf: f32, NdotH: f32) -> f32 {
  let cos2h = NdotH * NdotH;
  let sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

fn ashikhminV(NdotL: f32, NdotV: f32) -> f32 {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

fn sheenE(NdotV: f32, sheenRoughness: f32) -> f32 {
  let r = sheenRoughness;
  let a = mix(21.5473, 25.3245, r);
  let b = mix(3.82987, 3.32435, r);
  let c = mix(0.19823, 0.16801, r);
  let d = mix(-1.97760, -1.27393, r);
  let e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,fragment:{lobePreLighting:`
  let sheenTex = sampleSheen(input.vUV);
  let sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  let sheenTexColor = pow(sheenTexStraight, vec3<f32>(2.2));
  let sheenColor = material.sheenParams.rgb * sheenTexColor;

  let sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  let sheenRoughness = max(sheenRoughnessIBL, 0.07);
  let sheenAlpha = sheenRoughness * sheenRoughness;
  let sheenInvAlpha = 1.0 / sheenAlpha;
  let sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  let sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  let sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  var sheenLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      let shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  let shR = reflect(-viewDir, normal);
  let shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  let shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  let sheenIBL = sheenColor * shPref * shE;
  let sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}},gl:{fragment:{header:`
float charlieD(float charlieScale, float invAlphaHalf, float NdotH) {
  float cos2h = NdotH * NdotH;
  float sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

float ashikhminV(float NdotL, float NdotV) {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

float sheenE(float NdotV, float sheenRoughness) {
  float r = sheenRoughness;
  float a = mix(21.5473, 25.3245, r);
  float b = mix(3.82987, 3.32435, r);
  float c = mix(0.19823, 0.16801, r);
  float d = mix(-1.97760, -1.27393, r);
  float e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,lobePreLighting:`
  vec4 sheenTex = sampleSheen(vUV);
  vec3 sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  vec3 sheenTexColor = pow(sheenTexStraight, vec3(2.2));
  vec3 sheenColor = material.sheenParams.rgb * sheenTexColor;

  float sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  float sheenRoughness = max(sheenRoughnessIBL, 0.07);
  float sheenAlpha = sheenRoughness * sheenRoughness;
  float sheenInvAlpha = 1.0 / sheenAlpha;
  float sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  float sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  float sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  vec3 sheenLight = vec3(0.0);
`,lobePerLight:`
    {
      float shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      float shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  vec3 shR = reflect(-viewDir, normal);
  vec3 shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  float shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  vec3 sheenIBL = sheenColor * shPref * shE;
  float sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}}},Yn={name:`specular`,textures:[`specular`],bindings:{material:{specularParams:`vec4<f32>`}},gpu:{fragment:{material:`
  {
    let specTex = sampleSpecular(input.vUV);
    let specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    let specTexColor = pow(specTexStraight, vec3<f32>(2.2));
    let specColor = material.specularParams.rgb * specTexColor;
    let specFactor = material.specularParams.w * specTex.a;

    let ior = material.pbrParams.w;
    let iorRatio = (ior - 1.0) / (ior + 1.0);
    let iorF0 = vec3<f32>(iorRatio * iorRatio);
    let dielectricF0 = min(iorF0 * specColor, vec3<f32>(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}},gl:{fragment:{material:`
  {
    vec4 specTex = sampleSpecular(vUV);
    vec3 specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    vec3 specTexColor = pow(specTexStraight, vec3(2.2));
    vec3 specColor = material.specularParams.rgb * specTexColor;
    float specFactor = material.specularParams.w * specTex.a;

    float ior = material.pbrParams.w;
    float iorRatio = (ior - 1.0) / (ior + 1.0);
    vec3 iorF0 = vec3(iorRatio * iorRatio);
    vec3 dielectricF0 = min(iorF0 * specColor, vec3(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}}},Xn={name:`transmission`,requires:[{name:`screenSpaceFuncs`,gpu:{header:`
fn screenUVFromWorld(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  let uv = vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5)) * camera.uViewportUVScale;
  return clamp(uv, vec2<f32>(0.0), camera.uViewportUVScale);
}

fn sampleScreenCopy(tex: texture_2d<f32>, samp: sampler, worldPos: vec3<f32>, lod: f32) -> vec4<f32> {
  let texDims = vec2<f32>(textureDimensions(tex));
  let inset = min(exp2(lod) * 0.5 / texDims, camera.uViewportUVScale * 0.5);
  let uv = clamp(screenUVFromWorld(worldPos), inset, camera.uViewportUVScale - inset);
  return textureSampleLevel(tex, samp, uv, lod);
}
`},gl:{header:`
vec2 screenUVFromWorld(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 uv = (clip.xy / clip.w * 0.5 + 0.5) * uViewportUVScale;
  return clamp(uv, vec2(0.0), uViewportUVScale);
}

vec4 sampleScreenCopy(sampler2D tex, vec3 worldPos, float lod) {
  vec2 texDims = vec2(textureSize(tex, 0));
  vec2 inset = min(exp2(lod) * 0.5 / texDims, uViewportUVScale * 0.5);
  vec2 uv = clamp(screenUVFromWorld(worldPos), inset, uViewportUVScale - inset);
  return textureLod(tex, uv, lod);
}
`}}],textures:[`transmission`,`thickness`],interStage:{vModelScale:`vec3<f32>`},bindings:{material:{pbrParams:`vec4<f32>`,transmissionVolume:`vec4<f32>`,attenuationColorIrid:`vec4<f32>`}},gpu:{vertex:{end:`
  output.vModelScale = vec3<f32>(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    let transmissionFactor = material.transmissionVolume.x;
    let thicknessFactor = material.transmissionVolume.y;
    let ior = material.pbrParams.w;

    let txFactor = transmissionFactor * sampleTransmission(input.vUV).r;
    let thickness = thicknessFactor * sampleThickness(input.vUV).g;

    let colorTexDims = vec2<f32>(textureDimensions(uOpaqueColorTexture));

    let refractedDir = refract(-viewDir, normal, 1.0 / ior);
    let transmissionRay = normalize(refractedDir) * thickness * input.vModelScale;
    let exitPoint = input.vPosition + transmissionRay;

    let txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    let txLod = log2(colorTexDims.x) * txRoughness;

    var transmittedColor = sampleScreenCopy(uOpaqueColorTexture, uBrdfLutSampler, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    let attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      let attenuationColor = material.attenuationColorIrid.rgb;
      let attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    let txIorRatio = (ior - 1.0) / (ior + 1.0);
    let txF0 = txIorRatio * txIorRatio;
    let txNdotV = max(dot(normal, viewDir), 0.0);
    let txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    let txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    let effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}},gl:{vertex:{end:`
  vModelScale = vec3(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    float transmissionFactor = material.transmissionVolume.x;
    float thicknessFactor = material.transmissionVolume.y;
    float ior = material.pbrParams.w;

    float txFactor = transmissionFactor * sampleTransmission(vUV).r;
    float thickness = thicknessFactor * sampleThickness(vUV).g;

    vec2 colorTexDims = vec2(textureSize(uOpaqueColorTexture, 0));

    vec3 refractedDir = refract(-viewDir, normal, 1.0 / ior);
    vec3 transmissionRay = normalize(refractedDir) * thickness * vModelScale;
    vec3 exitPoint = vPosition + transmissionRay;

    float txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    float txLod = log2(colorTexDims.x) * txRoughness;

    vec3 transmittedColor = sampleScreenCopy(uOpaqueColorTexture, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    float attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      vec3 attenuationColor = material.attenuationColorIrid.rgb;
      vec3 attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    float txIorRatio = (ior - 1.0) / (ior + 1.0);
    float txF0 = txIorRatio * txIorRatio;
    float txNdotV = max(dot(normal, viewDir), 0.0);
    float txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    float txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    float effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}}},Zn=Pn({factor:{kind:`lane`,field:`specularParams`,lane:3},color:{kind:`colour`,field:`specularParams`},texture:{kind:`texture`,slot:`specular`}}),Qn=Pn({factor:{kind:`lane`,field:`transmissionVolume`,lane:3},ior:{kind:`lane`,field:`attenuationColorIrid`,lane:3},thicknessMinimum:{kind:`scalar`,field:`iridescenceThicknessMinimum`},thicknessMaximum:{kind:`scalar`,field:`iridescenceThickness`},texture:{kind:`texture`,slot:`iridescence`}}),$n=Pn({factor:{kind:`lane`,field:`transmissionVolume`,lane:0},thickness:{kind:`lane`,field:`transmissionVolume`,lane:1},attenuationDistance:{kind:`lane`,field:`transmissionVolume`,lane:2},attenuationColor:{kind:`colour`,field:`attenuationColorIrid`},texture:{kind:`texture`,slot:`transmission`},thicknessTexture:{kind:`texture`,slot:`thickness`}}),er=Pn({factor:{kind:`lane`,field:`clearcoatParams`,lane:0},roughness:{kind:`lane`,field:`clearcoatParams`,lane:1},normalScale:{kind:`lane`,field:`clearcoatParams`,lane:2},texture:{kind:`texture`,slot:`clearcoat`},roughnessTexture:{kind:`texture`,slot:`clearcoatRoughness`},normalTexture:{kind:`texture`,slot:`clearcoatNormal`,readonly:!0}}),tr=Pn({color:{kind:`colour`,field:`sheenParams`},roughness:{kind:`lane`,field:`sheenParams`,lane:3},texture:{kind:`texture`,slot:`sheen`}}),nr=Pn({strength:{kind:`lane`,field:`anisotropyParams`,lane:0},rotation:{kind:`lane`,field:`anisotropyParams`,lane:1},texture:{kind:`texture`,slot:`anisotropy`,readonly:!0}}),rr=class extends ce{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(e={}){let{emissive:t,specular:n,iridescence:r,transmission:i,clearcoat:a,sheen:o,anisotropy:s}=e;super({...e,alphaMode:e.alphaMode??`opaque`,doubleSided:e.doubleSided??!1}),i&&(this._passBit=this._passBit&~M.MATERIAL_PASS_MASK|M.TRANSMISSION);let l={baseColor:e.baseColorTexture,metallicRoughness:e.metallicRoughnessTexture,occlusion:e.occlusionTexture,normal:e.normalTexture??Ae,...e.textures};t&&(l.emissive=t.texture,this._featureBits.push(Nn)),n&&(l.specular=n.colorTexture??n.texture,this._featureBits.push(Yn)),r&&(l.iridescence=r.texture??r.thicknessTexture,this._featureBits.push(Un)),i&&(l.transmission=i.texture,l.thickness=i.thicknessTexture,this._featureBits.push(Xn)),a&&(l.clearcoat=a.texture,l.clearcoatRoughness=a.roughnessTexture,a.normalTexture?(l.clearcoatNormal=a.normalTexture,this._featureBits.push(Vn)):this._featureBits.push(Bn)),o&&(l.sheen=o.texture??o.roughnessTexture,this._featureBits.push(Jn)),s&&(s.texture?(l.anisotropy=s.texture,this._featureBits.push(ue)):this._featureBits.push(je)),this._deriveLayoutFromBits([qn,An,...this._featureBits,...this.extraBits],l);let u=this.data;u.pbrParams[0]=e.metallic??0,u.pbrParams[1]=e.roughness??1,u.pbrParams[2]=e.occlusionStrength??1,u.pbrParams[3]=e.ior??1.5,u.normalScale=e.normalScale??1,u.transmissionVolume[2]=1e10;let d=u.attenuationColorIrid;if(E(d,0,c.shared.setValue(16777215)),d[3]=1.3,t){let e=this.emissive=new In(this);e.color=t.color??16777215,e.strength=t.strength??1}if(n){let e=this.specular=new Zn(this);e.color=n.color??16777215,e.factor=n.factor??1}if(r){let e=this.iridescence=new Qn(this);e.factor=r.factor??1,e.ior=r.ior??1.3,e.thicknessMaximum=r.thicknessMaximum??400,e.thicknessMinimum=r.thicknessMinimum??0}if(i){let e=this.transmission=new $n(this);e.factor=i.factor??1,e.thickness=i.thickness??0,e.attenuationDistance=i.attenuationDistance??1e10,e.attenuationColor=i.attenuationColor??16777215}if(a){let e=this.clearcoat=new er(this);e.factor=a.factor??1,e.roughness=a.roughness??0,e.normalScale=a.normalScale??1}if(o){let e=this.sheen=new tr(this);e.color=o.color??16777215,e.roughness=o.roughness??0}if(s){let e=this.anisotropy=new nr(this);e.strength=s.strength??1,e.rotation=s.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(e){this._variantDirty&&=(this._descriptorByEnvKey=Object.create(null),!1);let t=e._envBit,n=t.name,r=this._descriptorByEnvKey[n];if(r)return r;let i=[qn,t],a=[qn,t];return e.environment!==null&&(i.push(Hn),a.push(Hn)),i.push(Kn),a.push(Kn),i.push(An),a.push(An),i.push(...this._featureBits),a.push(...this._featureBits),i.push(...this.extraBits),a.push(...this.extraBits),this._alphaMode===`mask`&&(i.push(kn),a.push(kn)),r=new ae({}),r.update({bitsGpu:i,bitsGl:a}),this._descriptorByEnvKey[n]=r,r}_toOptions(){let{emissive:e,specular:t,iridescence:n,transmission:r,clearcoat:i,sheen:a,anisotropy:o,textures:s}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:s.normal,metallicRoughnessTexture:s.metallicRoughness,occlusionTexture:s.occlusion,emissive:e&&Fn(e),specular:t&&Fn(t),iridescence:n&&Fn(n),transmission:r&&Fn(r),clearcoat:i&&Fn(i),sheen:a&&Fn(a),anisotropy:o&&Fn(o)}}get metallic(){return this.data.pbrParams[0]}set metallic(e){this.data.pbrParams[0]!==Math.fround(e)&&(this.data.pbrParams[0]=e,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(e){this.data.pbrParams[1]!==Math.fround(e)&&(this.data.pbrParams[1]=e,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(e){this.data.pbrParams[2]!==Math.fround(e)&&(this.data.pbrParams[2]=e,this.update())}get ior(){return this.data.pbrParams[3]}set ior(e){this.data.pbrParams[3]!==Math.fround(e)&&(this.data.pbrParams[3]=e,this.update())}get normalScale(){return this.data.normalScale}set normalScale(e){this.data.normalScale=e}destroy(e){if(this.destroyed)return;super.destroy(e),this._descriptorByEnvKey=null,this._featureBits=null;let t=this;t.emissive=void 0,t.specular=void 0,t.iridescence=void 0,t.transmission=void 0,t.clearcoat=void 0,t.sheen=void 0,t.anisotropy=void 0}};function ir(e){let t=e.pbrMetallicRoughness,n=e.extensions,r=[t?.baseColorTexture,t?.metallicRoughnessTexture,e.normalTexture,e.occlusionTexture,e.emissiveTexture,n?.KHR_materials_transmission?.transmissionTexture,n?.KHR_materials_volume?.thicknessTexture,n?.KHR_materials_clearcoat?.clearcoatTexture,n?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,n?.KHR_materials_clearcoat?.clearcoatNormalTexture,n?.KHR_materials_sheen?.sheenColorTexture,n?.KHR_materials_sheen?.sheenRoughnessTexture,n?.KHR_materials_specular?.specularTexture,n?.KHR_materials_specular?.specularColorTexture,n?.KHR_materials_iridescence?.iridescenceTexture,n?.KHR_materials_iridescence?.iridescenceThicknessTexture,n?.KHR_materials_anisotropy?.anisotropyTexture];for(let e of r){let t=e?.extensions?.KHR_texture_transform;if(t)return t}}var ar=new Set;function B(e,t,n){if(!t)return;let r=t.texCoord??0;if(r!==0){let t=`binding:${e}:${r}`;ar.has(t)||(ar.add(t),x(`[@pixi/3d] ${e} on material "${n}" uses texCoord=${r}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=t.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==r){let t=`transform:${e}:${i}`;ar.has(t)||(ar.add(t),x(`[@pixi/3d] KHR_texture_transform on ${e} (material "${n}") overrides texCoord (binding=${r}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function or(e){let t=e.name??`<unnamed>`,n=e.pbrMetallicRoughness;B(`baseColorTexture`,n?.baseColorTexture,t),B(`metallicRoughnessTexture`,n?.metallicRoughnessTexture,t),B(`normalTexture`,e.normalTexture,t),B(`occlusionTexture`,e.occlusionTexture,t),B(`emissiveTexture`,e.emissiveTexture,t),B(`transmissionTexture`,e.extensions?.KHR_materials_transmission?.transmissionTexture,t),B(`thicknessTexture`,e.extensions?.KHR_materials_volume?.thicknessTexture,t),B(`clearcoatTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatTexture,t),B(`clearcoatRoughnessTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,t),B(`clearcoatNormalTexture`,e.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,t),B(`sheenColorTexture`,e.extensions?.KHR_materials_sheen?.sheenColorTexture,t),B(`sheenRoughnessTexture`,e.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,t),B(`specularTexture`,e.extensions?.KHR_materials_specular?.specularTexture,t),B(`specularColorTexture`,e.extensions?.KHR_materials_specular?.specularColorTexture,t),B(`anisotropyTexture`,e.extensions?.KHR_materials_anisotropy?.anisotropyTexture,t)}function sr(e){let t=e.name??`<unnamed>`;B(`baseColorTexture`,e.pbrMetallicRoughness?.baseColorTexture,t)}function cr(e){let[t,n]=e.offset??[0,0],[r,i]=e.scale??[1,1],a=e.rotation??0,o=Math.cos(a),s=Math.sin(a);return new l(r*o,r*s,-i*s,i*o,t,n)}function lr(e){return e.alphaMode===`BLEND`?`blend`:e.alphaMode===`MASK`?`mask`:`opaque`}function ur(e){return[me(e[0]),me(e[1]),me(e[2])]}function dr(e,t){sr(e);let n={alphaMode:lr(e),alphaCutoff:e.alphaCutoff,doubleSided:e.doubleSided??!1,vertexColors:!0},r=e.pbrMetallicRoughness;r?.baseColorFactor!==void 0&&(n.baseColor=ur(r.baseColorFactor),n.alpha=r.baseColorFactor[3]),r?.baseColorTexture!==void 0&&(n.baseColorTexture=t.textures[r.baseColorTexture.index]);let i=r?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(n.uvTransform=cr(i)),new Mn(n)}function fr(e,t){or(e);let n={alphaMode:lr(e),alphaCutoff:e.alphaCutoff,doubleSided:e.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(e.normalTexture!==void 0&&(n.normalTexture=t.textures[e.normalTexture.index],e.normalTexture.scale!==void 0&&(n.normalScale=e.normalTexture.scale)),e.emissiveFactor||e.emissiveTexture){let r={color:ur(e.emissiveFactor??[0,0,0]),strength:e.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};e.emissiveTexture&&(r.texture=t.textures[e.emissiveTexture.index]),n.emissive=r}if(e.occlusionTexture&&(n.occlusionTexture=t.textures[e.occlusionTexture.index],e.occlusionTexture.strength!==void 0&&(n.occlusionStrength=e.occlusionTexture.strength)),e.pbrMetallicRoughness){let r=e.pbrMetallicRoughness;r.baseColorFactor!==void 0&&(n.baseColor=ur(r.baseColorFactor),n.alpha=r.baseColorFactor[3]),r.metallicFactor!==void 0&&(n.metallic=r.metallicFactor),r.roughnessFactor!==void 0&&(n.roughness=r.roughnessFactor),r.baseColorTexture!==void 0&&(n.baseColorTexture=t.textures[r.baseColorTexture.index]),r.metallicRoughnessTexture!==void 0&&(n.metallicRoughnessTexture=t.textures[r.metallicRoughnessTexture.index])}let r=ir(e);r&&(n.uvTransform=cr(r));let i=e.extensions?.KHR_materials_transmission;if(i){let r={factor:i.transmissionFactor??0};i.transmissionTexture&&(r.texture=t.textures[i.transmissionTexture.index]);let a=e.extensions?.KHR_materials_volume;a&&(r.thickness=a.thicknessFactor??0,r.attenuationDistance=a.attenuationDistance??1/0,r.attenuationColor=ur(a.attenuationColor??[1,1,1]),a.thicknessTexture&&(r.thicknessTexture=t.textures[a.thicknessTexture.index])),n.transmission=r,((r.factor??0)>0||r.texture!==void 0)&&n.alphaMode!==`opaque`&&(x(`[@pixi/3d] Material "${e.name??`<unnamed>`}" combines KHR_materials_transmission with alphaMode="${e.alphaMode??`OPAQUE`}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),n.alphaMode=`opaque`)}let a=e.extensions?.KHR_materials_ior;a&&(n.ior=a.ior??1.5);let o=e.extensions?.KHR_materials_iridescence;if(o){let r={factor:o.iridescenceFactor??0,ior:o.iridescenceIor??1.3,thicknessMinimum:o.iridescenceThicknessMinimum??100,thicknessMaximum:o.iridescenceThicknessMaximum??400},i=o.iridescenceTexture?.index,a=o.iridescenceThicknessTexture?.index;i!==void 0&&(r.texture=t.textures[i]),a!==void 0&&(r.thicknessTexture=t.textures[a]),n.iridescence=r,i!==void 0&&a!==void 0&&i!==a&&x(`[@pixi/3d] KHR_materials_iridescence on material "${e.name??`<unnamed>`}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let s=e.extensions?.KHR_materials_clearcoat;if(s){let e={factor:s.clearcoatFactor??0,roughness:s.clearcoatRoughnessFactor??0};s.clearcoatTexture&&(e.texture=t.textures[s.clearcoatTexture.index]),s.clearcoatRoughnessTexture&&(e.roughnessTexture=t.textures[s.clearcoatRoughnessTexture.index]),s.clearcoatNormalTexture&&(e.normalTexture=t.textures[s.clearcoatNormalTexture.index],s.clearcoatNormalTexture.scale!==void 0&&(e.normalScale=s.clearcoatNormalTexture.scale)),n.clearcoat=e}let c=e.extensions?.KHR_materials_sheen;if(c){let r={color:ur(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},i=c.sheenColorTexture?.index,a=c.sheenRoughnessTexture?.index;i!==void 0&&(r.texture=t.textures[i]),a!==void 0&&(r.roughnessTexture=t.textures[a]),n.sheen=r,i!==void 0&&a!==void 0&&i!==a&&x(`[@pixi/3d] KHR_materials_sheen on material "${e.name??`<unnamed>`}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=e.extensions?.KHR_materials_specular;if(l){let r={factor:l.specularFactor??1,color:ur(l.specularColorFactor??[1,1,1])},i=l.specularColorTexture?.index,a=l.specularTexture?.index;i!==void 0&&(r.colorTexture=t.textures[i]),a!==void 0&&(r.texture=t.textures[a]),n.specular=r,i!==void 0&&a!==void 0&&i!==a&&x(`[@pixi/3d] KHR_materials_specular on material "${e.name??`<unnamed>`}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let u=e.extensions?.KHR_materials_anisotropy;if(u){let e={strength:u.anisotropyStrength??0,rotation:u.anisotropyRotation??0},r=u.anisotropyTexture?.index;r!==void 0&&(e.texture=t.textures[r]),n.anisotropy=e}return new rr(n)}function pr(e,t){return e.extensions?.KHR_materials_unlit?dr(e,t):fr(e,t)}function mr(e,t){let n=e.materials??[];n.forEach((e,n)=>{let r=pr(e,t);r.label=e.name,t.materials[n]=r,e.name&&(t.material[e.name]=r)}),e.meshes?.some(e=>e.primitives.some(e=>e.material===void 0))&&(t.materials[n.length]=new rr({metallic:1,roughness:1}))}var hr={directional:0,point:1,spot:2};function gr(e,t){e.extensions?.KHR_lights_punctual?.lights&&(t.lights=e.extensions.KHR_lights_punctual.lights.map(e=>{let t=e.spot?.outerConeAngle??Math.PI/4,n=e.spot?.innerConeAngle??0;return{name:e.name,color:ur(e.color??[1,1,1]),intensity:e.intensity,type:hr[e.type],range:e.range??0,coneAngle:t*v,penumbra:t>0?Math.max(0,Math.min(1,1-n/t)):0}}))}var _r=5126,vr={0:`point-list`,1:`line-list`,2:`line-strip`,3:`line-strip`,4:`triangle-list`,5:`triangle-strip`,6:`triangle-list`};async function yr(e,t,n){let r={},i=n.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(r,await nn(e,t,n,i));else{if(n.indices!==void 0){let i=xn(e,t,n.indices);r.indices=i instanceof Uint8Array?new Uint16Array(i):i}for(let i in n.attributes){let a=Wt[i];if(a){let o=n.attributes[i],s=xn(e,t,o),c=e.accessors?.[o];if((a===`colors`||a===`colors1`)&&c){r[a]=Gt(s,c.type===`VEC3`?3:4);continue}r[a]=s}else Oe(`pixijs-3d-custom-attribute-${i}`,`[@pixi/3d] custom attribute ${i} skipped`)}if(n.targets){let i=xr(e,t,n.targets);i&&(r.morphTargets=i)}}let a=n.attributes.TEXCOORD_0;a!==void 0&&e.accessors&&(r.uvs=br(r.uvs,e.accessors[a]));let o=n.attributes.POSITION;if(o!==void 0&&e.accessors){let t=e.accessors[o];r.positions=br(r.positions,t);let{min:n,max:i}=t;if(n&&i){let e=t.normalized?gn[t.componentType]:1;r.bounds3D=new j(new F(n[0]*e,n[1]*e,n[2]*e),new F(i[0]*e,i[1]*e,i[2]*e))}else if(t.componentType!==_r)throw Error(`[@pixi/3d] POSITION accessor ${o} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return r.topology=vr[n.mode??4],new L(r)}function br(e,t){return t.componentType===_r||!ArrayBuffer.isView(e)?e:{buffer:new y({data:t.type===`VEC3`?Je(e):e,usage:p.VERTEX|p.COPY_DST}),format:_n(t)}}function xr(e,t,n){let r=[],i=0;for(let a=0;a<n.length;a++){let o=n[a].POSITION;if(o===void 0){x(`[@pixi/3d] morph target ${a} has no POSITION deltas; rendering base pose.`);return}let s=e.accessors?.[o];if(s&&s.componentType!==_r){x(`[@pixi/3d] morph target ${a} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:xn(e,t,o,!0)},l=n[a].NORMAL;if(l!==void 0){let n=e.accessors?.[l];n&&n.componentType!==_r?x(`[@pixi/3d] morph target ${a} has non-float NORMAL deltas; morphing positions only.`):(c.normals=xn(e,t,l,!0),i++)}r.push(c)}if(i>0&&i<r.length){x(`[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.`);for(let e of r)e.normals=void 0}return r.length>0?r:void 0}async function Sr(e,t,n){e.meshes&&await Promise.all(e.meshes.map(async(r,i)=>{let a=await Promise.all(r.primitives.map(n=>yr(e,t,n))),o=a[0]?.morphTargetCount??0;for(let e=1;e<a.length;e++)a[e].morphTargetCount!==o&&x(`[@pixi/3d] mesh ${i} primitive ${e} has ${a[e].morphTargetCount} morph targets, expected ${o} (all primitives of a mesh must match).`);n.geometries[i]=a,r.name&&a.length>0&&(n.geometry[r.name]=a[0])}))}function Cr(e,t){e.nodes&&(t.nodes=e.nodes.map((t,n)=>{let r=t.children??[],i={label:t.name||`node_${n}`,children:r};if(t.matrix&&t.matrix.length===16?(i.position=new Float32Array(3),i.rotation=new Float32Array(4),i.scale=new Float32Array(3),wr(t.matrix,i.position,i.rotation,i.scale)):(t.translation&&(i.position=new Float32Array(t.translation)),t.scale&&(i.scale=new Float32Array(t.scale)),t.rotation&&(i.rotation=new Float32Array(t.rotation))),t.camera!==void 0&&(i.camera=t.camera),t.mesh!==void 0){i.geometry=t.mesh;let n=e.meshes?.[t.mesh];if(n){let r=e.materials?.length??0;i.materials=n.primitives.map(e=>e.material??r);let a=t.weights??n.weights;a&&(i.weights=a)}}return t.extensions&&(t.extensions.KHR_lights_punctual&&(i.light=t.extensions.KHR_lights_punctual.light),t.extensions.KHR_node_visibility?.visible===!1&&(i.visible=!1)),t.skin!==void 0&&(i.skin=t.skin),i}))}function wr(e,t,n,r){let i=e,a=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),o=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),s=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(a=-a),t[0]=i[12],t[1]=i[13],t[2]=i[14];let c=1/a,l=1/o,u=1/s,d=i[0]*c,f=i[1]*c,p=i[2]*c,m=i[4]*l,h=i[5]*l,g=i[6]*l,_=i[8]*u,v=i[9]*u,y=i[10]*u,b=d+h+y;if(b>0){let e=.5/Math.sqrt(b+1);n[3]=.25/e,n[0]=(g-v)*e,n[1]=(_-p)*e,n[2]=(f-m)*e}else if(d>h&&d>y){let e=2*Math.sqrt(1+d-h-y);n[3]=(g-v)/e,n[0]=.25*e,n[1]=(m+f)/e,n[2]=(_+p)/e}else if(h>y){let e=2*Math.sqrt(1+h-d-y);n[3]=(_-p)/e,n[0]=(m+f)/e,n[1]=.25*e,n[2]=(v+g)/e}else{let e=2*Math.sqrt(1+y-d-h);n[3]=(f-m)/e,n[0]=(_+p)/e,n[1]=(v+g)/e,n[2]=.25*e}r[0]=a,r[1]=o,r[2]=s}function Tr(e,t){e.scenes&&(t.scenes=e.scenes.map(e=>({children:e.nodes,name:e.name})),e.scene!==void 0&&e.scene<t.scenes.length&&(t.defaultScene=e.scene))}var V=new P,Er=new P,Dr=new P,Or=new F,kr=new A,Ar=new F,jr=new F(1,1,1),Mr=1e-6;function Nr(e,t,n){if(!e.skins){n.skins=[];return}let r=Ir(e.nodes),i=new Map,a=[],o=[],s=e.skins.map(e=>({skinRaw:e,parentNode:Rr(e.joints,r),nodes:[]})),c=t=>{if(t.nodes=Br(t.skinRaw.joints,t.parentNode,r),n.nodes)for(let r of t.nodes){if(Lr(e.nodes,r,i))continue;let t=n.nodes[r];t&&(t.isJoint=!0)}};s.forEach(c);let l=!0;for(;l;){l=!1;for(let t of s){let i=zr(t.parentNode,r,e.nodes,n.nodes);i!==t.parentNode&&(t.parentNode=i,c(t),l=!0)}}for(let{skinRaw:i,parentNode:c,nodes:l}of s){let s=xn(e,t,i.inverseBindMatrices),u=i.joints,d=new Map;l.forEach((e,t)=>d.set(e,t));let f=l.length,p=new Int16Array(f),m=new Int32Array(f);for(let e=0;e<f;e++){let t=l[e],n=r[t];m[e]=t;let i=d.get(n);p[e]=i===void 0?-1:i}let h=new Int16Array(u.length);for(let e=0;e<u.length;e++)h[e]=d.get(u[e]);let g=l.map(t=>e.nodes?.[t]?.name||`node_${t}`),_=a.findIndex(e=>Fr(e.skeletonNodes,m)&&Fr(e.inverseBindMatrices,s));_===-1?(o.push(a.length),a.push({name:i.name,inverseBindMatrices:s,skeletonParent:p,skeletonNodes:m,skeletonJoints:h,skeletonLabels:g,parentNode:c,bindShapeMatrix:Pr(u[0],c,r,n.nodes,s)})):o.push(_)}if(n.skins=a,n.nodes)for(let e of n.nodes)e.skin!==void 0&&(e.skin=o[e.skin])}function Pr(e,t,n,r,i){if(e===void 0||!r)return;V.identity();for(let i=e;i!==-1&&i!==t;i=n[i]){let e=r[i];e&&(e.position?Or.fromArray(e.position):Or.set(0,0,0),e.rotation?kr.fromArray(e.rotation):kr.set(0,0,0,1),V.premultiply(Er.compose(Or,kr,e.scale?Ar.fromArray(e.scale):jr)))}V.multiply(Dr.fromArray(i));let a=V.elements,o=!0;for(let e=0;e<16&&o;e++)o=Math.abs(a[e]-+(e%5==0))<Mr;if(o)return;let s=V.determinant();if(s!==0&&Number.isFinite(s))return V.decompose(Or,kr,Ar),V.compose(Or,kr,Ar),new Float32Array(V.elements)}function Fr(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Ir(e){let t=new Int32Array(e?.length||0).fill(-1);return e?.forEach((e,n)=>{e.children?.forEach(e=>{t[e]=n})}),t}function Lr(e,t,n){let r=n.get(t);if(r!==void 0)return r;n.set(t,!1);let i=e?.[t],a=i?.mesh!==void 0;if(!a&&i?.children){for(let t of i.children)if(Lr(e,t,n)){a=!0;break}}return n.set(t,a),a}function Rr(e,t){let n=new Set(e),r;for(let i of e){let e=t[i];if(n.has(e))continue;let a=[];for(let n=e;n!==-1;n=t[n])a.push(n);if(r=r?r.filter(e=>a.includes(e)):a,!r.length)return-1}return r?.[0]??-1}function zr(e,t,n,r){let i=e;for(let a=e;a!==-1;a=t[a]){let e=n?.[a];(e?.mesh!==void 0&&e.skin!==void 0||r?.[a]?.isJoint)&&(i=t[a])}return i}function Br(e,t,n){let r=new Set;for(let i of e){let e=i;for(;e!==-1&&e!==t&&!r.has(e);)r.add(e),e=n[e]}let i=new Map,a=e=>{if(i.has(e))return i.get(e);let t=0,r=e;for(;r!==-1;)t++,r=n[r];return i.set(e,t),t};return Array.from(r).sort((e,t)=>a(e)-a(t))}var Vr={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Hr(e,t,n){e.textures&&e.textures.forEach((r,i)=>{let a=t[r.source],o={...Vr,...e.samplers?.[r.sampler]},s=a.source.style;s.addressModeU=Ur(o.wrapS),s.addressModeV=Ur(o.wrapT),s.magFilter=Wr(o.magFilter),s.minFilter=Gr(o.minFilter),a.source.autoGenerateMipmaps=!(a.source instanceof vt)&&Kr(o.minFilter),n.textures[i]=a,r.name&&(n.texture[r.name]=a)})}function Ur(e){switch(e){case 33071:return`clamp-to-edge`;case 33648:return`mirror-repeat`;case 10497:return`repeat`;default:return`repeat`}}function Wr(e){return e===9728?`nearest`:`linear`}function Gr(e){return e===9728||e===9984||e===9986?`nearest`:`linear`}function Kr(e){return e!==9728&&e!==9729}async function qr(e,t=[],n=[]){let r={};Cr(e,r),Tr(e,r),gr(e,r),On(e,r);let i=new cn(r);return Tn(e,t,i),Nr(e,t,r),Hr(e,n,i),await Sr(e,t,i),mr(e,i),i}var Jr=1313821514,Yr=5130562,Xr=1179937895,Zr=12;function Qr(e){let t=new DataView(e),n=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0);if(n!==Xr)throw Error(`Invalid GLB magic: ${n.toString(16)}`);if(r<2)throw Error(`Unsupported GLB version: ${r}`);let a,o=[],s=Zr;for(;s<i;){let n=t.getUint32(s,!0),r=t.getUint32(s+4,!0);if(s+=8,r===Jr){let t=new TextDecoder().decode(new Uint8Array(e,s,n));a=JSON.parse(t)}else if(r===Yr){let t=e.slice(s,s+n);o.push(t)}s+=n}if(!a)throw Error(`GLB file contains no JSON chunk`);return{json:a,buffers:o}}var $r;t.register({clear:()=>{$r=void 0}});async function ei(e,t,n,r){let i=e.images??[],a=[],o=[],s=Array.from(await ni(e,r),async([s,c])=>{let l=i[s];if(l.uri){let e=l.uri.startsWith(`data:`)?l.uri:t+l.uri;a.push(e),o[s]=await r.load({src:e,parser:c})}else if(l.bufferView!==void 0){let t=await ri(l.bufferView,l.mimeType,e,await n);a.push(t);try{o[s]=await r.load({src:t,parser:c})}finally{URL.revokeObjectURL(t)}}}),c=(await Promise.allSettled([...s,n])).find(e=>e.status===`rejected`);if(c)throw await r.unload(a),c.reason;return{textures:o,urls:a}}var ti=[{name:`KHR_texture_basisu`,parser:`ktx2`},{name:`EXT_texture_avif`,parser:`texture`},{name:`EXT_texture_webp`,parser:`texture`}];async function ni(e,t){let n=new Map,r=e.textures??[],i={KHR_texture_basisu:t.parsers.some(e=>e.id===`ktx2`),EXT_texture_avif:r.some(e=>e.extensions?.EXT_texture_avif)&&await($r??=ht.test()),EXT_texture_webp:!0};return r.forEach((e,t)=>{let r=e.extensions??{},a=ti.find(({name:e})=>i[e]&&r[e]);if(a)e.source=r[a.name].source,n.set(e.source,a.parser);else if(e.source!==void 0)n.set(e.source,`texture`);else if(r.KHR_texture_basisu)throw Error(`[@pixi/3d] glTF texture ${t} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`);else if(r.EXT_texture_avif)throw Error(`[@pixi/3d] glTF texture ${t} has only an EXT_texture_avif image, and this browser can't decode AVIF`);else throw Error(`[@pixi/3d] glTF texture ${t} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),n}async function ri(e,t,n,r){let i=n.bufferViews[e],a=r[i.buffer],o=new Blob([new Uint8Array(a,i.byteOffset||0,i.byteLength)],{type:t||`image/png`});return URL.createObjectURL(o)}var ii={extension:{type:d.LoadParser,name:`loadGlb`},name:`loadGlb`,id:`glb`,test(e){return gt(e,`model/gltf-binary`)||_t(e,`.glb`)},async load(e,t,n){let r=await(await fetch(e)).arrayBuffer(),i=e.substring(0,e.lastIndexOf(`/`)+1),{json:a,buffers:o}=Qr(r);ai(a.buffers??[],o),await sn(a,o);let s=await ei(a,i,o,n),c=await qr(a,o,s.textures);return c._imageUrls.push(...s.urls),c},async unload(e,t,n){for(let t of e.materials)t.destroy();await n.unload(e._imageUrls),e.destroy()}};function ai(e,t){for(let n=t.length;n<e.length;n++)e[n].extensions?.EXT_meshopt_compression?.fallback!==!0&&e[n].extensions?.KHR_meshopt_compression?.fallback!==!0&&x(`[@pixi/3d] GLB buffer ${n} ("${e[n].uri??`no uri`}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),t.push(new ArrayBuffer(0))}var oi={extension:{type:d.LoadParser,name:`loadGltf`},name:`loadGltf`,id:`gltf`,test(e){return gt(e,`model/gltf+json`)||_t(e,`.gltf`)},async load(e,t,n){let r=await(await fetch(e)).json(),i=e.substring(0,e.lastIndexOf(`/`)+1),a=(r.buffers||[]).map(async e=>{if(e.uri){if(e.uri.startsWith(`data:`))return await(await fetch(e.uri)).arrayBuffer();let t=i+e.uri;return await(await fetch(t)).arrayBuffer()}if(e.extensions?.EXT_meshopt_compression?.fallback===!0||e.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw Error(`GLTF buffer has no URI`)}),o=Promise.all(a).then(async e=>(await sn(r,e),e)),s=await ei(r,i,o,n),c=await qr(r,await o,s.textures);return c._imageUrls.push(...s.urls),c},async unload(e,t,n){for(let t of e.materials)t.destroy();await n.unload(e._imageUrls),e.destroy()}},si=new Float32Array(1),ci=new Uint32Array(si.buffer);function li(e,t){if(!(e>0))return 0;si[0]=Math.min(e,Ke);let n=ci[0],r=(n>>>23&255)-112;if(r<=0)return 0;let i=23-t;return(r<<t|n>>>i&(1<<t)-1)+(n>>>i-1&1)}function ui(e,t,n,r){switch(e){case 0:r[0]=1,r[1]=-n,r[2]=-t;break;case 1:r[0]=-1,r[1]=-n,r[2]=t;break;case 2:r[0]=t,r[1]=1,r[2]=n;break;case 3:r[0]=t,r[1]=-1,r[2]=-n;break;case 4:r[0]=t,r[1]=-n,r[2]=1;break;default:r[0]=-t,r[1]=-n,r[2]=-1}}function di(e,t){let n=t>>1;for(let r=0;r<n;r++)for(let i=0;i<n;i++){let a=(r*2*t+i*2)*3,o=a+t*3,s=(r*n+i)*3;for(let t=0;t<3;t++)e[s+t]=.25*(e[a+t]+e[a+3+t]+e[o+t]+e[o+3+t])}}function fi(e,t){let n=new Uint32Array(t);for(let r=0;r<t;r++)n[r]=(li(e[r*3],6)|li(e[r*3+1],6)<<11|li(e[r*3+2],5)<<22)>>>0;return n}function pi(e,t,n){let{width:r,height:i,data:a}=e,o=new Float64Array(3),s=new Float32Array(t*t*3),c=[];for(let e=0;e<6;e++){for(let n=0;n<t;n++){let c=(n+.5)/t*2-1;for(let l=0;l<t;l++){let u=(l+.5)/t*2-1;ui(e,u,c,o);let d=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),f=(Math.atan2(o[2],o[0])/(2*Math.PI)+.5)*r-.5,p=(.5-Math.asin(o[1]/d)/Math.PI)*i-.5,m=Math.floor(f),h=Math.max(0,Math.floor(p)),g=f-m,_=Math.min(1,Math.max(0,p-h)),v=(m%r+r)%r,y=(v+1)%r,b=Math.min(h,i-1)*r,x=Math.min(h+1,i-1)*r,S=(n*t+l)*3;for(let e=0;e<3;e++){let t=a[(b+v)*3+e]*(1-g)+a[(b+y)*3+e]*g,n=a[(x+v)*3+e]*(1-g)+a[(x+y)*3+e]*g;s[S+e]=t*(1-_)+n*_}}}let l=[fi(s,t*t)];for(let e=t;e>1;e>>=1)di(s,e),l.push(fi(s,(e>>1)**2));c.push(new vt({resource:l,format:`rg11b10ufloat`,width:t,height:t,label:n}))}let[l,u,d,f,p,m]=c;return be.from({faces:{right:l,left:u,top:d,bottom:f,front:p,back:m},label:n,mipLevelCount:l.mipLevelCount})}var mi=new TextDecoder(`latin1`);function hi(e){let t=new Uint8Array(e),n=0,r=()=>{let e=n;for(;n<t.length&&t[n]!==10;)n++;let r=mi.decode(t.subarray(e,n));return n++,r};for(let e=r();e!==``;e=r())if(e.startsWith(`FORMAT=`)&&e!==`FORMAT=32-bit_rle_rgbe`)throw Error(`parseRadianceHdr: unsupported pixel format "${e.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(r().trim());if(!i)throw Error(`parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.`);let a=Number(i[1]),o=Number(i[2]),s=new Float32Array(o*a*3),c=new Uint8Array(o*4),l=o>=8&&o<32768,u=new Float64Array(256);for(let e=1;e<256;e++)u[e]=2**(e-136);for(let e=0;e<a;e++){if(l&&t[n]===2&&t[n+1]===2&&(t[n+2]<<8|t[n+3])===o){n+=4;for(let e=0;e<4;e++){let r=0;for(;r<o;){if(n>=t.length)throw Error(`parseRadianceHdr: the file ends inside a scanline.`);let i=t[n++];if(i>128){i-=128;let a=t[n++];for(let t=0;t<i;t++)c[r++*4+e]=a}else for(let a=0;a<i;a++)c[r++*4+e]=t[n++]}}}else{if(n+o*4>t.length)throw Error(`parseRadianceHdr: the file ends inside a scanline.`);c.set(t.subarray(n,n+o*4)),n+=o*4}let r=e*o*3;for(let e=0;e<o;e++){let t=u[c[e*4+3]];s[r]=(c[e*4]+.5)*t,s[r+1]=(c[e*4+1]+.5)*t,s[r+2]=(c[e*4+2]+.5)*t,r+=3}}return{width:o,height:a,data:s}}function gi(e){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(e/4))))}var _i={extension:{type:d.LoadParser,name:`loadHdr`},name:`loadHdr`,id:`hdr`,test(e){return _t(e,`.hdr`)},async load(e,t){let n=await fetch(e);if(!n.ok)throw Error(`loadHdr: fetching ${e} failed with status ${n.status}.`);let r=hi(await n.arrayBuffer());return pi(r,t?.data?.faceSize??gi(r.width),rt.basename(e,`.hdr`))},unload(e){let t=Object.values(e.source.faces);e.destroy(!0);for(let e of t)e.destroy()}},vi=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(e,t,n){let{layout:r}=e;this._store=e,this._baseIndex=t,this._size=n,this.stride=r.stride,this.offset=t*r.stride,this.fields=r.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(e=0,t=this._size-e){let n=this._size;if(!(e>=0&&t>=0&&e+t<=n))throw RangeError(`update: slots ${e} to ${e+t-1} are outside the batch (${n} slots).`);if(t===0)return;let r=this._baseIndex+e;this._store.markDirtyRange(r,r+t-1)}destroy(){this._store=null}},yi=(e,t,n)=>{e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7]},bi=(e,t,n,r,i)=>{yi(r,i/2,e.worldTransform.elements64),e.skeleton&&(n[i+16]=e.skeleton._bonePitIndex),n[i+17]=e.material._materialIndex,n[i+18]=e.geometry._geometryDataIndex,n[i+20]=e._morph?e._morph._weightIndex:0};function xi(e,t,n,r,i,a){let o=i.boundsSphere,s=o.radius;if(i.dynamic||s<0){e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=-1;return}let c=o.center,l=c.x,u=c.y,d=c.z,f=n[r],p=n[r+1],m=n[r+2],h=n[r+4],g=n[r+5],_=n[r+6],v=n[r+8],y=n[r+9],b=n[r+10];e[t]=f*l+h*u+v*d+n[r+12],e[t+1]=p*l+g*u+y*d+n[r+13],e[t+2]=m*l+_*u+b*d+n[r+14];let x=f*f+p*p+m*m,S=h*h+g*g+_*_,C=v*v+y*y+b*b;e[t+3]=(s+a)*Math.sqrt(Math.max(x,S,C))}var Si=class extends Ee{boundingSpheres=null;writesSpheres=!1;visible;constructor(e=100){super({stride:24,initialSize:e,indexKey:`_storeIndex`,copier:bi}),this.visible=new Uint8Array(Math.floor(this.data.length/24))}enableSphereWrites(e){this.writesSpheres=e,e&&this.boundingSpheres===null&&this.data&&(this.boundingSpheres=new Float32Array(Math.floor(this.data.length/24)*4))}set(e){let t=super.set(e);if(t>=0){this._storeVisibility(t,e._worldVisible);let n=e.geometry;this.writeBoundingSphere(t,this.data,t*24,n,e._morph?n._morphBoundsExpansion:0)}return t}writeBoundingSphere(e,t,n,r,i){this.writesSpheres&&xi(this.boundingSpheres,e*4,t,n,r,i)}writeWorldTransform(e,t){yi(this.fl64Data,e*12,t),this.markDirty(e)}writeVisibility(e,t){this._storeVisibility(e,t),this.markDirty(e)}writeVisibilityRange(e,t,n){for(let r=e,i=e+t;r<i;r++)this._storeVisibility(r,n)}_storeVisibility(e,t){this.u32Data[e*24+19]=t,this.visible[e]=t}destroy(){super.destroy(),this.visible=null,this.boundingSpheres=null}_expand(e){super._expand(e);let t=new Uint8Array(Math.floor(this.data.length/24));if(t.set(this.visible),this.visible=t,this.boundingSpheres===null)return;let n=new Float32Array(Math.floor(this.data.length/24)*4);n.set(this.boundingSpheres),this.boundingSpheres=n}},Ci=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(e,t){this._batch=e,this._baseIndex=t,this.offset=t*24}get data(){return this._batch.storeBuffer.data}update(e=0,t=this._batch.items.length-e){let n=this._batch,r=n.items;if(!(e>=0&&t>=0&&e+t<=r.length))throw RangeError(`update: slots ${e} to ${e+t-1} are outside the batch (${r.length} slots).`);if(t===0)return;let i=this._baseIndex+e;if(n.storeBuffer.markDirtyRange(i,i+t-1),n.storeBuffer.writesSpheres)for(let r=e,i=e+t;r<i;r++)n._writeSlotSphere(r)}destroy(){this._batch=null}},wi=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]},Ti=class{resource;generation=0;tailOwners=0;geometries;constructor(e,t,n){this.resource=e,this.generation=t,this.geometries=n?[n]:null}},Ei=0;function Di(e){let t=e._resourceId,n=e.style?e.style._resourceId:-1,r=e._capturedResourceId!==void 0&&(e._capturedResourceId!==t||e._capturedStyleId!==n);return e._capturedResourceId=t,e._capturedStyleId=n,r}var Oi={geometry:null,shader:null,state:null,topology:`triangle-list`,size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},ki=0,Ai=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++ki;_onCaptureResourceLost=e=>{let t=this._captures.get(e)?.geometries;if(t)for(let e of t)_.prototype.unload.call(e);else Di(e),Ei++;this.onCaptureLost?.()};next(){let e=this.count,t=this.commands[e]??=new wi;return t.dead=!1,t.leftOut=!1,this.count=e+1,t}captureGeometry(e){let t=e;if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let n=e.buffers;for(let t=0;t<n.length;t++)this._capture(n[t],e)}captureMaterialTextures(e){if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let t=e._textures;for(let e=0;e<t.length;e++)Te.has(t[e])||this._capture(t[e].source,null);this.refreshMaterialBindings(e)}captureTail(e,t,n){let r=e.captures,i=t.buffers;for(let e=0;e<i.length;e++){let n=this._capture(i[e],t,!0);n&&r.push(n)}if(!n)return;let a=n._textures;for(let e=0;e<a.length;e++){if(Te.has(a[e]))continue;let t=this._capture(a[e].source,null,!0);t&&r.push(t)}this.refreshMaterialBindings(n)}releaseTail(e){let t=e.captures,n=e.geometry,r=!1;for(let t=this.bodyCount;t<this.count&&!r;t++){let i=this.commands[t];r=i!==e&&i.geometry===n&&i.captures.length>0}let i=r||n._captureTick===this.captureTick;for(let e=0;e<t.length;e++){let r=t[e];if(--r.tailOwners>0||r.generation===this.captureTick){if(!i&&r.geometries){let e=r.geometries.indexOf(n);e>=0&&r.geometries.splice(e,1)}}else this._unwatch(r),this._captures.delete(r.resource)}t.length=0}refreshMaterialBindings(e){e._lastTextureDirtyId!==Ei&&(e._lastTextureDirtyId=Ei,e._refreshTextureBindings())}_capture(e,t,n=!1){if(e instanceof te)return;let r=n?-1:this.captureTick,i=this._captures.get(e);return i===void 0?(i=new Ti(e,r,t),this._captures.set(e,i),e.on(`change`,this._onCaptureResourceLost),t===null&&this._watchTexture(e)):(!n&&i.generation!==r&&(i.generation=r,i.geometries&&(i.geometries.length=0)),t&&i.geometries&&!i.geometries.includes(t)&&i.geometries.push(t)),n&&i.tailOwners++,i}_watchTexture(e){e.on(`styleChange`,this._onCaptureResourceLost),Di(e)&&Ei++}_unwatch(e){let t=e.resource;t.off(`change`,this._onCaptureResourceLost),e.geometries===null&&t.off(`styleChange`,this._onCaptureResourceLost)}_dropCaptures(){for(let e of this._captures.values())this._unwatch(e);this._captures.clear()}clear(){for(let e=this.bodyCount;e<this.count;e++){let t=this.commands[e].captures;for(let e=0;e<t.length;e++)t[e].tailOwners=0;t.length=0}this.captureTick=++ki,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let e=this.captureTick;for(let t of this._captures.values())t.generation!==e&&(this._unwatch(t),this._captures.delete(t.resource))}touch(e){for(let t of this._captures.keys())t._gcLastUsed=e}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(e,t,n){let r=t.drawCalls,{bindGroup:i}=n,a=Oi;for(let t=0;t<this.count;t++){let n=t*5,o=r[n+1];if(o===0||r[n]===0)continue;let s=this.commands[t];s.shader.groups[0]=s.globalBindGroup,s.shader.groups[1]=i,s.batchBindGroup&&(s.shader.groups[2]=s.batchBindGroup),a.geometry=s.geometry,a.shader=s.shader,a.state=s.state,a.topology=s.topology,a.size=r[n],a.instanceCount=o,a.start=r[n+2],a.baseVertex=r[n+3],a.firstInstance=r[n+4],e.draw(a)}a.geometry=null,a.shader=null,a.state=null}replay(e,t,n,r,i=0,a=this.count){let o=t.getGPUBuffer(n.drawCallsBuffer),{bindGroup:s}=r;for(let t=i;t<a;t++){let n=this.commands[t];n.dead?n.leftOut=!0:(n.shader.groups[0]=n.globalBindGroup,n.shader.groups[1]=s,n.batchBindGroup&&(n.shader.groups[2]=n.batchBindGroup),e.drawIndirect({geometry:n.geometry,shader:n.shader,state:n.state,topology:n.topology,indirectBuffer:o,indirectOffset:t*20}))}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}},ji=/^[A-Za-z][A-Za-z0-9_]*$/,Mi=[`vec4<f32>`,`vec4<u32>`,`vec4<i32>`];function Ni(e){let t=Object.keys(e);if(t.length===0)throw Error(`instanceData: no fields declared. Declare at least one, or leave the option out.`);let n={};for(let r of t){let t=e[r];if(!ji.test(r)||r.includes(`__`))throw Error(`instanceData: "${r}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Mi.includes(t.type))throw Error(`instanceData: field "${r}" is "${t.type}". Use ${Mi.join(`, `)}.`);if(t.value?.length!==4)throw Error(`instanceData: field "${r}" needs a value of four numbers.`);n[r]=t.type}let r=oe(n),i=new Uint32Array(r.size/4),a=new Float32Array(i.buffer),o={};for(let t of r.elements){let n=t.offset/4,{type:r,value:s}=e[t.name],c=r===`vec4<f32>`?a:i;o[t.name]=n;for(let e=0;e<4;e++)c[n+e]=s[e]}return{struct:n,offsets:o,stride:i.length,defaults:i,key:t.map(t=>`${t}:${e[t].type}`).join(`,`)}}var Pi=()=>{},Fi=class extends Ee{layout;constructor(e,t,n){let r=Ni(e),i=t+n;super({stride:r.stride,initialSize:i,indexKey:`_instanceStoreIndex`,copier:Pi}),this.layout=r,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:a,stride:o}=r,s=this.u32Data;for(let e=t;e<i;e++)s.set(a,e*o)}},Ii=1,Li=2,Ri=32,zi=64,Bi=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array;_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(e,t=32){this.items=e,this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t)}get orderForced(){return this._orderForced}indexOf(e){let t=this._uidToLocal.get(e);return t===void 0?-1:this.renderableIndices[t]}add(e,t,n){let r=this.count++;r>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[r]=t,this._sortKeys[r]=n,this._uidToLocal.set(e,r),this.dirty=!0,this._sortedCount>=0&&this._markPending(e,t)}remove(e){let t=this._uidToLocal.get(e);if(t===void 0)return;let n=this.renderableIndices[t],r=--this.count;if(t!==r){let e=this.renderableIndices[r],n=this._sortKeys[r],i=this._getUidAtLocal(r);this.renderableIndices[t]=e,this._sortKeys[t]=n,this._uidToLocal.set(i,t)}this._uidToLocal.delete(e),this.dirty=!0,this._sortedCount>=0&&(this._setChange(n,Ii),this._changes[n]&=-3)}updateKey(e,t){let n=this._uidToLocal.get(e);if(n!==void 0&&this._sortKeys[n]!==t&&(this._sortKeys[n]=t,this.dirty=!0,this._sortedCount>=0)){let t=this.renderableIndices[n];this._setChange(t,Ii),this._markPending(e,t)}}sort(){let e=this.count;e===0?this._resetOrder(0):this.dirty&&=((this._sortedCount<0||this._orderForced||this._pendingCount>e>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,!1)}sortForced(e){let t=this.count;if(t===0){this._resetOrder(0),this.orderDirtyId++;return}let n=!1;if(this._orderForced&&this._sortedCount===t&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:n=this._insertionSort(e)),!n){let n=this.items,r=this._sortKeys,i=this.renderableIndices;for(let a=0;a<t;a++)r[a]=e(n[i[a]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let e=this.count,t=this._sortKeys,n=this._localIndices,r=this.renderableIndices,i=this.indices,a=this._sortedKeys;for(let t=0;t<e;t++)n[t]=t;n.subarray(0,e).sort((e,n)=>t[e]-t[n]);for(let o=0;o<e;o++){let e=n[o];i[o]=r[e],a[o]=t[e]}this.orderDirtyId++,this._resetOrder(e)}_insertionSort(e){let t=this.count,n=this.items,r=this.indices,i=this._sortedKeys;for(let a=0;a<t;a++)i[a]=e(n[r[a]]);let a=t*Ri,o=0;for(let e=1;e<t;e++){let t=i[e];if(i[e-1]<=t)continue;let n=r[e],s=e-1;do i[s+1]=i[s],r[s+1]=r[s],s--;while(s>=0&&i[s]>t);if(i[s+1]=t,r[s+1]=n,o+=e-1-s,o>a)return this._insertionBackoff=Math.min(zi,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,o>0&&this.orderDirtyId++,!0}_patchOrder(){let e=this.count,t=this._sortKeys,n=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let r=this._changes,i=this._localIndices,a=0;for(let e=0;e<this._pendingCount;e++){let t=this._uidToLocal.get(this._pending[e]);if(t===void 0)continue;let o=n[t];(r[o]&Li)!==0&&(r[o]&=-3,i[a++]=t)}a>1&&i.subarray(0,a).sort((e,n)=>t[e]-t[n]);let o=this.indices,s=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,u=this._mergeKeys,d=0,f=0,p=0;for(;;){for(;d<c&&(r[o[d]]&Ii)!==0;)d++;if(d<c&&(f===a||s[d]<=t[i[f]]))l[p]=o[d],u[p++]=s[d++];else if(f<a){let e=i[f++];l[p]=n[e],u[p++]=t[e]}else break}return p===e&&(this.indices=l,this._mergeIndices=o,this._sortedKeys=u,this._mergeKeys=s,this._resetOrder(e),!0)}_markPending(e,t){this._setChange(t,Li)&&(this._pending[this._pendingCount++]=e,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(e,t){e>=this._changes.length&&this._growChanges(e+1);let n=this._changes,r=n[e];return(r&t)===0&&(n[e]=r|t,this._hasChanges=!0,!0)}_growChanges(e){let t=new Uint8Array(Math.max(e,this._changes.length*2,256));t.set(this._changes),this._changes=t}_resetOrder(e){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=e}_getUidAtLocal(e){let t=this.renderableIndices[e];return this.items[t].uid}_grow(e){let t=this.renderableIndices,n=this._sortKeys;this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e),this.renderableIndices.set(t),this._sortKeys.set(n),this._resetOrder(-1)}},Vi=new Uint32Array,Hi=new Uint32Array,Ui=-1,Wi=-2,Gi=64,Ki=60;function qi(e,t){let n=Math.imul(e>>>0,2654435761)^Math.imul(e/4294967296>>>0,2246822507)^Math.imul(t,3266489909);return n^n>>>15}var Ji=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Ai;drawData=new dt;gpuData;glData;_rowCommand=new Int32Array;_memberCounts=new Uint32Array;_left=new Uint8Array;_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array;_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(e){this.view=new Bi(e.items,e.initialCapacity),this.bit=e.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new ut(e.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(e,t=!1){if(this._alwaysRebuilt=t,!t&&!this.isDrawStale()){let t=this.commandList;if(t.count===t.bodyCount||e===this._lastQuietTick||(this._lastQuietTick=e,++this._quietFrames<Ki))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(e,t){let n=this._editable();this.view.add(e.uid,t,e._sortKey),n&&this._queueJoin(t),this._edited=!0}remove(e){this._editable()&&this._dropFromCommand(e._storeIndex),this.view.remove(e.uid),this._edited=!0}move(e){this._editable()&&this._dropFromCommand(e._storeIndex)&&this._queueJoin(this.view.indexOf(e.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let e=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||e.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==e.dirtyId&&this._readBuild(),!0)}_readBuild(){let e=this.commandList,t=e.count,n=this.drawData.drawCalls,r=this.records,i=this.view.count,a=t+Gi;this._memberCounts.length<a&&(this._memberCounts=new Uint32Array(a*2),this._left=new Uint8Array(a*2));let o=this._memberCounts;this._left.fill(0);let s=this._rowCommand.fill(Ui);for(let e=0;e<t;e++){let a=n[e*5+4],c=e+1<t?n[(e+1)*5+4]:i;o[e]=c-a;for(let t=a;t<c;t++){let n=r[t];n>=s.length&&(s=this._growRows(n+1)),s[n]=e}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=e.dirtyId}_growRows(e){let t=Math.min(this._rowCommand.length*2,this.view.items.length+1),n=new Int32Array(Math.max(e,t,256)).fill(Ui);return n.set(this._rowCommand),this._rowCommand=n}_queueJoin(e){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=e}_dropFromCommand(e){let t=this._rowCommand;if(e<0||e>=t.length)return!1;let n=t[e];if(n<0)return!1;if(t[e]=Ui,this._left[n]=1,n<this._firstEdited&&(this._firstEdited=n),--this._memberCounts[n]>0)return!0;let r=this.commandList;return n>=r.bodyCount?r.releaseTail(r.commands[n]):++this._deadCount*2>r.bodyCount&&this.drawDirtyId++,!0}_repack(){let e=this.view,t=e.items,n=this.bit,r=this._joining,i=this._rowCommand,a=this._firstEdited,o=0;for(let e=0;e<this._joiningCount;e++){let s=t[r[e]];if(!s||(s._lastRenderPass&n)===0)continue;let c=s._storeIndex;if(c>=i.length&&(i=this._growRows(c+1)),i[c]!==Ui)continue;let l=s._passCache[n];if(!l)return!1;let u=this._find(s,l);if(u<0&&(u=this._record(s,l),u<0))return!1;this._memberCounts[u]++===0&&u<this.commandList.bodyCount&&this._deadCount--,i[c]=Wi-u,r[o++]=c,u<a&&(a=u)}this._joiningCount=0,this._firstEdited=1/0;let s=this.commandList,c=s.bodyCount,l=this._memberCounts,u=s.count;for(;s.count>c&&l[s.count-1]===0;)s.count--;let d=s.count;if(a===1/0)return!0;a>d&&(a=d);let f=e.count;Vi.length<f&&(Vi=new Uint32Array(Math.ceil(f*1.5))),Hi.length<d&&(Hi=new Uint32Array(d*2));let p=Vi,m=Hi,h=this.records,g=this._recordCount,_=s.commands,v=this.drawData.drawCalls,y=this._left,b=v[a*5+4],x=b,S=!1;for(let e=a;e<d;e++){let t=_[e],n=l[e],r=v[e*5+4],a=e+1<u?v[(e+1)*5+4]:g;if(v[e*5+4]=x,v[e*5+1]=n,y[e]===0)for(let e=r;e<a;e++)p[x++]=h[e];else{y[e]=0;for(let e=r;e<a;e++){let t=h[e];i[t]>=0&&(p[x++]=t)}}m[e]=x,x=v[e*5+4]+n,t.leftOut&&n>0&&e<c&&(S=!0,t.leftOut=!1),t.dead=n===0}if(x!==f)return!1;for(let e=0;e<o;e++){let t=r[e],n=Wi-i[t];i[t]=n,p[m[n]++]=t}let C=p.subarray(b,f),w=this.glData;if(w.indexStaging){let e=w.indexTexture;e.ensureCapacity(f),h.length<e.data.length&&(w.indexStaging=new Uint32Array(e.data.length),w.indexStaging.set(h.subarray(0,b))),w.indexStaging.set(C,b),w.lastVisibilityDirtyId=-1}else{if(f>b){let e=this.gpuData.instanceBuffer,t=e.ensureSize(f);t!==h&&t.set(h.subarray(0,b)),t.set(C,b),e.upload(f,t===h?b:0)}S&&this.gpuData.bundleDirtyId++}return this._recordCount=f,this.rangesDirtyId++,!0}_find(e,t){this._kindsUsed<0&&this._indexKinds();let n=this._kinds,r=n.length-1,i=this.commandList.commands[0].batchBindGroup?e.material._textureSetId:0;for(let a=qi(t.batchKey,i)&r;;a=a+1&r){let r=n[a];if(r===0)return-1;if(this._fits(r-1,e,t))return r-1}}_indexKinds(){let e=this.commandList.count,t=256;for(;t<(e+Gi)*2;)t*=2;this._kinds.length===t?this._kinds.fill(0):this._kinds=new Int32Array(t),this._kindsUsed=0;for(let t=0;t<e;t++)this._indexKind(t)}_indexKind(e){let t=this._kinds,n=t.length-1,r=this.commandList.commands[e],i=qi(r.batchKey,r.textureSetId)&n;for(;t[i]!==0;)i=i+1&n;t[i]=e+1,++this._kindsUsed*2>t.length&&(this._kindsUsed=-1)}_fits(e,t,n){let r=this.commandList,i=r.commands[e];if(n.batchKey!==i.batchKey||e>=r.bodyCount&&this._memberCounts[e]===0)return!1;let a=t.geometry._geometryAtlasAllocation;if(i.geometry!==(a?a.atlas.geometry:t.geometry))return!1;if(a){let t=this.drawData.drawCalls;if(t[e*5]!==a.indexCount||t[e*5+2]!==a.firstIndex)return!1}let o=i.batchBindGroup;return o?i.merged?i.textureSetId===t.material._textureSetId:o===t.material._getBindGroup():!0}_record(e,t){let n=this.commandList,r=n.commands,i=n.bodyCount;for(;i<n.count&&this._memberCounts[i]>0;)i++;if(i===n.count){if(i-n.bodyCount===Gi)return-1;n.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let a=this.glData.indexStaging!==null,o=r[0].batchBindGroup!==void 0,s=e.material,c=e.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:e.geometry,u=r[i];n.captureTail(u,l,o?s:null),u.geometry=l,u.shader=t.shader,u.globalBindGroup=r[0].globalBindGroup,u.batchBindGroup=o?a?s._getMergedBindGroup():s._getBindGroup():void 0,u.state=de(t.batchKey,t.state),u.topology=t.topology,u.batchKey=t.batchKey,u.textureSetId=o?s._textureSetId:0,u.merged=o&&a,u.dead=!1,u.leftOut=!1;let d=this.drawData.drawCalls;return d[i*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,d[i*5+2]=c?c.firstIndex:0,d[i*5+3]=c&&!a?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}},Yi=new Float32Array(4),Xi=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode=`none`;_worldVisible=1;_batch;_boundingSphere=null;constructor(e,t,n){this.uid=e,this._storeIndex=t,this._batch=n}get boundingSphere(){let e=this._boundingSphere||=new O,t=this._batch.storeBuffer,n=t.boundingSpheres,r=this._storeIndex*4;if(!t.writesSpheres||n===null){let i=this.geometry;if(i===void 0)return e.makeEmpty();n=Yi,r=0,xi(n,0,t.data,this._storeIndex*24,i,0)}return e.center.set(n[r],n[r+1],n[r+2]),e.radius=n[r+3],e}destroy(){this._batch=null}},Zi=0,Qi=new P,$i={worldTransform:Qi,_worldVisible:1},ea=class{uid=++Zi;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull=`off`;_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(e){this.renderData=e.renderData??$i,this.storeBuffer=new Si;let t={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(t,1),e.items!==void 0)this.items=e.items,this._baseIndex=0,this.isUserBatch=!1;else{let t=e.size,n={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(n,t);let r=[],i=new Uint32Array(t);for(let e=0;e<t;e++)r.push(new Xi(e,this._baseIndex+e,this)),i[e]=e;this.storeBuffer.writeVisibilityRange(this._baseIndex,t,1),this.items=r,this._dirtyIndices=i,this._dirtyCount=t,this.isUserBatch=!0,e.instanceData&&(this.instanceStoreBuffer=new Fi(e.instanceData,this._baseIndex,t))}this.writeBatchWorldMatrix(Qi)}writeBatchWorldMatrix(e){let t=this._batchWorldMatrixIndex,n=this.storeBuffer.fl64Data,r=e.elements64,i=t*12;n[i]=r[0],n[i+1]=r[1],n[i+2]=r[2],n[i+3]=r[3],n[i+4]=r[4],n[i+5]=r[5],n[i+6]=r[6],n[i+7]=r[7],this.storeBuffer.markDirty(t)}setMatrixAt(e,t){let n=this._baseIndex+e,r=this.storeBuffer.fl64Data,i=t.elements64,a=n*12;r[a]=i[0],r[a+1]=i[1],r[a+2]=i[2],r[a+3]=i[3],r[a+4]=i[4],r[a+5]=i[5],r[a+6]=i[6],r[a+7]=i[7],this.storeBuffer.markDirty(n),this._writeSlotSphere(e)}_writeSlotSphere(e){let t=this.storeBuffer;if(!t.writesSpheres)return;let n=this.items[e].geometry;if(n===void 0)return;let r=this._baseIndex+e;t.writeBoundingSphere(r,t.data,r*24,n,0)}get matrices(){return this._matrices??=new Ci(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let e=this.instanceStoreBuffer;if(!e)throw Error(`instanceData: this batch has no instance data. Declare the fields in the instanceData option.`);return this._instanceData=new vi(e,this._baseIndex,this.items.length)}setInstanceDataAt(e,t,n,r,i,a){let o=this.instanceStoreBuffer,s=o?.layout.offsets[t];if(!o||s===void 0){let e=o?`It declares: ${Object.keys(o.layout.offsets).join(`, `)}.`:`It declares none.`;throw Error(`setInstanceDataAt: this batch has no instanceData field "${t}". ${e}`)}let{layout:c}=o,l=this._baseIndex+e,u=l*c.stride+s,d=c.struct[t]===`vec4<f32>`?o.data:o.u32Data;d[u]=n,d[u+1]=r,d[u+2]=i,d[u+3]=a,o.markDirty(l)}setGeometryAt(e,t){let n=this.items[e];n.geometry=t,this._writeSlotSphere(e),n._batchDirty||(n._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=e)}setMaterialAt(e,t){let n=this.items[e];if(n.material=t,n._lastDescriptorDirtyId=-1,n._batchDirty||(n._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=e),t._materialIndex!==-1){let n=this._baseIndex+e;this.storeBuffer.u32Data[n*24+17]=t._materialIndex,this.storeBuffer.markDirty(n)}}invalidate(e){let t=this.items[e];t._batchDirty||(t._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=e))}setVisibleAt(e,t){let n=this.items[e],r=+!!t;n._worldVisible!==r&&(n._worldVisible=r,this.storeBuffer.writeVisibility(this._baseIndex+e,r),this._visibilityDirtyId++)}getVisibleAt(e){return this.items[e]._worldVisible===1}setPassesAt(e,t){let n=this.items[e],r=n._lastRenderPass,i=t&~r,a=r&~t,o=a;for(;o;){let e=o&-o,t=this.drawLists[e];t.remove(n),t.view.count===0&&(t.drawDirtyId++,t.commandList.releaseCaptures()),o^=e}for(o=i;o;){let t=o&-o,r=this.drawLists[t];r||=this.drawLists[t]=new Ji({items:this.items,label:`pass_${t}`,bit:t}),r.add(n,e),o^=t}n._lastRenderPass=t,i|a&&(this._editsPending=!0),i&&!n._batchDirty&&(n._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=e))}get cull(){return this._cull}set cull(e){e!==this._cull&&(this._cull=e,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let e=this.storeBuffer;e.writesSpheres||(e.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let e=this.storeBuffer,t=e.data,n=this.items;for(let r=0;r<n.length;r++){let i=n[r];if(i===null)continue;let a=i._storeIndex,o=i.geometry;a<0||o===void 0||e.writeBoundingSphere(a,t,a*24,o,i._morph?o._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let e in this.drawLists)this.drawLists[e].applyEdits()}}invalidateDrawCaches(){for(let e in this.drawLists)this.drawLists[e].drawDirtyId++}invalidateBundleCaches(){for(let e in this.drawLists)this.drawLists[e].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let e in this.drawLists)this.drawLists[e].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let e in this.drawLists)this.drawLists[e].destroy();if(this.drawLists=null,this.isUserBatch)for(let e of this.items)e.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}},ta=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(e={}){let t=e.initialBoneCapacity??256;this.data=new Float32Array(Re(t*12))}get buffer(){return this._buffer??=new te({data:this.data,usage:p.STORAGE|p.COPY_DST|p.COPY_SRC,label:`BonePit`,shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new st({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:e,height:t}=xe(this.data.length);return this._textureSource=new h({resource:this.data,width:e,height:t,format:`rgba32float`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`}),this._texture=new n({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(e){if(e._bonePitTick===this._tick)return e._bonePitIndex;e._bonePitTick=this._tick;let t=this._boneCount,n=this._addCount++;return this._boneCount+=e.jointCount,e._bonePitIndex=t,!this._changed&&this._slotWorldIds[n]===e._worldId||(this._changed=!0,this._slotWorldIds[n]=e._worldId,this._ensureCapacity(this._boneCount),this.data.set(e.worldMatrix,t*12)),t}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let e=this._boneCount*12;this._buffer?.update(e*4,0),this._textureSource&&Se(this._textureSource,0,e)}_ensureCapacity(e){let t=e*12;if(t<=this.data.length)return;let n=this.data.length;for(;n<t;)n*=2;n=Re(n);let r=new Float32Array(n);if(r.set(this.data),this.data=r,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:e,height:t}=xe(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==e||this._textureSource.height!==t)&&this._textureSource.resize(e,t),this._textureSource.update()}}_freeRetired(){for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}},na=.01,ra=e=>e>0?e*e:0,ia=e=>{let t=e>na?e:na,n=t*t;return n*n},aa=(e,t,n)=>{let r=-n[8],i=-n[9],a=-n[10],o=1/Math.sqrt(r*r+i*i+a*a);e[t+8]=r*o,e[t+9]=i*o,e[t+10]=a*o},oa=(e,t,n)=>{let r=e.worldTransform.elements;if(t[n]=r[12],t[n+1]=r[13],t[n+2]=r[14],E(t,n+4,e.color,e.intensity),e.type===`directional`)t[n+3]=0,t[n+7]=0,aa(t,n,r);else if(e.type===`point`){t[n+3]=1;let r=e;t[n+7]=ra(r.range),t[n+15]=ia(r.radius)}else if(e.type===`spot`){t[n+3]=2;let i=e;t[n+7]=ra(i.range),t[n+15]=ia(i.radius),aa(t,n,r);let a=i.coneAngle*o;t[n+11]=Math.cos(a),t[n+12]=Math.cos(a*(1-i.penumbra))}t[n+13]=e._shadowDataIndex,t[n+14]=Pe(e)},sa=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(e){oa(e,this.data,this._count*16),this._count++}},ca={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function la(e,t,n){let r,i=1/0;if(n.type===b.WEBGPU){let e=n.gpu.device.limits;r=e.maxColorAttachments,i=e.maxColorAttachmentBytesPerSample}else{let e=n.gl;r=Math.min(e.getParameter(e.MAX_DRAW_BUFFERS),e.getParameter(e.MAX_COLOR_ATTACHMENTS))}if(t.length>r)throw Error(`RenderGraph: pass "${e}" attaches ${t.length} colour textures, over this GPU's limit of ${r}: ${t.map((e,t)=>e.label??`attachment ${t}`).join(`, `)}. Each scene output adds one to the scene passes, so list fewer.`);let a=0;for(let e=0;e<t.length;e++){let n=ca[t[e].format];n&&(a=Math.ceil(a/n[1])*n[1]+n[0])}if(a>i){let n=t.map((e,t)=>{let{label:n,format:r}=e;return`${n??`attachment ${t}`} (${r}, ${ca[r]?.[0]??`?`} bytes)`});throw Error(`RenderGraph: pass "${e}" needs ${a} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(`, `)}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var ua=class{_graph;_current=null;_targetColor;_targetDepth;constructor(e){this._graph=e}get targetColor(){return this._mustBeInSetup(`targetColor`),this._targetColor}get targetDepth(){return this._mustBeInSetup(`targetDepth`),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(e){return this._graph.getSceneOutput(e)}writeColor(e){return this._mustBeInSetup(`writeColor`).accesses.push({handle:e,mode:`write_attachment`}),e}writeDepth(e){return this._mustBeInSetup(`writeDepth`).accesses.push({handle:e,mode:`write_attachment`}),e}produce(e){return this._mustBeInSetup(`produce`).accesses.push({handle:e,mode:`produce`}),e}readDepthAttachment(e){return this._mustBeInSetup(`readDepthAttachment`).accesses.push({handle:e,mode:`read_attachment`}),e}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(e,t){let n=this._mustBeInSetup(`sample`);if(t.styleSlot!==void 0&&e._kind===`depth`)throw Error(`PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it`);return n.accesses.push({handle:e,mode:`sample`,binding:t}),e}read(e){return this._mustBeInSetup(`read`).accesses.push({handle:e,mode:`read`}),e}sideEffect(){this._mustBeInSetup(`sideEffect`).hasSideEffect=!0}createColor(e={}){return this._mustBeInSetup(`createColor`),this._graph.createColor(e)}createDepth(e={}){return this._mustBeInSetup(`createDepth`),this._graph.createDepth(e)}_beginPass(e,t){if(this._current=e,t?.renderTexture){let e=this._graph._cameraTarget(t);this._targetColor=e.color,this._targetDepth=e.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(e){if(!this._current)throw Error(`PassBuilder.${e}: called outside a pass.setup()`);return this._current}},da=class{_targets=Object.create(null);_ownedKeys=new Set;get(e){let t=this._renderTargetKey(e);return this._targets[t]||(this._targets[t]=this._createRenderTarget(e),this._ownedKeys.add(t)),this._targets[t]}addToCache(e,t){let n=this._renderTargetKey(e);this._targets[n]=t,this._ownedKeys.delete(n)}reset(){this._releaseOwned();for(let e in this._targets)delete this._targets[e]}destroy(){this.reset()}_releaseOwned(){for(let e of this._ownedKeys)this._targets[e].destroy();this._ownedKeys.clear()}_createRenderTarget(e){let t={colorAttachments:[]};if(e.colors)for(let n=0;n<e.colors.length;n++)t.colorAttachments[n]={texture:e.colors[n].texture,storeOp:`store`};if(t.colorAttachments.length===0&&!e.depth)throw Error(`RenderTargetCache: cannot build a render target with no color or depth attachment`);return e.depth&&(t.depthStencilAttachment={texture:e.depth.texture,depthReadOnly:e.depthReadOnly}),new ot(t)}_renderTargetKey(e){let t=[];if(e.colors)for(let n=0;n<e.colors.length;n++)t.push(e.colors[n].texture.uid);return e.depth&&t.push(`depth${e.depth.texture.uid}${e.depthReadOnly?`_ro`:``}`),t.join(`_`)}},fa=`depth24plus-stencil8`,pa=new i,ma={target:null,flipY:!1,frame:null},ha={},ga=[{texture:n.EMPTY.source}],_a={texture:n.EMPTY.source},va={target:null,viewport:new i,colorSource:null,depthSource:null};function ya(e,t,n){return n.x=Math.round(e.x*t),n.y=Math.round(e.y*t),n.width=Math.max(1,Math.round(e.width*t)),n.height=Math.max(1,Math.round(e.height*t)),n}var ba=class{_resources=[];_passes=[];_builder;_renderTargetCache=new da;_defaultCacheKey={colors:[{texture:n.EMPTY.source}],depth:{texture:n.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let e=this._sceneColorOptions?.format;return e!==void 0&&Ne(e)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array;_lastUseByResId=new Int32Array;_firstWriterByResId=new Int32Array;_lastWriterByResId=new Int32Array;_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array;_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:I.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(e){this.globalTextureBindings=e.globalTextureBindings,this.defaultColor=this.importColor(e.defaultColor),this.defaultDepth=this.importDepth(e.defaultDepth);let t=e.sceneColor;if(this.sceneColor=t?this.createColor(t):this.defaultColor,this.sceneDepth=e.sceneDepth?this.createDepth(e.sceneDepth):this.defaultDepth,this._sceneColorOptions=t??null,this.sceneOutputs=e.sceneOutputs??[],this.sceneOutputs.length>0){if(!t)throw Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let e of this.sceneOutputs){Me(e);let n=this.createColor({width:t.width,height:t.height,antialias:t.antialias,format:e.format,scaleMode:e.format.includes(`int`)?`nearest`:void 0,label:e.name});this._sceneOutputsByName.set(e.name,{output:e,color:n}),e.clearValue&&(this._clearValueById[n._id]=e.clearValue)}}this._builder=new ua(this)}getSceneOutput(e){let t=this._sceneOutputsByName.get(e.name);if(!t)throw Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${e.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return t.color}hasSceneOutput(e){let t=this._sceneOutputsByName.get(e.name);return t!==void 0&&le(t.output,e)}importColor(e){return this._importResource(`color`,e)}importDepth(e){return this._importResource(`depth`,e)}createColor(e={}){let t=e.format??this._sceneColorOptions?.format;return this._createTransient(`color`,this._describe(`color`,{...e,format:t}))}createDepth(e={}){return this._createTransient(`depth`,this._describe(`depth`,e))}_cameraTarget(e){if(!e.renderTexture)throw Error(`RenderGraph._cameraTarget: this camera has no renderTexture.`);let t=this._cameraTargets.get(e);if(t)return t;let n={width:0,height:0,format:this._cameraTargetFormat(e),label:`cameraTarget`},r={width:0,height:0,format:fa,label:`cameraTargetDepth`},i=t=>{let{frame:n,source:r}=e.renderTexture;return t.width=Math.max(1,Math.round(n.width*r.resolution)),t.height=Math.max(1,Math.round(n.height*r.resolution)),t};return t={color:this._createTransient(`color`,()=>(n.format=this._cameraTargetFormat(e),n.antialias=e.renderTexture.source.antialias,i(n))),depth:this._createTransient(`depth`,()=>(r.antialias=e.renderTexture.source.antialias,i(r))),texture:this._importResource(`color`,()=>e.renderTexture),draw:null},this._cameraTargetColors.add(t.color._id),this._cameraTargets.set(e,t),t}_cameraTargetFormat(e){return this.sceneIsLinear?this._sceneColorOptions.format:e.renderTexture.source.format}_drawTarget(e,t){let r=e?.renderTexture?this._cameraTarget(e):null,a=this._resources[(r?.color??this.sceneColor)._id],o=this._resources[(r?.depth??this.sceneDepth)._id],s=this._liveSource(a,t),c=this._liveSource(o,t),l=r?r.draw:this._sceneDrawTarget;if(l===null||l.colorSource!==s||l.depthSource!==c){s&&(ga[0].texture=s),c&&(_a.texture=c),ha.colors=s?ga:void 0,ha.depth=c?_a:void 0;let e=this._renderTargetCache.get(ha);ga[0].texture=n.EMPTY.source,_a.texture=n.EMPTY.source,l===null?(l={target:e,viewport:new i,colorSource:s,depthSource:c},r?r.draw=l:this._sceneDrawTarget=l):(l.target=e,l.colorSource=s,l.depthSource=c)}let u=(a.kind===`transient`?a.texture:null)??(o.kind===`transient`?o.texture:null);return u?ya(u.frame,u.source.resolution,l.viewport):l.viewport.copyFrom(t.viewport),l}get passes(){let e=[];for(let t=0;t<this._passes.length;t++)e.push(this._passes[t].pass);return e}setViewportUvScale(e,t,n){let r=$e.getOptimalSize(e,t);n.x=e/r.width,n.y=t/r.height}sceneViewport(e,t){let n=this._sceneColorOptions;return n?(t.x=0,t.y=0,this._contentSize(n,this.resolution,e,t)):t.copyFrom(e.viewport)}_contentSize(e,t,n,r){let i=n.defaultTarget.colorTexture.source.resolution,a=e.width??n.viewport.width/i,o=e.height??n.viewport.height/i;return r.width=Math.max(1,Math.round(a*t)),r.height=Math.max(1,Math.round(o*t)),r}_describe(e,t){let n=e===`depth`,r=t.scaleMode??(n?`nearest`:void 0),i={width:0,height:0,format:fa,autoGenerateMipmaps:t.autoGenerateMipmaps??!1,label:t.label??(n?`depthTransient`:`colorTransient`)};return r&&(i.scaleMode=r),t.antialias&&(i.antialias=!0),e=>{let r=typeof t.resolution==`number`?t.resolution:this.resolution;return this._contentSize(t,r,e,i),i.format=t.format??(n?fa:e.defaultTarget.colorTexture.source.format??`bgra8unorm`),i}}addPass(e){let t={accesses:[],hasSideEffect:!1};this._passes.push({pass:e,record:t,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(t,e.camera);try{e.setup(this._builder)}finally{this._builder._endPass()}return e}compile(){this._limitsChecked=!1;for(let e=0;e<this._passes.length;e++){let t=this._passes[e];t.dependsOn.length=0,t.isAnchored=t.record.hasSideEffect,t.attachments=null,t.colorHandles.length=0,t.depthHandle=null,t.sampleAccesses.length=0,t.lastSampleSourceUids.length=0,t.cachedTarget=null}let e=Object.create(null),t=Object.create(null);for(let r=0;r<this._passes.length;r++){let i=this._passes[r],a=i.record.accesses,o=!1,s=!1;for(let n=0;n<a.length;n++){let r=a[n],c=r.handle._id;if(r.mode===`write_attachment`||r.mode===`produce`){let t=e[c]??(e[c]=[]),n=t[t.length-1];n&&n!==i&&!i.dependsOn.includes(n)&&i.dependsOn.push(n),t.push(i),(this._resources[c].kind===`imported`||this._cameraTargetColors.has(c))&&(i.isAnchored=!0)}else{for(let e=0;e<a.length;e++){let t=a[e];if(e!==n&&(t.mode===`write_attachment`||t.mode===`produce`)&&t.handle._id===c)throw Error(`RenderGraph.compile: pass "${i.pass.name}" both writes and reads (mode=${r.mode}) the same resource (id ${c}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let t=e[c];if(t)for(let e=0;e<t.length;e++){let n=t[e];n!==i&&!i.dependsOn.includes(n)&&i.dependsOn.push(n)}r.mode===`sample`&&(i.sampleAccesses.push(r),i.lastSampleSourceUids.push(-1),r.handle._kind===`depth`&&this._resources[c].kind===`transient`&&this._ensureDepthResolve(r.handle))}if(r.mode===`write_attachment`)o=!0,r.handle._kind===`color`?i.colorHandles.push(r.handle):i.depthHandle=r.handle;else if(r.mode===`read_attachment`)o=!0,i.depthHandle=r.handle,s=!0;else continue;this._resources[c].kind===`transient`&&(t[c]??=i)}if(!o)continue;let c={};if(i.colorHandles.length>0){let e=[];for(let t=0;t<i.colorHandles.length;t++)e.push({texture:n.EMPTY.source});c.colors=e}i.depthHandle!==null&&(c.depth={texture:n.EMPTY.source},s&&(c.depthReadOnly=!0)),i.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let e=0;e<this._passes.length;e++){let n=this._passes[e];for(let e=0;e<n.sampleAccesses.length;e++){let i=n.sampleAccesses[e],a=t[i.handle._id];if(i.binding.group===r&&a)throw Error(`RenderGraph.compile: pass "${n.pass.name}" samples resource ${i.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(e){this.resolve(e),this.prepareCameras(e),this.execute(e)}resolve(e){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(e);let t=++this._resolveTick,n=this._resolveCandidates;n.length=0;for(let r=0;r<this._passes.length;r++){let i=this._passes[r];(i.pass.condition?.(e)??!0)&&(i.candidateTick=t,n.push(i))}if(n.length===0)return;let r=this._resolveStack;r.length=0;for(let e=0;e<n.length;e++){let i=n[e];i.isAnchored&&(i.neededTick=t,r.push(i))}for(;r.length>0;){let e=r.pop().dependsOn;for(let n=0;n<e.length;n++){let i=e[n];i.candidateTick===t&&i.neededTick!==t&&(i.neededTick=t,r.push(i))}}for(let e=0;e<this._passes.length;e++){let n=this._passes[e];n.neededTick===t&&this._activePasses.push(n)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let e=0;e<i;e++)this._acquireAt[e].length=0,this._releaseAt[e].length=0,this._activePasses[e].copyCameras.length=0,this._activePasses[e].finishedColors.length=0,this._activePasses[e].depthResolves.length=0,this._activePasses[e].resolvesColor=!1;let a=this._resources.length;this._firstUseByResId.length<a&&(this._firstUseByResId=new Int32Array(a),this._lastUseByResId=new Int32Array(a),this._firstWriterByResId=new Int32Array(a),this._lastWriterByResId=new Int32Array(a),this._lastWrittenHandleByResId.length=a,this._depthResolvedAtByResId=new Int32Array(a));let o=this._firstUseByResId,s=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,u=this._lastWrittenHandleByResId,d=this._depthResolvedAtByResId;o.fill(-1,0,a),s.fill(-1,0,a),c.fill(-1,0,a),l.fill(-1,0,a),d.fill(-1,0,a);for(let t=0;t<i;t++){let n=this._activePasses[t].record.accesses;for(let r=0;r<n.length;r++){let i=n[r],a=i.handle._id,f=this._resources[a];if(f.kind===`transient`&&(o[a]===-1&&(o[a]=t),s[a]=t),i.mode===`write_attachment`||i.mode===`produce`)c[a]===-1&&(c[a]=t),l[a]=t,f.type===`color`&&(u[a]=i.handle);else if(i.mode===`sample`&&i.handle._kind===`depth`&&f.kind===`transient`&&l[a]!==-1&&f.describe(e).antialias){let e=l[a],n=this._depthResolveByResId[a]._id;d[a]!==e&&(d[a]=e,this._activePasses[e].depthResolves.push(i.handle),o[n]===-1&&(o[n]=e)),s[n]=t}else i.mode===`sample`&&i.handle._kind===`color`&&f.kind===`transient`&&l[a]!==-1&&!this._activePasses[l[a]].resolvesColor&&f.describe(e).antialias&&(this._activePasses[l[a]].resolvesColor=!0)}}for(let e=0;e<a;e++){let t=o[e];t!==-1&&(this._acquireAt[t].push(e),this._releaseAt[s[e]].push(e));let n=l[e];n!==-1&&this._resources[e].type===`color`&&this._activePasses[n].finishedColors.push(u[e])}let f=this._camerasSeen;f.clear();for(let e=i-1;e>=0;e--){let t=this._activePasses[e],n=t.pass.camera;if(!n?.renderTexture||f.has(n))continue;let r=this._cameraTarget(n);l[r.color._id]===e&&(f.add(n),t.copyCameras.push(n),t.finishedColors.push(r.texture))}}prepareCameras(e){Ie(e.view3d.camera,e);for(let t=0;t<this._activePasses.length;t++){let n=this._activePasses[t].pass.camera;n&&(we(n,e),Ie(n,e))}}execute(e){this._maybeResetRenderTargetCache(e),this._prepareDefaultTarget(e);let t=e.renderer,n=t.renderPipes.view3d,r=this._savedBind=t.renderTarget.getBindState(this._savedBind),i=r.target,a=!!r.flipY,o=this._bindOptions,s=t.renderTarget.isFrontFaceInverted(e.defaultTarget,a),c=s!==(t.type===b.WEBGL);e.defaultFrontFaceInverted=s;for(let t=0;t<this._activePasses.length;t++)this._activePasses[t].pass.prepare?.(e);for(let r=0;r<this._activePasses.length;r++){let s=this._activePasses[r],{pass:l}=s,u=this._acquireAt[r];for(let t=0;t<u.length;t++){let n=this._resources[u[t]],r=n.describe(e),i=$e.getOptimalTexture(r);r.label&&(i.source.label=r.label),n.texture=i}let{target:d,flipY:f,frame:p}=this._resolveTarget(s,r,e,c,a);if(d===e.defaultTarget)e.activeTarget!==d&&(o.target=i,o.clear=I.NONE,o.frame=Ce(e.view3d.camera).frame,o.flipY=a,t.renderTarget.bind(o),e.activeTarget=d,e.activeViewport=e.viewport);else if(d!==null&&d!==e.activeTarget){let n=this._resolveClear(s,r);if(o.target=d,o.clear=n,o.frame=p??void 0,o.flipY=f,t.renderTarget.bind(o),(n&I.DEPTH)!==0&&s.depthHandle!==null&&s.depthHandle._id===this.sceneDepth._id&&(e.needsDepthClear=!1),e.activeTarget=d,p){let t=(d.colorTexture?.source??d.depthStencilTexture.source).resolution;e.activeViewport=ya(p,t,pa)}}let m=s.sampleAccesses,h=s.lastSampleSourceUids;for(let n=0;n<m.length;n++){let r=m[n],i=r.binding,a=r.handle;a._kind===`depth`&&this._depthResolvedAtByResId[a._id]!==-1&&(a=this._depthResolveByResId[a._id]);let o=this._bindResource(a,e);i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(o.style,i.styleSlot);let s=o,c=s?.source?.uid??s?.uid??-1;if(c!==h[n]&&(h[n]=c,t.type===b.WEBGPU&&l.bit!==void 0)){let t=e.view3d._meshBatches;for(let e=0;e<t.length;e++){let n=t[e].drawLists[l.bit];n&&n.gpuData.bundleDirtyId++}}}let g=d!==null&&l.camera&&l.camera!==e.view3d.camera?l.camera:null,_=g&&Ve(g,e,e.activeViewport,this.resolution);if(g===null)l.render(e);else if(_){let t=e.activeViewport;n.setViewport(_),e.activeViewport=_,l.render(e),e.activeViewport=t,n.setViewport(t)}let v=s.depthResolves;for(let t=0;t<v.length;t++)this._resolveDepth(s,v[t],d,n,e);let y=v.length>0;!y&&s.resolvesColor&&(n.resolveColor(),y=!0);let x=s.copyCameras;for(let t=0;t<x.length;t++){let r=x[t],i=r.renderTexture,a=this._drawTarget(r,e),o=i.source.format;this._cameraTargetFormat(r)===o?n.copyColor(a,i,e):(!y&&a.target.colorTexture.source.antialias&&(n.resolveColor(),y=!0),n.outputColor(a,i,e,Ne(o)?null:e.view3d.toneMapping))}let S=s.finishedColors;for(let t=0;t<S.length;t++){let r=S[t],i=this.getTexture(r,e).source;!y&&i.antialias&&this._resources[r._id].kind===`transient`&&!this._cameraTargetColors.has(r._id)&&(n.resolveColor(),y=!0),i.autoGenerateMipmaps&&n.generateMips(r,e)}let C=this._releaseAt[r];for(let e=0;e<C.length;e++){let t=this._resources[C[e]];$e.returnTexture(t.texture),t.texture=null}}t.renderTarget.bind(r),e.activeTarget=null,o.target=null,o.frame=void 0}unload(){if(!this._destroyed)for(let e=0;e<this._passes.length;e++)this._passes[e].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let e=0;e<this._passes.length;e++)this._passes[e].pass.destroy?.();this._renderTargetCache.destroy();for(let e=0;e<this._resources.length;e++){let t=this._resources[e];t.cachedTexture&&=(t.cachedTexture.destroy(!1),null),t.cachedDepthView&&(t.cachedDepthView.destroy(),t.cachedDepthView=null,t.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(e,t){let n=this.getTexture(e,t).source;if(e._kind!==`depth`)return n;let r=this._resources[e._id];return r.cachedDepthViewSource!==n&&(r.cachedDepthView?.destroy(),r.cachedDepthView=new lt(n,{aspect:`depth-only`}),r.cachedDepthViewSource=n),r.cachedDepthView}getTexture(e,t){let r=this._resources[e._id];if(r.kind===`transient`){if(r.texture===null)throw Error(`RenderGraph.getTexture: '${r.describe(t).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let i=r.getter(t);if(i instanceof n)return i;let a=i.source;return(!r.cachedTexture||r.cachedTexture.source!==a)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new n({source:a})),r.cachedTexture}_assertAttachmentLimits(e){let t=e.renderer;for(let n=0;n<this._passes.length;n++){let r=this._passes[n];if(r.colorHandles.length<2)continue;let i=[];for(let t=0;t<r.colorHandles.length;t++){let n=this._resources[r.colorHandles[t]._id];i.push(n.kind===`transient`?n.describe(e):n.getter(e).source)}la(r.pass.name,i,t)}this._limitsChecked=!0}_attachmentSource(e,t){if(e.kind===`imported`)return e.getter(t).source;if(e.texture===null)throw Error(`RenderGraph._resolveTarget: a transient attachment has not been allocated`);return e.texture.source}_liveSource(e,t){return e.kind===`transient`&&e.texture===null?null:this._attachmentSource(e,t)}_importResource(e,t){let n=this._resources.length;return this._resources.push({kind:`imported`,type:e,getter:t,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:e,_id:n}}_ensureDepthResolve(e){let t=e._id;if(this._depthResolveByResId[t])return;let n=this._resources[t],r={width:0,height:0,format:fa,scaleMode:`nearest`};this._depthResolveByResId[t]=this._createTransient(`depth`,e=>{let t=n.describe(e);return r.width=t.width,r.height=t.height,r.format=t.format,r.label??=`${t.label??`depthTransient`}Resolve`,r})}_resolveDepth(e,t,n,r,i){if(n===null||e.depthHandle===null||e.depthHandle._id!==t._id)throw Error(`RenderGraph: pass "${e.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:a,source:o}=this.getTexture(t,i),s=this.getTexture(this._depthResolveByResId[t._id],i);va.target=n,ya(a,o.resolution,va.viewport),r.copyDepth(va,s,i),va.target=null}_createTransient(e,t){let n=this._resources.length;return this._resources.push({kind:`transient`,type:e,describe:t,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:e,_id:n}}_resolveTarget(e,t,n,r,i){let a=ma,o=e.attachments;if(o===null)return a.target=null,a.flipY=i,a.frame=null,a;let s=e.colorHandles,c=!1,l=null,u=i;if(o.colors)for(let e=0;e<s.length;e++){let t=s[e]._id,a=this._resources[t],d=this._attachmentSource(a,n);l===null&&a.kind===`transient`&&(l=a.texture.frame,u=this._cameraTargetColors.has(t)?i:r),o.colors[e].texture!==d&&(o.colors[e].texture=d,c=!0)}if(e.depthHandle!==null){let t=this._resources[e.depthHandle._id],i=this._attachmentSource(t,n);l===null&&t.kind===`transient`&&(l=t.texture.frame,u=r),o.depth.texture!==i&&(o.depth.texture=i,c=!0)}return a.flipY=u,(c||e.cachedTarget===null)&&(e.cachedTarget=this._renderTargetCache.get(o)),a.target=e.cachedTarget,o.colors&&a.target!==n.defaultTarget&&this._setColorAttachments(a.target,e,t),a.frame=l,a}_inputClamp(e,t,n){if(this._resources[e._id].kind!==`transient`)throw Error(`RenderGraph._inputClamp: resource ${e._id} is imported, not a transient`);let{frame:r,source:i}=this.getTexture(e,t),a=.5/i.pixelWidth,o=.5/i.pixelHeight;n[0]=a,n[1]=o,n[2]=r.width/i.pixelWidth-a,n[3]=r.height/i.pixelHeight-o}_invalidatePerPassTargets(){for(let e=0;e<this._passes.length;e++)this._passes[e].cachedTarget=null;for(let e of this._cameraTargets.values())e.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(e){e.defaultTarget.ensureDepthStencilTexture();let t=e.defaultTarget.colorTexture.source,n=e.defaultTarget.depthStencilTexture.source,r=this._defaultCacheKey;(r.colors[0].texture!==t||r.depth.texture!==n)&&(r.colors[0].texture=t,r.depth.texture=n,this._renderTargetCache.addToCache(r,e.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,e.defaultTarget))}_setColorAttachments(e,t,n){let r=e.colorAttachments,i=r.length>1;for(let e=0;e<r.length;e++){let a=r[e],o=t.colorHandles[e]._id,s=this._clearValueById[o];if(a.clearValue!==s&&(a.clearValue=s),i){let e=this._effectiveLoadOp(o,n);a.loadOp!==e&&(a.loadOp=e)}}}_resolveClear(e,t){let n=e.record.accesses,r=!1,i=!1;for(let e=0;e<n.length;e++){let a=n[e];a.mode===`write_attachment`&&this._effectiveLoadOp(a.handle._id,t)===`clear`&&(a.handle._kind===`color`?r=!0:a.handle._kind===`depth`&&(i=!0))}return r&&i?I.ALL:r?I.COLOR:i?I.DEPTH:I.NONE}_effectiveLoadOp(e,t){return this._firstWriterByResId[e]===t&&(this._resources[e].kind===`transient`||e===this.defaultDepth._id)?`clear`:`load`}_maybeResetRenderTargetCache(e){let t=e.defaultTarget.colorTexture.source,r=e.defaultTarget.depthStencilTexture?.source,i=t.uid,a=r?r.uid:-1,o=this._lastColorUid!==-1&&i!==this._lastColorUid,s=this._lastDepthUid!==-1&&a!==this._lastDepthUid,c=this._lastWidth!==-1&&(t.pixelWidth!==this._lastWidth||t.pixelHeight!==this._lastHeight);(o||s||c)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=n.EMPTY.source,this._defaultCacheKey.depth.texture=n.EMPTY.source),this._lastColorUid=i,this._lastDepthUid=a,this._lastWidth=t.pixelWidth,this._lastHeight=t.pixelHeight}_releaseTransients(){for(let e=0;e<this._passes.length;e++){let t=this._passes[e].sampleAccesses;for(let e=0;e<t.length;e++){let r=t[e];if(this._resources[r.handle._id].kind!==`transient`)continue;let i=r.binding,a=r.handle._kind===`depth`?Be:n.EMPTY.source;i.group.setResource(a,i.slot),i.styleSlot!==void 0&&i.group.setResource(n.EMPTY.source.style,i.styleSlot)}}}},xa={name:`background`,attributes:{aPosition:`float32x3`},interStage:{vDir:`vec3<f32>`},bindings:{background:{uCube:`texture_cube<f32>`,uCubeSampler:`sampler`}}},Sa={name:`backgroundGradient`,attributes:{aPosition:`float32x3`},interStage:{vDir:`vec3<f32>`},bindings:{background:{uSkyColor:`vec3<f32>`,uGroundColor:`vec3<f32>`,uUp:`vec3<f32>`}}},Ca=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,wa={vertex:Ca,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},Ta={vertex:Ca,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Ea(){let e=[],t=t=>{let n=[0,1,2,0,2,3];for(let r=0;r<n.length;r++){let i=t[n[r]];e.push(i[0],i[1],i[2])}};return t([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),t([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),t([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),t([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),t([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),t([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new _({attributes:{aPosition:e}})}function Da(){let e=new tt;return e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=!1,e}var Oa=`
@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  output.vDir = input.aPosition;

  var view = camera.uViewMatrix;
  view[3] = vec4<f32>(0.0, 0.0, 0.0, view[3].w);

  let clip = camera.uProjectionMatrix * view * vec4<f32>(input.aPosition, 1.0);
  output.position = vec4<f32>(clip.x, clip.y, clip.w, clip.w);

  return output;
}
`,ka={bindGroups:[{name:`global`,ubo:!0},`camera`,`background`],gpu:`
{{header}}
${Oa}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:wa},Aa={bindGroups:[{name:`global`,ubo:!0},`camera`,`background`],gpu:`
{{header}}
${Oa}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:Ta},ja=class extends D{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(e){super({renderer:e.renderer,name:`background`,description:`Draws the View3D cubemap, hemisphere or colour background behind scene geometry.`,bit:M.BACKGROUND,camera:e.camera,attachedOutputs:e.attachedOutputs}),this._geometry=Ea(),this._state=Da(),this._cubeBindGroup=new f({uCube:Ue.source,uCubeSampler:Ue.source.style}),this._gradientUniforms=new g({uSkyColor:{value:this._skyColor,type:`vec3<f32>`},uGroundColor:{value:this._groundColor,type:`vec3<f32>`},uUp:{value:this._up,type:`vec3<f32>`}}),this._gradientBindGroup=new f({background:this._gradientUniforms})}setup(e){this._writeTarget(e)}condition(e){return e.view3d.background!==null}render(e){let{view3d:t}=e,n=t.background;if(n===null)return;let r,i,a,o=null;n instanceof be?(r=xa,o=fe(!Ne(n.source.format)),i=ka,this._cubeBindGroup.setResource(n.source,`uCube`),this._cubeBindGroup.setResource(n.source.style,`uCubeSampler`),a=this._cubeBindGroup):(r=Sa,i=Aa,typeof n==`number`?(E(this._skyColor,0,c.shared.setValue(n)),this._groundColor.set(this._skyColor),this._up.fill(0)):ke(n,this._skyColor,this._groundColor,this._up),a=this._gradientBindGroup);let s=t._toneMappingBit;if(this._shader&&(this._cachedToneBit!==s||this._cachedBackgroundBit!==r||this._cachedDecodeBit!==o)&&(this._shader.destroy(),this._shader=null),!this._shader){let e=[r];o&&e.push(o),s&&e.push(s),this._shader=this.pipe.renderer.material3d.compilePassShader(e,i),this._cachedToneBit=s,this._cachedBackgroundBit=r,this._cachedDecodeBit=o,r===Sa&&(this._cubeBindGroup.setResource(Ue.source,`uCube`),this._cubeBindGroup.setResource(Ue.source.style,`uCubeSampler`))}this._shader.groups[0]=e.globalBindGroup,this._shader.groups[1]=Ce(this.camera??t.camera).bindGroup,this._shader.groups[2]=a,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}},Ma=class extends D{_forward;cullResults=new ft;constructor(e){super(e),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&M.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:e.sort,cache:e.cache},this._updatesViewKey=e.sort===`key`}setup(e){this._writeTarget(e)}condition(e){let t=e.view3d._meshBatches;for(let e=0;e<t.length;e++){let n=t[e].drawLists[this.bit];if(n&&n.view.count>0)return!0}return!1}prepare(e){this.pipe.prepareForward(this._forward,e)}render(e){this.pipe.renderForward(this._forward,e)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}},Na=class extends Ma{opaqueColorHandle;opaqueDepthHandle;constructor(e){super({renderer:e.renderer,name:`blendedRefraction`,description:`Draws distance-sorted refractive materials using opaque color and depth copies.`,bit:M.BLENDED_REFRACTION,sort:`distance`,camera:e.camera}),this.opaqueColorHandle=e.opaqueColorHandle,this.opaqueDepthHandle=e.opaqueDepthHandle}setup(e){e.writeColor(e.targetColor),e.readDepthAttachment(e.targetDepth),e.sample(this.opaqueColorHandle,e.globalTextureBindings.opaqueColor),e.sample(this.opaqueDepthHandle,e.globalTextureBindings.opaqueDepth)}},Pa=class extends D{opaqueDepthHandle;constructor(e){super({renderer:e.renderer,name:`copyDepth`,description:`Copies opaque depth into a texture for later screen-space sampling.`,bit:M.NONE,camera:e.camera}),this.opaqueDepthHandle=e.opaqueDepthHandle}setup(e){e.read(e.targetDepth),e.produce(this.opaqueDepthHandle)}render(e){let t=e.view3d._graph;this.pipe.copyDepth(t._drawTarget(this.camera,e),t.getTexture(this.opaqueDepthHandle,e),e)}},Fa=class extends D{opaqueColorHandle;_backBufferWarned=!1;constructor(e){super({renderer:e.renderer,name:`copyOpaque`,description:`Copies opaque color for transmission and refraction passes to sample.`,bit:M.NONE,camera:e.camera}),this.opaqueColorHandle=e.opaqueColorHandle}setup(e){e.read(e.targetColor),e.produce(this.opaqueColorHandle)}render(e){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let e=this.pipe.renderer;e.type===b.WEBGL&&!e.backBuffer.useBackBuffer&&Oe(`pixijs-3d-copy-opaque-backbuffer-${e.uid}`,`[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.`)}let t=e.view3d._graph;this.pipe.copyColor(t._drawTarget(this.camera,e),t.getTexture(this.opaqueColorHandle,e),e)}},Ia=class extends D{constructor(e){super({renderer:e.renderer,name:`depthClear`,description:`Clears this View3D depth region before scene geometry renders.`,bit:M.NONE,camera:e.camera,attachedOutputs:e.attachedOutputs})}setup(e){this._writeTarget(e)}render(e){if(!this.camera){if(!e.needsDepthClear)return;e.needsDepthClear=!1}this.pipe.clearDepth(e)}},La=class extends Ma{constructor(e){super({renderer:e.renderer,name:`opaque`,description:`Draws opaque scene geometry into scene color and depth.`,bit:M.OPAQUE,sort:`key`,camera:e.camera,attachedOutputs:e.attachedOutputs})}},Ra=class extends Ma{opaqueColorHandle;constructor(e){super({renderer:e.renderer,name:`transmission`,description:`Draws transmissive materials using the opaque scene color behind them.`,bit:M.TRANSMISSION,sort:`key`,camera:e.camera,attachedOutputs:e.attachedOutputs}),this.opaqueColorHandle=e.opaqueColorHandle}setup(e){super.setup(e),e.sample(this.opaqueColorHandle,e.globalTextureBindings.opaqueColor)}},za=class extends Ma{constructor(e){super({renderer:e.renderer,name:`transparent`,description:`Draws distance-sorted transparent scene geometry after opaque and refractive content.`,bit:M.TRANSPARENT,sort:`distance`,camera:e.camera,attachedOutputs:e.attachedOutputs})}},Ba={name:`envSourceCube`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}},Va={name:`envSourceDefault`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}},Ha={name:`envSourceHemisphere`,gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}},Ua={name:`exp2Fog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogD = global.uFogParams.z * input.vFogDepth;
  let fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogD = uFogParams.z * vFogDepth;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Wa={name:`exponentialFog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Ga={name:`linearFog`,interStage:{vFogDepth:`f32`},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Ka=24;function qa(e,t,n){t.set(e.cameraData.viewProjection.elements,n),t[n+16]=e.bias,t[n+17]=e.normalBias,t[n+18]=e.mapSize,t[n+19]=e.cascadeCount;let r=e.splits;t[n+20]=r?.[0]??1e30,t[n+21]=r?.[1]??1e30,t[n+22]=r?.[2]??1e30,t[n+23]=r?.[3]??1e30}var Ja=class{data=new Float32Array(16*Ka);_count=0;get count(){return this._count}reset(){this._count=0}add(e){qa(e,this.data,this._count*Ka),this._count++}},Ya=new Set([`r8unorm`,`rg8unorm`,`rgba8unorm`,`rgba8unorm-srgb`,`bgra8unorm`,`rgb10a2unorm`,`r16float`,`rg16float`,`rgba16float`,`rg11b10ufloat`]);function Xa(e,t){return t===`rgba8unorm`&&e.type===b.WEBGL?!1:Ya.has(t)}var Za=class e{origin;direction;type=`ray`;constructor(e,t){this.origin=e===void 0?new F:e,this.direction=t===void 0?new F(0,0,-1):t}set(e,t){return this.origin.copyFrom(e),this.direction.copyFrom(t),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new e().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,t){return t||=new F,t.x=this.origin.x+this.direction.x*e,t.y=this.origin.y+this.direction.y*e,t.z=this.origin.z+this.direction.z*e,t}closestPointToPoint(e,t){t||=new F;let n=e.x-this.origin.x,r=e.y-this.origin.y,i=e.z-this.origin.z,a=n*this.direction.x+r*this.direction.y+i*this.direction.z;return a<0?t.copyFrom(this.origin):t.copyFrom(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=e.x-this.origin.x,n=e.y-this.origin.y,r=e.z-this.origin.z,i=t*this.direction.x+n*this.direction.y+r*this.direction.z;if(i<0)return this.origin.distanceToSquared(e);let a=this.origin.x+this.direction.x*i,o=this.origin.y+this.direction.y*i,s=this.origin.z+this.direction.z*i,c=a-e.x,l=o-e.y,u=s-e.z;return c*c+l*l+u*u}intersectSphere(e,t){let n=this.intersectSphereT(e);return n===-1?null:this.at(n,t)}intersectSphereT(e){if(e.radius<0)return-1;let t=e.center.x-this.origin.x,n=e.center.y-this.origin.y,r=e.center.z-this.origin.z,i=t*this.direction.x+n*this.direction.y+r*this.direction.z,a=t*t+n*n+r*r-i*i,o=e.radius*e.radius;if(a>o)return-1;let s=Math.sqrt(o-a),c=i-s,l=i+s;return l<0?-1:c<0?l:c}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,t){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?(t||=new F,t.copyFrom(this.origin)):null;let r=-e.distanceToPoint(this.origin)/n;return r<0?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n=this.intersectBoxT(e);return n===-1?null:this.at(n,t)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,t=this){return t!==this&&t.copyFrom(this),t.origin.applyAffineMatrix4(e),t.direction.transformDirection(e),t}intersectBoxT(e){let t=1/this.direction.x,n=1/this.direction.y,r=1/this.direction.z,i=this.origin,a,o,s,c,l,u;return t>=0?(a=(e.min.x-i.x)*t,o=(e.max.x-i.x)*t):(a=(e.max.x-i.x)*t,o=(e.min.x-i.x)*t),n>=0?(s=(e.min.y-i.y)*n,c=(e.max.y-i.y)*n):(s=(e.max.y-i.y)*n,c=(e.min.y-i.y)*n),a>c||s>o||((s>a||Number.isNaN(a))&&(a=s),(c<o||Number.isNaN(o))&&(o=c),r>=0?(l=(e.min.z-i.z)*r,u=(e.max.z-i.z)*r):(l=(e.max.z-i.z)*r,u=(e.min.z-i.z)*r),a>u||l>o)||((l>a||Number.isNaN(a))&&(a=l),(u<o||Number.isNaN(o))&&(o=u),o<0)?-1:a>=0?a:o}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}},Qa=class e{x=0;y=0;static get shared(){return $a.x=0,$a.y=0,$a}constructor(e=0,t=0){this.x=e,this.y=t}set(e=0,t=e){return this.x=e,this.y=t,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new e(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}add(e,t=this){return t.x=this.x+e.x,t.y=this.y+e.y,t}subtract(e,t=this){return t.x=this.x-e.x,t.y=this.y-e.y,t}multiply(e,t=this){return t.x=this.x*e.x,t.y=this.y*e.y,t}multiplyScalar(e,t=this){return t.x=this.x*e,t.y=this.y*e,t}divide(e,t=this){return t.x=this.x/e.x,t.y=this.y/e.y,t}divideScalar(e,t=this){return this.multiplyScalar(1/e,t)}addScaledVector(e,t,n=this){return n.x=this.x+e.x*t,n.y=this.y+e.y*t,n}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,t=this){return t.x=Math.min(this.x,e.x),t.y=Math.min(this.y,e.y),t}max(e,t=this){return t.x=Math.max(this.x,e.x),t.y=Math.max(this.y,e.y),t}clamp(e,t,n=this){return n.x=pe(this.x,e.x,t.x),n.y=pe(this.y,e.y,t.y),n}normalize(e=this){let t=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*t,e.y=this.y*t,e}setLength(e,t=this){let n=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return t.x=this.x*n,t.y=this.y*n,t}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let t=this.x-e.x,n=this.y-e.y;return Math.sqrt(t*t+n*n)}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,t=this){let n=this.x,r=this.y,i=e.elements;return t.x=i[0]*n+i[3]*r+i[6],t.y=i[1]*n+i[4]*r+i[7],t}rotate(e,t=this){let n=Math.cos(e),r=Math.sin(e),i=this.x,a=this.y;return t.x=i*n-a*r,t.y=i*r+a*n,t}rotateAround(e,t,n=this){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return n.x=a*r-o*i+e.x,n.y=a*i+o*r+e.y,n}},$a=new Qa;function eo(){return{point:new F,normal:new F,uv:new Qa,distance:-1,triangleIndex:-1}}function to(){return{target:null,point:new F,localPoint:new F,normal:new F,uv:new Qa,distance:-1,triangleIndex:-1}}function no(e,t){t.target=e.target,t.point.copyFrom(e.point),t.localPoint.copyFrom(e.localPoint),t.normal.copyFrom(e.normal),t.uv.copyFrom(e.uv),t.distance=e.distance,t.triangleIndex=e.triangleIndex}var ro=1e-7;function io(e,t,n,r=1/0){if(t.topology!==`triangle-list`)return-1;let i=t.bounds3D,a=e.intersectBoxT(i);if(a===-1||a>=r&&!i.containsPoint(e.origin))return-1;let o=t.attributes.aPosition;if(!o)return-1;let s=o.buffer.data;if(!(s instanceof Float32Array))return-1;let c=t.indexBuffer,l=c?c.data:null,u=l?l.length/3:s.length/9,d=e.origin.x,f=e.origin.y,p=e.origin.z,m=e.direction.x,h=e.direction.y,g=e.direction.z,_=r,v=-1,y=0,b=0,x=0,S=0,C=0;for(let e=0;e<u;e++){let t=l?l[e*3]:e*3,n=l?l[e*3+1]:e*3+1,r=l?l[e*3+2]:e*3+2,i=s[t*3],a=s[t*3+1],o=s[t*3+2],c=s[n*3],u=s[n*3+1],w=s[n*3+2],T=s[r*3],ee=s[r*3+1],E=s[r*3+2],te=c-i,ne=u-a,D=w-o,re=T-i,O=ee-a,ie=E-o,ae=h*ie-g*O,oe=g*re-m*ie,se=m*O-h*re,k=te*ae+ne*oe+D*se;if(k>-1e-7&&k<ro)continue;let ce=1/k,A=d-i,j=f-a,le=p-o,ue=ce*(A*ae+j*oe+le*se);if(ue<0||ue>1)continue;let de=j*D-le*ne,fe=le*te-A*D,M=A*ne-j*te,N=ce*(m*de+h*fe+g*M);if(N<0||ue+N>1)continue;let pe=ce*(re*de+O*fe+ie*M);pe<ro||pe>=_||(_=pe,v=e,y=ue,b=N,x=ne*ie-D*O,S=D*re-te*ie,C=te*O-ne*re)}if(v<0)return-1;let w=Math.sqrt(x*x+S*S+C*C);w>0?n.normal.set(x/w,S/w,C/w):n.normal.set(0,0,0),n.point.set(d+m*_,f+h*_,p+g*_),n.distance=_,n.triangleIndex=v;let T=t.attributes.aUV?.buffer.data;if(T instanceof Float32Array&&l){let e=l[v*3],t=l[v*3+1],r=l[v*3+2],i=1-y-b;n.uv.x=T[e*2]*i+T[t*2]*y+T[r*2]*b,n.uv.y=T[e*2+1]*i+T[t*2+1]*y+T[r*2+1]*b}else if(T instanceof Float32Array){let e=v*3,t=v*3+1,r=v*3+2,i=1-y-b;n.uv.x=T[e*2]*i+T[t*2]*y+T[r*2]*b,n.uv.y=T[e*2+1]*i+T[t*2+1]*y+T[r*2+1]*b}else n.uv.x=y,n.uv.y=b;return _}function ao(e){if(e instanceof O){let t=e.center,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)+Math.max(e.radius,0);return n*n}if(e instanceof j||e instanceof L){let{min:t,max:n}=e instanceof L?e.bounds3D:e,r=Math.max(t.x*t.x,n.x*n.x),i=Math.max(t.y*t.y,n.y*n.y),a=Math.max(t.z*t.z,n.z*n.z);return r+i+a}return e.boundingRadiusSq}function oo(e,t,n,r=1/0){if(t instanceof j){let r=e.intersectBoxT(t);return r===-1?-1:(e.at(r,n.point),n.distance=r,n.normal.set(0,0,0),n.uv.x=0,n.uv.y=0,n.triangleIndex=-1,r)}if(t instanceof O){let r=e.intersectSphereT(t);return r===-1?-1:(e.at(r,n.point),n.distance=r,n.normal.set(0,0,0),n.uv.x=0,n.uv.y=0,n.triangleIndex=-1,r)}return t instanceof L?io(e,t,n,r):t.raycast(e,n)}var so={};function H(e){let t=e,n=t._pick3D;return n===void 0&&(n=t._pick3D={token:so,hit:to(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(t,co)),n}var co={hit3D:{configurable:!0,get(){let e=H(this);return e.token===this.nativeEvent&&e.hasHit?e.hit:null}},target3D:{configurable:!0,get(){let e=H(this);return e.token===this.nativeEvent?e.target:null}},currentTarget3D:{configurable:!0,get(){let e=H(this);return e.token===this.nativeEvent?e.currentTarget:null}}};Object.defineProperties(it.prototype,co);var lo=[`pointerdown`,`pointerup`,`pointermove`,`pointerupoutside`,`pointerout`,`pointerover`,`pointertap`,`click`,`tap`,`rightclick`,`contextmenu`,`mousedown`,`mouseup`,`mousemove`,`mouseupoutside`,`rightdown`,`rightup`,`rightupoutside`,`touchstart`,`touchmove`,`touchend`,`touchendoutside`],uo=200,fo=6e4,po=Object.create(null);for(let e of[...lo,`mouseover`,`mouseout`,`wheel`])e.endsWith(`outside`)||(po[e]={onKey:`on`+e,captureKey:e+`capture`});function U(e,t,n){let r=e,i=e._events[t];if(i){if(`fn`in i)i.once&&r.removeListener(t,i.fn,void 0,!0),i.fn.call(i.context,n);else for(let e=0,a=i.length;e<a&&!n.propagationImmediatelyStopped;e++)i[e].once&&r.removeListener(t,i[e].fn,void 0,!0),i[e].fn.call(i[e].context,n)}}var mo=0,ho=1,go=2,_o=3;function W(e,t){return e[t]}var vo=!1;t.register({clear:()=>{vo=!1}});function yo(e){if(e.length===0)return null;let t=e[0];for(let n=1;n<e.length&&e[n].parent===t;n++)t=e[n];return t}var bo=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(e,t)=>{let n=this._hitAreaShape;return n!==null&&!n.contains(e,t)?(this._currentPick3D=null,!1):this._containsPoint(e,t)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=so;_movePick3D=null;_cursorFallback;_lastHit=to();_raycastHit=to();_scratchWorldRay=new Za;_scratchGlobal=new Qa;_scratchLocalRay=new Za;_scratchNormalMatrix=new P;_scratchWorldPoint=new F;_scratchCenter=new F;_scratchHit=eo();_scratchClipRay=new Za;_scratchClipPoint=new F;constructor(e){this._view=e,e.eventMode=`static`;for(let t of lo)e.on(t,e=>this._dispatch3DEvent(t,e));e.on(`wheel`,e=>this._forwardToPick(e,`wheel`,this._currentPick3D)),e.on(`globalpointermove`,e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,t]of this._pointerRecords)this._freePointerRecord(e,t);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let e=this._interactiveList;for(let t=0;t<e.length;t++)e[t]._pickIndex=-1;e.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=so,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(e){this._cursorFallback=e}_containsPoint(e,t){if(!vo&&at.defaultEventMode!==void 0&&(vo=!0,at.defaultEventMode!==`passive`&&x(`The renderer eventMode default ('${at.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(e,t))return this._currentPick3D=null,!1;let n=this._view;return n.worldTransform.apply(this._scratchGlobal.set(e,t),this._scratchGlobal),n.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(e,t){let n=this._view,r=n.width,i=n.height,a=(e+n.anchor.x*r)/r,o=(t+n.anchor.y*i)/i;return a>=0&&a<=1&&o>=0&&o<=1}_raycast(e,t){let n=this._view,r=n.worldTransform.applyInverse(e,this._scratchGlobal);if(!this._inViewRect(r.x,r.y))return null;n.screenToRay(e,this._scratchWorldRay,!0);let i=t??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(t||(this._raycastHit=to()),i):null}_addInteractive(e){e._pickIndex===-1&&(e._pickIndex=this._interactiveList.push(e)-1,e._eventMode===`dynamic`&&this._changeDynamicCount(1))}_removeInteractive(e,t=e._eventMode===`dynamic`){let n=e._pickIndex;if(n===-1)return;let r=this._interactiveList,i=r.pop();i!==e&&(r[n]=i,i._pickIndex=n),e._pickIndex=-1,this._clearPickState(e),t&&this._changeDynamicCount(-1)}_changeDynamicCount(e){this._dynamicPickCount+=e;let t=this._dynamicPickCount>0?`dynamic`:`static`,n=this._view.eventMode;(n===`static`||n===`dynamic`)&&n!==t&&(this._view.eventMode=t)}_clearPickState(e){this._currentPick3D===e&&(this._currentPick3D=null),this._movePick3D===e&&(this._movePick3D=null)}_pickWithWorldRay(e,t){let n=this._interactiveList,r=e.origin.x,i=e.origin.y,a=e.origin.z,o=this._clipVolumeCount>0?++mo:0,s=1/0,c=null,l=null,u=!1;for(let d=0;d<n.length;d++){let f=n[d],p=f._hitVolumeResolved??f._getDefaultHitVolume();if(!p||f._worldVisible===0)continue;let m=f.worldTransform.elements;this._scratchCenter.set(m[12],m[13],m[14]);let h=ao(p)*f._getWorldScaleSq();if(e.distanceSqToPoint(this._scratchCenter)>h||o!==0&&!this._passesClipPrefilter(f,e,o))continue;let g=this._toLocalRay(e,f._getInverseWorldTransform());if(oo(this._scratchLocalRay,p,this._scratchHit,s*g)<0)continue;this._scratchHit.point.applyAffineMatrix4(f.worldTransform,this._scratchWorldPoint);let _=this._scratchWorldPoint.x-r,v=this._scratchWorldPoint.y-i,y=this._scratchWorldPoint.z-a,b=Math.sqrt(_*_+v*v+y*y);if(b>=s)continue;let x=this._resolvePickTarget(f,this._scratchWorldPoint);x&&(s=b,c=x,l=f,u=this._scratchHit.triangleIndex!==-1,t.point.copyFrom(this._scratchWorldPoint),t.localPoint.copyFrom(this._scratchHit.point),t.normal.copyFrom(this._scratchHit.normal),t.uv.copyFrom(this._scratchHit.uv),t.triangleIndex=this._scratchHit.triangleIndex)}return c?(u?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),t.normal.transformDirection(this._scratchNormalMatrix)):t.normal.set(0,0,0),t.target=c,t.distance=s,!0):!1}_toLocalRay(e,t){let n=this._scratchLocalRay;e.origin.applyAffineMatrix4(t,n.origin);let r=e.direction,i=t.elements,a=i[0]*r.x+i[4]*r.y+i[8]*r.z,o=i[1]*r.x+i[5]*r.y+i[9]*r.z,s=i[2]*r.x+i[6]*r.y+i[10]*r.z,c=Math.sqrt(a*a+o*o+s*s)||1,l=1/c;return n.direction.x=a*l,n.direction.y=o*l,n.direction.z=s*l,c}_resolvePickTarget(e,t=null){let n=t!==null&&this._clipVolumeCount>0,r=e.isInteractive()?e:null,i=e.parent;for(;i;){if(!i._interactiveChildren||i._eventMode===`none`||n&&i._hitVolumeInput!==null&&!this._clipContains(i,t))return null;r===null&&i.isInteractive()&&(r=i),i=i.parent}return r}_passesClipPrefilter(e,t,n){let r=e.parent;for(;r;){let e=r._hitVolumeInput===null?null:r._hitVolumeResolved;if(e!==null){if(r._clipRayStamp!==n){r._clipRayStamp=n;let i=t.applyMatrix4(r._getInverseWorldTransform(),this._scratchClipRay);e instanceof j?r._clipRayHit=i.intersectBoxT(e)!==-1:e instanceof O?r._clipRayHit=i.intersectSphereT(e)!==-1:e instanceof L?r._clipRayHit=i.intersectBoxT(e.bounds3D)!==-1:r._clipRayHit=!0}if(!r._clipRayHit)return!1}r=r.parent}return!0}_clipContains(e,t){let n=e._hitVolumeResolved;if(n===null)return!0;let r=t.applyAffineMatrix4(e._getInverseWorldTransform(),this._scratchClipPoint);return n instanceof j||n instanceof O?n.containsPoint(r):n instanceof L?n.bounds3D.containsPoint(r):n.containsPoint===void 0||n.containsPoint(r)}_dispatch3DEvent(e,t){switch(e){case`pointerout`:{let e=this._pointerRecords.get(t.pointerId),n=!1;if(e){e.lastEventTime=t.timeStamp;let r=e.overPath?yo(e.overPath):null;if(e.overPath&&=(this._releasePath(e.overPath),null),this._writeFields(t,r,null),r){let e=t.pointerType===`mouse`||t.pointerType===`pen`;n=this._emit3DChain(t,`pointerout`,r),e&&this._emit3DChain(t,`mouseout`,r),this._emitEnterLeaveWalk(t,r,null,!1,e)}e.heldPressCount===0&&this._freePointerRecord(t.pointerId,e)}else this._writeFields(t,null,null);this._currentPick3D=null,n&&this._stopViewPropagation(t);return}case`pointerover`:{let e=this._currentPick3D;if(!e){this._writeFields(t,null,null);return}let n=this._getPointerRecord(t.pointerId,t.timeStamp),r=t.pointerType===`mouse`||t.pointerType===`pen`;this._writeFields(t,e,e);let i=this._emit3DChain(t,`pointerover`,e);r&&this._emit3DChain(t,`mouseover`,e),this._emitEnterLeaveWalk(t,e,null,!0,r),n.overPath&&this._releasePath(n.overPath),n.overPath=this._capturePath(e),i&&this._stopViewPropagation(t);return}case`pointerdown`:{let n=this._currentPick3D,r=this._getPointerRecord(t.pointerId,t.timeStamp),i=t.button??0,a=r.pressPathByButton[i];a?this._releasePath(a):r.heldPressCount++,r.pressPathByButton[i]=n?this._capturePath(n):this._acquirePath(),r.clickToken=so,this._forwardToPick(t,e,n);return}case`pointermove`:{let n=this._currentPick3D;this._movePickToken=t.nativeEvent,this._movePick3D=n;let r=this._pointerRecords.get(t.pointerId);if(!r&&n&&(r=this._getPointerRecord(t.pointerId,t.timeStamp)),r){r.lastEventTime=t.timeStamp;let e=r.overPath?yo(r.overPath):null;if(e!==n){let i=t.pointerType===`mouse`||t.pointerType===`pen`;e&&(this._writeFields(t,e,n),this._emit3DChain(t,`pointerout`,e),i&&this._emit3DChain(t,`mouseout`,e),this._isInChain(e,n)||this._emitEnterLeaveWalk(t,e,n,!1,i)),n&&(this._writeFields(t,n,n),this._emit3DChain(t,`pointerover`,n),i&&this._emit3DChain(t,`mouseover`,n),(!e||!this._isInChain(n,e))&&this._emitEnterLeaveWalk(t,n,e,!0,i)),r.overPath&&this._releasePath(r.overPath),r.overPath=n?this._capturePath(n):null}}this._forwardToPick(t,e,n);return}case`pointerup`:{let n=this._currentPick3D,r=n?this._capturePath(n):null,i=!1;this._writeFields(t,n,n),n&&(i=this._emit3DChain(t,e,n,r)),this._reconcileRelease(t,r,!0),r&&this._releasePath(r),i&&this._stopViewPropagation(t);return}case`pointerupoutside`:this._writeFields(t,null,null),this._reconcileRelease(t,null,!1);return;case`mouseupoutside`:case`rightupoutside`:case`touchendoutside`:return;case`click`:case`rightclick`:case`tap`:case`pointertap`:{let n=this._pointerRecords.get(t.pointerId);if(n&&n.clickToken===t.nativeEvent){let r=n.clickTarget3D;if(this._writeFields(t,r,this._currentPick3D),!r)return;let i=t.detail;t.detail=n.clickDetail;let a;try{a=this._emit3DChain(t,e,r)}finally{t.detail=i}a&&this._stopViewPropagation(t);return}this._forwardToPick(t,e,this._currentPick3D);return}case`mousedown`:case`rightdown`:case`touchstart`:case`mousemove`:case`touchmove`:case`mouseup`:case`rightup`:case`touchend`:this._forwardToPick(t,e,this._currentPick3D);return;case`contextmenu`:this._forwardToPick(t,e,this._currentPick3D);return}}_forwardToPick(e,t,n){this._writeFields(e,n,n),n&&this._emit3DChain(e,t,n)&&this._stopViewPropagation(e)}_reconcileRelease(e,t,n){let r=this._pointerRecords.get(e.pointerId);r&&(r.lastEventTime=e.timeStamp);let i=e.button??0,a=r?r.pressPathByButton[i]:null;if(!r||!a)return;let o=yo(a);r.pressPathByButton[i]=null,r.heldPressCount--,this._releasePath(a);let s=o;o&&(t===null||!t.includes(o))&&(s=this._emitUpOutsideWalk(e,o,t)),n?(r.clickTarget3D=s,r.clickDetail=s?this._countClick(e.pointerId,i,s):0,r.clickToken=e.nativeEvent):r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}_emitUpOutsideWalk(e,t,n){let r=e.pointerType,i=null,a=``;r===`touch`?(i=`touchendoutside`,a=`ontouchendoutside`):(r===`mouse`||r===`pen`)&&(i=e.button===2?`rightupoutside`:`mouseupoutside`,a=e.button===2?`onrightupoutside`:`onmouseupoutside`);let o=H(e),s=e,c=s.type,l=e.target,u=e.currentTarget,d=o.target,f=o.currentTarget,p=e.path,m=e.eventPhase,h=e.propagationStopped,g=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=_o,e.target=t,o.target=t;let _=t;try{for(;_&&(n===null||!n.includes(_));)_.isInteractive()&&(e.currentTarget=_,o.currentTarget=_,s.type=`pointerupoutside`,W(_,`onpointerupoutside`)?.call(_,e),U(_,`pointerupoutside`,e),i&&(s.type=i,W(_,a)?.call(_,e),U(_,i,e))),_=_.parent}finally{s.type=c,e.target=l,e.currentTarget=u,o.target=d,o.currentTarget=f,e.path=p,e.eventPhase=m,e.propagationStopped=h,e.propagationImmediatelyStopped=g}return _}_isInChain(e,t){let n=t;for(;n;){if(n===e)return!0;n=n.parent}return!1}_countClick(e,t,n){let r=performance.now(),i=this._clickHistories.get(e);i||(this._sweepClickHistories(r),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(e,i)),i.lastClickTime=r;let a=i.byButton[t];return a||=i.byButton[t]={clickCount:0,target:null,timeStamp:0},a.target===n&&r-a.timeStamp<uo?a.clickCount++:a.clickCount=1,a.target=n,a.timeStamp=r,a.clickCount}_sweepClickHistories(e){for(let[t,n]of this._clickHistories)if(e-n.lastClickTime>=uo){let e=n.byButton;for(let t=0;t<e.length;t++){let n=e[t];n&&(n.clickCount=0,n.target=null,n.timeStamp=0)}this._clickHistoryPool.push(n),this._clickHistories.delete(t)}}_stopViewPropagation(e){e.propagationStopped=!0,e.propagationImmediatelyStopped=!0}_getPointerRecord(e,t){let n=this._pointerRecords.get(e);return n||(this._sweepStaleRecords(t),n=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:so},this._pointerRecords.set(e,n)),n.lastEventTime=t,n}_sweepStaleRecords(e){for(let[t,n]of this._pointerRecords)e-n.lastEventTime>=fo&&this._freePointerRecord(t,n)}_freePointerRecord(e,t){this._pointerRecords.delete(e);let n=t.pressPathByButton;for(let e=0;e<n.length;e++){let t=n[e];t&&(this._releasePath(t),n[e]=null)}t.heldPressCount=0,t.overPath&&=(this._releasePath(t.overPath),null),t.clickTarget3D=null,t.clickDetail=0,t.clickToken=so,this._recordPool.push(t)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(e){e.length=0,this._pathPool.push(e)}_capturePath(e){let t=this._acquirePath(),n=e;for(;n;)t.push(n),n=n.parent;return t.reverse(),t}_writeFields(e,t,n){let r=H(e);n!==null&&no(this._lastHit,r.hit),r.hasHit=n!==null,r.target=t,r.token=e.nativeEvent}_emit3DChain(e,t,n,r){let i=H(e),a=e,o=a.type,s=e.target,c=e.currentTarget,l=i.currentTarget,u=e.path,d=e.eventPhase,f=e.propagationStopped,p=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,a.type=t,e.target=n;let{onKey:m,captureKey:h}=po[t],g=r==null,_=r??this._capturePath(n);e.path=_;let v=!1;try{e.eventPhase=ho;for(let t=0,n=_.length-1;t<n;t++){let n=_[t];if(n.isInteractive()&&(e.currentTarget=n,i.currentTarget=n,W(n,m)?.call(n,e),U(n,h,e),e.propagationStopped||e.propagationImmediatelyStopped)){v=!0;break}}if(!v&&n.isInteractive()&&(e.eventPhase=go,e.currentTarget=n,i.currentTarget=n,W(n,m)?.call(n,e),U(n,h,e),U(n,t,e),(e.propagationStopped||e.propagationImmediatelyStopped)&&(v=!0)),!v){e.eventPhase=_o;for(let n=_.length-2;n>=0;n--){let r=_[n];if(r.isInteractive()&&(e.currentTarget=r,i.currentTarget=r,W(r,m)?.call(r,e),U(r,t,e),e.propagationStopped||e.propagationImmediatelyStopped)){v=!0;break}}}}finally{g&&this._releasePath(_),a.type=o,e.target=s,e.currentTarget=c,i.currentTarget=l,e.path=u,e.eventPhase=d,e.propagationStopped=f,e.propagationImmediatelyStopped=p}return v}_emitEnterLeaveWalk(e,t,n,r,i){let a=r?`pointerenter`:`pointerleave`,o=r?`pointerentercapture`:`pointerleavecapture`,s=r?`onpointerenter`:`onpointerleave`,c=r?`mouseenter`:`mouseleave`,l=r?`mouseentercapture`:`mouseleavecapture`,u=r?`onmouseenter`:`onmouseleave`,d=H(e),f=e,p=f.type,m=e.target,h=e.currentTarget,g=e.path,_=e.eventPhase,v=e.propagationStopped,y=e.propagationImmediatelyStopped,b=d.target,x=d.currentTarget;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=go;let S=t;try{for(;S&&(r?S!==n:!this._isInChain(S,n));)S.isInteractive()&&(d.target=S,d.currentTarget=S,e.target=S,e.currentTarget=S,f.type=a,W(S,s)?.call(S,e),U(S,o,e),U(S,a,e),i&&(f.type=c,W(S,u)?.call(S,e),U(S,l,e),U(S,c,e))),S=S.parent}finally{d.target=b,d.currentTarget=x,f.type=p,e.target=m,e.currentTarget=h,e.path=g,e.eventPhase=_,e.propagationStopped=v,e.propagationImmediatelyStopped=y}}_dispatchGlobalMove(e){if(!this.enableGlobalMoveEvents)return;let t=this._interactiveList;if(t.length===0)return;let n=this._movePickToken===e.nativeEvent?this._movePick3D:null;this._writeFields(e,n,n);let r=H(e),i=e.pointerType,a=null,o=``;i===`touch`?(a=`globaltouchmove`,o=`onglobaltouchmove`):(i===`mouse`||i===`pen`)&&(a=`globalmousemove`,o=`onglobalmousemove`);let s=e,c=s.type,l=e.currentTarget,u=r.currentTarget,d=e.eventPhase,f=e.propagationStopped,p=e.propagationImmediatelyStopped;e.propagationStopped=!1,e.propagationImmediatelyStopped=!1,e.eventPhase=_o;try{for(let n=0;n<t.length;n++){let i=t[n],c=i._events;(c.globalpointermove!==void 0||i.onglobalpointermove||a!==null&&(c[a]!==void 0||W(i,o)))&&i.isInteractive()&&i._worldVisible!==0&&this._resolvePickTarget(i)&&(e.currentTarget=i,r.currentTarget=i,s.type=`globalpointermove`,W(i,`onglobalpointermove`)?.call(i,e),U(i,`globalpointermove`,e),a&&(s.type=a,W(i,o)?.call(i,e),U(i,a,e)))}}finally{s.type=c,e.currentTarget=l,r.currentTarget=u,e.eventPhase=d,e.propagationStopped=f,e.propagationImmediatelyStopped=p}}};function xo(e){let t=!1,n=e.parent;for(;n;){let e=n._eventMode;if(e===`none`||!n._interactiveChildren)return 0;(e===`static`||e===`dynamic`)&&(t=!0),n=n.parent}return t?2:1}function So(e,t,n){let r=e.children;for(let e=0;e<r.length;e++){let i=r[e],a=i._eventMode;if(a===`none`)continue;let o=a===`static`||a===`dynamic`;(o||a===`auto`||n&&i._hasPickVolume())&&t._addInteractive(i),i._interactiveChildren&&So(i,t,n||o)}}function Co(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e];r._pickIndex!==-1&&t._removeInteractive(r),r._eventMode!==`none`&&r._interactiveChildren&&Co(r,t)}}function wo(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e],i=r._eventMode;i!==`none`&&i!==`static`&&i!==`dynamic`&&(i!==`auto`&&r._hasPickVolume()&&t._addInteractive(r),r._interactiveChildren&&wo(r,t))}}function To(e,t){let n=e.children;for(let e=0;e<n.length;e++){let r=n[e],i=r._eventMode;i!==`none`&&i!==`static`&&i!==`dynamic`&&(i!==`auto`&&r._pickIndex!==-1&&t._removeInteractive(r),r._interactiveChildren&&To(r,t))}}var Eo={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??`passive`},set eventMode(e){let t=this._eventMode??`passive`;if(this._eventMode=e,!this._view3d||e===t)return;let n=this._view3d.events,r=t===`dynamic`,i=-1,a=!1;e!==`none`&&(this._isPickCandidate()||this._hasPickVolume())&&(i=xo(this),i!==0&&(a=this._isPickCandidate()||i===2));let o=this._pickIndex!==-1;a===o?o&&r!==(e===`dynamic`)&&n._changeDynamicCount(e===`dynamic`?1:-1):a?n._addInteractive(this):n._removeInteractive(this,r);let s=t===`static`||t===`dynamic`,c=e===`static`||e===`dynamic`,l=t===`none`||!this._interactiveChildren,u=e===`none`||!this._interactiveChildren;s===c&&l===u||l&&u||this.children.length===0||(i===-1&&(i=xo(this)),i!==0&&(u?Co(this,n):l?So(this,n,c||i===2):i!==2&&(c?wo(this,n):To(this,n))))},get interactive(){return this.isInteractive()},set interactive(e){this.eventMode=e?`static`:`passive`},isInteractive(){return this._eventMode===`static`||this._eventMode===`dynamic`},_isPickCandidate(){return this._eventMode===`static`||this._eventMode===`dynamic`||this._eventMode===`auto`},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(e){let t=this._interactiveChildren;if(this._interactiveChildren=e,!this._view3d||e===t||this.children.length===0||this._eventMode===`none`)return;let n=xo(this);if(n===0)return;let r=this._view3d.events;e?So(this,r,this.isInteractive()||n===2):Co(this,r)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(e){let t=this._hitVolumeInput!==null;this._hitVolumeInput=e,this._hitVolumeResolved=bt(this,e),this._view3d&&(t!==(e!==null)&&(this._view3d.events._clipVolumeCount+=e===null?-1:1),(this._eventMode===void 0||this._eventMode===`passive`)&&(this._hasPickVolume()&&xo(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new P,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}},Do={containsPoint(e){return this.events._containsPoint(e.x,e.y)},get cursor(){return this.events._cursor},set cursor(e){this.events._cursor=e},get hitArea(){return this.events._hitAreaShape===null?null:this.events._hitAreaProxy},set hitArea(e){e!==this.events._hitAreaProxy&&(this.events._hitAreaShape=e??null)},raycast(e,t){return this.events._raycast(e,t)}},Oo={name:`effectFxh`,attributes:{aPosition:`float32x2`},interStage:{vUv:`vec2<f32>`},bindings:{fxh:{uFxClip:`vec4<f32>`,uFxTexel:`vec4<f32>`,uFxInputClamp:`vec4<f32>`,uFxInput2Clamp:`vec4<f32>`}},gpu:{header:`
fn linearDepth(d: f32) -> f32 {
  let n = fxh.uFxClip.x;
  let f = fxh.uFxClip.y;
  let z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
fn texel() -> vec2<f32> {
  return fxh.uFxTexel.xy;
}
fn viewTexel() -> vec2<f32> {
  return fxh.uFxTexel.xy * fxh.uFxTexel.w;
}
fn fxInputUv(uv: vec2<f32>, clampRect: vec4<f32>) -> vec2<f32> {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`},gl:{header:`
float linearDepth(float d) {
  float n = uFxClip.x;
  float f = uFxClip.y;
  float z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
vec2 texel() {
  return uFxTexel.xy;
}
vec2 viewTexel() {
  return uFxTexel.xy * uFxTexel.w;
}
vec2 fxInputUv(vec2 uv, vec4 clampRect) {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`}},ko={name:`effectColorRead`,bindings:{fx:{uTexture:`texture_2d<f32>`,uTextureSampler:`sampler`}},gpu:{header:`
fn sampleColor(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), 0.0);
}
fn sampleColorLod(uv: vec2<f32>, lod: f32) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), lod);
}
fn inputTexel() -> vec2<f32> {
  return 1.0 / (vec2<f32>(textureDimensions(uTexture, 0)) * (fxh.uFxInputClamp.xy + fxh.uFxInputClamp.zw));
}
`},gl:{header:`
vec4 sampleColor(vec2 uv) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), 0.0);
}
vec4 sampleColorLod(vec2 uv, float lod) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), lod);
}
vec2 inputTexel() {
  return 1.0 / (vec2(textureSize(uTexture, 0)) * (uFxInputClamp.xy + uFxInputClamp.zw));
}
`}},Ao={name:`effectColor2Read`,bindings:{fx:{uTexture2:`texture_2d<f32>`,uTexture2Sampler:`sampler`}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},jo={name:`effectDepthRead`,bindings:{fx:{uFxDepthTexture:`texture_depth_2d`}},gpu:{header:`
fn fxDepthContent() -> vec2<f32> {
  return round(camera.uViewportUVScale * vec2<f32>(textureDimensions(uFxDepthTexture, 0)));
}
fn depthTexel() -> vec2<f32> {
  return 1.0 / fxDepthContent();
}
fn sampleDepth(uv: vec2<f32>) -> f32 {
  let content = fxDepthContent();
  let coord = min(vec2<i32>(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)) * content), vec2<i32>(content) - 1);
  return textureLoad(uFxDepthTexture, coord, 0);
}
fn viewPos(uv: vec2<f32>) -> vec3<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let ndc = uv * 2.0 - 1.0;
  return vec3<f32>(ndc.x * lz / fxh.uFxClip.z, ndc.y * lz / fxh.uFxClip.w, -lz);
}
`}},Mo={name:`effectDepthRead`,bindings:{fx:{uFxDepthTexture:`texture_2d<f32>`}},gl:{header:`
vec2 fxDepthContent() {
  return round(uViewportUVScale * vec2(textureSize(uFxDepthTexture, 0)));
}
vec2 depthTexel() {
  return 1.0 / fxDepthContent();
}
float sampleDepth(vec2 uv) {
  vec2 content = fxDepthContent();
  ivec2 coord = min(ivec2(clamp(uv, 0.0, 1.0) * content), ivec2(content) - 1);
  return texelFetch(uFxDepthTexture, coord, 0).r;
}
vec3 viewPos(vec2 uv) {
  float lz = linearDepth(sampleDepth(uv));
  vec2 ndc = uv * 2.0 - 1.0;
  return vec3(ndc.x * lz / uFxClip.z, ndc.y * lz / uFxClip.w, -lz);
}
`}},No={bindGroups:[{name:`global`,ubo:!0},`camera`,`fx`,`fxh`],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  let uv = input.aPosition * 0.5 + 0.5;
  output.vUv = vec2<f32>(uv.x, mix(uv.y, 1.0 - uv.y, fxh.uFxTexel.z));
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = effect(input.vUv);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  vec2 uv = aPosition * 0.5 + 0.5;
  vUv = vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFxTexel.z));
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = effect(vUv);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},Po={gpu:`fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }`,gl:`vec4 effect(vec2 uv) { return sampleColor(uv); }`},Fo=new WeakMap,Io=0;function Lo(e,t){let n=Fo.get(e);if(n)return n;let r=Object.create(null);if(t)for(let e in t.uniformStructures)r[e]=t.uniformStructures[e].type;return n={name:`effectFragment:${Io++}`,bindings:{fx:r},gpu:{header:e.gpu},gl:{header:e.gl}},Fo.set(e,n),n}function Ro(e,t){let r={};e!==null&&Object.keys(e.uniformStructures).length>0&&(r.fx=e),t.color&&(r.uTexture=n.WHITE.source,r.uTextureSampler=new m({scaleMode:`linear`,addressMode:`clamp-to-edge`})),t.color2&&(r.uTexture2=n.WHITE.source,r.uTexture2Sampler=new m({scaleMode:`linear`,addressMode:`clamp-to-edge`})),t.depth&&(r.uFxDepthTexture=Be);let i=new f(r);return{group:i,color:t.color?{group:i,slot:`uTexture`}:null,color2:t.color2?{group:i,slot:`uTexture2`}:null,depth:t.depth?{group:i,slot:`uFxDepthTexture`}:null}}var zo=[0,0,1,1],Bo=class extends D{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(e){super({renderer:e.renderer,name:e.label??`fullscreen`,bit:M.NONE}),this._fragment=e.fragment,this._uniforms=e.uniforms??null,this._reads=e.reads??{},this._writes=e.writes,this._extraBits=e.extraBits??[],this._isWebGL=`gl`in e.renderer;let t=new tt;t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=this._writes===null||e.blendMode!==void 0,this._writes!==null&&e.blendMode&&(t.blendMode=e.blendMode),this._state=t;let n=Ro(this._uniforms,this._reads);this._fxBindGroup=n.group,this._colorBinding=n.color,this._color2Binding=n.color2,this._depthBinding=n.depth,this._fxhUniforms=new g({uFxClip:{value:new Float32Array(4),type:`vec4<f32>`},uFxTexel:{value:new Float32Array(4),type:`vec4<f32>`},uFxInputClamp:{value:new Float32Array(zo),type:`vec4<f32>`},uFxInput2Clamp:{value:new Float32Array(zo),type:`vec4<f32>`}}),this._fxhBindGroup=new f({fxh:this._fxhUniforms})}setup(e){this._reads.color&&e.sample(this._reads.color,this._colorBinding),this._reads.color2&&e.sample(this._reads.color2,this._color2Binding),this._reads.depth&&e.sample(this._reads.depth,this._depthBinding),this._writes?e.writeColor(this._writes):(e.writeColor(e.defaultColor),e.writeDepth(e.defaultDepth))}render(e){this._shader||this._compile(),this._updateHeaderUniforms(e),this._shader.groups[0]=e.globalBindGroup,this._shader.groups[1]=Ce(e.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(T(),this._shader,this._state)}_updateHeaderUniforms(e){let t=e.view3d.camera,n=Ce(t).projection.elements,r=this._fxhUniforms.uniforms.uFxClip;r[0]=t.near,r[1]=t.far,r[2]=n[0],r[3]=this._isWebGL?n[5]:-n[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/e.activeViewport.width,i[1]=1/e.activeViewport.height;let a=e.renderer.renderTarget.isFrontFaceInverted();i[2]=+!this._isWebGL^(a===e.defaultFrontFaceInverted?0:1),i[3]=e.activeViewport.width/e.viewport.width;let o=e.view3d._graph;this._reads.color&&o._inputClamp(this._reads.color,e,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&o._inputClamp(this._reads.color2,e,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let e=[Oo];this._reads.color&&e.push(ko),this._reads.color2&&e.push(Ao),this._reads.depth&&e.push(this._isWebGL?Mo:jo),e.push(Lo(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(e,No)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}},Vo=class extends Bo{constructor(e){super({renderer:e.renderer,label:`output`,fragment:Po,reads:{color:e.source},writes:e.writes??null,extraBits:Fe(e.toneMapping)})}},Ho=class{enabled;requiredOutputs;constructor(e={}){this.enabled=e.enabled??!0}destroy(){}},Uo=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Wo=class extends Ho{stage;inputMips=!1;fragment;uniforms=null;constructor(e={}){super(e),this.stage=e.stage??`beforeToneMapping`}writeLane(e,t,n,r){e.uniforms[t][n]=r,e.update()}build(e,t){let n=this.fragment;if(!n)throw Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let r=Uo.test(n.gpu)||Uo.test(n.gl);e.addPass(new Bo({renderer:t.renderer,label:this.constructor.name,fragment:n,uniforms:this.uniforms,reads:{color:t.input,depth:r?e.sceneDepth:void 0},writes:t.output}))}},Go=class extends k{batch;constructor(e){let{size:t,parent:n,cull:r,instanceData:i,...a}=s(e);super({label:`BatchedMesh3D`,...a}),this.batch=new ea({size:t,renderData:this,instanceData:i}),this.batch.cull=r??`off`,n?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(e){this.batch.cull=e}get size(){return this.batch.items.length}setMatrixAt(e,t){this.batch.setMatrixAt(e,t)}get matrices(){return this.batch.matrices}setInstanceDataAt(e,t,n,r,i,a){this.batch.setInstanceDataAt(e,t,n,r,i,a)}get instanceData(){return this.batch.instanceData}setGeometryAt(e,t){this.batch.setGeometryAt(e,t)}setMaterialAt(e,t){this.batch.setMaterialAt(e,t)}setVisibleAt(e,t){this.batch.setVisibleAt(e,t)}getVisibleAt(e){return this.batch.getVisibleAt(e)}setPassesAt(e,t){this.batch.setPassesAt(e,t)}invalidate(e){this.batch.invalidate(e)}unload(){if(this.destroyed)return;super.unload();let e=new Set,t=this.batch.items;for(let n=0;n<t.length;n++){let r=t[n].geometry;r&&(e.has(r)||(e.add(r),r.unload()),this.batch.invalidate(n))}this.batch.unload()}destroy(e){if(this.destroyed)return;super.destroy(e);let t=ye(e,`geometry`),n=ye(e,`material`);if(t||n){let r=new Set,i=new Set;for(let a of this.batch.items)t&&a.geometry&&!r.has(a.geometry)&&(r.add(a.geometry),a.geometry.destroy(!0)),n&&a.material&&!i.has(a.material)&&(i.add(a.material),a.material.destroy(e))}this.batch.destroy()}},Ko=class e extends k{static defaultOptions={mode:`perspective`,fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new P;view=new P;viewProjection=new P;frustum=new We;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new i(0,0,1,1);jitter=new r;_lookAtForwardIsPositiveZ=!1;constructor(t={}){let{mode:n,fov:r,zoom:i,near:a,far:o,orthographicSize:c,clippingPlane:l,renderTexture:u,...d}={...e.defaultOptions,...s(t)};super({label:`Camera3D`,...d}),this.mode=n,this.fov=r,this.zoom=i,this.near=a,this.far=o,this.orthographicSize=c,this.clippingPlane=l??null,this.renderTexture=u??null}usePerspective(t=e.defaultOptions.fov,n=e.defaultOptions.near,r=e.defaultOptions.far){this.mode=`perspective`,this.fov=t,this.near=n,this.far=r}useOrthographic(t=e.defaultOptions.orthographicSize,n=e.defaultOptions.near,r=e.defaultOptions.far){this.mode=`orthographic`,this.orthographicSize=t,this.near=n,this.far=r}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,t){if(this.mode===`perspective`)t.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let n=this.orthographicSize/this.zoom;t.makeOrthographic(-n,n,n/e,-n/e,this.near,this.far)}return t}_tanHalfFovY(){return Math.tan(this.fov*o/2)/this.zoom}},qo=class extends k{get color(){return this._color}set color(e){this._color.setValue(e)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(e){let{color:t,intensity:n,castShadow:r,shadow:i,...a}=e;super(a),this._color=new c(t),this.intensity=n??1,this.castShadow=r??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&=(Le(this._gpuShadowData),null)}destroy(e){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(e))}},Jo=class e extends qo{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type=`directional`;constructor(t={}){super({label:`DirectionalLight`,...e.defaultOptions,...s(t)})}},Yo=class e extends qo{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type=`point`;range=0;radius=.1;constructor(t={}){let{range:n,radius:r,...i}={...e.defaultOptions,...s(t)};super({label:`PointLight`,...i}),this.range=n,this.radius=r,this.castShadow&&x("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}},Xo=class e extends qo{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type=`spot`;range=0;radius=.1;coneAngle=0;penumbra=0;constructor(t={}){let{range:n,radius:r,coneAngle:i,penumbra:a,...o}={...e.defaultOptions,...s(t)};super({label:`SpotLight`,...o}),this.range=n,this.radius=r,this.coneAngle=i,this.penumbra=a}},Zo=new P,Qo=0,$o=class e{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++Qo;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(t){t={...e.defaultOptions,...s(t)};let{parent:n,joints:r,inverseBindMatrices:i,labels:a,bindShapeMatrix:o}=t;this.nodeCount=n.length,this.jointCount=r.length,this.parent=n,this.joints=r,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let e=0;e<this.nodeCount;e++){this.localRotation[e*4+3]=1,this.localScale[e*3+0]=1,this.localScale[e*3+1]=1,this.localScale[e*3+2]=1;let t=e*16;this._nodeWorldMatrix[t+0]=1,this._nodeWorldMatrix[t+5]=1,this._nodeWorldMatrix[t+10]=1,this._nodeWorldMatrix[t+15]=1}if(a){this._labelToIndex=Object.create(null);for(let e=0;e<a.length;e++)this._labelToIndex[a[e]]=e}o&&(Zo.fromArray(o).getInverse(Zo,!0),this._bindShapeInverse=new Float32Array(Zo.elements))}indexOf(e){let t=this._labelToIndex[e];if(t===void 0)throw Error(`Unknown bone label: ${e}`);return t}setLocalTRS(e,t,n,r,i,a,o,s,c=1,l=1,u=1){let d=e*3;this.localPosition[d+0]=t,this.localPosition[d+1]=n,this.localPosition[d+2]=r;let f=e*4;this.localRotation[f+0]=i,this.localRotation[f+1]=a,this.localRotation[f+2]=o,this.localRotation[f+3]=s;let p=e*3;this.localScale[p+0]=c,this.localScale[p+1]=l,this.localScale[p+2]=u,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),this.dirty){for(let e=0;e<this.nodeCount;e++){let t=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),t>=0?P.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,t*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&P.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let t=this.joints[e];P.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,t*16,this.inverseBindMatrices,e*16)}this._worldId=++Qo,this.dirty=!1}}bindContainerBone(e,t){this._containerBones.push({boneIndex:e,src:t})}_syncContainerBones(){let e=this._containerBones;for(let t=0;t<e.length;t++){let{boneIndex:n,src:r}=e[t];r._localTransformDirty&&=(r.updateLocalTransform(),!1);let i=r.localTransform.elements,a=r.quaternion,o=r.scale,s=n*3,c=n*4,l=this.localPosition,u=this.localRotation,d=this.localScale;(l[s]!==i[12]||l[s+1]!==i[13]||l[s+2]!==i[14]||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z)||u[c+3]!==Math.fround(a.w)||d[s]!==Math.fround(o.x)||d[s+1]!==Math.fround(o.y)||d[s+2]!==Math.fround(o.z))&&(l[s]=i[12],l[s+1]=i[13],l[s+2]=i[14],u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,u[c+3]=a.w,d[s]=o.x,d[s+1]=o.y,d[s+2]=o.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,t){let n=e*3,r=e*4,i=e*3,a=e*16,o=this.localPosition[n+0],s=this.localPosition[n+1],c=this.localPosition[n+2],l=this.localRotation[r+0],u=this.localRotation[r+1],d=this.localRotation[r+2],f=this.localRotation[r+3],p=this.localScale[i+0],m=this.localScale[i+1],h=this.localScale[i+2],g=l+l,_=u+u,v=d+d,y=l*g,b=l*_,x=l*v,S=u*_,C=u*v,w=d*v,T=f*g,ee=f*_,E=f*v;t[a+0]=(1-(S+w))*p,t[a+1]=(b+E)*p,t[a+2]=(x-ee)*p,t[a+3]=0,t[a+4]=(b-E)*m,t[a+5]=(1-(y+w))*m,t[a+6]=(C+T)*m,t[a+7]=0,t[a+8]=(x+ee)*h,t[a+9]=(C-T)*h,t[a+10]=(1-(y+S))*h,t[a+11]=0,t[a+12]=o,t[a+13]=s,t[a+14]=c,t[a+15]=1}},es=new P,ts=new F,ns=new A,rs=new F;function is(e,t){if(e instanceof Ct)t.add(e.material);else if(e instanceof Go){let n=e.batch.items;for(let e=0;e<n.length;e++)n[e].material&&t.add(n[e].material)}let n=e.children;for(let e=0;e<n.length;e++){let r=n[e];r instanceof os||is(r,t)}}function as(e,t){if(typeof t==`function`){let n=new Map;return e.map(e=>{let r=n.get(e);return r||n.set(e,r=t(e)),r})}if(Array.isArray(t))return e.map((e,n)=>t[n]??e);let n=t;return e.map(e=>e.label!==void 0&&n[e.label]||e)}var os=class e extends k{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(t){t instanceof cn&&(t={source:t});let{source:n,scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:c,hitVolume:l,width:u,height:d,depth:f,parent:p,materials:m,...h}={...e.defaultOptions,...s(t)};super({label:`Model3D`,...h}),this.source=n,m&&(this._materials=as(n.materials,m));let g=n._descriptor,_=this.skeletons,v={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:a},{nodeMap:y,detachedSkinnedNodes:b}=v;if(g.skins&&g.skins.forEach(e=>{let t=new $o({parent:e.skeletonParent,joints:e.skeletonJoints,inverseBindMatrices:e.inverseBindMatrices,labels:e.skeletonLabels,bindShapeMatrix:e.bindShapeMatrix});if(_.push(t),e.skeletonNodes)for(let n=0;n<e.skeletonNodes.length;n++){let r=e.skeletonNodes[n],i=g.nodes?.[r];if(i){let e=i.position,r=i.rotation,a=i.scale;t.setLocalTRS(n,e?.[0]??0,e?.[1]??0,e?.[2]??0,r?.[0]??0,r?.[1]??0,r?.[2]??0,r?.[3]??1,a?.[0]??1,a?.[1]??1,a?.[2]??1)}y[r]={skeleton:t,boneIndex:n}}}),g.scenes&&g.scenes.length>0){let e=g.scenes[g.defaultScene??0];r&&(e=n.scene[r]||e),e.children&&e.children.forEach(e=>{let t=this._createNode(e,v);t.length&&this.addChild(...t)})}else if(g.nodes&&g.nodes.length>0){let e=this._createNode(0,v);e.length&&this.addChild(...e)}for(let[e,t]of b){let n=y[t];(n instanceof k?n:this).addChild(y[e])}if(g.skins)for(let e=0;e<g.skins.length;e++){let t=_[e],n=g.skins[e].skeletonNodes;if(n)for(let e=0;e<n.length;e++){let r=n[e];if(b.has(r))continue;let i=y[r];i instanceof k&&t.bindContainerBone(e,i)}}Object.keys(n.animations).length&&(this.player=new It({target:this,animations:n.animations,nodeMap:y,autoUpdate:o,autoPlay:c})),l!==void 0&&(this.hitVolume=l),u!==void 0&&(this.width=u),d!==void 0&&(this.height=d),f!==void 0&&(this.depth=f),p?.addChild(this)}_createMesh(e,t){let n=this.source.geometries[e.geometry];if(!n)return new k;let r=e.materials||[],i=e.skin===void 0?void 0:this.skeletons[e.skin],a=n[0]?.morphTargetCount??0,o;a>0&&(o=new Float32Array(a),e.weights&&e.weights.length===a&&o.set(e.weights));let s=(e,n)=>{let a=r[n],s=new Ct({geometry:e,material:this.materials[a],skeleton:i,castShadow:t.castShadow,receiveShadow:t.receiveShadow,weights:o});return this._builtMeshes.push({mesh:s,index:a}),s};if(n.length===1)return s(n[0],0);let c=new k;return n.forEach((e,t)=>c.addChild(s(e,t))),o&&(c.weights=o),c}_createLight(e){let t=this.source._descriptor.lights?.[e.light];if(!t)return new k;let{type:n,color:r,intensity:i,range:a,coneAngle:o,penumbra:s}=t;return n===0?new Jo({color:r,intensity:i}):n===1?new Yo({color:r,intensity:i,range:a}):n===2?new Xo({color:r,intensity:i,range:a,coneAngle:o,penumbra:s}):new k}_createCamera(e){let t=this.source._descriptor.cameras?.[e.camera];if(!t)return new k;let{mode:n,fov:r,near:i,far:a,orthographicSize:o}=t,s=new Ko({mode:n===1?`orthographic`:`perspective`,fov:r,near:i,far:a,orthographicSize:o});return this.cameras.push(s),s}_createNode(e,t){let n=this.source._descriptor,r=n.nodes?.[e];if(!r)return[];let i=r.children?.flatMap(e=>this._createNode(e,t))??[];if(r.isJoint)return i;let a;a=r.geometry===void 0?r.light===void 0?r.camera===void 0?new k:this._createCamera(r):this._createLight(r):this._createMesh(r,t);let o=r.skin===void 0?void 0:n.skins?.[r.skin],s=o!==void 0&&r.geometry!==void 0;return s?o.bindShapeMatrix&&(es.fromArray(o.bindShapeMatrix).decompose(ts,ns,rs),a.position.copyFrom(ts),a.quaternion.copyFrom(ns),a.scale.copyFrom(rs)):(r.position&&a.position.fromArray(r.position),r.scale&&a.scale.fromArray(r.scale),r.rotation&&a.quaternion.fromArray(r.rotation)),r.label&&(a.label=r.label),r.visible===!1&&(a.visible=!1),i.length&&a.addChild(...i),t.nodeMap[e]=a,s?(t.detachedSkinnedNodes.set(e,o.parentNode??-1),[]):[a]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&as(this.source.materials,e);let t=this.materials;for(let{mesh:e,index:n}of this._builtMeshes){let r=e.parent;for(;r&&r!==this;)r=r.parent;r&&(e.material=t[n])}}static from(t,n){return new e({...n,source:t})}unload(){super.unload();let e=new Set;is(this,e);for(let t of e)t.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let e of this.skeletons)e.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function ss(e,t){let n=t.passes?.filter(e=>e.enabled)??[],r=n.filter(e=>e.stage===`beforeOpaque`),i=n.filter(e=>e.stage===`afterOpaque`),a=n.filter(e=>e.stage===`afterTransparent`),o=n.filter(e=>e.stage===`beforeToneMapping`),s=n.filter(e=>e.stage===`afterToneMapping`);cs(e,o,s);let c=o.length>0,l=t.toneMapping,u=c&&l!==`custom`?l:void 0,d=ee(t.passes??[],t.sceneOutputs),f=o.length+s.length,p=(t.composite??!1)||f>0||d.length>0,m=u||p&&f===0?[`outputPass`]:[],h=[...o,...m,...s],g=h[0],_=g instanceof Wo&&g.inputMips,v=e.view.antialias&&d.every(t=>Xa(e,t.format)),y=new ba({globalTextureBindings:t.globalTextureBindings,defaultColor:e=>e.defaultTarget.colorTexture,defaultDepth:e=>e.defaultTarget.depthStencilTexture,sceneColor:p?{antialias:v,autoGenerateMipmaps:_,format:c?`rgba16float`:void 0,label:`sceneColor`}:void 0,sceneDepth:p?{antialias:v,label:`sceneDepth`}:void 0,sceneOutputs:d}),b=y.createColor({autoGenerateMipmaps:!0,label:`opaqueColorCopy`}),x=y.createDepth({label:`opaqueDepthCopy`}),S={renderer:e,opaqueColor:b,opaqueDepth:x},C=ls(y,e);for(let e of r)e.build(y,S);y.addPass(new Ia({renderer:e,attachedOutputs:d})),y.addPass(new ja({renderer:e,attachedOutputs:d})),y.addPass(new La({renderer:e,attachedOutputs:d}));for(let e of i)e.build(y,S);y.addPass(new Pa({renderer:e,opaqueDepthHandle:x})),y.addPass(new Fa({renderer:e,opaqueColorHandle:b})),y.addPass(new Ra({renderer:e,opaqueColorHandle:b,attachedOutputs:d})),y.addPass(new Na({renderer:e,opaqueColorHandle:b,opaqueDepthHandle:x})),y.addPass(new za({renderer:e,attachedOutputs:d}));for(let e of a)e.build(y,S);let w=y.sceneColor;for(let t=0;t<h.length;t++){let n=h[t],r=h[t+1],i=r===void 0?null:y.createColor({autoGenerateMipmaps:r!==`outputPass`&&r.inputMips,format:u&&t>=o.length?`rgba8unorm`:void 0,label:`effectChain`});n===`outputPass`?y.addPass(new Vo({renderer:e,source:w,toneMapping:u,writes:i})):n.build(y,{...S,input:w,output:i}),i&&(w=i)}return y.compile(),{graph:y,handles:{opaqueColor:b,opaqueDepth:x,shadowMap:C}}}function cs(e,t,n){for(let e of[...t,...n])if(!(e instanceof Wo))throw Error(`${e.constructor.name}: the '${e.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);t.length>0&&re(e,`View3D, for the float scene that ${t[0].constructor.name} reads`)}function ls(e,t){let n,r=e.importDepth(()=>n.renderTarget.depthStencilTexture);return n=t.renderPipes.view3d.createShadowPass({shadowMapHandle:r}),e.addPass(n),r}var us=new j,ds=new O;function fs(e,t,n){let{center:r,radius:i}=ds.setFromBox(t.getLocalBounds(us)),a=i>0?i:1,o=e._tanHalfFovY(),s=Math.atan(o),c=Math.atan(o*n),l=a/Math.sin(Math.min(c,s));e.near=l/100,e.far=l*100,e.position.set(r.x,r.y,r.z+l)}var ps=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(e){let t;t=this._freeCount>0?this._freeList[--this._freeCount]:this.count++,this.items[t]=e,this._uidToIndex.set(e.uid,t)}remove(e){let t=this._uidToIndex.get(e.uid);if(t!==void 0){if(this.items[t]=null,this._uidToIndex.delete(e.uid),this._freeCount>=this._freeList.length){let e=new Uint32Array(this._freeList.length*2);e.set(this._freeList),this._freeList=e}this._freeList[this._freeCount++]=t}}getIndex(e){return this._uidToIndex.get(e.uid)??-1}},ms={linear:Ga,exponential:Wa,exp2:Ua},hs=-1,gs=new l,_s=new r,vs=new P,G=new P,K=new F,ys=new Za,bs=class e extends Qe{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:`medium`,shadowFilter:`pcf`,toneMapping:`none`,exposure:1,autoResize:!1};allowChildren=!1;renderPipeId=`view3d`;batched=!1;root;events;_camera;_anchor=new nt({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter=`pcf`;exposure=1;_background=null;_toneMapping=`none`;_toneMappingBit=He.none;_fog=null;_fogBit=null;_environment=null;_envBit=Va;_meshSlots=new ps;meshes=new ge(`_allMeshIndex`);_skinnedMeshes=new ge(`_skinnedMeshIndex`);_morphedMeshes=new ge(`_morphedMeshIndex`);_sceneBatch=new ea({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new sa;_shadowDataList=new Ja;_hasShadows=!1;_bonePit=new ta;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(t={}){super({});let{root:n,camera:r,width:i,height:a,anchor:o,shadowQuality:c,shadowFilter:l,environment:u,background:d,toneMapping:f,exposure:p,fog:m,cull:h,composite:g,resolution:_,graph:v,passes:y,parent:b,autoResize:x,...S}={...e.defaultOptions,...s(t)};this.events=new bo(this),this.shadowQuality=c,this._shadowFilter=l,this.environment=u??null,this.background=d??null,this._toneMapping=f,this.exposure=p,this._composite=g??!1,this.resolution=_??`inherit`,this._buildGraph=v,y&&(this._passes=y.slice()),m&&(this.fog=m),this.anchor=o,this._width=i,this._height=a,this.autoResize=x,this.root=n??new k,this._attach(this.root),this._sceneBatch.cull=h??`gpu`,this.camera=r??new Ko,Object.assign(this,S),b?.addChild(this)}static from(t,n={}){let{scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:s,materials:c,light:l,...u}=n,d=new os({source:t,scene:r,castShadow:i,receiveShadow:a,autoUpdate:o,autoPlay:s,materials:c}),f=u.camera??d.cameras[0],p=new e({...u,root:d,camera:f});return f||(p.autoResize?p._frameOnResize=!0:fs(p.camera,d,p.width/p.height)),l!==!1&&!p.lights.length&&p.camera.addChild(new Jo),p}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw Error(`Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.`);this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e==`number`?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,t){this.autoResize=!1,typeof e==`object`&&(t=e.height??e.width,e=e.width),this._resize(e,t??e)}_resize(e,t){(e!==this._width||t!==this._height)&&(this._width=e,this._height=t,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,fs(this._camera,this.root,e/t)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,t,n=!1){let r=this._camera;if(r.getGlobalTransform(G,n),G.getInverse(G),K.copyFrom(e).applyAffineMatrix4(G),r.mode===`perspective`&&K.z>=0)return null;let i=this._width,a=this._height,{x:o,y:s,width:c,height:l}=r.viewport,u=c*i,d=l*a;return!(u>0)||!(d>0)?(Oe(`View3D.worldToScreen:degenerate`,`View3D.worldToScreen: view size or camera viewport has zero area.`),null):(r.computeProjection(u/d,vs),K.applyMatrix4(vs),_s.x=(o-this._anchor.x)*i+(K.x*.5+.5)*u,_s.y=(s-this._anchor.y)*a+(.5-K.y*.5)*d,this.getGlobalTransform(gs,n).apply(_s,t))}screenToRay(e,t=new Za,n=!1){let r=this._camera,i=this._width,a=this._height,{x:o,y:s,width:c,height:l}=r.viewport,u=c*i,d=l*a;if(!(u>0)||!(d>0))return Oe(`View3D.screenToRay:degenerate`,`View3D.screenToRay: view size or camera viewport has zero area.`),t.origin.set(0),t.direction.set(0),t;this.getGlobalTransform(gs,n).applyInverse(e,_s);let f=(_s.x-(o-this._anchor.x)*i)/u*2-1,p=1-(_s.y-(s-this._anchor.y)*a)/d*2;return r.computeProjection(u/d,vs),vs.getInverse(vs),K.set(f,p,hs).applyMatrix4(vs),r.getGlobalTransform(G,n),r.mode===`perspective`?(G.extractPosition(t.origin),K.applyAffineMatrix4(G),t.direction.copyFrom(K).subtract(t.origin).normalize()):(K.z=0,K.applyAffineMatrix4(G,t.origin),t.direction.set(0,0,-1).transformDirection(G)),t}screenToWorld(e,t,n,r=!1){let i=this.screenToRay(e,ys,r);return typeof t==`number`?i.at(t,n):i.intersectPlane(t,n)}get toneMapping(){return this._toneMapping}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear?this._teardownGraph():(this._toneMappingBit=He[e],this._invalidateMaterialShaders()))}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let t=e?ms[e.type??`linear`]:null;t!==this._fogBit&&(this._fogBit=t,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let t=0;t<this._passes.length;t++)this._passes[t].enabled&&(e|=1<<(t&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let t=e===null?Va:e instanceof be?Ba:Ha;t!==this._envBit&&(this._envBit=t,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof be||typeof e==`object`&&`skyColor`in e?e:c.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,t=0;for(let n=0;n<e.length;n++){let r=e[n];if(r._worldVisible&&r.type!==`ambient`){if(t>=32)return;if(t++,r.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let t=0;t<e.length;t++)e[t]._markBatchDirty();for(let e=1;e<this._meshBatches.length;e++){let t=this._meshBatches[e],n=t.items;for(let e=0;e<n.length;e++)n[e]._batchDirty=!0;if(t._dirtyIndices){for(let e=0;e<n.length;e++)t._dirtyIndices[e]=e;t._dirtyCount=n.length}}}_onRenderableUpdate(e){let t=this._renderablesToUpdate;t.list[t.index++]=e}updateBounds(){let e=this._bounds,t=this._width,n=this._height,{x:r,y:i}=this._anchor;e.minX=-r*t,e.maxX=e.minX+t,e.minY=-i*n,e.maxY=e.minY+n}_attach(e,t=xo(e)){e._updateTick=-1,e._view3d=this,e._relativeSceneDepth=e===this.root?0:e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let n=e._eventMode,r=n===`none`||!e._interactiveChildren||t===0?0:n===`static`||n===`dynamic`?2:t,i=e.children;for(let e=0;e<i.length;e++)this._attach(i[e],r);e instanceof Go?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof Ct?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof qo&&this.lights.push(e),t!==0&&(e._isPickCandidate()||t===2&&n!==`none`&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let t=e.children;for(let e=0;e<t.length;e++)this._detach(t[e]);if(e instanceof Go){let t=this._meshBatches.indexOf(e.batch);t>0&&(this._meshBatches.splice(t,1),this._meshBatchesDirtyId++)}else if(e instanceof Ct){let t=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(t,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof qo){let t=this.lights.indexOf(e);t>-1&&this.lights.splice(t,1),e._releaseShadowState()}e._pickIndex===-1?this.events._clearPickState(e):this.events._removeInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let t=this._childrenToUpdate[e._relativeSceneDepth];t||=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]},t.list[t.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw Error(`View3D.addChild() is not available. Use view.root.addChild() instead.`)}removeChild(...e){throw Error(`View3D.removeChild() is not available. Use view.root.removeChild() instead.`)}removeChildren(e,t){throw Error(`View3D.removeChildren() is not available. Use view.root.removeChildren() instead.`)}removeChildAt(e){throw Error(`View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.`)}getChildAt(e){throw Error(`View3D.getChildAt() is not available. Use view.root.getChildAt() instead.`)}setChildIndex(e,t){throw Error(`View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.`)}getChildIndex(e){throw Error(`View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.`)}addChildAt(e,t){throw Error(`View3D.addChildAt() is not available. Use view.root.addChildAt() instead.`)}swapChildren(e,t){throw Error(`View3D.swapChildren() is not available. Use view.root.swapChildren() instead.`)}reparentChild(...e){throw Error(`View3D.reparentChild() is not available. Use view.root.reparentChild() instead.`)}reparentChildAt(e,t){throw Error(`View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.`)}_ensureInitialized(e,t,n){let r=this.resolution===`inherit`?n:this.resolution,i=this._composite||r!==n;if(this._passesInitialized){let e=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),t=i!==this._compositeRequested&&!(i&&this._graph.sceneColor!==this._graph.defaultColor);(e||t)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==t)throw Error(`View3D: a view renders with one renderer; its render graph was built for another`)}else{this._graphGlobalData=t;let n={composite:i,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:t.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):ss(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:He[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=i;for(let e in this.passByBit)delete this.passByBit[e];this._dirtyHookBits=0;for(let e of this._graph.passes){let t=e;if(t.bit===M.NONE)continue;let n=this.passByBit[t.bit];if(t.camera){if(n)continue}else if(n&&!n.camera)throw Error(`Render pass "${t.name}" is used twice in this view; give the second one a camera.`);this.passByBit[t.bit]=t,this._dirtyHookBits|=t.bit}for(let e of this._graph.passes){let t=e;if(t.bit!==M.NONE&&t.descriptor&&this.passByBit[t.bit]!==t)throw Error(`Render pass "${t.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?n:r}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let t=this.lights[e];t._gpuShadowData&&(t._releaseShadowState(),t.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let t=this.root;t instanceof Ct&&!t.destroyed&&(t.geometry._meshes.remove(t),t.material._meshes.remove(t),t.didRenderableUpdate=!1),ye(e,`children`)?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let n=this._morphedMeshes.items;for(let e=0;e<n.length;e++){let t=n[e]._morph;t._store?.freeSlot(t)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function xs(){ct.push({type:`mat4x4<f32>`,test:e=>e.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),ct.push({type:`mat3x3<f32>`,test:e=>e.value.elements?.length===9,uniform:`
        gl.uniformMatrix3fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];
    `}),ct.push({type:`vec3<f32>`,test:e=>e.type===`vec3<f32>`&&e.size===1&&e.value.x!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.z)
        {
            cv[0] = v.x;
            cv[1] = v.y;
            cv[2] = v.z;
            gl.uniform3f(ud[name].location, v.x, v.y, v.z);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.x;
        data[offset + 1] = v.y;
        data[offset + 2] = v.z;
    `}),ct.push({type:`vec3<f32>`,test:e=>e.type===`vec3<f32>`&&e.value.r!==void 0&&e.value.g!==void 0&&e.value.b!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.r || cv[1] !== v.g || cv[2] !== v.b)
        {
            cv[0] = v.r;
            cv[1] = v.g;
            cv[2] = v.b;
            gl.uniform3f(ud[name].location, v.r, v.g, v.b);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.r;
        data[offset + 1] = v.g;
        data[offset + 2] = v.b;
    `})}u.add(oi,ii,Ut,_i),u.mixin(k,Eo),u.mixin(bs,Do);var Ss=[{extension:{type:d.WebGLLoader,name:`pixijs-3d`},load:()=>Xe(()=>import(`./init-CFa29cpS.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)},{extension:{type:d.WebGPULoader,name:`pixijs-3d`},load:()=>Xe(()=>import(`./init-WlCjoSVt.js`),__vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,18,16]),import.meta.url)}];xs(),u.add(...Ss);var q={ink:4016451,plate:16119538,roof:16251124,left:15330277,right:14541017,glass:14411498},Cs=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0),ws=(e,t=.7)=>Cs(e,16777215,t),Ts=(e,t,n,r=0)=>[[e-n,t-n,r],[e+n,t-n,r],[e+n,t+n,r],[e-n,t+n,r]],Es=[`right`,`left`,`backRight`,`backLeft`],Ds=class{asset;constructor(e,t,n){this.asset={id:e,title:t,note:n,faces:[],strokes:[]}}line(e,t=1,n=q.ink,r=1){this.asset.strokes.push({points:e,width:t,color:n,opacity:r})}face(e,t,n=1.5,r=q.ink,i=1){this.asset.faces.push({points:e,color:t,opacity:i}),n&&this.line([...e,e[0]],n,r)}plate(e){this.face(Ts(0,0,(e*8-1)*C,-.15),q.plate)}box(e,t,n,r,i,a,o=q.roof,s=q.left,c=q.right,l=1.5,u=q.ink){this.face([[e-n,t+r,i],[e+n,t+r,i],[e+n,t+r,i+a],[e-n,t+r,i+a]],s,l,u),this.face([[e+n,t-r,i],[e+n,t+r,i],[e+n,t+r,i+a],[e+n,t-r,i+a]],c,l,u),this.face([[e-n,t-r,i],[e+n,t-r,i],[e+n,t-r,i+a],[e-n,t-r,i+a]],c,l,u),this.face([[e-n,t-r,i],[e-n,t+r,i],[e-n,t+r,i+a],[e-n,t-r,i+a]],s,l,u),this.face(Ts(e,t,n,i+a).map(([e,i,a])=>[e,t+(i-t)*r/n,a]),o,l,u),this.face(Ts(e,t,n,i).map(([e,i,a])=>[e,t+(i-t)*r/n,a]),s,0)}wall(e,t,n,r,i=.003){switch(e){case`right`:return[t+i,n,r];case`left`:return[n,t+i,r];case`backRight`:return[-t-i,n,r];case`backLeft`:return[n,-t-i,r]}}window(e,t,n,r,i=5,a=q.glass,o=!1){let s=(n,r)=>this.wall(e,t,n,r);this.face([s(n-C,r),s(n+C,r),s(n+C,r+i),s(n-C,r+i)],a,1),o&&this.line([s(n-1.5*C,r),s(n+1.5*C,r)])}door(e,t,n,r,i,a,o,s=!1,c=0){let l=(n,r,i=.004)=>this.wall(e,t,n,r,i);this.face([l(-r,0),l(r,0),l(r,n),l(-r,n)],s?15659242:9410705,1.5);let u=Math.round(n*c*.75);if(s&&u>0&&this.face([l(-r,0,.01),l(r,0,.01),l(r,u,.01),l(-r,u,.01)],6845036,0),s)for(let e=n-3;e>u;e-=3)this.line([l(-r,e,.008),l(r,e,.008)],1,10134171);this.face([l(-i,n+3),l(i,n+3),l(i,n+1,a),l(-i,n+1,a)],o)}gable(e,t,n,r,i,a,o){let s=([e,t,n])=>r===`x`?[e,t,n]:[t,e,n],c=e=>e.map(s);this.face(c([[-e,-e,t],[e,-e,t],[e,0,t+n],[-e,0,t+n]]),a),this.face(c([[-e,e,t],[e,e,t],[e,0,t+n],[-e,0,t+n]]),i);for(let i of[-1,1])this.face(c([[i*e,-e,t],[i*e,e,t],[i*e,0,t+n]]),r===`x`?q.right:q.left);if(o){let i=-e/2,a=r===`x`?-e/2:e/2;this.box(i,a,C,C,t+Math.round(n/2),n-Math.round(n/2)+4)}}pyramid(e,t,n,r,i){let a=Ts(0,0,e,t);for(let e=0;e<4;e++)this.face([a[e],a[(e+1)%4],[0,0,t+n]],e===2||e===3?r:i)}crate(e,t,n,r,i=1.2*C,a=5){this.box(e,t,i,i,n,a,16047275,15320202,14002284,1,8216896),this.face([[e-i,t-.5*C,n+a+.03],[e+i,t-.5*C,n+a+.03],[e+i,t+.5*C,n+a+.03],[e-i,t+.5*C,n+a+.03]],13081179,0);let o=Math.max(2,Math.round(a*.4)),s=n+Math.round((a-o)/2);for(let n of[-1,1])this.face([[e-i+C,t+n*(i+.003),s],[e+i-C,t+n*(i+.003),s],[e+i-C,t+n*(i+.003),s+o],[e-i+C,t+n*(i+.003),s+o]],r,0)}circle(e,t,n,r){let i=Array.from({length:32},(i,a)=>this.wall(e,t,Math.cos(a*Math.PI/16)*r/Math.sqrt(5)*C,n+Math.sin(a*Math.PI/16)*r,.006));this.face(i,16447726,1),this.line([this.wall(e,t,0,n,.012),this.wall(e,t,0,n+3.5,.012)]),this.line([this.wall(e,t,0,n,.012),this.wall(e,t,-2.5/32,n-1.75,.012)])}volume(e,t=1){let n=Math.max(0,...this.asset.faces.map(e=>e.contour??0))+1;for(let r of this.asset.faces.slice(e))r.contour=n,r.contourWidth=t}cylinder(e,t,n,r,i,a,o,s=1,c=20){let l=this.asset.faces.length,u=r=>Array.from({length:c},(i,a)=>[e+Math.cos(a/c*Math.PI*2)*n,t+Math.sin(a/c*Math.PI*2)*n,r]),d=u(r),f=u(r+i);for(let e=0;e<c;e++)this.face([d[e],d[(e+1)%c],f[(e+1)%c],f[e]],a,0);this.face(f,o,0),this.face([...d].reverse(),a,0),this.volume(l,s),this.line([...f,f[0]],s),i>1&&this.line([...d,d[0]],s)}barrel(e,t,n=1.2*C,r=0,i=8,a){let o=this.asset.faces.length,s=(n,i)=>Array.from({length:12},(a,o)=>[e+Math.cos(o*Math.PI*2/12)*i,t+Math.sin(o*Math.PI*2/12)*i,r+n]),c=[s(0,n*.85),s(i*.25,n),s(i*.75,n),s(i,n*.85)];for(let e=0;e<3;e++)for(let t=0;t<12;t++)this.face([c[e][t],c[e][(t+1)%12],c[e+1][(t+1)%12],c[e+1][t]],t%3==0?13349258:14269845,0);this.face([...c[0]].reverse(),11901813,0),this.face(c[3],a??15323816,0),this.volume(o,1);for(let e of[c[1],c[2]])this.line([...e,e[0]],1.2,8226685);if(this.line([...c[3],c[3][0]],1),a===void 0)for(let a of[-.35,.35])this.line([[e+a*n,t-n*.75,r+i+.04],[e+a*n,t+n*.75,r+i+.04]],.5,11111526)}ellipsoid(e,t,n,r,i,a,o,s=1,c,l=16){let u=this.asset.faces.length,d=l,f=l/2,p=(o,s)=>{let c=-Math.PI/2+o/f*Math.PI,l=s/d*Math.PI*2;return[e+Math.cos(c)*Math.cos(l)*r,t+Math.cos(c)*Math.sin(l)*i,n+Math.sin(c)*a]};for(let s=0;s<f;s++)for(let l=0;l<d;l++){let u=s===0?[p(s,l),p(s+1,l+1),p(s+1,l)]:s===f-1?[p(s,l),p(s,l+1),p(s+1,l)]:[p(s,l),p(s,l+1),p(s+1,l+1),p(s+1,l)],d=o;if(c!==void 0){let o=u.reduce((e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],[0,0,0]),s=[o[0]/u.length,o[1]/u.length,o[2]/u.length],l=(s[0]-e-s[1]+t)*32,f=(s[0]-e+s[1]-t)*16-(s[2]-n),p=Math.hypot(r,i)*32,m=Math.hypot((r+i)*8,a);((l+p*.22)/(p*.7))**2+((f+m*.24)/(m*.68))**2<1&&(d=c)}this.face(u,d,0)}s&&this.volume(u,s)}log(e,t,n,r,i,a,o,s){let c=this.asset.faces.length,l=n=>Array.from({length:16},(r,o)=>{let s=o/16*Math.PI*2,c=Math.cos(s)*a/Math.sqrt(5)*C,l=i+a+Math.sin(s)*a;return e===`u`?[n,t+c,l]:[t+c,n,l]}),u=l(n),d=l(r);for(let e=0;e<16;e++)this.face([u[e],u[(e+1)%16],d[(e+1)%16],d[e]],o,0);this.face([...u].reverse(),s,0),this.face(d,s,0),this.volume(c,1),this.line([...u,u[0]]),this.line([...d,d[0]]);let f=l(r+.002).map(([n,r,o])=>e===`u`?[n,t+(r-t)*.35,i+a+(o-i-a)*.35]:[t+(n-t)*.35,r,i+a+(o-i-a)*.35]);this.line([...f,f[0]],1,q.ink,.45)}sack(e,t,n=0,r=15920348){let i=this.asset.faces.length,a=(r,i)=>Array.from({length:8},(a,o)=>[e+Math.cos(o*Math.PI*2/8)*r,t+Math.sin(o*Math.PI*2/8)*r*.8,n+i]),o=[a(.045,0),a(.064,2),a(.05,6),a(.016,7),a(.028,8)];for(let e=0;e<4;e++)for(let t=0;t<8;t++)this.face([o[e][t],o[e][(t+1)%8],o[e+1][(t+1)%8],o[e+1][t]],t%3==0?Cs(r,12102284,.16):r,0);this.face([...o[0]].reverse(),r,0),this.face(o[4],r,0),this.volume(i,1),this.line([...o[3],o[3][0]],1,10455913),this.line([[e-.025,t+.053,n+1],[e-.015,t+.04,n+5.5]],.6,12037013)}fir(e,t,n=0,r=1,i=2){let a=24*r/(i+1);this.line([[e,t,n],[e,t,n+6*r]],1.5,7035461);for(let o=0;o<i;o++){let i=this.asset.faces.length,s=8*r*(1-o*.22)/64,c=n+4*r+o*a,l=s*32-1.5*r,u=[[e-s,t-s,c-l],[e+s,t-s,c],[e+s,t+s,c+l],[e-s,t+s,c]];for(let n=0;n<4;n++)this.face([u[n],u[(n+1)%4],[e,t,c+a*2]],n>=2?14280151:11782068,0);this.face(u,11782068,0),this.volume(i,1.5),this.line([...u,u[0]],1.5)}}},Os=32*Math.SQRT2;1/Math.cos(Math.PI/6);var J=([e,t,n])=>[e*Os,n/Math.cos(Math.PI/6),t*Os],Y=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],X=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ks=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],As=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Z=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],js=e=>Math.hypot(e[0],e[1],e[2]),Ms=(e,t)=>(e[0]-t[0])**2+(e[1]-t[1])**2+(e[2]-t[2])**2,Q=e=>{let t=js(e);return t>0?[e[0]/t,e[1]/t,e[2]/t]:[0,0,0]},Ns=e=>ks(e.reduce(Y,[0,0,0]),1/Math.max(1,e.length)),Ps=(e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]],Fs=(e,t)=>{let n=Math.cos(t),r=Math.sin(t),i=1-n,[a,o,s]=e,c=i*a,l=i*o;return[c*a+n,c*o-r*s,c*s+r*o,c*o+r*s,l*o+n,l*s-r*a,c*s-r*o,l*s+r*a,i*s*s+n]},Is=(e,t)=>{let n=As(e,t)+1,r;if(n<2**-52)n=0,r=Math.abs(e[0])>Math.abs(e[2])?[-e[1],e[0],0,n]:[0,-e[2],e[1],n];else{let i=Z(e,t);r=[i[0],i[1],i[2],n]}let i=Math.hypot(...r),[a,o,s,c]=r.map(e=>e/i);return[1-2*(o*o+s*s),2*(a*o-s*c),2*(a*s+o*c),2*(a*o+s*c),1-2*(a*a+s*s),2*(o*s-a*c),2*(a*s-o*c),2*(o*s+a*c),1-2*(a*a+o*o)]},Ls=e=>e.positions.length/3,Rs=e=>(e.index?e.index.length:Ls(e))/3,zs=(e,t)=>[e[t*3],e[t*3+1],e[t*3+2]];function Bs(e,t){let n=new Float32Array(e.length),r=t?t.length:e.length/3;for(let i=0;i<r;i+=3){let[r,a,o]=t?[t[i],t[i+1],t[i+2]]:[i,i+1,i+2],s=zs(e,r),c=zs(e,a),l=Z(X(zs(e,o),c),X(s,c));for(let e of[r,a,o])for(let t=0;t<3;t++)n[e*3+t]+=l[t]}for(let e=0;e<n.length/3;e++){let t=Q(zs(n,e));n.set(t,e*3)}return n}function Vs(e){let t=Float32Array.from(e);return{positions:t,normals:Bs(t,null),index:null,attributes:{}}}function Hs(e){let t=[];for(let n=1;n<e.length-1;n++)t.push(...e[0],...e[n],...e[n+1]);return Vs(t)}function Us(e,t,n=6){let r=[],i=[],a=[],o=t/2,s=0,c=[];for(let a=0;a<=1;a++){let l=[];for(let c=0;c<=n;c++){let u=c/n*Math.PI*2,d=Math.sin(u),f=Math.cos(u);r.push(e*d,-a*t+o,e*f),i.push(...Q([d,0,f])),l.push(s++)}c.push(l)}for(let t=0;t<n;t++){let n=c[0][t],r=c[1][t],i=c[1][t+1],o=c[0][t+1];e>0&&a.push(n,r,o),e>0&&a.push(r,i,o)}for(let t of[!0,!1]){if(e<=0)continue;let c=t?1:-1,l=s;for(let e=1;e<=n;e++)r.push(0,o*c,0),i.push(0,c,0),s++;let u=s;for(let t=0;t<=n;t++){let a=t/n*Math.PI*2;r.push(e*Math.sin(a),o*c,e*Math.cos(a)),i.push(0,c,0),s++}for(let e=0;e<n;e++){let n=l+e,r=u+e;t?a.push(r,r+1,n):a.push(r+1,r,n)}}return{positions:Float32Array.from(r),normals:Float32Array.from(i),index:Uint32Array.from(a),attributes:{}}}function Ws(e,t,n=[0,0,0]){let r=new Float32Array(e.positions.length),i=new Float32Array(e.normals.length);for(let a=0;a<r.length/3;a++){let o=zs(e.positions,a),s=zs(e.normals,a);r.set(Y(t?Ps(t,o):o,n),a*3),i.set(t?Q(Ps(t,s)):s,a*3)}return{...e,positions:r,normals:i}}function Gs(e,t,n,r=6){let i=X(t,e),a=js(i);return a<1e-4?null:Ws(Us(n/2,a,r),Is([0,1,0],Q(i)),ks(Y(e,t),.5))}var Ks=class{lengths=null;points;closed;constructor(e,t){this.points=e,this.closed=t}point(e){let t=this.points,n=t.length,r=(n-+!this.closed)*e,i=Math.floor(r),a=r-i;this.closed?i+=i>0?0:(Math.floor(Math.abs(i)/n)+1)*n:a===0&&i===n-1&&(i=n-2,a=1);let o=this.closed||i>0?t[(i-1)%n]:Y(X(t[0],t[1]),t[0]),s=t[i%n],c=t[(i+1)%n],l=this.closed||i+2<n?t[(i+2)%n]:Y(X(t[n-1],t[n-2]),t[n-1]),u=Ms(o,s)**.25,d=Ms(s,c)**.25,f=Ms(c,l)**.25;d<1e-4&&(d=1),u<1e-4&&(u=d),f<1e-4&&(f=d);let p=e=>{let t=o[e],n=s[e],r=c[e],i=l[e],p=(n-t)/u-(r-t)/(u+d)+(r-n)/d,m=(r-n)/d-(i-n)/(d+f)+(i-r)/f;p*=d,m*=d;let h=n,g=p,_=-3*n+3*r-2*p-m,v=2*n-2*r+p+m;return h+g*a+_*a*a+v*a*a*a};return[p(0),p(1),p(2)]}arcLengths(){if(this.lengths)return this.lengths;let e=[0],t=this.point(0),n=0;for(let r=1;r<=200;r++){let i=this.point(r/200);n+=Math.sqrt(Ms(i,t)),e.push(n),t=i}return this.lengths=e}uToT(e){let t=this.arcLengths(),n=t.length,r=e*t[n-1],i=0,a=n-1,o=0;for(;i<=a;){o=Math.floor(i+(a-i)/2);let e=t[o]-r;if(e<0)i=o+1;else if(e>0)a=o-1;else{a=o;break}}if(o=a,t[o]===r)return o/(n-1);let s=t[o],c=t[o+1];return(o+(r-s)/(c-s))/(n-1)}pointAt(e){return this.point(this.uToT(e))}tangentAt(e){let t=this.uToT(e),n=1e-4;return Q(X(this.point(Math.min(1,t+n)),this.point(Math.max(0,t-n))))}};function qs(e,t,n,r,i){let a=new Ks(e,t),o=[],s=[],c=[];for(let e=0;e<=n;e++)o.push(a.tangentAt(e/n));let l=o[0],u=Number.MAX_VALUE,d=[0,0,0],[f,p,m]=l.map(Math.abs);f<=u&&(u=f,d=[1,0,0]),p<=u&&(u=p,d=[0,1,0]),m<=u&&(d=[0,0,1]);let h=Q(Z(l,d));s.push(Z(l,h)),c.push(Z(l,s[0]));let g=[0,0,0];for(let e=1;e<=n;e++){let t=s[e-1];if(g=Z(o[e-1],o[e]),js(g)>2**-52){g=Q(g);let n=Math.acos(Math.min(1,Math.max(-1,As(o[e-1],o[e]))));t=Ps(Fs(g,n),t)}s.push(t),c.push(Z(o[e],t))}if(t){let e=Math.acos(Math.min(1,Math.max(-1,As(s[0],s[n]))))/n;As(o[0],Z(s[0],s[n]))>0&&(e=-e);for(let t=1;t<=n;t++)s[t]=Ps(Fs(o[t],e*t),s[t]),c[t]=Z(o[t],s[t])}let _=[],v=[],y=[],b=e=>{let t=a.pointAt(e/n),o=s[e],l=c[e];for(let e=0;e<=i;e++){let n=e/i*Math.PI*2,a=Math.sin(n),s=-Math.cos(n),c=Q([s*o[0]+a*l[0],s*o[1]+a*l[1],s*o[2]+a*l[2]]);v.push(...c),_.push(t[0]+r*c[0],t[1]+r*c[1],t[2]+r*c[2])}};for(let e=0;e<n;e++)b(e);b(t?0:n);for(let e=1;e<=n;e++)for(let t=1;t<=i;t++){let n=(i+1)*(e-1)+(t-1),r=(i+1)*e+(t-1),a=(i+1)*e+t,o=(i+1)*(e-1)+t;y.push(n,r,o,r,a,o)}return{positions:Float32Array.from(_),normals:Float32Array.from(v),index:Uint32Array.from(y),attributes:{}}}function Js(e,t,n){let r=Ls(e),i=new Float32Array(r*n.length);for(let e=0;e<r;e++)i.set(n,e*n.length);return{...e,attributes:{...e.attributes,[t]:{data:i,size:n.length}}}}function Ys(e){if(!e.length)throw Error(`Nothing to merge`);let t=e[0].index!==null;if(e.some(e=>e.index!==null!==t))throw Error(`Cannot merge indexed and unindexed meshes`);let n=Object.keys(e[0].attributes);for(let t of e)if(Object.keys(t.attributes).length!==n.length||n.some(e=>!(e in t.attributes)))throw Error(`Cannot merge meshes with different attributes`);let r=e=>{let t=new Float32Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t},i=null;if(t){i=new Uint32Array(e.reduce((e,t)=>e+t.index.length,0));let t=0,n=0;for(let r of e){for(let e=0;e<r.index.length;e++)i[t+e]=r.index[e]+n;t+=r.index.length,n+=Ls(r)}}return{positions:r(e.map(e=>e.positions)),normals:r(e.map(e=>e.normals)),index:i,attributes:Object.fromEntries(n.map(t=>[t,{data:r(e.map(e=>e.attributes[t].data)),size:e[0].attributes[t].size}]))}}function Xs(e){if(!e.index)return e;let t=e.index,n=(e,n)=>{let r=new Float32Array(t.length*n);for(let i=0;i<t.length;i++)for(let a=0;a<n;a++)r[i*n+a]=e[t[i]*n+a];return r};return{positions:n(e.positions,3),normals:n(e.normals,3),index:null,attributes:Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>[e,{data:n(t.data,t.size),size:t.size}]))}}function Zs(e,t=1e-4){t=Math.max(t,2**-52);let n=10**Math.log10(1/t),r=t*.5*n,i=[[e.positions,3],[e.normals,3],...Object.values(e.attributes).map(e=>[e.data,e.size])],a=e.index?e.index.length:Ls(e),o=new Map,s=[],c=i.map(([,e])=>[]);for(let t=0;t<a;t++){let a=e.index?e.index[t]:t,l=``;for(let[e,t]of i)for(let i=0;i<t;i++)l+=`${Math.trunc(e[a*t+i]*n+r)},`;let u=o.get(l);u===void 0&&(u=o.size,o.set(l,u),i.forEach(([e,t],n)=>{for(let r=0;r<t;r++)c[n].push(e[a*t+r])})),s.push(u)}let l=Object.keys(e.attributes);return{positions:Float32Array.from(c[0]),normals:Float32Array.from(c[1]),index:Uint32Array.from(s),attributes:Object.fromEntries(l.map((t,n)=>[t,{data:Float32Array.from(c[n+2]),size:e.attributes[t].size}]))}}function Qs(e){let t=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0,s=e.positions;for(let e=0;e<s.length;e+=3)t=Math.min(t,s[e]),n=Math.min(n,s[e+1]),r=Math.min(r,s[e+2]),i=Math.max(i,s[e]),a=Math.max(a,s[e+1]),o=Math.max(o,s[e+2]);return[[t,n,r],[i,a,o]]}var $s=e=>e.map(e=>e.toFixed(4)).join(`,`);function ec(e){let t=new Map;for(let n of e.faces)if(n.contour){let e=t.get(n.contour)??[];e.push(...n.points.map(J)),t.set(n.contour,e)}return new Map([...t].map(([e,t])=>[e,Ns(t)]))}function tc(e,t){let n=e.points.map(J);return As(Z(X(n[1],n[0]),X(n[2],n[0])),X(Ns(n),t.get(e.contour)))<0&&n.reverse(),n}function nc(e,t){let n=ec(e),r=new Map,i=(e,t)=>`${t}|${$s(e)}`;for(let e of t){let t=tc(e,n),a=Q(Z(X(t[1],t[0]),X(t[2],t[0])));for(let n of t)r.set(i(n,e.contour),Y(r.get(i(n,e.contour))??[0,0,0],a))}let a=[];for(let e of t){let t=tc(e,n).map(t=>Y(t,ks(Q(r.get(i(t,e.contour))),(e.contourWidth??1)*.5)));for(let e=1;e<t.length-1;e++)for(let n of[t[0],t[e+1],t[e]])a.push(...n)}return Vs(a)}var rc=e=>`${e.width}/${e.color}/${e.opacity}`;function ic(e,t={}){let n=[];if(t.batchFaces){let t=new Map;for(let n of e.faces){let e=`${n.color}/${n.opacity??1}`,r=t.get(e)??{color:n.color,opacity:n.opacity??1,meshes:[]};r.meshes.push(Hs(n.points.map(J))),t.set(e,r)}for(let{color:e,opacity:r,meshes:i}of t.values())n.push({role:`fill`,color:e,opacity:r,mesh:Ys(i),width:0})}else for(let t of e.faces)n.push({role:`fill`,color:t.color,opacity:t.opacity??1,mesh:Hs(t.points.map(J)),width:0});let r=new Map,i=new Map;for(let n of e.strokes){let e=rc(n),a=()=>r.get(e)??{meshes:[],color:n.color,opacity:n.opacity};if(t.meshInk&&n.width>0&&n.points.length<=8){let t=a();for(let e=1;e<n.points.length;e++){let r=Gs(J(n.points[e-1]),J(n.points[e]),n.width);r&&t.meshes.push(r)}t.meshes.length&&r.set(e,t);continue}let o=n.points[0],s=n.points.at(-1);if(n.width>0&&n.points.length>8){let t=o.every((e,t)=>Math.abs(e-s[t])<1e-6),i=a();i.meshes.push(qs((t?n.points.slice(0,-1):n.points).map(J),t,(n.points.length-1)*2,n.width/2,6)),r.set(e,i);continue}let c=i.get(e)??{positions:[],width:n.width,color:n.color,opacity:n.opacity};for(let e=1;e<n.points.length;e++)c.positions.push(...J(n.points[e-1]),...J(n.points[e]));i.set(e,c)}for(let e of i.values())n.push({role:`line`,color:e.color,opacity:e.opacity,width:e.width,mesh:{positions:Float32Array.from(e.positions),normals:new Float32Array(e.positions.length),index:null,attributes:{}}});for(let{meshes:e,color:t,opacity:i}of r.values())n.push({role:`ink`,color:t,opacity:i,mesh:Ys(e),width:0});let a=new Map;for(let t of e.faces)t.contour&&a.set(t.contour,(a.get(t.contour)??0)+1);let o=new Set([...a].filter(([,e])=>t.hullContours||e>6).map(([e])=>e)),s=e.faces.filter(e=>e.contour&&o.has(e.contour)&&(e.contourWidth??1)>0);if(s.length&&n.push({role:`hull`,color:q.ink,opacity:1,mesh:nc(e,s),width:0}),t.contours===!1)return n;let c=new Map,l=ec(e);for(let t of e.faces.filter(e=>e.contour&&!o.has(e.contour))){let e=tc(t,l),n=Q(Z(X(e[1],e[0]),X(e[2],e[0])));for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=`${t.contour}|${[$s(i),$s(a)].sort().join(`|`)}`,s=c.get(o)??{a:i,b:a,normals:[],width:t.contourWidth??1};s.normals.push(n),c.set(o,s)}}if(!t.contourRods){let e=new Map;for(let{a:t,b:n,normals:r,width:i}of c.values()){if(i<=0)continue;let a=r[0],o=r[1]??ks(a,-1),s=e.get(i)??{positions:[],a:[],b:[]};s.positions.push(...t,...n),s.a.push(...a,...a),s.b.push(...o,...o),e.set(i,s)}for(let[t,{positions:r,a:i,b:a}]of e)n.push({role:`edge`,color:q.ink,opacity:1,width:t,mesh:{positions:Float32Array.from(r),normals:new Float32Array(r.length),index:null,attributes:{aInkNormalA:{data:Float32Array.from(i),size:3},aInkNormalB:{data:Float32Array.from(a),size:3}}}});return n}let u=new Map;for(let{a:e,b:t,normals:n,width:r}of c.values()){if(r<=0)continue;let i=Gs(e,t,r);if(!i)continue;let a=n[0],o=n[1]??ks(a,-1),s=u.get(r)??[];s.push(Js(Js(i,`aInkNormalA`,a),`aInkNormalB`,o)),u.set(r,s)}for(let e of u.values())n.push({role:`contour`,color:q.ink,opacity:1,mesh:Ys(e),width:0});return n}function ac(e){let t=new Map,n=(e,n,r)=>{let i=t.get(e)??{material:n,meshes:[]};i.meshes.push(Xs(r)),t.set(e,i)};for(let t of e.faces)n(`fill/${t.color}/${t.opacity??1}`,{color:t.color,opacity:t.opacity??1,doubleSided:!0},Hs(t.points.map(J)));let r=e.faces.filter(e=>e.contour);r.length&&n(`hull`,{color:q.ink,opacity:1,doubleSided:!1},nc(e,r));for(let t of e.strokes)for(let e=1;e<t.points.length;e++){let r=Gs(J(t.points[e-1]),J(t.points[e]),t.width);r&&n(`ink/${t.color}/${t.opacity}`,{color:t.color,opacity:t.opacity,doubleSided:!1},r)}return[...t.values()].map(({material:e,meshes:t})=>({material:e,mesh:Zs(Ys(t))}))}async function oc(){if(new URLSearchParams(location.search).get(`renderer`)===`webgl`)return`webgl`;let e=await navigator.gpu?.requestAdapter().catch(()=>null);return e?.features.has(`indirect-first-instance`)&&await sc(e)?`webgpu`:`webgl`}async function sc(e){let t=null;try{t=await e.requestDevice();let n=!1;t.lost.then(()=>{n=!0});let r=document.createElement(`canvas`).getContext(`webgpu`);if(!r)return!1;r.configure({device:t,format:navigator.gpu.getPreferredCanvasFormat(),alphaMode:`premultiplied`});let i=t.createCommandEncoder();return i.beginRenderPass({colorAttachments:[{view:r.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]}).end(),t.queue.submit([i.finish()]),await Promise.race([t.queue.onSubmittedWorkDone(),new Promise(e=>setTimeout(e,1e3))]),!n}catch{return!1}finally{t?.destroy()}}var cc={1:`float32`,2:`float32x2`,3:`float32x3`,4:`float32x4`},lc=(e,t)=>({buffer:new y({data:e,usage:p.VERTEX|p.COPY_DST}),format:cc[t],stride:t*4,offset:0}),uc=e=>e<65536?Uint16Array.from({length:e},(e,t)=>t):Uint32Array.from({length:e},(e,t)=>t);function dc(e,t){let n={aPosition:lc(e.positions,3),aNormal:lc(e.normals,3)};for(let[t,r]of Object.entries(e.attributes))n[t]=lc(r.data,r.size);let[r,i]=t??Qs(e);return new L({attributes:n,indices:e.index?e.positions.length/3<65536?Uint16Array.from(e.index):e.index:uc(e.positions.length/3),bounds3D:new j(new F(...r),new F(...i))})}function fc(e,t={}){let n=e.length/6,r=new Float32Array(n*12),i=new Float32Array(n*12),a=new Float32Array(n*12),o=new Float32Array(n*8),s=[],c=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{data:new Float32Array(n*4*t.size),size:t.size,source:t.data}]));for(let t=0;t<n;t++){for(let e of Object.values(c))for(let n=0;n<4;n++)e.data.set(e.source.subarray((t*2+ +(n>=2))*e.size,(t*2+ +(n>=2)+1)*e.size),(t*4+n)*e.size);let n=e.subarray(t*6,t*6+3),l=e.subarray(t*6+3,t*6+6);for(let e=0;e<4;e++){let s=t*4+e,c=e>=2;r.set(c?l:n,s*3),i.set(n,s*3),a.set(l,s*3),o.set([+!!c,e%2==0?-1:1],s*2)}let u=t*4;s.push(u,u+2,u+1,u+1,u+2,u+3)}return dc({positions:r,normals:new Float32Array(r.length),index:Uint32Array.from(s),attributes:{aLineStart:{data:i,size:3},aLineEnd:{data:a,size:3},aLineCorner:{data:o,size:2},...Object.fromEntries(Object.entries(c).map(([e,t])=>[e,{data:t.data,size:t.size}]))}})}var pc=e=>e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4,mc=e=>e<=.0031308?e*12.92:1.055*e**.41666-.055,hc=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255];function gc(e,t,n,r){let i=hc(e),a=hc(t);for(let e=0;e<3;e++)n[r+e]=t===16777215?i[e]:mc(pc(i[e])*pc(a[e]))}var _c={name:`inkline-common`,gpu:{header:`
fn inkToLinear(c: vec3<f32>) -> vec3<f32> { return select(pow(c*0.9478672986+vec3<f32>(0.0521327014),vec3<f32>(2.4)), c*0.0773993808, c<vec3<f32>(0.04045)); }
fn inkToDisplay(c: vec3<f32>) -> vec3<f32> { return select(pow(c,vec3<f32>(0.41666))*1.055-vec3<f32>(0.055), c*12.92, c<=vec3<f32>(0.0031308)); }
fn inkRGB(c: vec3<f32>) -> vec3<f32> { return pow(c,vec3<f32>(2.2)); }
fn inkHash(p: vec2<f32>) -> f32 { return fract(sin(dot(p,vec2<f32>(127.1,311.7)))*43758.5453); }
fn inkNoise(p: vec2<f32>) -> f32 { let i=floor(p); var f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(inkHash(i),inkHash(i+vec2<f32>(1.0,0.0)),f.x),mix(inkHash(i+vec2<f32>(0.0,1.0)),inkHash(i+vec2<f32>(1.0,1.0)),f.x),f.y); }
`},gl:{header:`
vec3 inkToLinear(vec3 c){ return mix(pow(c*0.9478672986+vec3(0.0521327014),vec3(2.4)), c*0.0773993808, vec3(lessThan(c,vec3(0.04045)))); }
vec3 inkToDisplay(vec3 c){ return mix(pow(c,vec3(0.41666))*1.055-vec3(0.055), c*12.92, vec3(lessThanEqual(c,vec3(0.0031308)))); }
vec3 inkRGB(vec3 c){ return pow(c,vec3(2.2)); }
float inkHash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float inkNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(inkHash(i),inkHash(i+vec2(1,0)),f.x),mix(inkHash(i+vec2(0,1)),inkHash(i+vec2(1,1)),f.x),f.y); }
`}},vc={name:`inkline-face-bias`,bindings:{material:{facePixels:`vec2<f32>`}},gpu:{vertex:{afterTransform:`{
        let faceN = (camera.uViewMatrix * vec4<f32>(worldNormal, 0.0)).xyz;
        let faceP = camera.uProjectionMatrix;
        let faceAcross = abs(faceN.x) / abs(faceP[0][0] * material.facePixels.x);
        let faceUp = abs(faceN.y) / abs(faceP[1][1] * material.facePixels.y);
        let faceSlope = abs(faceP[2][2]) * 2.0 * max(faceAcross, faceUp) / max(abs(faceN.z), 1e-6);
        clipPosition.z = min(clipPosition.z + (6.0 * faceSlope + 2.0 / 16777216.0) * clipPosition.w, clipPosition.w);
      }`}},gl:{fragment:{end:`{ float faceSlope = max(abs(dFdx(gl_FragCoord.z)), abs(dFdy(gl_FragCoord.z))); gl_FragDepth = gl_FragCoord.z + 6.0 * faceSlope + 2.0 / 16777216.0; }`}}},yc={name:`inkline-plain`,bindings:{material:{color:`vec4<f32>`}},gpu:{fragment:{material:`{ albedo = material.color.rgb; alpha = material.color.a; }`}},gl:{fragment:{material:`{ albedo = material.color.rgb; alpha = material.color.a; }`}}},bc={name:`inkline-silhouette`,attributes:{aInkNormalA:`float32x3`,aInkNormalB:`float32x3`},interStage:{vInkEdge:`f32`},gpu:{vertex:{beforeTransform:`{
        let toCamera = vec3<f32>(camera.uViewMatrix[0][2], camera.uViewMatrix[1][2], camera.uViewMatrix[2][2]);
        let turn = mat3x3<f32>(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);
        output.vInkEdge = step(0.0, -dot(turn * input.aInkNormalA, toCamera) * dot(turn * input.aInkNormalB, toCamera));
      }`},fragment:{material:`{ if (input.vInkEdge < 0.5) { discard; } }`}},gl:{vertex:{beforeTransform:`{
        vec3 toCamera = vec3(uViewMatrix[0][2], uViewMatrix[1][2], uViewMatrix[2][2]);
        mat3 turn = mat3(modelMatrix);
        vInkEdge = step(0.0, -dot(turn * aInkNormalA, toCamera) * dot(turn * aInkNormalB, toCamera));
      }`},fragment:{material:`{ if (vInkEdge < 0.5) discard; }`}}},xc={name:`inkline-line`,attributes:{aLineStart:`float32x3`,aLineEnd:`float32x3`,aLineCorner:`float32x2`},interStage:{vLineAlong:`f32`,vLineAcross:`f32`,vLineLength:`f32`},bindings:{material:{lineWidth:`f32`,lineAlpha:`f32`}},gpu:{vertex:{afterTransform:`{
        let lineView = camera.uViewMatrix * modelMatrix;
        let lineA = (lineView * vec4<f32>(input.aLineStart, 1.0)).xyz;
        let lineB = (lineView * vec4<f32>(input.aLineEnd, 1.0)).xyz;
        let lineD = lineB.xy - lineA.xy;
        let lineL = length(lineD);
        var lineDir = vec2<f32>(1.0, 0.0);
        if (lineL > 1e-6) { lineDir = lineD / lineL; }
        let linePerp = vec2<f32>(-lineDir.y, lineDir.x);
        // One world unit beyond the stroke on every side, for its soft edge at any zoom.
        let lineReach = material.lineWidth * 0.5 + 1.0;
        let lineFar = input.aLineCorner.x > 0.5;
        let lineExt = select(-lineReach, lineReach, lineFar);
        let lineP = select(lineA, lineB, lineFar) + vec3<f32>(lineDir * lineExt + linePerp * input.aLineCorner.y * lineReach, 0.0);
        output.vLineAlong = select(0.0, lineL, lineFar) + lineExt;
        output.vLineAcross = input.aLineCorner.y * lineReach;
        output.vLineLength = lineL;
        clipPosition = camera.uProjectionMatrix * vec4<f32>(lineP, 1.0);
      }`},fragment:{material:`{
        var lineD = abs(input.vLineAcross);
        if (input.vLineAlong < 0.0) { lineD = length(vec2<f32>(input.vLineAlong, input.vLineAcross)); }
        else if (input.vLineAlong > input.vLineLength) { lineD = length(vec2<f32>(input.vLineAlong - input.vLineLength, input.vLineAcross)); }
        let lineNorm = lineD / max(material.lineWidth, 1e-4);
        let lineSoft = 0.5 * fwidth(lineNorm);
        alpha = (1.0 - smoothstep(0.5 - lineSoft, 0.5 + lineSoft, lineNorm)) * material.lineAlpha;
        if (alpha < 0.004) { discard; }
      }`}},gl:{vertex:{afterTransform:`{
        vec3 lineA = (uViewMatrix * modelMatrix * vec4(aLineStart, 1.0)).xyz;
        vec3 lineB = (uViewMatrix * modelMatrix * vec4(aLineEnd, 1.0)).xyz;
        vec2 lineD = lineB.xy - lineA.xy;
        float lineL = length(lineD);
        vec2 lineDir = lineL > 1e-6 ? lineD / lineL : vec2(1.0, 0.0);
        vec2 linePerp = vec2(-lineDir.y, lineDir.x);
        float lineHalf = material.lineWidth * 0.5;
        // One world unit beyond the stroke on every side, for its soft edge at any zoom.
        float lineReach = lineHalf + 1.0;
        bool lineFar = aLineCorner.x > 0.5;
        float lineExt = lineFar ? lineReach : -lineReach;
        vec3 lineP = (lineFar ? lineB : lineA) + vec3(lineDir * lineExt + linePerp * aLineCorner.y * lineReach, 0.0);
        vLineAlong = (lineFar ? lineL : 0.0) + lineExt;
        vLineAcross = aLineCorner.y * lineReach;
        vLineLength = lineL;
        gl_Position = uProjectionMatrix * vec4(lineP, 1.0);
      }`},fragment:{material:`{
        float lineD = vLineAlong < 0.0 ? length(vec2(vLineAlong, vLineAcross)) : vLineAlong > vLineLength ? length(vec2(vLineAlong - vLineLength, vLineAcross)) : abs(vLineAcross);
        float lineNorm = lineD / max(material.lineWidth, 1e-4);
        float lineSoft = 0.5 * fwidth(lineNorm);
        alpha = (1.0 - smoothstep(0.5 - lineSoft, 0.5 + lineSoft, lineNorm)) * material.lineAlpha;
        if (alpha < 0.004) discard;
      }`}}},Sc=`
if(surfBounds.w>0.5){
  vec3 dc=inkToLinear(albedo);
  vec3 p=vSurfacePosition; vec3 n=normalize(vSurfaceNormal);
  float H=surfBounds.y, halfWidth=surfBounds.x;
  float wear=surfState.x,care=surfState.y,snow=surfState.z,burn=surfState.w;
  float fireRisk=surfHazards.x,health=surfHazards.y,order=surfHazards.z,sick=surfHazards.w;
  float roof=step(H-0.15,p.y)*smoothstep(0.12,0.45,abs(n.y));
  float wall=(1.0-roof)*step(0.1,p.y)*step(p.y,H+0.1)*(1.0-surfGlass);
  vec2 uv=abs(n.x)>abs(n.z)?p.zy:p.xy;
  float g=inkNoise(uv*0.32+surfBounds.z);
  float lower=1.0-smoothstep(0.0,H*0.7,p.y);
  float dirt=wear*wall*(0.16+0.45*lower+0.20*g);
  dc=mix(dc,inkRGB(vec3(0.60,0.62,0.52)),dirt);
  float plaster=wear*wall*smoothstep(0.58,0.76,g)*(0.4+0.6*lower);
  vec2 brick=vec2((uv.x+mod(floor(uv.y/1.8),2.0)*1.8)/3.6,uv.y/1.8);
  float mortar=max(1.0-smoothstep(0.025,0.08,fract(brick.y)),1.0-smoothstep(0.025,0.06,fract(brick.x)));
  dc=mix(dc,inkRGB(mix(vec3(0.68,0.53,0.40),vec3(0.84,0.79,0.68),mortar)),plaster*0.9);
  float crack=abs(uv.x-halfWidth*0.36-sin(uv.y*0.64)*0.48-sin(uv.y*1.5)*0.16);
  float crackMask=(1.0-smoothstep(0.045,0.10,crack))*smoothstep(H*0.25,H*0.4,p.y)*step(p.y,H*0.92);
  dc=mix(dc,inkRGB(vec3(0.39,0.43,0.36)),crackMask*wear*wall*0.85);
  float moss=roof*wear*smoothstep(0.3,0.8,inkNoise(p.xz*0.30))*0.45;
  dc=mix(dc,inkRGB(vec3(0.47,0.54,0.37)),moss);
  dc=mix(dc,inkRGB(vec3(0.97,0.96,0.90)),care*wall*0.12);
  float damp=(health*0.45+sick*0.65)*wall*lower*smoothstep(0.35,0.75,g);
  dc=mix(dc,inkRGB(vec3(0.48,0.59,0.43)),damp);
  if(surfGlass>0.5){
    float fissure=abs(fract((uv.x+uv.y*0.38+sin(uv.y*2.0)*0.18)/3.2)-0.5);
    float broken=(1.0-smoothstep(0.025,0.065,fissure))*order;
    dc=mix(dc,inkRGB(vec3(0.25,0.31,0.29)),broken*0.95);
    dc=mix(dc,inkRGB(vec3(0.58,0.69,0.45)),sick*0.35);
    float warm=care*0.6+burn*(0.75+0.15*sin(surfTime*9.0+p.x*2.0));
    dc=mix(dc,inkRGB(vec3(1.0,0.76,0.36)),warm);
  }
  float soot=(roof+wall*0.5)*burn*(0.35+inkNoise(p.xz*0.27)*0.50);
  dc=mix(dc,inkRGB(vec3(0.28,0.31,0.27)),soot);
  float heat=roof*burn*pow(inkNoise(p.xz*0.45+vec2(0.0,-surfTime*1.3)),5.0);
  dc=mix(dc,inkRGB(vec3(0.99,0.49,0.19)),heat*0.75);
  dc=mix(dc,inkRGB(vec3(0.80,0.63,0.43)),roof*fireRisk*0.15*(0.7+0.3*sin(surfTime*3.0)));
  float frost=roof*snow*smoothstep(-0.05,0.22,inkNoise(p.xz*0.65)+smoothstep(H,H+2.0,p.y)*0.15);
  dc=mix(dc,inkRGB(vec3(0.97,0.98,0.96)),frost);
  albedo=inkToDisplay(dc);
}
`,Cc=`
if(surfBounds.w>0.5){
  var dc=inkToLinear(albedo);
  let p=input.vSurfacePosition; let n=normalize(input.vSurfaceNormal);
  let H=surfBounds.y; let halfWidth=surfBounds.x;
  let wear=surfState.x; let care=surfState.y; let snow=surfState.z; let burn=surfState.w;
  let fireRisk=surfHazards.x; let health=surfHazards.y; let order=surfHazards.z; let sick=surfHazards.w;
  let roof=step(H-0.15,p.y)*smoothstep(0.12,0.45,abs(n.y));
  let wall=(1.0-roof)*step(0.1,p.y)*step(p.y,H+0.1)*(1.0-surfGlass);
  let uv=select(p.xy,p.zy,abs(n.x)>abs(n.z));
  let g=inkNoise(uv*0.32+surfBounds.z);
  let lower=1.0-smoothstep(0.0,H*0.7,p.y);
  let dirt=wear*wall*(0.16+0.45*lower+0.20*g);
  dc=mix(dc,inkRGB(vec3<f32>(0.60,0.62,0.52)),dirt);
  let plaster=wear*wall*smoothstep(0.58,0.76,g)*(0.4+0.6*lower);
  let course=floor(uv.y/1.8);
  let brick=vec2<f32>((uv.x+(course-2.0*floor(course*0.5))*1.8)/3.6,uv.y/1.8);
  let mortar=max(1.0-smoothstep(0.025,0.08,fract(brick.y)),1.0-smoothstep(0.025,0.06,fract(brick.x)));
  dc=mix(dc,inkRGB(mix(vec3<f32>(0.68,0.53,0.40),vec3<f32>(0.84,0.79,0.68),mortar)),plaster*0.9);
  let crack=abs(uv.x-halfWidth*0.36-sin(uv.y*0.64)*0.48-sin(uv.y*1.5)*0.16);
  let crackMask=(1.0-smoothstep(0.045,0.10,crack))*smoothstep(H*0.25,H*0.4,p.y)*step(p.y,H*0.92);
  dc=mix(dc,inkRGB(vec3<f32>(0.39,0.43,0.36)),crackMask*wear*wall*0.85);
  let moss=roof*wear*smoothstep(0.3,0.8,inkNoise(p.xz*0.30))*0.45;
  dc=mix(dc,inkRGB(vec3<f32>(0.47,0.54,0.37)),moss);
  dc=mix(dc,inkRGB(vec3<f32>(0.97,0.96,0.90)),care*wall*0.12);
  let damp=(health*0.45+sick*0.65)*wall*lower*smoothstep(0.35,0.75,g);
  dc=mix(dc,inkRGB(vec3<f32>(0.48,0.59,0.43)),damp);
  if(surfGlass>0.5){
    let fissure=abs(fract((uv.x+uv.y*0.38+sin(uv.y*2.0)*0.18)/3.2)-0.5);
    let broken=(1.0-smoothstep(0.025,0.065,fissure))*order;
    dc=mix(dc,inkRGB(vec3<f32>(0.25,0.31,0.29)),broken*0.95);
    dc=mix(dc,inkRGB(vec3<f32>(0.58,0.69,0.45)),sick*0.35);
    let warm=care*0.6+burn*(0.75+0.15*sin(surfTime*9.0+p.x*2.0));
    dc=mix(dc,inkRGB(vec3<f32>(1.0,0.76,0.36)),warm);
  }
  let soot=(roof+wall*0.5)*burn*(0.35+inkNoise(p.xz*0.27)*0.50);
  dc=mix(dc,inkRGB(vec3<f32>(0.28,0.31,0.27)),soot);
  let heat=roof*burn*pow(inkNoise(p.xz*0.45+vec2<f32>(0.0,-surfTime*1.3)),5.0);
  dc=mix(dc,inkRGB(vec3<f32>(0.99,0.49,0.19)),heat*0.75);
  dc=mix(dc,inkRGB(vec3<f32>(0.80,0.63,0.43)),roof*fireRisk*0.15*(0.7+0.3*sin(surfTime*3.0)));
  let frost=roof*snow*smoothstep(-0.05,0.22,inkNoise(p.xz*0.65)+smoothstep(H,H+2.0,p.y)*0.15);
  dc=mix(dc,inkRGB(vec3<f32>(0.97,0.98,0.96)),frost);
  albedo=inkToDisplay(dc);
}
`;function wc(e){let t=`vec4 surfState=material.surfaceState; vec4 surfHazards=material.surfaceHazards; vec4 surfBounds=material.surfaceBounds; float surfTime=${e===`clock`?`uTime`:`material.surfaceTime`};`,n=`let surfState=material.surfaceState; let surfHazards=material.surfaceHazards; let surfBounds=material.surfaceBounds; let surfTime=${e===`clock`?`global.uTime`:`material.surfaceTime`};`;return{name:`inkline-surface-${e}`,requires:[_c],interStage:{vSurfacePosition:`vec3<f32>`,vSurfaceNormal:`vec3<f32>`},bindings:{material:{surfaceGlass:`f32`,surfaceState:`vec4<f32>`,surfaceHazards:`vec4<f32>`,surfaceBounds:`vec4<f32>`,...e===`material`?{surfaceTime:`f32`}:{}}},gpu:{vertex:{beforeTransform:`{ output.vSurfacePosition = position.xyz; output.vSurfaceNormal = normal; }`},fragment:{material:`{ ${n} let surfGlass=material.surfaceGlass; ${Cc} }`}},gl:{vertex:{beforeTransform:`{ vSurfacePosition = position.xyz; vSurfaceNormal = normal; }`},fragment:{material:`{ ${t} float surfGlass=material.surfaceGlass; ${Sc} }`}}}}var Tc=wc(`material`),Ec=wc(`clock`),Dc=[14411498,15981734,13227758,14015204,14412263],Oc={fill:[vc],hull:[],ink:[],contour:[bc],line:[xc],edge:[xc,bc]},kc=e=>e===`line`||e===`edge`,Ac=e=>e===`fill`||kc(e),jc=new Set,Mc=[1,1];function Nc(e){e.data.facePixels=Mc,jc.add(e)}function Pc(e,t,n){let r=n?.source.resolution??e.resolution,i=t.width*t.camera.viewport.width*r,a=t.height*t.camera.viewport.height*r;if(i!==Mc[0]||a!==Mc[1]){Mc=[i,a];for(let e of jc)e.data.facePixels=Mc}}function Fc(e,t,n={}){Pc(e,t,n.target),e.render({container:t,...n})}function Ic(e){jc.delete(e),e.destroy()}function Lc(e,t){let n=new Mn({baseColor:e.color,alpha:e.opacity,alphaMode:e.opacity<1||kc(e.role)?`blend`:`opaque`,doubleSided:Ac(e.role),extraBits:[...t&&e.role===`fill`?[Tc]:[],...Oc[e.role]]});return kc(e.role)&&(n.data.lineWidth=e.width,n.data.lineAlpha=e.opacity),t&&e.role===`fill`&&(n.data.surfaceGlass=Number(Dc.includes(e.color)),n.data.surfaceTime=0),e.role===`fill`&&Nc(n),n}function Rc(e,t,n,r){e.data.surfaceState=[t.wear,t.care,t.snow,t.burning],e.data.surfaceHazards=[t.fireRisk,t.health,t.order,t.sick],e.data.surfaceBounds=[...n],e.data.surfaceTime=r}function zc(e,t){let n=new Mn({alphaMode:t?`blend`:`opaque`,doubleSided:Ac(e.role),extraBits:[yc,...e.role===`fill`?[Ec]:[],...Oc[e.role]]});return e.role===`fill`&&(n.data.surfaceGlass=Number(Dc.includes(e.color)),Nc(n)),n}var Bc=(e,t,n,r)=>({positions:Float32Array.from(e),normals:Float32Array.from(t),index:Uint32Array.from(r),attributes:{aUV:{data:Float32Array.from(n),size:2}}});function Vc(e=1,t=1){let n=e/2,r=t/2;return Bc([-n,r,0,n,r,0,-n,-r,0,n,-r,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,0,0,1,0],[0,2,1,2,3,1])}function Hc(e,t,n){let r=[],i=[],a=[],o=[],s=[],c=0;for(let o=0;o<=n;o++){let l=[],u=o/n,d=o===0?.5/t:o===n?-.5/t:0;for(let n=0;n<=t;n++){let o=n/t,s=-e*Math.cos(o*Math.PI*2)*Math.sin(u*Math.PI),f=e*Math.cos(u*Math.PI),p=e*Math.sin(o*Math.PI*2)*Math.sin(u*Math.PI);r.push(s,f,p);let m=Math.hypot(s,f,p)||1;i.push(s/m,f/m,p/m),a.push(o+d,1-u),l.push(c++)}s.push(l)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=s[e][r+1],i=s[e][r],a=s[e+1][r],c=s[e+1][r+1];e!==0&&o.push(t,i,c),e!==n-1&&o.push(i,a,c)}return Bc(r,i,a,o)}function Uc(e,t){let n=[0,0,0],r=[0,1,0],i=[.5,.5],a=[];for(let a=0;a<=t;a++){let o=a/t*Math.PI*2,s=e*Math.cos(o),c=e*Math.sin(o);n.push(s,0,-c),r.push(0,1,0),i.push((s/e+1)/2,(c/e+1)/2)}for(let e=1;e<=t;e++)a.push(e,e+1,0);return Bc(n,r,i,a)}function Wc(e){let t=e=>{let t=new Float32Array(e.length);for(let n=0;n<e.length;n+=3)t.set([e[n],e[n+2],-e[n+1]],n);return t};return{...e,positions:t(e.positions),normals:t(e.normals)}}function Gc(e,t,n){let r=e.positions.length/3,i=e.index??Uint32Array.from({length:r},(e,t)=>t),a=new Float32Array(e.positions.length*t),o=new Float32Array(e.normals.length*t),s=new Uint32Array(i.length*t),c={};for(let[n,r]of Object.entries(e.attributes))c[n]={data:new Float32Array(r.data.length*t),size:r.size};for(let[e,i]of Object.entries(n))c[e]={data:new Float32Array(r*t*i(0).length),size:i(0).length};for(let l=0;l<t;l++){a.set(e.positions,l*e.positions.length),o.set(e.normals,l*e.normals.length);for(let e=0;e<i.length;e++)s[l*i.length+e]=i[e]+l*r;for(let[t,n]of Object.entries(e.attributes))c[t].data.set(n.data,l*n.data.length);for(let[e,t]of Object.entries(n)){let n=t(l),i=c[e];for(let e=0;e<r;e++)i.data.set(n,(l*r+e)*n.length)}}return{positions:a,normals:o,index:s,attributes:c}}var $={door:20,floor:22,publicFloor:25,seat:4.5,worktop:8},Kc=e=>24+(e-1)*$.floor,qc={townhall:52,granary:48,chapel:40,hospital:$.publicFloor*2,mill:52,healer:$.publicFloor,watchhouse:26,market:26,smokehouse:25,lumberjack:24,forester:24,farm:25,sheep:25,builder:24,firewatch:24,quarry:25,mine:32,smithy:27,sawmill:30},Jc={townhall:18,chapel:10,healer:9,watchhouse:9,market:10};function Yc(e){return{height:qc[e]??28,half:Jc[e]}}function Xc(e,t=e===1?.03:.28,n=e===1?`cottage`:e===2?`citizen`:`townhouse`,r={}){let i=r.fit??1,a=new Ds(n,e===1?`Settler cottage`:e===2?`Citizen home`:`Townhouse`,e===3?`A modest three-storey townhouse with regular windows, a simple timber door and the town's familiar gabled roof.`:`Original roof palette, footprint, chimney, windows and awnings. Rear walls completed for rotation.`),o=w(t),s=(S.half+ +(e>=2))*C,c=Kc(e);a.asset.category=`homes`,a.asset.reference={type:`house`,tier:e,variant:t},a.asset.footprint=1,r.plate!==!1&&a.plate(1),a.box(0,0,s,s,0,c);for(let t of Es){let n=r.doors?!!r.doors[t]:t===`right`;for(let n=1;n<e;n++)a.line([a.wall(t,s,-s,n*$.floor+1),a.wall(t,s,s,n*$.floor+1)],1,q.ink,.7);if(n&&i>.15){let e=(e,n,r=.015)=>a.wall(t,s,e,n,r);a.face([e(-1.45*C,0),e(1.45*C,0),e(1.45*C,$.door*i),e(-1.45*C,$.door*i)],11901815,.8);for(let t of[-.5,.5])a.line([e(t*C,0,.02),e(t*C,$.door*i,.02)],.4,9071173);a.line([e(.9*C,8*i,.025),e(.9*C,10*i,.025)],.7),a.face([e(-2*C,21*i),e(2*C,21*i),e(2*C,20.5*i,.8*C),e(-2*C,20.5*i,.8*C)],o.roof.shade,.7)}for(let r of i>.4?Array.from({length:e},(e,t)=>t*$.floor):[])if(e>=2)for(let e of[-3*C,3*C])n&&r===0||a.window(t,s,e,r+9,7);else n||a.window(t,s,0,9,7)}return i>0&&a.gable(s,c,(e>=2?10:8)*i,o.ridge,o.roof.face,o.roof.shade,i>.8&&(o.chimney||e>=2)),a.asset}var Zc=(e={})=>{let t=(e=0)=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0;return{wear:t(e.wear),care:t(e.care),snow:t(e.snow),burning:t(e.burning),fireRisk:t(e.fireRisk),health:t(e.health),order:t(e.order),sick:t(e.sick)}},Qc=(e,t,n)=>e<t||n<=t?0:Math.min(1,.35+.65*(e-t)/(n-t));export{js as A,Es as B,ac as C,Y as D,Rs as E,J as F,Za as G,bs as H,Ds as I,_t as J,Mn as K,Cs as L,ks as M,X as N,Z as O,Os as P,ws as R,dc as S,Qs as T,os as U,Ts as V,Qa as W,ht as X,gt as Y,mt as Z,_c as _,Yc as a,fc as b,Wc as c,zc as d,Fc as f,Pc as g,Rc as h,$ as i,Q as j,As as k,Vc as l,Ic as m,Zc as n,Gc as o,Lc as p,Ct as q,Xc as r,Uc as s,Qc as t,Hc as u,oc as v,ic as w,gc as x,hc as y,q as z};