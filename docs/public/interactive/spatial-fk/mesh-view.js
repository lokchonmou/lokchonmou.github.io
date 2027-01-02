import {identity} from './models.js'

const base = identity().flat()
const source = './meshes/mycobot-280-m5'

async function asset(extension) {
  const response = await fetch(source + extension)
  if (!response.ok) throw new Error('myCobot visual asset unavailable')
  return extension === '.json' ? response.json() : response.arrayBuffer()
}

export async function loadArmMesh() {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, premultipliedAlpha:true})
  if (!gl) throw new Error('WebGL 2 unavailable')
  const program = gl.createProgram()
  for (const [type, code] of [
    [gl.VERTEX_SHADER, `#version 300 es
      layout(location=0) in vec3 position;
      layout(location=1) in vec3 normal;
      uniform mat4 linkPose;
      uniform vec3 center, cameraRight, cameraUp, cameraDepth;
      uniform vec2 scale, screenOffset;
      uniform float perspective, depthRange;
      out vec3 worldNormal;
      void main() {
        vec3 p = (linkPose * vec4(position * 0.01, 1.0)).xyz - center;
        float z = dot(cameraDepth, p);
        float w = max(0.3, 1.0 - perspective * z);
        gl_Position = vec4(scale * vec2(dot(cameraRight,p), dot(cameraUp,p)) +
          w * screenOffset, -z / depthRange, w);
        worldNormal = mat3(linkPose) * normal;
      }`],
    [gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float;
      in vec3 worldNormal;
      uniform vec3 tint;
      out vec4 color;
      void main() {
        vec3 n = normalize(worldNormal);
        float diffuse = max(dot(n, normalize(vec3(0.45,-0.75,0.9))),0.0);
        float fill = max(dot(n, normalize(vec3(-0.6,0.45,0.35))),0.0);
        color = vec4(tint * (0.44 + 0.48 * diffuse + 0.20 * fill), 1.0);
      }`],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader,code)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const uniforms = Object.fromEntries([
    'linkPose','center','cameraRight','cameraUp','cameraDepth','scale','screenOffset','perspective',
    'depthRange','tint',
  ].map(name => [name,gl.getUniformLocation(program,name)]))
  const [parts,bytes] = await Promise.all([asset('.json'),asset('.bin')])
  const meshes = parts.map(({hinge,offset,vertices,indices}) => {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,new Int16Array(bytes,offset,vertices*6),gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0,3,gl.SHORT,false,12,0)
    gl.enableVertexAttribArray(1)
    gl.vertexAttribPointer(1,3,gl.SHORT,true,12,6)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(bytes,offset+vertices*12,indices),gl.STATIC_DRAW)
    return {vao,hinge,indices}
  })
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0,0,0,0)

  return function paint(context, camera, chain) {
    const {width,height,ratio,pixels,center,right,up,depth,perspective,extent} = camera
    const nativeWidth = Math.round(width*ratio), nativeHeight = Math.round(height*ratio)
    if (canvas.width !== nativeWidth || canvas.height !== nativeHeight) {
      canvas.width = nativeWidth
      canvas.height = nativeHeight
    }
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform3fv(uniforms.center,center)
    gl.uniform3fv(uniforms.cameraRight,right)
    gl.uniform3fv(uniforms.cameraUp,up)
    gl.uniform3fv(uniforms.cameraDepth,depth)
    gl.uniform2f(uniforms.scale,2*pixels/width,2*pixels/height)
    gl.uniform2f(uniforms.screenOffset,0,-.04)
    gl.uniform1f(uniforms.perspective,perspective)
    gl.uniform1f(uniforms.depthRange,extent*4)
    for (const {vao,hinge,indices} of meshes) {
      // The pose after the z rotation is centered on this link's physical hinge.
      const pose = chain[hinge]?.steps[1].pose
      const columns = pose ? pose[0].flatMap((_,i) => pose.map(row => row[i])) : base
      gl.uniformMatrix4fv(uniforms.linkPose,false,columns)
      gl.uniform3fv(uniforms.tint,hinge < 0 ? [.47,.53,.61] : [.79,.84,.90])
      gl.bindVertexArray(vao)
      gl.drawElements(gl.TRIANGLES,indices,gl.UNSIGNED_INT,0)
    }
    context.drawImage(canvas,0,0,width,height)
  }
}
