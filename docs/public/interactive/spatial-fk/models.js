// Rows are [d, a, alpha, joint offset], in millimetres and degrees.
export const models = {
  puma: {
    title: 'PUMA 3R', rows: [[0, 0, 90, 0], [150, 430, 0, 0], [0, 0, -90, 0]],
    sample: [0, 0, 0], tool: 430, width: 650, radius: 44, pedestal: 190, color: '#d68035',
  },
  mycobot: {
    title: 'myCobot 280 M5', rows: [[131.22, 0, 90, 0], [0, -110.4, 0, -90],
      [0, -96, 0, 0], [63.4, 0, 90, -90], [75.05, 0, -90, 90], [45.6, 0, 0, 0]],
    sample: [0, 0, 0, 0, 0, 0], tool: 0, width: 340, radius: 14, pedestal: 24, color: '#a1b3c3',
  },
}
export const identity = () => [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]
export const multiply = (a,b) => a.map(row => b[0].map((_,j) =>
  row.reduce((sum, value, k) => sum + value*b[k][j], 0)))
export const position = matrix => matrix.slice(0,3).map(row => row[3])
export const toolPose = (matrix, length) => multiply(matrix, elementary(0,length))

export function elementary(step,value) {
  const m = identity()
  if (step === 0 || step === 2) {
    m[step === 0 ? 2 : 0][3] = value
  } else {
    const radians = value * Math.PI / 180
    const [u,v] = step === 1 ? [0,1] : [1,2]
    m[u][u] = m[v][v] = Math.cos(radians)
    m[v][u] = Math.sin(radians)
    m[u][v] = -m[v][u]
  }
  return m
}

export function evaluate(model, angles) {
  let pose = identity()
  return model.rows.map(([d,a,alpha,offset], i) => {
    const values = [d, angles[i] + offset, a, alpha]
    const start = pose
    let relative = identity()
    const steps = values.map((value, step) => {
      relative = multiply(relative, elementary(step,value))
      pose = multiply(start, relative)
      return {relative, pose}
    })
    return {values, start, steps}
  })
}

// Kinematic teaching model. XML uses the same z and x displacements as the view.
// Joint offsets are fixed body rotations, with each hinge adding q.
export function mjcf(model) {
  const point = (x,y,z) => [x,y,z].map(v => v/1000).join(' ')
  const sphere = (r) => `<geom type="sphere" size="${r/1000}"/>`
  const capsule = (x,y,z,r) => `<geom type="capsule" size="${r/1000}" fromto="0 0 0 ${point(x,y,z)}"/>`
  function chain(i) {
    if (i === model.rows.length) {
      return (model.tool ? capsule(0,0,model.tool,model.radius*.68) : '') +
        `<site name="endpoint" pos="${point(0,0,model.tool)}" size="0.008"/>`
    }
    const [d,a,alpha,offset] = model.rows[i]
    const r = model.radius
    return (d ? capsule(0,0,d,r*.68) : '') +
      `<body name="joint${i+1}" pos="${point(0,0,d)}" euler="0 0 ${offset}">
        <joint name="q${i+1}" type="hinge" axis="0 0 1"/>
        ${sphere(r)}
        ${a ? capsule(a,0,0,r*.68) : ''}
        <body name="frame${i+1}" pos="${point(a,0,0)}" euler="${alpha} 0 0">
          ${chain(i+1)}
        </body>
      </body>`
  }
  return `<mujoco model="${model.title}">
  <compiler angle="degree"/>
  <option gravity="0 0 0"/>
  <worldbody>
    <geom type="cylinder" size="${model.radius*1.6/1000} ${model.pedestal/2000}" pos="0 0 ${-model.pedestal/2000}"/>
    ${chain(0)}
  </worldbody>
</mujoco>\n`
}
