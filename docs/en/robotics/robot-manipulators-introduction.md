---
title: Robot manipulators and mobile robots | DOF and workspace
---

# Robot manipulators and mobile robots | DOF and workspace

A gripper picks a block from a table. What must move so the gripper reaches the block? Start with the joints and the space the tool can reach. In M8, we will calculate the angles of a two-link arm.

## 1. Two research directions in robotics

<figure style="width:90%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/research-directions.webp" alt="A fixed-base robot arm on the left and a wheeled mobile robot with sensors on the right" />
  <figcaption>Robot manipulator on the left. Mobile robot on the right.</figcaption>
</figure>

### Robot manipulators

A <strong>robot manipulator</strong> moves a tool to interact with objects. Research asks how to design the joints, calculate the tool pose, plan a path and control contact forces. A fixed arm picking up a block is one example.

### Mobile robots

A <strong>mobile robot</strong> moves its base through the environment. Research often focuses on localisation, mapping, navigation and obstacle avoidance. A wheeled robot carrying parts across a factory is one example.

These directions can overlap. A mobile manipulator carries an arm on a moving base. It must coordinate navigation and manipulation. [Mobile manipulation research example](https://www.dynsyslab.org/wp-content/papercite-data/pdf/heins-crv21.pdf)

## 2. What is a robot manipulator?

A <strong>robot manipulator</strong> moves a tool to work on an object. A fixed arm can pick up a block while its base stays in place. The tool might be a gripper, a camera or a welding tool.

<figure style="width:85%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/tcp-spatial.webp" alt="Industrial robot arm with labelled base, joint, link, end-effector and a right-handed TCP frame" />
  <figcaption>Base, joint, link and end-effector. The orange point marks the tool centre point (TCP). The arrows show its tool frame.</figcaption>
</figure>

The <strong>base</strong> supports the arm. A <strong>link</strong> connects joints. A <strong>joint</strong> lets neighbouring links move relative to each other. The <strong>end-effector</strong> is the tool at the end. Its <strong>tool centre point (TCP)</strong> is the point we use to describe the tool's position.

The school’s myCobot 280 is an example of an arm with six degrees of freedom. Its joint layout differs from the illustration. [Elephant Robotics product parameters](https://docs.elephantrobotics.com/docs/mycobot_280_pi_en/1-ProductInformation/2.ProductParameter/2-ProductParameters.html)

## 3. How many degrees of freedom?

A <strong>revolute joint (R)</strong> turns about an axis. A <strong>prismatic joint (P)</strong> slides along an axis. Each ideal joint has one independent motion.

<figure style="width:65%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/joint-types.webp" alt="A revolute hinge on the left and a linear prismatic slide on the right" />
  <figcaption>Revolute joint on the left and prismatic joint on the right. Orange arrows show the motion.</figcaption>
</figure>

### Start at the tool centre point

A <strong>degree of freedom (DOF)</strong> is one independent variable needed to describe a configuration. For a tool, we describe its <strong>pose</strong> using the position of the TCP and the orientation of the tool.

In a plane, the tool can move along $x$ and $y$ and turn through an angle $\theta$. Its pose has three DOF, described by $(x,y,\theta)$.

<figure style="width:60%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/tcp-planar.webp" alt="Top view of a gripper. The tool z axis points forward, y crosses the fingertips, and x points into the page." />
  <figcaption>Tool frame viewed from above. Blue +z<sub>T</sub> points forward, green +y<sub>T</sub> crosses the fingertips, and red ⊗ +x<sub>T</sub> points into the page.</figcaption>
</figure>

In 3D, the TCP can move along $X$, $Y$ and $Z$. The tool can also change its orientation through yaw, pitch and roll (YPR). A free rigid tool therefore has six DOF for its pose. For example, in a common Z–Y–X convention, yaw is about Z, pitch about Y and roll about X. The convention must be specified when calculating a 3D orientation.

In the arm illustration, $+\hat{\mathbf{z}}_T$ points in the tool’s approach direction and $+\hat{\mathbf{y}}_T$ runs along the line joining the fingertips. The right-hand rule gives

$$
\hat{\mathbf{x}}_T=\hat{\mathbf{y}}_T\times\hat{\mathbf{z}}_T.
$$

The tool axes move with the tool. The position coordinates $X$, $Y$ and $Z$ above describe its position in the reference frame.

### How many joints are needed?

A planar 2R arm has two independent joint angles, $q_1$ and $q_2$. They determine the tip position and direction together. With only two joint angles, we cannot choose all three planar pose DOF independently.

To control all six pose DOF independently in 3D, an ordinary arm needs at least six independent one-DOF joint variables. A typical 6R arm has six revolute joints. For a simple serial arm with independent R or P joints, counting joints gives the number of joint DOF.

Six joints alone do not guarantee six independent pose DOF. At a singular configuration the tool loses at least one instantaneous direction of motion. Joint limits and obstacles can also restrict the reachable poses.

::: tip Good to know

The <strong>end-effector</strong> can be one of the hardest parts of a robot to design. It must make reliable contact with real objects. A gripper may need to hold a slippery or fragile part without dropping or crushing it. Its design may require force sensing, suitable finger shapes and careful control.

When we say a robot arm is 6R, we usually count the arm’s six joint DOF. A simple gripper’s opening and closing is a separate internal DOF and is usually excluded from the arm count. A powered gripper can add a DOF to the complete system.

<strong>Fun fact.</strong> Human hands are a subject of research in their own right. The BigHand2.2M research model uses 21 joints and 31 DOF. The count depends on which movements and constraints the model includes. Robotic hands are studied separately because dexterous grasping and manipulation require many coordinated movements.

[Robot arm DOF and gripper counting](https://fricke.co.uk/Teaching/CS591_Swarm_Robotics_2017fall/Readings/IntroRobotKinematics5.pdf) · [BigHand2.2M hand model, Figure 2](https://kcvl-kaist.github.io/bighand2.2M/assets/Yuan_BigHand2.2M_Benchmark_Hand_CVPR_2017_paper.pdf) · [Anthropomorphic hand design research](https://arxiv.org/abs/1504.01151)

:::

::: info Why can counting joints be misleading?

Imagine three planar 2R chains connected to a common moving platform. Each chain has two links and an elbow. Revolute joints also connect the chains to the platform, forming a closed mechanism.

Even with many joints, every link stays in the same plane. The platform may move in $x$ and $y$ and turn through $\theta$, but it cannot move in $Z$. The joint motions must satisfy the loop constraints, so the joints cannot all be chosen independently.

<figure style="width:65%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/planar-parallel.webp" alt="Top view of three two-link legs connected to a triangular platform" />
  <figcaption>Planar 3-RRR mechanism. The orange pins mark the nine revolute joints.</figcaption>
</figure>

A suitable 3-RRR mechanism can control the three planar pose DOF away from singularities. A common design has three actuated joints and six passive joints. [Research example of a planar 3-RRR mechanism](https://www.iri.upc.edu/people/ros/Master/GFR/module-4-05-reciprocal-product-methods.pdf)

:::

## 4. Serial or parallel?

In a <strong>serial manipulator</strong>, one chain of links runs from the base to the tool. In a <strong>parallel manipulator</strong>, several chains connect the base to the same moving platform. Compare two 3D examples.

<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0;align-items:start">
  <figure style="margin:0;text-align:center">
    <img src="./assets/manipulators/serial-spatial.webp" alt="Three-quarter view of an articulated industrial serial robot arm with a tool mounting flange" style="display:block;width:100%;height:auto" />
    <figcaption><strong>Serial · 6R arm</strong><br>Six revolute joints form one chain. The wrist can change the tool orientation.</figcaption>
  </figure>
  <figure style="margin:0;text-align:center">
    <img src="./assets/manipulators/delta-spatial.webp" alt="Three-quarter view of a Delta parallel robot with three upper arms and paired rods connecting to a moving platform" style="display:block;width:100%;height:auto" />
    <figcaption><strong>Parallel · Delta</strong><br>Schematic view. Each driven upper arm connects to a pair of lower rods. The three pairs meet at the moving platform.</figcaption>
  </figure>
</div>

A typical 6R arm can control six pose DOF at a regular configuration. A common Delta design moves its platform in $X$, $Y$ and $Z$ while keeping its orientation fixed. Some versions add a tool rotation axis. The three legs work together to position the platform.

| Feature | Serial 6R arm | Spatial Delta robot |
| --- | --- | --- |
| Structure | One articulated chain | Three linked legs connect to one platform |
| Tool motion | Up to 3 translations and 3 rotations | Typically 3 translations; some models add one rotation |
| Main advantage | Flexible tool orientation and broad reach | Low moving mass can support fast pick-and-place |
| Main limitation | Long links can reduce stiffness under load | Reach and tool orientation are more constrained |
| Control | One chain is relatively straightforward to model | The legs must satisfy the closed-loop constraints |
| Typical use | Assembly, welding and handling from different angles | High-speed sorting and packaging |

Actual reach, stiffness and speed depend on the design and load. [Universal Robots 6-axis arm specifications](https://www.universal-robots.com/manuals/EN/HTML/SW10_8/Content/prod-usr-man/complianceUR5e/H_g5_sections/appendix_g5/tech_spec_sheet.htm) · [ABB IRB 360 Delta robot](https://one.robotics.abb.com/en/p/IRB-360) · [ABB IRB 360 specifications](https://library.e.abb.com/public/a3759d3f3e7141deba89d1caeb1dd4e4/IRB%20360%20FlexPicker_Datasheet_US%20Letter.pdf)

## 5. What is the workspace?

The <strong>workspace</strong> is the set of tool positions or poses the mechanism can reach. A position workspace asks where the TCP can go. A pose workspace also asks which orientations are possible there.

For an ideal planar 2R arm with $L_1=2$ and $L_2=1$, the distance $d$ from the base lies between $|L_1-L_2|=1$ and $L_1+L_2=3$ if both joints can turn freely.

<figure style="width:80%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/planar-workspace.svg" alt="Two-link arm in a circular ring with inner radius 1 and outer radius 3" />
  <figcaption>Ideal planar 2R position workspace for link lengths 2 and 1.</figcaption>
</figure>

<figure style="width:90%;margin:16px auto;text-align:center">
  <img src="./assets/manipulators/robot-configurations.webp" alt="Illustrations of Cartesian, cylindrical, polar, SCARA, articulated and delta robots in a two-row grid" />
  <figcaption>Top row, left to right — Cartesian, cylindrical, polar. Bottom row — SCARA, articulated, delta. Illustrations show typical structures.</figcaption>
</figure>

| Configuration | Typical motion | Example task |
| --- | --- | --- |
| Cartesian | Three linear axes, PPP | Move a tool along straight lines |
| Cylindrical | One turn and two slides, RPP | Reach around a vertical column |
| Spherical / polar | Two turns and one slide, RRP | Reach through a sector around the base |
| SCARA | Two horizontal turns, vertical slide and often a tool turn, RRPR | Place parts on a flat assembly surface |
| Articulated | Several revolute joints, often 6R | Approach a part from different directions |
| Delta | Several chains move one platform | Fast picking and packing |

These are typical arrangements. Joint limits, link lengths, the tool and obstacles change the usable workspace. A reachable position may still be unreachable at the angle the task needs.

[ABB IRB 360 FlexPicker example](https://www.abb.com/global/en/areas/robotics/products/robots/delta-robots/irb-360) · [Industrial robot structures](https://www.te.com/en/technologies/industrial-automation/understanding-industrial-robots.html)

## 6. Which arm fits the task?

A block on a flat table may only need a vertical approach and a turn about the vertical axis. A tool working on the side of a part may need to tilt too. Ask where the tool must go, which way it must point, and how quickly it must move.

| Task | What to check |
| --- | --- |
| Pick a block from a table | Can the TCP reach the block and approach from above? |
| Sort small parts on a moving belt | Can the arm keep up with the required cycle time? |
| Work on a sloping surface | Can the tool tilt to the required direction? |
| Move along a straight rail | Can the arm follow the path without hitting a limit or obstacle? |

Next, use the planar 2R arm in [M8](./planar-arm-kinematics.md). Given $q_1,q_2$, forward kinematics finds the tool position. Given a target position, inverse kinematics asks which joint angles can reach it.

## 7. How does a robot complete a task?

Imagine the myCobot sorting a red block into a tray. The camera detects the block and estimates its position. The system converts that position to the robot's base frame and chooses a tool pose for picking it up.

1. **Perception** — Find the block and estimate its pose from sensor data.
2. **Planning** — Choose a grasp and a path to the block and then to the tray. Inverse kinematics (IK) can find joint angles for a target tool pose.
3. **Control** — Send commands to the joints and use measurements to track the planned motion.
4. **Action** — Move the arm, close the gripper and place the block in the tray.
5. **Feedback** — Check the measured joint positions and whether the block was picked up. If the block moved or the grasp failed, observe again and update the plan.

The loop repeats as the robot receives new measurements. Forward kinematics (FK) lets us calculate the tool pose from the joint values. In M8, we will use a planar 2R arm to see how FK and IK connect joint angles and tool position. Later chapters will cover motion planning and feedback control in more detail.

### Quick check

1. A joint slides up and down without turning. Is it R or P?
2. How many independent joint angles describe an open planar 2R arm?
3. A target is 4 units from the base of the ideal arm with lengths 2 and 1. Can the tip reach it?
4. A tool reaches a point on a sloping surface. What else must you check before using it?
5. A robot drives around a warehouse and picks up a box. Which two research directions does it combine?
6. A 6R arm has a powered gripper. Is the gripper’s opening DOF normally included in the 6R arm count?

::: details Answers

1. P, a prismatic joint.
2. Two, $q_1$ and $q_2$.
3. No. The greatest distance is $2+1=3$.
4. Check whether the tool can point in the required direction and follow a collision-free path.
5. Mobile robotics and manipulation.
6. No. The gripper’s internal DOF is usually counted separately.

:::

::: details Teacher notes | DOF and constraints

For an open chain of independent 1-DOF joints, count the independent joint variables. For a closed chain, loop-closure constraints can make joint variables dependent. A singularity can reduce the instantaneous directions available at the tool. The full workspace depends on the mechanism and its constraints. Keep the formal constraint count and Jacobian analysis for later study.

[Modern Robotics — rigid-body DOF](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-1-degrees-of-freedom-of-a-rigid-body/) · [Robot DOF](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-2-degrees-of-freedom-of-a-robot/) · [Configuration constraints](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-4-configuration-and-velocity-constraints/)

:::
