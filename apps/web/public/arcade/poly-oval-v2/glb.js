const COMP_SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
const TYPE_COUNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function parseGlb(buffer) {
  const view = new DataView(buffer);
  let offset = 12;
  let json = null;
  let bin = null;
  while (offset < buffer.byteLength) {
    const length = view.getUint32(offset, true);
    const type = view.getUint32(offset + 4, true);
    const start = offset + 8;
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, start, length)));
    else bin = new Uint8Array(buffer, start, length);
    offset = start + length;
  }
  return { json, bin };
}

function readAccessor(json, bin, index, asFloat) {
  const accessor = json.accessors[index];
  const bufferView = json.bufferViews[accessor.bufferView];
  const count = accessor.count;
  const components = TYPE_COUNT[accessor.type];
  const componentSize = COMP_SIZE[accessor.componentType];
  const stride = bufferView.byteStride || componentSize * components;
  const start = (bufferView.byteOffset || 0) + (accessor.byteOffset || 0);
  const data = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  if (!asFloat && (accessor.componentType === 5123 || accessor.componentType === 5125)) {
    const array = accessor.componentType === 5125 ? new Uint32Array(count) : new Uint16Array(count);
    for (let i = 0; i < count; i++) {
      const at = start + i * stride;
      array[i] = accessor.componentType === 5125 ? data.getUint32(at, true) : data.getUint16(at, true);
    }
    return array;
  }
  const array = new Float32Array(count * components);
  for (let i = 0; i < count; i++) {
    for (let k = 0; k < components; k++) {
      const at = start + i * stride + k * componentSize;
      let value = 0;
      if (accessor.componentType === 5126) value = data.getFloat32(at, true);
      else if (accessor.componentType === 5123) value = data.getUint16(at, true);
      else if (accessor.componentType === 5125) value = data.getUint32(at, true);
      else if (accessor.componentType === 5121) value = data.getUint8(at);
      array[i * components + k] = value;
    }
  }
  return array;
}

export function loadGlb(buffer, THREE) {
  const { json, bin } = parseGlb(buffer);
  const materials = (json.materials || []).map((material) => {
    const pbr = material.pbrMetallicRoughness || {};
    const color = pbr.baseColorFactor || [1, 1, 1, 1];
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(color[0], color[1], color[2]),
      roughness: pbr.roughnessFactor === undefined ? 0.7 : pbr.roughnessFactor,
      metalness: pbr.metallicFactor || 0,
      transparent: color[3] < 0.99,
      opacity: color[3]
    });
  });
  const fallback = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.8 });
  const meshes = json.meshes.map((mesh) => {
    const group = new THREE.Group();
    group.name = mesh.name || "";
    for (const primitive of mesh.primitives) {
      const geometry = new THREE.BufferGeometry();
      const position = readAccessor(json, bin, primitive.attributes.POSITION, true);
      geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
      if (primitive.attributes.NORMAL !== undefined) {
        geometry.setAttribute("normal", new THREE.BufferAttribute(readAccessor(json, bin, primitive.attributes.NORMAL, true), 3));
      } else geometry.computeVertexNormals();
      if (primitive.indices !== undefined) geometry.setIndex(new THREE.BufferAttribute(readAccessor(json, bin, primitive.indices, false), 1));
      const material = materials[primitive.material] || fallback;
      const part = new THREE.Mesh(geometry, material);
      part.castShadow = true;
      part.receiveShadow = true;
      group.add(part);
    }
    return group;
  });
  const nodes = json.nodes.map((node) => {
    const object = node.mesh === undefined ? new THREE.Group() : meshes[node.mesh];
    object.name = node.name || object.name;
    if (node.translation) object.position.fromArray(node.translation);
    if (node.rotation) object.quaternion.fromArray(node.rotation);
    if (node.scale) object.scale.fromArray(node.scale);
    if (/wheel/i.test(object.name)) object.userData.wheel = true;
    return object;
  });
  json.nodes.forEach((node, index) => {
    (node.children || []).forEach((child) => nodes[index].add(nodes[child]));
  });
  const root = new THREE.Group();
  (json.scenes[json.scene || 0].nodes || []).forEach((index) => root.add(nodes[index]));
  return root;
}
