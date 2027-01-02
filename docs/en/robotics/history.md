---
title: Course introduction | A short history of robots
---

# Course introduction | A short history of robots

## A quick look at robot history

From a <strong><u>remote-controlled boat (遙控船)</u></strong> in 1898 to a small robot that could turn by itself, robots have changed a lot. They now work in factories and drive on roads. Some robots use words and camera images to choose what to do. A <strong><u>world model (世界模型)</u></strong> can also predict what may happen after an action.


### 1898 to the late 1940s | From remote control to acting on its own

In 1898, Nikola Tesla showed a boat controlled by radio. A person sent every command to steer it or make it move. In the late 1940s, Grey Walter built a small robot called a tortoise. It used two vacuum tubes (真空管), a light sensor (光感器) and a bump switch (碰撞開關). It moved toward light and turned when it hit something. Move a lamp to the other side and the robot can turn on its own. This is a simple link between <strong><u>sensing (感知) and action (動作)</u></strong>.

<div class="robotics-history-gallery">
  <figure>
    <img src="https://tesla-museum.org/wp-content/uploads/2024/03/008-photo-1.jpg" alt="Museum model of Tesla’s radio-controlled boat" loading="lazy">
    <figcaption>Model of Tesla’s radio-controlled boat. <a href="https://tesla-museum.org/en/qr-en/exhibit-008/">Source</a></figcaption>
  </figure>
  <figure>
    <img src="https://coimages.sciencemuseumgroup.org.uk/31/171/medium_l2000_4441.jpg" alt="Grey Walter’s tortoise robot" loading="lazy">
    <figcaption>Grey Walter’s tortoise, Science Museum Group (CC BY-NC-SA 4.0). <a href="https://collection.sciencemuseumgroup.org.uk/objects/co531614">Source</a></figcaption>
  </figure>
</div>

[The tortoise circuit](https://museum.cs.auckland.ac.nz/rutherfordjournal/article020101.html)

### 1961–1969 | Robot arms enter factories

In 1961, General Motors used an early <strong><u>industrial robot arm (工業機械臂)</u></strong> to take newly made parts out of a machine. Eight years later, Kawasaki worked with an American team to make industrial robots in Japan. A fixture (治具) holds a part in a known place. The arm can then repeat the same moves. FANUC, Yaskawa, ABB and KUKA later became known as the Big Four (四大家族).
::: tip Think about it 🤔
If a part slips out of its fixture, will the same commands still let the robot pick it up?
:::

<img class="robotics-guide-photo" src="https://collections-media.thehenryford.org/CollectionImages/_detail/photos/thf172780.jpg" alt="Unimate robot arm used at a General Motors plant in 1961" loading="lazy">

Unimate industrial robot arm, The Henry Ford collection, THF172780. [Collection](https://www.thehenryford.org/collections/explore/artifact/183434) · [Kawasaki history](https://global.kawasaki.com/en/corp/history/03.html)

### 1986–2020 | Two legs, four legs and shared software

Honda began with a two-legged robot and later showed a humanoid robot (人型機械人) that could use stairs. In the mid-2000s, Boston Dynamics took its four-legged BigDog out of the lab. The Robot Operating System (ROS，機械人作業系統) let teams <strong><u>reuse code and interfaces (介面)</u></strong>. MIT showed that its Cheetah could run and jump, and Boston Dynamics later sold four-legged robots. If one foot misses the ground, how could the robot keep its balance?

<div class="robotics-history-gallery">
  <figure>
    <img src="https://global.honda/en/ASIMO/history/images/13.jpg" alt="Honda ASIMO, a two-legged robot" loading="lazy">
    <figcaption>Honda ASIMO. <a href="https://global.honda/en/ASIMO/history/">Source</a></figcaption>
  </figure>
  <figure>
    <img src="https://bostondynamics.com/wp-content/uploads/2023/07/bigdog-3-1.jpg" alt="Boston Dynamics BigDog, a four-legged robot" loading="lazy">
    <figcaption>Boston Dynamics BigDog. <a href="https://bostondynamics.com/about/">Source</a></figcaption>
  </figure>
  <figure>
    <img src="https://bostondynamics.com/wp-content/uploads/2023/05/atlas-2-1024x528.webp" alt="An early Boston Dynamics Atlas robot" loading="lazy">
    <figcaption>Boston Dynamics Atlas. <a href="https://bostondynamics.com/about/">Source</a></figcaption>
  </figure>
  <figure>
    <img src="https://news.mit.edu/sites/default/files/styles/news_article__image_gallery/public/images/201903/MIT-Mini-Cheetah-01_0.jpg?itok=9SKc36P1" alt="MIT Mini Cheetah, a four-legged robot" loading="lazy">
    <figcaption>MIT Mini Cheetah. Photo by Bryce Vickmark. <a href="https://news.mit.edu/2019/mit-mini-cheetah-first-four-legged-robot-to-backflip-0304">Source</a></figcaption>
  </figure>
</div>

[IEEE history of ROS](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system)

### 2008 | Robot arms work near people

In 2008, a factory in Denmark used an early <strong><u>collaborative robot arm (協作機械臂)</u></strong> to load and unload a machine. In some jobs, a worker can set down a part and the arm can move it. Before people and robots share a space, check the arm’s speed, load and tools. Check where a hand could get trapped. These checks help decide whether to limit speed, watch the distance or put up a barrier.

::: tip Think about it 🤔
What would you check again if the arm started holding a sharp tool instead of a cardboard box? Why?
:::

<img class="robotics-guide-photo" src="https://a.storyblok.com/f/169662/1540x866/072a6e2d75/robotiq-cnc.jpg/m/735x413" alt="Universal Robots arm with a gripper at a CNC machine" loading="lazy">

A Universal Robots arm loads and unloads a CNC machine (數控加工機). [Photo](https://www.universal-robots.com/blog/industrial-parallel-robot-grippers-help-manufacturers-get-more-done/) · [UR5 history](https://www.universal-robots.com/news-and-media/news-center/the-history-behind-collaborative-robots-cobots/) · [EU-OSHA safety notes](https://oshwiki.osha.europa.eu/en/themes/collaborating-robots)

### 2009–2020 | From road tests to rides without a driver

Google first tested <strong><u>self-driving cars (自動駕駛車)</u></strong> with a modified Toyota Prius. In 2016, a separate NVIDIA team matched road images with steering records from human drivers. It trained a model to predict how to steer. In 2020, people could book a ride without a driver in parts of Phoenix. A car also has to deal with blocked views, junctions and sudden road changes.
::: tip Think about it 🤔
If most training data comes from sunny days, what other data would help you test how the car reacts in rain?
:::

<div class="robotics-history-gallery">
  <figure>
    <img src="https://storage.googleapis.com/waymo-prod-cdn/uploads/dbef0be22ed2758738019f60732e944f-unnamed.webp" alt="Modified Toyota Prius used in Google’s early tests" loading="lazy">
    <figcaption>An early Google test car. <a href="https://waymo.com/about/">Waymo timeline</a></figcaption>
  </figure>
  <figure>
    <img src="https://storage.googleapis.com/waymo-prod-cdn/uploads/735892619376c2e1bb6d93705273527d-unnamed.webp" alt="Waymo One self-driving car used in Phoenix" loading="lazy">
    <figcaption>A Waymo One car used for rides without a driver. <a href="https://waymo.com/about/">Waymo timeline</a></figcaption>
  </figure>
</div>

[Waymo’s 2020 service](https://waymo.com/blog/2020/10/waymo-is-opening-its-fully-driverless-service-in-phoenix/) · [NVIDIA’s 2016 steering study](https://arxiv.org/abs/1604.07316)

### 2022 | A sentence helps a robot choose what to do

Imagine saying, “I spilled my drink. Bring me something to wipe the table.” The robot needs to work out what you want and what it can do next. In the 2022 SayCan study, a <strong><u>language model (語言模型)</u></strong> suggested possible steps. The robot then chose steps it could do there. It could pick up a sponge nearby. If the cloth was in a closed drawer, it would also need a way to open the drawer.

<img class="robotics-guide-photo" src="https://saycan-corl.github.io/img/qualitative_1.png" alt="SayCan robot arm finds and brings a sponge" loading="lazy">

In the SayCan demo, a robot arm brings a sponge after someone spills a drink. [Paper and demo](https://saycan-corl.github.io/)

### 2023 | VLA links images and words to actions

Say, “Pick up the thing about to fall off the table.” The robot needs to match your words to what the camera sees. An early <strong><u>vision-language-action model (視覺語言動作模型，VLA)</u></strong> used both inputs to move the arm and control its gripper (夾爪). In the same year, another team used remote control (遙操作) to show a two-arm robot how to do tasks. With imitation learning (模仿學習), it learned which action to take from a new image.

::: tip Think about it 🤔
If you move the object, what examples could help the robot learn to line up its gripper again?
:::

<img class="robotics-guide-photo" src="https://lh3.googleusercontent.com/hspU6wlYJlWD-KxCBjstU5_3dK7cuwyxMDhEOTWAjPBTpfnHvNXIZLdpcZi5ep3UnsfS98mIKilxb0pAWufFA6X_Ir2Q0x-Vl8dMMHsen_4GXam0=w1440-h810-n-nu" alt="An RT-2 robot arm picks up a toy dinosaur" loading="lazy">

Google DeepMind’s RT-2 robot arm demo. [RT-2](https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/) · [ALOHA](https://www.roboticsproceedings.org/rss19/p016.html)

### 2026 | A world model predicts what may happen next

A camera sees a banana and a red bowl. Cosmos 3 uses the image and a command to plan how to pick up the banana and put it in the bowl. A world model can <strong><u>predict the next image</u></strong> for a possible move. Will the gripper lift the banana or push it away? The robot can use the prediction to decide if it should move first. After the move, it can check the camera again. What should it try next if the banana slips?

<img class="robotics-guide-photo" src="https://developer-blogs.nvidia.com/wp-content/uploads/2026/07/image-86.webp" alt="Robot gripper, a banana, a red bowl and an action plan" loading="lazy">

Cosmos 3 plans a move to pick up a banana and put it in a red bowl. [Robot arm example](https://developer.nvidia.com/blog/beyond-vlas-how-world-action-models-reshape-robot-manipulation) · [Technical report](https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf)


## Common types of robots

We can group robots by <strong><u>what they do</u></strong>, <strong><u>what they look like</u></strong> or <strong><u>how they move</u></strong>. A robot can fit more than one group. A robot vacuum offers a service and moves on its own.

### Industrial robot (工業機械人)

Industrial robots <strong><u>move, weld or put parts together</u></strong> on a factory line. Some robot arms can share a work space with people after a safety check.

<img class="robotics-guide-photo" src="https://www.bmwgroup-werke.com/regensburg/en/_jcr_content/main/container_layout_174/tabs/item_2/columncontrol/columncontrolparsys/image.coreimg.jpeg/1748868722474/1280x854-karobau-front.jpeg" alt="Robot arms work on a car body at BMW" loading="lazy">

Robot arms work on car bodies at BMW’s Regensburg plant. The plant uses spot welding (點焊) and laser welding (雷射焊接). [BMW factory](https://www.bmwgroup-werke.com/regensburg/en.html)

### Service robot (服務機械人)

Service robots <strong><u>help people with tasks</u></strong> at home, in hospitals and in other places. A robot vacuum cleans floors. A surgical robot helps a doctor control tools.

<img class="robotics-guide-photo" src="https://www.intuitive.com/en-us/-/media/ISI/Davinci/Images/surgeon-looking-into-davinci-surgeon-console-in-operating-room.jpg" alt="A doctor at the controls of a da Vinci surgical robot" loading="lazy">

A doctor uses the da Vinci surgical system. [Intuitive](https://www.intuitive.com/en-us/patients/procedures/general-surgery)

### Mobile robot (移動機械人)

Mobile robots <strong><u>move from one place to another</u></strong>. They can carry goods in a storehouse, serve food in a restaurant or take items by lift to hotel rooms.

<img class="robotics-guide-photo" src="https://pudu-file-cdn.oss-accelerate.aliyuncs.com/website/ads/google_bellabot/pc/banner.jpg" alt="PUDU BellaBot with several food trays" loading="lazy">

PUDU BellaBot uses several trays to carry food to a table. [PUDU and photo source](https://www.pudurobotics.com/ads/bellabot/en)

### Humanoid robot (人型機械人)

A humanoid robot has human-like parts, such as a <strong><u>head, arms and legs</u></strong>. Compare the hands, legs and sensors (感測器) in the four examples below. Use the numbers to tell them apart in class.

<div class="robotics-history-gallery">
  <figure>
    <img src="https://www.blessthisstuff.com/imagens/stuff/figure-03-humanoid-robot.jpg" alt="Figure 03 humanoid robot" loading="lazy">
    <figcaption>1. Figure 03 (USA)<br><a href="https://www.figure.ai/news/introducing-figure-03">Official site</a> · <a href="https://www.blessthisstuff.com/stuff/technology/misc-gadgets/figure-03-humanoid-robot/">Photo source</a></figcaption>
  </figure>
  <figure>
    <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Bot-AI.jpg" alt="Tesla Optimus humanoid robot" loading="lazy">
    <figcaption>2. Tesla Optimus (USA)<br><a href="https://www.tesla.com/AI">Official site and photo</a></figcaption>
  </figure>
  <figure>
    <img src="https://www.latinsatelital.com/pub/media/catalog/product/n/e/neura-robotics-4ne-1.jpg" alt="NEURA Robotics 4NE1 humanoid robot" loading="lazy">
    <figcaption>3. NEURA Robotics 4NE1 (Germany)<br><a href="https://neura-robotics.com/products/4ne1/">Official site</a> · <a href="https://www.latinsatelital.com/Neura-Robotics-4NE-1.htm">Photo source</a></figcaption>
  </figure>
  <figure>
    <img src="https://www.unitree.com/images/773f6a21c6764bc8bfd9da5f9d714ecf_3840x3600.jpg" alt="Unitree G1 humanoid robot" loading="lazy">
    <figcaption>4. Unitree G1 (China)<br><a href="https://www.unitree.com/g1/">Official site and photo</a></figcaption>
  </figure>
</div>

### Social robot (社交機械人)

Social robots are made to <strong><u>interact with people</u></strong>. SoftBank’s Pepper can speak, use its hands and show information on a screen to greet customers.

<img class="robotics-guide-photo" src="https://www.softbank.jp/robot/set/data/img/p/biz01_img.png" alt="Pepper uses a screen and gestures to greet shoppers" loading="lazy">

Pepper shows how it can greet customers in a shop. [SoftBank and photo source](https://www.softbank.jp/robot/)

[DigiKey: A short history of robots](https://www.digikey.tw/zh/blog/what-are-robots-tracing-the-evolution-and-future)



::: details Teacher notes | Introduction and class discussion

- **Quick start.** Allow about ten minutes. Use the boat, the tortoise and a robot arm that acts on a spoken command. Ask who gives the command, what the robot senses and what it does if things change.
- **More dates.** Honda began its two-leg project in 1986, showed P2 in 1996 and introduced ASIMO in 2000. BigDog came before ROS, which took shape in the late 2000s. Atlas came in 2013, MIT Cheetah 2 in 2014 and Mini Cheetah in 2019. Spot went on sale in 2020. [Honda](https://global.honda/en/ASIMO/history/) · [Boston Dynamics](https://bostondynamics.com/about/) · [MIT Cheetah 2](https://www.youtube.com/watch?v=XMKQbqnXXhQ) · [IEEE history of ROS](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system)
- **World model question.** Move a box. Ask when language-based skill choice, a VLA or a world model could help. What can a new camera image tell you? How could you check if the robot has picked the box up?
- **Factory discussion.** Compare welding many copies of one part with working on a different part each day. Groups can pick a fixture, a collaborative robot with a camera, learning from examples (示範學習), or a mix. Ask for one claim they can test and two things they can measure. What result would change their minds?

:::

::: details Teacher notes | The Big Four industrial robot makers

These company notes use the sources listed in the course plan as of December 2026.

| Company | Latest notes |
| --- | --- |
| FANUC (Japan) | Makes industrial robots. A person can guide a CRX arm by hand to teach it a move. [FANUC](https://www.fanuc.co.jp/en/product/robot/f_r_collabo.html) |
| Yaskawa (Japan) | Develops MOTOMAN robots, including MOTOMAN NEXT collaborative robots. [Yaskawa](https://www.yaskawa-global.com/wp-content/uploads/2026/04/20260410_haifu_en.pdf#page=15) |
| KUKA (Germany) | Midea Group has held all its shares since 2022. [KUKA](https://www.kuka.com/en-us/company/press/news/2022/11/squeeze-out-completed) |
| ABB Robotics (Switzerland) | In 2025, ABB agreed to sell the business to SoftBank. A November 2026 update said the Chinese authority had blocked the purchase of the part in China. Talks were still going on at the time. [ABB](https://www.abb.com/global/en/news/140154/update-on-divestment-of-abb-robotics) |

The International Federation of Robotics (IFR，國際機械人聯合會) says about 5 million industrial robots were in use worldwide in 2025. Collaborative robots were about 11% of new installations that year. Ask what data could show whether the Big Four are losing ground, such as sales, market share (市場佔有率) or installations by brand. [IFR global data](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally) · [IFR collaborative robots](https://www.diag.uniroma1.it/~deluca/rob1_en/2026_WorldRobotics_Presentation_Industrial%26Service.pdf#page=12)

:::

<style>
.vp-doc img.robotics-guide-photo {
  width: auto;
  max-width:  45%;
  display: block;
  object-fit: contain;
  margin: 0.5rem auto;
}

.vp-doc .robotics-history-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 45%));
  justify-content: center;
  gap: 1rem 4%;
  margin: 1rem 0;
}

.vp-doc .robotics-history-gallery figure {
  margin: 0;
}

.vp-doc .robotics-history-gallery img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  margin: 0;
}

.vp-doc .robotics-history-gallery figcaption {
  margin-top: 0.35rem;
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: center;
}
</style>
