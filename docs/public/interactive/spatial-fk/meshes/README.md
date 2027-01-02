# myCobot 280 M5 visual geometry

Source: Elephant Robotics, mycobot_ros2, revision 63b081a33ab7c27eb3d9b83d9dbada58cf3f35b2.
The mycobot_description package manifest declares BSD. The upstream files and
package attribution are at
https://github.com/elephantrobotics/mycobot_ros2/tree/63b081a33ab7c27eb3d9b83d9dbada58cf3f35b2/mycobot_description

The eight geometries come from the visual elements of mycobot_280_m5.urdf
(G_base.dae and joint1.dae through joint7.dae). The COLLADA geometry, node
transforms and normals were converted into indexed triangles with plain shading.
The original textures are omitted.

The URDF visual origins and fixed zero-angle rotations are baked into the
mesh coordinates. The first two meshes are fixed to the base. Each remaining
mesh is placed at the teaching DH hinge, after Tz and Rz of its row. All six
URDF hinge axes agree in direction with their DH counterparts at zero.
The URDF offsets 131.56, 64.62 and 73.18 mm differ from the manual's 131.22,
63.4 and 75.05 mm. The viewer uses the DH offsets and retains the original
mesh shapes. The separate teaching MJCF download uses primitive geometry.

Parts in the JSON refer to byte offsets in the binary. Each vertex contains
three signed 16-bit position components in hundredths of a millimetre, then
three normalized signed 16-bit normal components. Vertex data is followed by
unsigned 32-bit triangle indices, all little-endian.
