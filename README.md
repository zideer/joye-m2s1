# joye-m2s1

《佳宜时光》初二上学期（M2-S1），35 篇原创儿童校园成长故事。初中篇第三册，骨架来自 joye-m1s2。

## 这一册讲什么

- 九月开学，教室从五楼搬到三楼：发下物理课本，第一节课老师只问了一个“为什么”；初一新生进校，五班的孩子成了别人的“学长学姐”。
- 秋天一节一节地来：中秋的月亮、重阳的登高、秋分的昼夜均分、寒露与霜降；运动会是初中最后一届，何棠把 400 米和最后一棒都跑成了最后的力气。
- 十一月，期中考试的折线第一次画出“分水岭”的样子：有人往上走，有人歇口气——韩梅说，初二比的不是谁快，是谁稳。
- 冬天：第一场雾、第一场雪、冬至正午最长的影子、元旦的钟声；奶奶又进城了，带着老家的红薯干和腊八蒜。
- 期末考、休业式、寒假，然后是年货、小年和新年的脚步。弟弟于清华升了中班，问题从“为什么”升级成“凭什么”。
- 这一册的主题是“自己站起来”：新课自己啃，难处自己扛，伤口自己长——朋友和家人不替你走，他们在路边等你走完。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5187
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4187
```
