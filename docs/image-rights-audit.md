# Происхождение изображений Prokhover

Проверка от 5 декабря 2026 года по состоянию проекта на `5896f3a`.

## Update of 20 December 2026

The operator confirmed in the site compliance review that they generated all 403 surviving files from the historical list below at commit `6829485`. This replaces the earlier unknown-origin classification for the 154 IT assets and 249 main-site assets, including both ant images. The removed methane image is excluded. The paths in the list identify the outputs. Original prompts, generation IDs, reference uploads and provider terms were not supplied for this group. The declaration records provenance and does not establish clearance of every reference or likeness.

The articles on North Sentinel Island, the Niesen, the Eiffel Tower, the Voynich manuscript and washing machines now identify synthetic illustrations. The historical review and inventory below describe the earlier versions.

The former masked character on `images/history-of-friday-the-13th-cover.avif` was replaced with an original [calendar drawing](friday-calendar.svg) for this review. Source `codex/site-compliance`, authored directly as SVG without reference images, rendered in Chromium and converted to AVIF with ImageMagick. Corresponding files in `images/previews/` are `history-of-friday-the-13th-cover-320.avif`, `history-of-friday-the-13th-cover-640.avif` and `history-of-friday-the-13th-cover-960.avif`.

## Материалы, добавленные после проверки

- [Header profile icon](../src/main/resources/templates/fragments/header.html) — original inline SVG drawn directly in code for Prokhover, source `codex/user-profiles`. Circle and shoulder arc, no external artwork.

- [icons/roles](../user/src/main/resources/static/icons/roles/) — original SVG paths drawn directly in code for Prokhover, source `codex/article-authors`. Files `reader.svg` (open book), `writer.svg` (pencil), `moderator.svg` (shield and check) and `admin.svg` (crown). No third-party artwork.

- [google-sign-in.svg](../user/src/main/resources/static/google-sign-in.svg) — Google, [Sign in with Google kit](https://developers.google.com/static/identity/images/signin-assets.zip), Android + Web/SVG/Light, Show text=No, Shape=Pill. The original multicolor G is isolated from the button frame for use only on the custom sign-in button under [Google branding guidelines](https://developers.google.com/identity/branding-guidelines).

- Сезонные темы, 16 декабря 2026 года. [Ночная деревня](../src/main/resources/static/themes/new-year/village.svg), [рождественская гирлянда](../src/main/resources/static/themes/christmas/garland.svg) и [ночной пейзаж с тыквами](../src/main/resources/static/themes/halloween/midnight.svg) нарисованы программно из векторных примитивов без сторонних материалов. Опубликованные SVG служат исходниками. Для снега использованы текстовые символы в [snow.js](../src/main/resources/static/themes/snow.js) и [snow.css](../src/main/resources/static/themes/snow.css).

- Для статьи «Теория графов» 12 декабря 2026 года создана [обложка](../src/main/resources/static/images/graph-theory-cover.avif) встроенным ImageGen без загруженных референсов. Это вымышленный вид города, а не реконструкция Кёнигсберга. Исходник `exec-dd88dad3-933b-492a-8b6c-962e09d36414.png` переведён в AVIF с помощью ImageMagick. Превью в `src/main/resources/static/images/previews/` — `graph-theory-cover-320.avif`, `graph-theory-cover-640.avif`, `graph-theory-cover-960.avif` (scripts/build-cover-previews.py). При просмотре водяных знаков и узнаваемых заимствований не обнаружено.
  - Запрос: Original horizontal 3:2 editorial watercolor and colored pencil illustration for an educational article about graph theory. Close elevated bird's-eye view of a beautiful imagined 18th century Baltic trading town on a meandering blue-green river, ochre roofs and a tall brick Gothic church on an island, a gracefully arched timber bridge running diagonally in the foreground with two small pedestrians in period dress. Other wooden bridges connect the island on the far side. View deliberately cropped into a small part of town, NOT a map, no need to show all seven bridges, primary visual focus on one bridge with both ends firmly anchored on land. Delicate fine ink linework, natural sunlight, soft shadows, autumn trees, teal and earthy terracotta palette, vivid luminous washes on textured paper, exquisite historical atlas vignette, fill the frame. No text, numbers, labels, borders, graphics or watermark.

- Иллюстрации для обеих локализаций «Теории графов» созданы программно из векторных примитивов. Опубликованные SVG служат исходниками. Топология семи мостов взята из [текста задачи Эйлера](https://www.cantab.net/users/michael.behrend/repubs/maze_maths/pages/euler_en.html), карта условная. Сеть дорог курьера придумана для статьи. Сторонние графические материалы не использованы.
  - [Карта](../src/main/resources/static/articles/graph-theory/diagrams/map.svg), [Семь мостов](../src/main/resources/static/articles/graph-theory/diagrams/bridges.svg), [Степени вершин](../src/main/resources/static/articles/graph-theory/diagrams/degrees.svg), [Решение](../src/main/resources/static/articles/graph-theory/diagrams/solution.svg), [Число участков](../src/main/resources/static/articles/graph-theory/diagrams/stops.svg), [Время](../src/main/resources/static/articles/graph-theory/diagrams/time.svg), [Объезд](../src/main/resources/static/articles/graph-theory/diagrams/detour.svg), [Цикл](../src/main/resources/static/articles/graph-theory/diagrams/cycle.svg), [Дерево](../src/main/resources/static/articles/graph-theory/diagrams/tree.svg).

- Для статьи «Что такое клетка, что у неё внутри и как она делится» 12 декабря 2026 года встроенным ImageGen созданы три учебные иллюстрации без загруженных референсов. При просмотре не обнаружено узнаваемых заимствований, персонажей и водяных знаков. Исходники переведены в AVIF с помощью ImageMagick. Копии обложки в `src/main/resources/static/images/previews/` — `cell-cover-320.avif`, `cell-cover-640.avif`, `cell-cover-960.avif` (scripts/build-cover-previews.py).
  - [Обложка](../src/main/resources/static/images/cell-cover.avif), исходник `exec-9370e5cb-8c9e-44e1-a7d0-480e536f3dfc.png`.
    - Запрос: Original scientific educational illustration for a biology field guide. Landscape 3:2. A striking close-up of ONE animal cell in the very last stage of cytokinesis in a dark petrol blue field, like a beautiful natural history book frontispiece. Two near-spherical equal sized lobes aligned on a slight rising diagonal, joined by a single very narrow short cytoplasmic bridge, like a horizontal figure eight. Show cutaway with one reformed lavender nucleus containing diffuse fine chromatin in each half, pale luminous aqua cytoplasm, tiny orange mitochondria with folded internal membranes in both lobes, thin teal plasma membrane, just a few delicate microtubules through the bridge. No X chromosomes. Entire silhouette in view. No other cells.  Exquisite hand-painted transparent watercolor and fine colored pencil stippling, rich natural pigments, delicate precise edges and dimensional shading, simplified for young readers, clear forms. Absolutely no text, numbers, lines pointing to objects, legends, signatures, or watermarks.
  - [Животная клетка](../src/main/resources/static/articles/what-is-a-cell/images/inside.avif), исходник `exec-ceba2719-f78c-4c9b-9fce-f2e0972105ce.png`.
    - Запрос: Original scientific educational illustration for a biology field guide. Landscape 3:2. One typical mammalian cell in interphase, fully visible in horizontal cross section viewed from above, an organic slightly asymmetric oval. Thin teal plasma membrane around pale watery cytoplasm. ONE prominent lavender nucleus slightly left of center, nuclear envelope with pores, fine diffuse violet chromatin and one dark nucleolus. Blue rough ER flattened winding sacs studded with tiny dark ribosome dots hugging left side of nucleus. Distinct rose-pink Golgi stack of curved flattened sacs to the right with small budding vesicles. Several smaller orange mitochondria sectioned to reveal folded inner membranes. Subtle cytoskeletal strands. Clear separation of structures. No plant parts. Isolated on empty pure white paper with a slim clean margin all around. Exquisite hand-painted transparent watercolor and fine colored pencil stippling, rich natural pigments, delicate precise edges and dimensional shading, simplified for young readers, clear forms. Absolutely no text, numbers, lines pointing to objects, legends, signatures, or watermarks.
  - [Клетка листа](../src/main/resources/static/articles/what-is-a-cell/images/plant.avif), исходник `exec-2253fd3e-c06a-4e81-b1ec-a614b54d8355.png`.
    - Запрос: Original scientific educational illustration for a biology field guide. Landscape 3:2. One mature green leaf mesophyll cell, fully visible horizontal cross section viewed straight on. Rounded polygon, substantial pale olive cellulose wall, thin inner teal plasma membrane, thin peripheral cytoplasm. A SINGLE huge central clear pale water-blue vacuole occupying ~70% area enclosed by its own delicate membrane. A lavender nucleus with darker nucleolus squeezed against left edge in cytoplasm outside vacuole. Along periphery in cytoplasm show several emerald oval chloroplasts cut open with tiny stacks of dark green thylakoid discs, and a few much smaller orange mitochondria showing cristae. Absolutely no organelles inside vacuole. Isolated on empty pure white paper with a slim clean margin all around. Exquisite hand-painted transparent watercolor and fine colored pencil stippling, rich natural pigments, delicate precise edges and dimensional shading, simplified for young readers, clear forms. Absolutely no text, numbers, lines pointing to objects, legends, signatures, or watermarks.

- Шесть поясняющих схем той же статьи нарисованы программно из векторных примитивов SVG. Сторонних изображений и загруженных референсов нет. Исходники схем совпадают с опубликованными файлами.
  - Перенос через мембрану — [gate-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/gate-ru.svg) и [gate-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/gate-en.svg).
  - Синтез белка — [protein-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/protein-ru.svg) и [protein-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/protein-en.svg).
  - Копирование ДНК — [copies-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/copies-ru.svg) и [copies-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/copies-en.svg).
  - Митоз — [mitosis-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/mitosis-ru.svg) и [mitosis-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/mitosis-en.svg).
  - Цитокинез — [split-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/split-ru.svg) и [split-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/split-en.svg).
  - Деление бактерии — [bacteria-ru.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/bacteria-ru.svg) и [bacteria-en.svg](../src/main/resources/static/articles/what-is-a-cell/diagrams/bacteria-en.svg).

Иллюстрации для статей об осьминоге и пчёлах созданы встроенным ImageGen 9 декабря 2026 года без загруженных референсов. Изображения уменьшены до 1200 × 800 и переведены в AVIF. Водяных знаков и узнаваемых заимствований при просмотре не обнаружено.

- [Осьминог на каменистом дне](../src/main/resources/static/images/five-unique-water-dwellers-octopus.avif), исходник `exec-fd7018d2-914a-4693-8c62-4995fa22c117.png`.
  - Запрос: Use case: scientific-educational. Asset type: in-article illustration for Prokhover. Original landscape 3:2 natural history illustration of one common octopus underwater against a mottled rocky seabed, visually showing camouflage by closely matching warm brown and gray rock colors. The raised mantle, one eye, and the arms should make it clearly recognizable even at a small size. Restrained documentary-style lighting and natural detail. No text, graphics, brands, or watermarks. No supplied references.
- [Пчела на жёлтом цветке](../src/main/resources/static/images/bees-small-part-of-huge-system-pollination.avif), исходник `exec-c75b0fbf-bfec-4d98-98ec-12404b01006b.png`.
  - Запрос: Use case: scientific-educational. Asset type: in-article illustration for Prokhover. Original landscape 3:2 natural history illustration of one honey bee collecting pollen from a single open yellow flower. Show the bee touching the stamens, with a little golden pollen visible on its hairy body. Natural anatomy, gently blurred green background, soft daylight, editorial macro composition. No text, graphics, brands, or watermarks. No supplied references.

- Схема двух интервалов между щелчками маятника нарисована вручную средствами CSS, без внешних изображений. Исходники и разметка — [learning.css](../explore-mode/src/main/resources/static/css/learning.css) (класс `lesson-steps ticks`), [русская](../explore-mode/src/main/resources/explore/timepieces/ru.md) и [английская](../explore-mode/src/main/resources/explore/timepieces/en.md) версии.
- Шкала вылета, сравнение моментов и положения груза при разгоне и торможении созданы вручную средствами HTML и CSS без сторонних изображений. Исходники и опубликованная разметка — [ru.md](../explore-mode/src/main/resources/explore/crane/ru.md), [en.md](../explore-mode/src/main/resources/explore/crane/en.md), [learning.css](../explore-mode/src/main/resources/static/css/learning.css) (классы `crane-distance`, `crane-moments`, `crane-swing`).
- Дополнительные схемы механики выполнены вручную в коде сайта: [анкерный спуск](../laboratory-ui/src/experiments/mechanics/timepieces/index.tsx), [единая схема редуктора, распределительной пары и валков](../laboratory-ui/src/experiments/mechanics/gearbox-and-rolling-mill/index.tsx), [башенный кран с лебёдкой и шкалой вылета](../laboratory-ui/src/experiments/mechanics/crane/crane-scene.tsx) и [переплетение нитей](../laboratory-ui/src/textile.tsx). Сторонние графические материалы не использованы.

- Для статьи «Зима под микроскопом» использованы предоставленные автором сайта в задаче публикации материалы. На изображениях нет видимых водяных знаков или указаний на другого автора. Способ создания и сведения о референсах не указаны.
  - [Кристалл снега](../src/main/resources/static/articles/winter-under-the-microscope/images/snowflake.avif), исходник `codex-clipboard-ac1a9f7b-4889-4aca-90d9-ce7a4b6176da.png`. Переведён в AVIF, для карточек подготовлены уменьшенные копии.
  - [Морозные узоры на стекле](../src/main/resources/static/images/winter-under-the-microscope-window.avif), исходник `codex-clipboard-d18b8325-4b14-49c6-b1cd-18fe12d71439.png`. Уменьшен и переведён в AVIF.
  - [Снег под подошвой, русские подписи](../src/main/resources/static/articles/winter-under-the-microscope/diagrams/snow-ru.avif), исходник `codex-clipboard-ca710e16-ac52-437f-b33a-a98c71a666c7.png`. Уменьшен и переведён в AVIF.
  - [Снег под подошвой, английские подписи](../src/main/resources/static/articles/winter-under-the-microscope/diagrams/snow-en.svg) — оригинальная векторная схема из геометрических фигур. Повторяет объясняемую в предоставленной иллюстрации физику. Сторонние графические материалы не использованы.

- [Баки и лампа в лаборатории вечного движения](../laboratory-ui/src/experiments/mechanics/perpetual-motion/index.tsx) — собственная интерактивная схема SVG из геометрических фигур, написанная вручную без сторонних изображений. Исходник в компоненте урока, публикация в модуле лаборатории на `/learning-mode/perpetual-motion` и `/en/learning-mode/perpetual-motion`.
- Шесть поясняющих схем урока о вечном двигателе нарисованы для Prokhover вручную без загруженных изображений и опубликованы в AVIF: [подшипник](../explore-mode/src/main/resources/static/images/learning/perpetual-bearing.avif), [путь энергии](../explore-mode/src/main/resources/static/images/learning/perpetual-energy.avif), [колесо с грузами](../explore-mode/src/main/resources/static/images/learning/perpetual-weights.avif), [магнит и шарик](../explore-mode/src/main/resources/static/images/learning/perpetual-magnet.avif), [водяное колесо](../explore-mode/src/main/resources/static/images/learning/perpetual-water.avif) и [тепловой двигатель](../explore-mode/src/main/resources/static/images/learning/perpetual-heat.avif). Исходники SVG с соответствующими названиями хранятся в [illustrations/perpetual-motion](../explore-mode/illustrations/perpetual-motion/).

- [Стенд с маховиком, валом, опорой и электромотором](../explore-mode/src/main/resources/static/images/learning/perpetual-test-stand.avif) создан встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-1b749ff1-a225-4b63-9dfa-36a86558430b.png` кадрирован по прозрачному полю и переведён в AVIF. Запрос: учебная иллюстрация на прозрачном фоне, стальной диск на общем валу справа, подшипник посередине, ребристый электромотор с кабелем слева, диск перпендикулярен валу. Проверено положение вала, опоры и ступицы. Схемы стенда и неработающих проектов написаны для сайта в [perpetual.tsx](../laboratory-ui/src/perpetual.tsx) и [perpetual-ideas.tsx](../laboratory-ui/src/perpetual-ideas.tsx) без заимствованных иллюстраций.

Иллюстрации урока «Простейшие орудия» перерисованы встроенным ImageGen 7 декабря 2026 года по музейным и научным референсам. Исходники кадрированы по прозрачному полю и переведены в AVIF. В обеих локализациях указаны авторы, источники, лицензии и изменения.

- [Отбойник, ядрище и отщеп](../explore-mode/src/main/resources/static/images/learning/tools-stone-flake.avif), исходник `exec-87918797-813b-4887-a599-aee245e607cf.png`. Загруженный референс — [Oldowan toolkit](https://commons.wikimedia.org/wiki/File:Oldowan_toolkit.jpg), Suyash Dwivedi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Запрос: три отдельные каменные формы по экспонатам, с сохранением зернистой фактуры и следов сколов. Иллюстрация лицензирована на тех же условиях.
- [Деревянное копьё](../explore-mode/src/main/resources/static/images/learning/tools-wooden-spear.avif), исходник `exec-2c108458-c7c7-4d1f-a5ff-a93e8b4d0065.png`. Загруженный референс — [Schöningen wooden artifacts Lower Palaeolithic](https://commons.wikimedia.org/wiki/File:Sch%C3%B6ningen_wooden_artifacts_Lower_Palaeolithic.jpg), Matthias Vogel, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Запрос: музейная перерисовка предмета VI с археологической таблицы, горизонтально, без масштаба и подписей.
- [Каменный топор](../explore-mode/src/main/resources/static/images/learning/tools-stone-axe.avif), исходник `exec-4ffb7f9c-8687-4a03-bf78-2d37a811fc68.png`. Загруженный референс — [выставка каменных орудий из Винельца](https://commons.wikimedia.org/wiki/File:HMB_Steinaxtmanufaktur_Vinelz_Jungsteinzeit_2700_BC.jpg), фотография Sandstein, Исторический музей Берна, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Запрос: только крайний справа собранный музейный образец, отдельно от витрины, с деревянной рукоятью, проходящей через отверстие в камне.
- [Сверление и пропил](../explore-mode/src/main/resources/static/images/learning/tools-drill-saw.avif), исходник `exec-7bb52e51-8545-4e69-8031-cd1d8514a017.png`. Загруженные референсы — [Cutting the greenstone with a flint blade](https://doi.org/10.1371/journal.pone.0292954.s007) и [Drilling of rectangular roughout](https://doi.org/10.1371/journal.pone.0292954.s008), материалы Thuesen et al. (2023), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Запрос: совместить две перерисованные сцены на прозрачном фоне и сохранить масштаб инструментов и точку контакта с заготовкой.

- [Зола и масло в раннем мыловарении](../explore-mode/src/main/resources/static/images/learning/soap-history.avif) — оригинальная условная иллюстрация к уроку о мыле, созданная встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-ec65fcc9-6b66-4b88-99f7-46bfd51e5cd8.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос в этой задаче: натюрморт с древесной золой в глиняной миске, горшком с нагретой смесью и кувшином масла на прозрачном фоне, в стиле раскрашенной гравюры без надписей.

- [Мыльная масса, форма и бруски](../explore-mode/src/main/resources/static/images/learning/soap-making.avif) — оригинальная иллюстрация к уроку о мыле, созданная встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-187714e0-b514-4616-9a6e-809f9a3b47aa.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос в этой задаче: два состояния при изготовлении мыла, заливка густой массы в прямоугольную форму и затвердевший брусок с тремя отрезанными кусками, в стиле раскрашенной гравюры на прозрачном фоне без надписей.

- [Упор и линейка](../explore-mode/src/main/resources/static/images/learning/tools-lift.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-dd1e7624-1c2f-4e20-aa8b-244a348bd456.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original educational field-book engraving against a genuinely transparent background. A single clear side-on tabletop mechanics demonstration: a stiff flat light-wood ruler rests on top of a small round pencil oriented perpendicular to the ruler, seen mostly as a small round cross section, closer to the left ruler end than the right. A plain green rectangular eraser sits on the short left end. On the right a single natural human index finger presses down on the long free end, which is slightly down, and the eraser is visibly rising on the short left end. Show all exactly three named objects and finger cleanly, whole isolated silhouette, restrained watercolor over fine ink hatching, muted sepia moss and ochre. No writing or tick marks on ruler, no text, arrows, numbering, frame, brand or watermark. Wide 2:1, no background and no horizontal support surface except a short hint of tabletop underneath.

- [Удар киянки по колышку](../explore-mode/src/main/resources/static/images/learning/tools-peg.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-4aa23ae7-5bb4-49d1-a2a8-013f3d5492d3.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original educational field-book illustration, side view close-up of simple campsite equipment. A single ordinary wooden mallet with a cylindrical blunt head is held just over the broad flat head of one short sturdy light tan wooden tent stake that has already started into a low irregular cross-section of brown compact soil. A narrow offset behind the mallet suggests clearance, make direction obvious through orientation only. Show clean alignment vertically from head to stake; optional natural hand gripping end of horizontal handle, avoid other people or fingers near stake. Toned sepia graphite fine stipple and restrained watercolor. Whole isolated silhouette, genuine transparent background. No text, numbers, arrows, surrounding scenery, brands, frame or watermark.

- [Дверной клин](../explore-mode/src/main/resources/static/images/learning/tools-wedge.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-34c29190-5c34-4629-8f62-96a395611afd.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original educational ink-and-watercolor side-cutaway vignette of a wooden interior door at nearly closed height, short segment of the door bottom and level floor shown in profile. A single ochre triangular doorstop wedge between floor and lower edge of door, thick at exposed left end and thin on right under the door; make the triangle large, readable, resting flat on floor. Show the highlighted contact area with distinct edges so viewer can see how the wedge fits between floor and door. Simple technical field-book engraving in muted walnut and golden ochre, narrow ground strip and full object isolated in the centre on genuine transparency. No text, pointers or arrow marks, no number, watermark, frame, logo or extra device.

- [Масляная плёнка до и после ополаскивания](../explore-mode/src/main/resources/static/images/learning/soap-grease.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-4e44bab8-8151-4ba4-8fad-da125815de64.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original educational field-book vignette. Two views side by side of the same off-white ceramic plate with the same small amber oily smear in the centre; on left before rinsing with a plain amber glossy thin translucent patch, on right after a water rinse with many small blue-clear water beads on the still visible amber oily patch, very readable contrast of oil vs water. Clean top/three-quarter view, whole plates contained and equal sizes with distinct uncluttered compositions. Fine warm sepia ink engraving and restrained amber and blue watercolor, isolated on genuinely transparent background. No text, arrows, panel border, numbers, branding, watermark or hands.

- [Намыливание и ополаскивание рук](../explore-mode/src/main/resources/static/images/learning/soap-rinse.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-ed71d03a-e4b9-43c8-8d2b-582424017e1e.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original handwashing field-guide illustration with two clear small adjoining scenes on transparent background. Left: two anatomically plausible natural adult hands rubbed together and covered in thin white soap lather, complete hands visible. Right: analogous hands under simple metal tap with thin visibly flowing blue water stream washing the foam away. Show actual handwashing gesture in each, no face or clutter, use broad readable silhouette that works on phone. Fine natural history engraved lines, subdued cream lather and blue water, muted sepia washes. Isolated on real transparency, no text, labels, digits, arrows, borders, brand or watermark. Wide landscape.

- [Сравнение двух банок](../explore-mode/src/main/resources/static/images/learning/soap-jars.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-7829d37a-9ca1-43ec-9514-a421c8f946ae.png` кадрирован по прозрачному полю и переведён в AVIF.
  - Запрос: Original accurate science field-book illustration, a side-by-side comparison of two identical straight clear glass jars at equal scale with simple lids and the same fill height against a genuinely transparent background. Left jar: clear pale blue water topped by one clearly distinct thin amber oil layer floating across the top. Right jar: still dispersed pale amber cloudy liquid throughout below a narrow band of fine white foam, clearly no separate yellow oil layer on top. Jars standing side by side, isolated equal visual weight, no tray, no other vessels. Fine ink etching and restrained amber and teal watercolor, strong readable level lines, whole jars fully visible. No text, arrows, digits, logos, panel boxes or watermark.

- [Редуктор и прокатный стан](../explore-mode/src/main/resources/static/images/learning/rolling-theory.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-072250a2-1e4f-422d-9a36-14891ef5826e.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена нарисована вручную в [rolling.tsx](../laboratory-ui/src/rolling.tsx).
  - Запрос: Original engineering field-book illustration, wide horizontal. Compact open pair of clearly meshing brass spur gears on the left, the driver smaller and output larger, with strong curved graphite hatching. Beside it on the right, a recognizable miniature two-high rolling mill showing two smooth stacked horizontal rollers in steel side frames. An orange copper strip visibly goes horizontally through the narrow nip; thicker on the left of the rollers and thinner on the right. Two discrete mechanisms in an original composition, no connecting belt required. Fully contained wide silhouettes, restrained ochre, slate, warm copper. True transparent background. No text, numbers, labels, arrows, people, brands, watermarks or backgrounds.

- [Ткацкий станок и швейная машинка](../explore-mode/src/main/resources/static/images/learning/textile-theory.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-46d58fe3-88f4-4603-a762-96d52ec0cbf6.png` кадрирован по прозрачному полю и переведён в AVIF. Векторные сцены написаны для сайта в [loom-scene.tsx](../laboratory-ui/src/loom-scene.tsx) и [sewing-scene.tsx](../laboratory-ui/src/sewing-scene.tsx), без заимствованных иллюстраций. Принцип работы сверен с материалами Смитсоновского института о [ткацком челноке](https://www.americanhistory.si.edu/collections/object/nmah_640517) и [швейном крючке](https://www.americanhistory.si.edu/collections/object/nmah_1071027).
  - Запрос: Original field-book engineering illustration, wide landscape side-by-side of two recognizable textile machines. Left: a simple historical wooden handloom with a rectangular upright wooden frame, evenly spaced taut lengths of cream warp and one shuttle near the central fabric, with a woven blue-grey strip visible. Right: an antique unbranded cast iron domestic sewing machine side view with recognizable arch, handwheel and vertical needle touching two layers of folded terracotta fabric. Muted walnut, graphite, slate and terracotta, restrained watercolor over precise sepia ink engraving. Keep two clean fully contained silhouettes with physical details readable. Truly transparent background. No text, numbers, labels, arrows, people, frames outside the objects, watermarks, logos or brands.

- [Промышленный маховик](../explore-mode/src/main/resources/static/images/learning/flywheel-theory.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-26f773e1-aec5-4114-bd72-438bd05647a3.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена нарисована вручную в [rotors.tsx](../laboratory-ui/src/rotors.tsx).
  - Запрос: Original wide educational technical natural-history engraving of one heavy old-style industrial flywheel in three-quarter side view. Thick solid cast-iron outer rim, thin curved spokes and a clearly visible horizontal axle on a pair of small bearing mounts. A single isolated mechanical assembly; thick rim must read as the main mass. Small ochre collar on the axle, blue-grey graphite and muted warm sepia stipple. Whole object in frame with a few transparent margins. Transparent background, no text, label, arrow, people, measurements, backdrop, watermark or brands.

- [Ножная швейная машинка Singer](../explore-mode/src/main/resources/static/images/learning/flywheel-treadle.avif) — Fungus Guy, [Singer sewing machine Sault Museum](https://commons.wikimedia.org/wiki/File:Singer_sewing_machine_Sault_Museum.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Фотография кадрирована вокруг машинки и педального привода, уменьшена и переведена в AVIF. Атрибуция есть в обеих версиях урока.

- [Диск с опорами и подшипниками](../explore-mode/src/main/resources/static/images/learning/perpetual-theory.avif) создано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-63614bc4-fe4a-424b-9f97-6d6342d5a735.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена нарисована вручную в [rotors.tsx](../laboratory-ui/src/rotors.tsx).
  - Запрос: Original technical textbook illustration, a freely spinning demonstrator rotor on small plain bearing blocks as a single centered engineering object. Dark sage-graphite four-spoke disk with rounded outer rim and a clearly visible horizontal axle resting on two bronze-toned supports. One small patch of warm orange shading around an axle bearing suggests heat qualitatively without flames, without smoke, and without adding an external power source. Distinct from a large factory flywheel. Accurate restrained colored printed engraving with fine ink hatching, clear silhouette, all margins free. Genuine transparent background. No words, numerals, arrows, logos, frame, background or watermark.

- [Велосипед с цепной передачей](../explore-mode/src/main/resources/static/images/learning/bicycle-theory.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-cbba0d39-0075-42fa-a518-d5cb63fe5eeb.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена нарисована вручную в [bicycle.tsx](../laboratory-ui/src/bicycle.tsx).
  - Запрос: Original vintage engineering encyclopedia illustration of one everyday unbranded bicycle, complete accurate right-side drivetrain profile. Rear wheel at left, front wheel at right. Balanced thin dark moss green steel diamond frame, clean wire spokes, black tyres. Show an ochre front chainring at crank on the lower middle of the frame with a pedal and a clearly visible taut metal chain running as a top and bottom loop from it to the rear sprocket at the centre of rear wheel. Front chainring visibly larger than rear sprocket. Simple single-ratio town bicycle with no derailleur; near side crank depicted without obscuring sprockets. Side elevation, neutral scale, fully contained. Muted sage, walnut, warm cream metallic shading, finely hatched ink illustration, technical clarity, restrained watercolor. Truly transparent background. No text, numbers, legend, arrows, bicycle branding, frames, or other objects.

- [Маятниковые часы с гирей](../explore-mode/src/main/resources/static/images/learning/pendulum-theory.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-5fad471c-be88-477e-bd72-0b0449b774b9.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена нарисована вручную в [timepieces.tsx](../laboratory-ui/src/timepieces.tsx).
  - Запрос: Original technically clear engraved natural history educational picture of one antique unbranded weight-driven pendulum clock shown in frontal cutaway with open glass front. Recognizable rectangular warm dark walnut cabinet and circular ivory analog dial at top with simple dark tick marks and three hands without numerals. Beneath the dial an exposed large brass toothed escapement wheel and tiny dark anchor shape above it, one long central slender pendulum rod with broad round brass bob at the lower end. A separate cord with a cylindrical brass driving weight hangs beside the rod visibly left of it, and stays distinct from the bob. Engraved ink hatching, muted warm sepia and ochre, light restrained watercolor, readable forms. Only one object fully in frame. Truly transparent background outside the mechanism. No words, numerals, arrows, framing graphic, branding, people, or watermarks.

- [Башенный кран с горизонтальной стрелой](../explore-mode/src/main/resources/static/images/learning/tower-crane.avif) сгенерирован встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-620303df-645f-404c-998c-2d72764dd830.png` кадрирован по прозрачному полю и переведён в AVIF. Векторная сцена демонстрации и лаборатории нарисована вручную в [crane-scene.tsx](../laboratory-ui/src/crane-scene.tsx).
  - Запрос: Original engineering field-book illustration of a flat-top tower crane, true left-to-right side elevation with no foreshortening. Clear warm yellow steel lattice tower rising from a single concrete base at roughly x=31% of the canvas, small dark windowed operator cab near the top. On top one long horizontal triangular lattice main jib extends to the right almost to the edge, a much shorter counter-jib extends left with a visible stack of dark counterweights beneath its end. On the main horizontal jib at roughly 72% of canvas width, a distinct small steel trolley straddles the lower rail and a thin vertical cable hangs down from it. The cable connects to a visible metal hook at the top of two slings supporting one brown rectangular wooden crate, suspended well above the base level. Only one crane and one load. Delicately inked engineering engraving with muted ochre-and-tan watercolor and subtle depth only from shading. Center the complete silhouette with generous breathing room on all sides. Genuine transparent background with no ground beyond footings. No text, numbers, arrows, lines for labels, brand names, foreground people, frames, or mimicking any existing illustration. Wide landscape format. Accurately distinguish the long load arm from short counterweight arm.

- Векторная сцена рычага для демонстрации и лаборатории нарисована вручную в [lever-scene.tsx](../laboratory-ui/src/lever-scene.tsx). SVG собирается из примитивов в React и раздаётся в сборке лаборатории. Сторонние рисунки и референсы отсутствуют.

- [Выбор места выше ложбины](https://github.com/vladznu01-afk/prokhover/blob/4f82377/explore-mode/src/main/resources/static/images/learning/housing-site.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-4de0ec48-6f17-4176-b5e2-ef719354e54b.png` кадрирован по прозрачному полю и переведён в AVIF.
  Запрос: «Original textbook vignette for an outdoor encyclopedia. One wide clean oblique terrain cross-section at small scale, from shallow grassy natural drainage dip on the left with a narrow blue trickle and puddle to a broad gently raised, nearly level dry terrace on the right, with a bright camping mat set horizontally on the upper terrace to show the prospective sleeping area, small gravel at terrace edge. Compare positions in one continuous cross-section with no steep mountain, no structure, no people. Contemporary editorial scientific hand drawing, precise fine ink hatch and restrained ochre, moss, blue watercolor. Entire isolated soil slice with a crisp boundary visible and truly transparent background. No text, numbers, arrows, borders, panel dividers, brands or watermarks.».

- [Двускатный тент из одного полотна](https://github.com/vladznu01-afk/prokhover/blob/4f82377/explore-mode/src/main/resources/static/images/learning/housing-tarp.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-28e0a0b4-fd21-4188-8b34-f51c420d41a8.png` кадрирован по прозрачному полю и переведён в AVIF.
  Запрос: «Original outdoor skills encyclopedia: clear three-quarter view of a single extremely basic open-ended A-frame camping tarp. One olive rectangular sheet folded over exactly one taut orange ridgeline between two solid inline wooden trunks. Two straight sloping faces run from that single central ridge down to four corners anchored with short guy cords and stakes in the ground. Show the triangular open near end clearly, especially the ridge rope continuing out both ends to the trees. No framed walls, no timbers under roof, no base, no human. Tiny restrained patch of bare ground and short trunks as needed. Wide centered composition, fine ink hatching with warm neutral watercolor, clean well separated silhouette, genuinely transparent background. No text, numbers, arrows, borders, brands or watermarks.».

- [Слои спального места](https://github.com/vladznu01-afk/prokhover/blob/4f82377/explore-mode/src/main/resources/static/images/learning/housing-floor.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-5d90944b-4620-4894-b14c-90c1032884a4.png` кадрирован по прозрачному полю и переведён в AVIF.
  Запрос: «Original educational diagram vignette: isometric exploded close-up of simple outdoor sleeping gear, in exactly three distinct horizontal layers floating with small consistent gaps: lowest patch of flat dark soil, above it one thin rectangular amber waterproof groundsheet, then a clearly thicker sage green insulated foam sleeping pad, topped by a simple folded rust colored sleeping bag. The ground patch is the base support; only 3 pieces of gear, distinctly separated, aligned, no extra spare layer. Groundsheet smaller than sleeping area with corners tucked under. Detailed fine ink hatching and restrained watercolor, same tones as a field notebook encyclopedia. Wide composition, genuine transparent background, no text, legends, arrows, numerals, frame, branding, watermark or people.».

- [Проверка края тента под дождём](https://github.com/vladznu01-afk/prokhover/blob/4f82377/explore-mode/src/main/resources/static/images/learning/housing-check.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-78ec0a8e-db68-4398-80ef-e9f0709d380c.png` кадрирован по прозрачному полю и переведён в AVIF.
  Запрос: «Original outdoor field guide technical illustration. Wide single detailed close-up of a simple pitched olive camping tarp eave and outward guyline tied to one angled stake, on grassy flat ground. A handful of rain beads visibly fall from taut sloping fabric's low edge outside the shelter, away from a little orange sleeping pad underneath, with a small puddle only outside the roof drip edge. Show fabric slopes down from upper left to lower right, boy scout A-frame style, distinct anchor detail foreground. Cropped section only, no people, no flame. Clean fine engraved ink and delicate muted watercolor, isolated vignette with real transparent background. No text, digits, arrows, frames, logos or watermarks.».

- [Разрез склона и выход подземной воды](../explore-mode/src/main/resources/static/images/learning/finding-water.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-1e606c31-ef93-4bc7-a879-eaf3389a9590.png` переведён в AVIF с сохранением прозрачности.
  - Запрос: Use case: scientific-educational. Transparent atlas illustration, wide 3:2: a cutaway landscape with a hillside, a small spring emerging where a permeable sandy layer meets dark impermeable clay, and one shallow flowing stream. Show the soil cross-section and infiltration path naturally with blue water and pale tan layers. Fine sepia engraving, muted earth and sage tones, delicate stippling, original illustration. No labels, lettering, arrows, icons, frames, people or watermarks. All objects disconnected from canvas edge and background truly transparent. No references.

- [Каменный молоток, клин и рычаг](../explore-mode/src/main/resources/static/images/learning/simple-tools.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-08f6efb2-d1e6-4ff0-a1db-0c131d8ca87a.png` переведён в AVIF с сохранением прозрачности.
  - Запрос: Use case: scientific-educational. Transparent landscape 3:2, original hand-colored engraving of three separated everyday ancient workshop tools laid out horizontally with ample space, equal scale: left a rounded stone hammer beside a wooden block, center one blunt wooden wedge seated in a shallow split in a log (no sharp knife), right a long simple wooden lever on a stone fulcrum nudging a small round stone. Ochre wood, charcoal fine crosshatching, quiet sage-gray stone. No weapons, people, labels, arrows, edges, frame or watermark. True transparent background. No references.

- [Каркас, скаты крыши и приподнятый настил](../explore-mode/src/main/resources/static/images/learning/simple-housing.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-c0cd15f7-f264-414d-8718-3ce043f2d61f.png` переведён в AVIF с сохранением прозрачности.
  - Запрос: Use case: scientific-educational. Transparent wide 3:2 editorial atlas drawing of a humble rectangular timber shelter in a clear three-quarter cutaway: steep pitched roof of overlapping wood shingles, visible structural vertical posts, raised wooden floor, one open side that lets reader see these parts. Gentle pale ochre with crisp old natural history engraving linework and minimal ground patch. Single object centered with broad transparent margins. No scale figures, text, letters, pointers, panels, backdrop or watermark. No references.

- [Молекулы мыла вокруг капли жира](../explore-mode/src/main/resources/static/images/learning/soap.avif) сгенерировано встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-24a3a99f-8f16-46c8-9277-0589344616ae.png` переведён в AVIF с сохранением прозрачности.
  - Запрос: Use case: scientific-educational. Transparent wide 3:2 original educational natural history engraving of a single soap molecule schematic, repeated five times around a small ochre oil droplet in clear invisible water: each molecule has exactly one large round turquoise water-friendly head pointing outward away from droplet and one simple thin curved dark tail pointing inward into golden oil. Thick enough to see at mobile size, muted sepia stipple and sage teal. One conceptual micelle only, no chemical formulas, labels, arrows, words, panels, frames or watermark. True transparent background. No references.

- [Диптих с телефоном и книгой](../src/main/resources/static/articles/why-we-make-and-break-new-years-resolutions/images/habit-cues.avif) сгенерирован встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-a4f3aaf0-88d0-4121-9f67-71f0f589084a.png` переведён в AVIF. Диаграммы и схемы урока созданы для Prokhover вручную из HTML и CSS по данным упомянутых в статье исследований и условным примерам. Исходники — статья `why-we-make-and-break-new-years-resolutions` в [русском](../src/main/resources/content/articles/why-we-make-and-break-new-years-resolutions/ru.md) и [английском](../src/main/resources/content/articles/why-we-make-and-break-new-years-resolutions/en.md) файлах и [стили диаграмм](../src/main/resources/static/articles/why-we-make-and-break-new-years-resolutions/article.css).
  - Запрос: Use case: scientific-educational. Original editorial photo diptych, widescreen landscape, for a psychology article explaining how visible cues affect habits. Two connected, equal shots of exactly the same unoccupied dining-table corner after dinner, from exactly the same overhead three-quarter camera angle. Clear thin cream vertical gutter at center. On the left panel, one smartphone lies face up and is the closest reachable object next to an empty dinner plate, and no book is on the tabletop. On the right panel, in the same position nearest the same empty plate lies one open paperback, and no phone is visible. The same warm oak table, amber lamp and plain ceramic cup appear at the outer edges of both frames, understated lived-in winter interior. Keep the two highlighted objects large and near center of their own panel for small-screen legibility. No hands, people, legible text, logos, labels or watermark. Original imagery, no reference images.

- [Обложка статьи о карточных комиссиях](../src/main/resources/static/images/card-payment-fees-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-a1a3f6fa-4077-4f33-b01d-95038f254c19.png` переведён в AVIF, для обложки созданы версии 320, 640 и 960 пикселей.
  - Запрос: Use case: photorealistic-natural. Original 3:2 feature photo for Prokhover's beginner article explaining how card payments and fees work. Close-up editorial view at a small bakery counter: a customer's natural hand is holding a plain dark forest-green payment card just above a generic black contactless payment terminal, with an out-of-focus paper bag and warm window light in the background. Make the card and the terminal the readable central subjects with space around them for cropping. Realistic wood and soft shadows. No legible card data, brands, recognizable manufacturer features, text, logo or watermark. No reference images.

- Схема авторизации и диаграмма комиссий собраны вручную для Prokhover из HTML и CSS на условных данных. Исходники — статья `where-card-payment-fees-go` в [русском](../src/main/resources/content/articles/where-card-payment-fees-go/ru.md) и [английском](../src/main/resources/content/articles/where-card-payment-fees-go/en.md) файлах и [стили диаграмм](../src/main/resources/static/articles/shared/money-diagram.css). Сторонние иллюстрации и референсы не использовались.

- [Обложка статьи о деньгах](../src/main/resources/static/images/what-is-money-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-de876e69-5071-4b42-85ec-6435c8f5430f.png` переведён в AVIF, для обложки созданы версии 320, 640 и 960 пикселей.
  - Запрос: Use case: photorealistic-natural. Original 3:2 feature photo for Prokhover's plain-language article about money and currencies. Close overhead view of a few clearly different everyday circulation coins of varied metal and size, a small folded generic banknote in softly muted green with abstract engraved patterns with no legible denominations or faces, and the corner of an open blank shop ledger on warm textured ivory paper. A restrained editorial still life with light from a window, honest surface wear, main objects arranged in the center for responsive cropping, good contrast. No exact reproductions of currency designs, no brands, watermarks or lettering. No reference images.

- Схемы для статьи о деньгах собраны вручную для Prokhover из HTML и CSS. Исходник — статья `what-is-money` в [русском](../src/main/resources/content/articles/what-is-money/ru.md) и [английском](../src/main/resources/content/articles/what-is-money/en.md) файлах и [стили схем](../src/main/resources/static/articles/shared/money-diagram.css). Сторонние иллюстрации и референсы не использовались.

- [Обложка статьи о статистике](../src/main/resources/static/images/what-is-statistics-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-149fdb7a-21c3-410e-a76c-a0a70111ec28.png` переведён в AVIF, для обложки созданы версии 320, 640 и 960 пикселей.
  - Запрос: Use case: photorealistic-natural. Landscape 3:2 feature photo for Prokhover's beginner article on statistics. Overhead editorial photograph of a warm off-white worktable, with carefully arranged small matte wooden cubes in muted teal and one warm ochre column forming a clear physical bar chart on lightly gridded cream paper, a sharp pencil set to one side and a small stack of unused cubes. The bars are simple physical objects with authentic shadows, the composition is quiet, high-end science magazine aesthetic with soft side daylight and a hint of paper texture. Keep the graph centered for responsive cropping. Original scene with no references; no written text, lettering, numerals, people, brands or watermarks.

- Четыре диаграммы статьи о статистике отрисованы для Prokhover вручную в SVG на условных данных. Исходники находятся в [общих осях и шкалах](../src/main/resources/static/articles/what-is-statistics/diagrams/charts.svg) и в статье `what-is-statistics` в [русском](../src/main/resources/content/articles/what-is-statistics/ru.md) и [английском](../src/main/resources/content/articles/what-is-statistics/en.md) файлах. Сторонние изображения и референсы не использовались.

- Обложка [new-years-resolutions-psychology-cover.avif](../src/main/resources/static/images/new-years-resolutions-psychology-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-3b964a46-0e96-4fbc-b01e-6d120a31d3cf.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: photorealistic-natural. Original 3:2 editorial photograph for an evidence-based psychology article about following through on New Year's resolutions. In a lived-in apartment on a quiet January weekday evening, a closed work laptop, house keys and a small paperback with an unmarked cover sit together beside a steaming plain ceramic cup. A wall calendar is softly out of focus with no legible text, a winter-blue window behind, a single warm lamp lighting the book. Small domestic scene that visually suggests the choice between work spillover and a reading habit. Center the book and cup for responsive cropping. Sophisticated, naturalistic color and texture, soft evening light, no people, no readable text, numbers, logos or watermarks. No reference images.

- [Обложка курса Linux и 18 схем с английскими надписями](../it/src/main/resources/static/it-assets/images/linux/) нарисованы для Prokhover программно через Pillow и используются в обеих версиях курса. Имена файлов соответствуют функциям и ключам в [скрипте с исходной композицией и текстами](../scripts/build-linux-course-diagrams.py). Сторонние иллюстрации и референсы не использованы. Надписи набраны системными Arial и Courier New, файлы шрифтов в репозиторий не добавлялись. Обложка и схемы сохранены в AVIF.

- Обложка [christmas-tree-tradition-cover.avif](../src/main/resources/static/images/christmas-tree-tradition-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-16703e8e-7087-4f27-b3c2-b401519ea548.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: historical-scene. Wide 3:2 editorial illustration showing an imagined early seventeenth-century Alsatian home at winter twilight. One small fir with red apples and folded colored paper roses, set upright by a simple timber bench, candlelight from a lantern on the bench, rough plaster and a plain wooden window behind, restrained handmade decorations, centered full tree and floor, lived-in historical material realism. No glass baubles, electric lights, modern objects, people, readable text, logos, or watermark. Original scene with no reference images.

- Обложка [santa-claus-history-cover.avif](../src/main/resources/static/images/santa-claus-history-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-16d7a416-c0c6-4327-88d7-45d4525dc520.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: historical-scene. Wide 3:2 original editorial illustration of a warmly smiling, heavyset white-bearded winter gift-bringer in a plain deep red wool coat and hat with cream trim, carrying a simple cloth sack past a snow-covered village doorway at twilight. Subdued natural lighting from window and street, gently textured painterly realism, centered three-quarter composition. Generic traditional folklore figure, original face and pose, no resemblance to any specific advertisement or artwork. No logos, products, lettering, or watermark.

- Обложка [world-new-year-traditions-cover.avif](../src/main/resources/static/images/world-new-year-traditions-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-91e2283e-5509-4414-99f0-fc3de094532b.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: photorealistic-natural. Wide 3:2 editorial photograph, an original still life for a worldwide New Year traditions feature. Exactly one tidy row of twelve pale green grapes on a small ceramic plate beside a partial pomegranate and folded ivory napkin on a dark midnight-blue linen table. Dim warm holiday light and distant city bokeh, an elegant but lived-in table, realistic natural materials, objects centered to survive responsive crops. No people, hands, signage, lettering, branding or watermark.

- Обложка [history-of-christmas-cover.avif](../src/main/resources/static/images/history-of-christmas-cover.avif) сгенерирована встроенным ImageGen 7 декабря 2026 года без загруженных референсов. Исходник `exec-86839c5a-1545-4bd6-aa9c-65ff2102672b.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: historical-scene. Wide 3:2 editorial illustration for a history of Christmas feature. A plausible mid-1840s British parlor at dusk with a small fir on a table, candles and simple paper ornaments, a blank illustrated greeting card lying nearby, warm lamplight, quiet unoccupied room, textiles and wood consistent with the era. Observational painterly realism, refined tones of deep fir green, warm ivory and muted russet, central composition for responsive crops. Original imagined room, no recognizable existing artwork, no readable text, logos or watermark.

- [holiday-time-perception-cover.avif](../src/main/resources/static/images/holiday-time-perception-cover.avif) сгенерирована встроенным ImageGen 6 декабря 2026 года без загруженных референсов. Исходник `exec-43370935-1edc-4ce5-a5cb-f98eae4da4db.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: photorealistic-natural. A wide 3:2 editorial photograph for a psychology article about how December seems to fly by. At dusk, on a dark wooden table beside a snowy window, a simple analog wristwatch with legible hands, an almost-finished parcel wrapped in kraft paper and red ribbon, a small pine sprig, and an open calendar mostly out of focus with no readable words. Warm Christmas lights in the background. Intimate natural window light, restrained reds and evergreen, tactile materials. Place the watch and parcel within the center area for responsive cropping. One unbranded scene, no lettering overlays, no logos, no watermark.

- [new-year-time-zones-cover.avif](../src/main/resources/static/images/new-year-time-zones-cover.avif) сгенерирована встроенным ImageGen 6 декабря 2026 года без загруженных референсов. Исходник `exec-926e8776-1991-43b2-b16d-eb04538f71b4.png` переведён в AVIF, для обложки созданы адаптивные версии.
  - Запрос: Use case: photorealistic-natural. Wide 3:2 editorial photograph for a geography article about New Year's midnight passing through global time zones. Distant modest fireworks above Auckland's harbor, New Zealand, with the recognizable Sky Tower and city skyline reflected in gently rippled dark water. Realistic scene viewed from across the harbor, sparse colorful bursts and deep midnight blue, warm waterfront windows, strong horizon; keep skyline and bursts centered for responsive crops. A representative illustration, no styling that copies a known photograph, no labels, dates, logos, charts or watermarks.

- [Холодная гора в Северной Каролине](../src/main/resources/static/images/civil-war-witnesses-cold-mountain.avif), Кен Томас, вид с Блу-Ридж-Паркуэй. Автор передал снимок в общественное достояние. Оригинал `Cold_Mountain-27527.jpg` уменьшен и переведён в AVIF без кадрирования. [Оригинал и условия использования](https://commons.wikimedia.org/wiki/File:Cold_Mountain-27527.jpg)

- [Руины железнодорожного депо Атланты](../src/main/resources/static/images/civil-war-witnesses-atlanta.avif), Джордж Н. Барнард, 1864 год, цифровой скан левой половины оригинального негатива `LC-DIG-cwpb-02226`. [Архивная запись Библиотеки Конгресса и сведения о правах](https://www.loc.gov/resource/cwpb.02226/)
- [Портрет Мэри Чеснат](../src/main/resources/static/images/civil-war-witnesses-chesnut.avif), репродукция с портрета маслом, художник на фронтисписе не указан. Использован скан `images/illus1.jpg` из *A Diary from Dixie*, D. Appleton and Company, Нью-Йорк. На титуле отсканированного экземпляра указан 1906 год, на обороте — март 1905 года как дата первой публикации книги. Project Gutenberg указывает, что издание находится в общественном достоянии в США. [Фронтиспис](https://www.gutenberg.org/cache/epub/60908/pg60908-images.html#illus1) · [Карточка издания](https://www.gutenberg.org/ebooks/60908)
- [Укрепления на Литл-Раунд-Топ](../src/main/resources/static/images/civil-war-witnesses-round-top.avif), Тимоти О’Салливан, июль 1863 года, цифровой скан оригинального негатива `LC-DIG-cwpb-04001`. [Архивная запись Библиотеки Конгресса и сведения о правах](https://www.loc.gov/item/2018666302/)

Для фотографий Барнарда и О’Салливана Библиотека Конгресса не указывает известных ограничений на публикацию. Все три скана переведены в AVIF без изменения кадрирования.

- [Полевой госпиталь у станции Сэвидж](../src/main/resources/static/images/civil-war-witnesses-savage-station.avif), Джеймс Ф. Гибсон, Виргиния, 1862 год. Использован скан оригинального негатива Библиотеки Конгресса США `cwpb.01063`. Снимок в общественном достоянии. Скан обрезан и переведён в AVIF, для сайта подготовлены адаптивные версии. [Оригинал в Библиотеке Конгресса](https://www.loc.gov/resource/cwpb.01063/) · [Статус общественного достояния](https://commons.wikimedia.org/wiki/File:Savage_Station,_Va._Field_hospital_after_the_battle_of_June_27_LOC_cwpb.01063.jpg)

- [Карта штатов Союза и Конфедерации на июль 1863 года](../src/main/resources/static/images/yankees-civil-war-states.avif) нарисована для Prokhover по общедоступным картографическим данным Бюро переписи США `cb_2025_us_state_5m` в проекции Albers `EPSG:5070`. Принадлежность штатов сверена с исторической картой NPS на 4 июля 1863 года и документами о вступлении Западной Виргинии. Современные контуры упрощены, внутренние границы федеральных территорий опущены. Подписи на английском, карта сохранена в AVIF. [Данные Бюро переписи США](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.2025.html) · [Историческая карта NPS](https://www.nps.gov/vick/learn/education/name-that-state-map.htm) · [Документы о Западной Виргинии](https://www.archives.gov/legislative/features/west-virginia)

- [Пристань Новой Англии](../src/main/resources/static/images/who-are-yankees-harbor.avif) сгенерирована встроенным ImageGen 6 декабря 2026 года без загруженных референсов. Исходник `exec-973031a7-0dca-41f8-87b3-eceb75285790.png` уменьшен и переведён в AVIF, для сайта подготовлены адаптивные копии.
  - Запрос обложки: Use case: historical-scene. Asset type: a simple widescreen 3:2 editorial cover for an article explaining the American nickname Yankee across history. A quiet early-19th-century New England harbor street at dawn, a single foreground young adult dockworker seen in three-quarter profile in a plain wool coat and period brimmed cap, walking past a wooden wharf, with modest clapboard warehouses and one distant sailing ship behind him. Everyday civilian life, restrained historically plausible maritime details, strong central visual hierarchy, subject near center with framing that survives a 4:3 crop. Photorealistic painterly editorial reconstruction with natural morning light, dusty indigo, warm wood and soft sea mist. No combat, weapons, maps, documents, lettering, signage, logos, flag motifs, borders or watermark.
- [Карта 1861 года](../src/main/resources/static/images/yankees-civil-war-1861.avif), [карта 1863 года](../src/main/resources/static/images/yankees-civil-war-1863.avif) и [карта 1865 года](../src/main/resources/static/images/yankees-civil-war-1865.avif) нарисованы для Prokhover по общедоступным данным Natural Earth масштаба 1:50 000 000 (береговые линии, озёра и реки). Английские подписи и схематические стрелки добавлены по материалам NPS. Исторические карты NPS использованы как источники сведений о маршрутах. Результат сохранён в AVIF. [Данные Natural Earth](https://www.naturalearthdata.com/downloads/50m-physical-vectors/) · [Условия использования](https://www.naturalearthdata.com/about/terms-of-use/) · [Хронология войны](https://www.nps.gov/gett/learn/historyculture/civil-war-timeline.htm) · [Кампания под Геттисбергом](https://www.nps.gov/gett/learn/historyculture/gettysburg-overview.htm) · [Кампания под Аппоматтоксом](https://www.nps.gov/apco/learn/education/map-of-the-appomattox-campaign.htm)

- [Земля над Тихим океаном](../src/main/resources/static/images/three-calendar-dates-earth.avif) и [тихоокеанский атолл](../src/main/resources/static/images/three-calendar-dates-pacific-atoll.avif) сгенерированы встроенным ImageGen 6 декабря 2026 года без загруженных референсов. Исходники: `exec-c6b17fcb-418c-4dfe-94c6-29e76c7d48fe.png` и `exec-080cbdb6-5301-4e7f-83c9-748103ec51ab.png`. Обе иллюстрации уменьшены и переведены в AVIF. Для обложки созданы адаптивные копии.
  - Запрос обложки: Use case: scientific-educational. Asset type: horizontal editorial cover image for an article about three calendar dates on Earth at the same instant. One large photorealistic planet Earth from orbit, centered, with the deep Pacific Ocean clearly dominating the visible hemisphere, subtle small islands, natural cloud systems, the curved day-night terminator visible across the planet, sunlight on one side and deep blue night on the other. Spacious but strong central composition that holds up when cropped to 4:3. NASA-like realism without reproducing any specific photograph. Restrained indigo, teal and sunlight cream. Natural atmosphere, accurate-looking Pacific-centered continents only at the edges, no collage, no clocks, no labels, no clocks or diagrams, no text, no marks, no watermark. Wide 3:2.
  - Запрос атолла: Use case: photorealistic-natural. Asset type: supporting editorial illustration in a geography article, representative view inspired by Kiritimati, Kiribati, in the remote central Pacific. Wide oblique aerial view at first light over a very flat coral atoll, broad pale turquoise lagoon with sandbars on one side and dark blue open Pacific with a narrow edge of breaking surf on the other, narrow low strips of pale coral and scrub vegetation. Authentic dry low-lying Pacific coral landscape, no mountains, no luxury resort, no overwater villas, no people, no dramatic fantasy. Soft low sun and realistic coastal colors. A single naturally framed, wide 3:2 documentary-style landscape. No text, graphics, logo or watermark. This is a representative illustration, not a map or an exact reconstruction of its shoreline.

- [Рождественская ярмарка в Дрездене](../src/main/resources/static/images/christmas-holiday-spending-dresden.avif), Janbery, 14 декабря 2019 года. Оригинальный снимок уменьшен и переведён в AVIF, для сайта подготовлены адаптивные версии. Снимок и производные файлы распространяются по [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Оригинал и авторство](https://commons.wikimedia.org/wiki/File:Dresden_Christmas_market_2019_-_view.jpg)

- [Вкладчики у Bank of United States](../src/main/resources/static/images/great-depression-bank-run.avif), Нью-Йорк, 1931 год. Снимок штатного фотографа World-Telegram, цифровой оригинал Библиотеки Конгресса США LC-DIG/cph.3c17261. Библиотека не указывает известных ограничений на публикацию штатных фотографий из этого собрания. Скан обрезан, уменьшен и переведён в AVIF, для сайта подготовлены уменьшенные копии. [Каталожная запись, оригинал и сведения о правах](https://www.loc.gov/pictures/collection/cph/item/96521489/)

- [Migrant Mother](../src/main/resources/static/images/great-depression-migrant-mother.avif), Доротея Ланж, март 1936 года. Архивная копия негатива LC-DIG-fsa-8b29516 переведена в AVIF, для сайта подготовлены уменьшенные копии. Библиотека Конгресса США относит снимок к общественному достоянию и не указывает известных ограничений. [Каталожная запись, оригинал и сведения о правах](https://www.loc.gov/resource/fsa.8b29516/)

- [Трое пленных конфедератов под Геттисбергом](../src/main/resources/static/images/confederate-prisoners-gettysburg.avif), 1863 год, автор неизвестен. Исходник хранится в Библиотеке Конгресса США. Снимок уменьшен и переведён в AVIF. [Каталог Библиотеки Конгресса](https://www.loc.gov/item/2018666315/) · [Исходный файл и отметка об общественном достоянии](https://commons.wikimedia.org/wiki/File:Gettysburg,_Pa._Three_Confederate_prisoners.jpg)
- [Форт Самтер после капитуляции гарнизона](../src/main/resources/static/images/fort-sumter-april-1861.avif), 15 апреля 1861 года, Алма А. Пелот. Опубликованный на Commons фрагмент стереофотографии переведён в AVIF. [Исходный файл и отметка об общественном достоянии](https://commons.wikimedia.org/wiki/File:Fort_sumter_1861.jpg)

[Источники и исходники иллюстраций к статье «Будьте добрее!»](winter-pets-images.md).

Адаптивные обложки в `src/main/resources/static/images/previews/` уменьшены из одноимённых обложек проекта без сторонних материалов. [Реестр исходных размеров](../src/main/resources/cover-previews.properties)

Иконки `favicon-96.png` и `favicon.ico` экспортированы из [глобуса Prokhover](../src/main/resources/static/favicon.svg).

[Источники и исходники иллюстраций для статьи о статическом электричестве](static-electricity-images.md).

[Источники и исходники изображений для статьи о шоссе США](us-highway-images.md).

## Инвентаризация на момент проверки

| Статус | Файлов |
| --- | ---: |
| Совпали с локальными исходниками ImageGen | 14 |
| Внешние фотографии с указанными авторами и условиями | 7 |
| Производный файл с установленным исходником внутри проекта | 1 |
| Происхождение пока не подтверждено | 404 |
| **Всего** | **426** |

Инвентаризация охватывает файлы изображений, хранящиеся в Git, в основном приложении, IT-разделе и познавательном режиме. Растровые изображения просмотрены по миниатюрам и сопоставлены с доступными локальными исходниками генерации. Для пяти SVG проверены исходный код и история Git. Отдельно проверены прямые ссылки на внешние картинки и строки `data:image` в контенте и шаблонах. Семь сторонних фотографий сопоставлены с изображениями на Commons. Авторы, условия публикации и изменения сверены с подписями в двух локализациях. Локальные справочные PDF вне Git в подсчёт не входят.

Владелец проекта сообщает, что почти все изображения сгенерировал сам. Для старых материалов в первом коммите исходники и сведения о генерации в основном отсутствуют. Такой файл можно подтвердить по сохранённому исходнику, записи о генерации или подтверждению автора для конкретного файла или группы. Открытая лицензия проверяется у источника.

## Внешние фотографии

Фото растений лежат в `explore-mode/src/main/resources/static/images/learning/`, а фото носорогов в `src/main/resources/static/images/`. Уменьшение размера и конвертация в AVIF указаны в подписях.

| Файл | Автор | Условия | Источник |
| --- | --- | --- | --- |
| `wild-garlic-leaves.avif` | Jörn Hentschel | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Allium_ursinum_122962073.jpg) |
| `autumn-crocus-leaves.avif` | Nefronus | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Colchicum_autumnale_%28fruit%29.jpg) |
| `rhino-species-white.avif` | Charles J. Sharp | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:White_rhinoceros_%28Ceratotherium_simum%29_Kruger.jpg) |
| `rhino-species-black.avif` | Yathin S Krishnappa | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Diceros_bicornis_-_profile_-_Etosha_2014.jpg) |
| `rhino-species-indian.avif` | Nejib Ahmed | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Greater_one-horned_rhinoceros.jpg) |
| `rhino-species-javan.avif` | T. Dixon / Zoological Society of London | Общественное достояние по данным Commons | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Rhinoceros_sondaicus_in_London_Zoo.jpg) |
| `rhino-species-sumatran.avif` | 26Isabella | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | [Файл на Commons](https://commons.wikimedia.org/wiki/File:Sumatran_Rhinoceros_at_Sumatran_Rhino_Sanctuary_Lampung_Indonesia_2013.JPG) |

## Исходники ImageGen

Совпадения проверены после приведения опубликованного файла и исходника к одинаковому размеру. Имена исходников позволяют найти сохранённую генерацию.

| Файл | Исходник |
| --- | --- |
| [`edible-plant-parts.avif`](../explore-mode/src/main/resources/static/images/learning/edible-plant-parts.avif) | `exec-46e1d657-6abf-4c5e-a4b5-4aef6cfe9673.png` |
| [`fire-anatomy.avif`](../explore-mode/src/main/resources/static/images/learning/fire-anatomy.avif) | `exec-194368d9-6fed-4aaa-9e9b-df04fe3f0153.png` |
| [`fire-ember-closeup.avif`](../explore-mode/src/main/resources/static/images/learning/fire-ember-closeup.avif) | `exec-e04e2102-b05d-4875-861f-b3493c2ed5f0.png` |
| [`fire-friction.avif`](../explore-mode/src/main/resources/static/images/learning/fire-friction.avif) | `exec-01769a35-d224-46b6-bef9-552dfe8541ba.png` |
| [`fire-smoke.avif`](../explore-mode/src/main/resources/static/images/learning/fire-smoke.avif) | `exec-d08ee3a4-ce88-4935-b47b-a5e6f50a4b22.png` |
| [`fire-wet-wood.avif`](../explore-mode/src/main/resources/static/images/learning/fire-wet-wood.avif) | `exec-9eb684e3-2f27-4795-bf8e-b23864b157c0.png` |
| [`introduction.webp`](../explore-mode/src/main/resources/static/images/learning/introduction.webp) | `exec-d225635d-2a6c-43c9-ab5f-caf0d359dc94.png` |
| [`lever.webp`](../explore-mode/src/main/resources/static/images/learning/lever.webp) | `exec-a8ac61f8-62d9-49a4-b61f-23fe81e5e0cd.png` |
| [`red-kidney-beans.avif`](../explore-mode/src/main/resources/static/images/learning/red-kidney-beans.avif) | `exec-64f92c4a-3b39-4b62-be1a-cca7d031f47b.png` |
| [`rhubarb-leaf-and-stalk.avif`](../explore-mode/src/main/resources/static/images/learning/rhubarb-leaf-and-stalk.avif) | `exec-698d4895-e8bf-48e6-bf84-5f53dec09014.png` |
| [`rope-ancient-uses.avif`](../explore-mode/src/main/resources/static/images/learning/rope-ancient-uses.avif) | `exec-c6ce0ec7-bd24-4720-bc9d-978be0a1c569.png` |
| [`rope-hand-twist.avif`](../explore-mode/src/main/resources/static/images/learning/rope-hand-twist.avif) | `exec-9aa94ac0-7bd6-4bca-9bb0-b531e447b0c0.png` |
| [`rope-structure.avif`](../explore-mode/src/main/resources/static/images/learning/rope-structure.avif) | `exec-78d57fa1-3cbe-48fa-8080-7cba68539354.png` |
| [`time-management-weekly-plan.avif`](../src/main/resources/static/images/time-management-weekly-plan.avif) | `exec-4e03cd0b-e768-4141-a25e-1149ccca74db.png` |

## Производный файл

- `src/main/resources/static/images/prokhover-social.jpg` совпадает с обложкой `elephants-are-true-friends-cover.avif` после уменьшения. Происхождение самой обложки требует подтверждения.

## Файлы для первоочередной проверки

- `sentinelese-isolated-tribe-first-contact.avif` и `sentinelese-isolated-tribe-contact-risk.avif` выглядят как документальные кадры. Если изображения сгенерированы, подписи должны обозначать реконструкцию. Если это архивные фотографии, нужны точный источник и разрешение. [Интервью участницы экспедиции в National Geographic](https://www.nationalgeographic.com/premium/article/first-woman-chattopadhyay-contact-sentinelese-andaman)
- `niesen-stairway-longer-than-a-skyscraper-stairway-run.avif` выглядит как снимок реального забега. Среди просмотренных фотографий точное совпадение не найдено. [Фотографии и информация от организатора](https://www.niesen.ch/en/stairway-run/)
- `svg-course-ant.avif` и `svg-course-ant-blurry.avif` выглядят как общий исходник в двух версиях. Проверьте происхождение исходного снимка.
- `history-of-friday-the-13th-cover.avif` содержит образ, похожий на персонажа франшизы «Пятница, 13-е». Генерация такого изображения сама по себе не подтверждает право использовать узнаваемый образ.
- Изображения в статьях о рукописи Войнича, Эйфелевой башне и истории стиральной машины стилизованы под архивные материалы или похожи на репродукции. Для репродукций нужны данные о конкретном источнике. Для генераций указывайте, что это иллюстрации.

## Полный список файлов с неподтверждённым происхождением

Ниже базовые каталоги указаны в заголовках. Пути внутри каждого списка отсчитываются от указанного каталога. Список включает файлы для первоочередной проверки.

Повторная проверка 9 декабря 2026 года подтвердила, что все 404 файла из списка остаются в репозитории. Сопоставление доступных растровых миниатюр с локальными исходниками ImageGen не дало новых подтверждённых совпадений. Для закрытия этих записей нужны исходные файлы, записи о генерации, подтверждение автора для конкретных материалов или данные о лицензии.

<details>
<summary>explore-mode/src/main/resources/static (1)</summary>

- `images/learning/fire-methane-molecules.avif` — removed from the project with the atomic model section.

</details>

<details>
<summary>it/src/main/resources/static (154)</summary>

- `it-assets/images/api-design/api-design-course-cover.avif`
- `it-assets/images/api-design/api-versioning.avif`
- `it-assets/images/api-design/filtering.avif`
- `it-assets/images/api-design/hateoas-overview.avif`
- `it-assets/images/api-design/openapi-contracts.avif`
- `it-assets/images/api-design/pagination.avif`
- `it-assets/images/api-design/rest-best-practices.avif`
- `it-assets/images/api-design/richardson-maturity-model.avif`
- `it-assets/images/api-design/sorting.avif`
- `it-assets/images/api-design/swagger-documentation.avif`
- `it-assets/images/api-design/validation-error-handling.avif`
- `it-assets/images/architecture/architecture-course-cover.avif`
- `it-assets/images/architecture/clean-architecture.avif`
- `it-assets/images/architecture/dependency-injection.avif`
- `it-assets/images/architecture/design-patterns.avif`
- `it-assets/images/architecture/dry-principle.avif`
- `it-assets/images/architecture/dto-boundaries.avif`
- `it-assets/images/architecture/hexagonal-architecture.avif`
- `it-assets/images/architecture/kiss-principle.avif`
- `it-assets/images/architecture/layered-architecture.avif`
- `it-assets/images/architecture/mapper-strategies.avif`
- `it-assets/images/architecture/solid-principles.avif`
- `it-assets/images/architecture/transaction-boundaries.avif`
- `it-assets/images/architecture/yagni-principle.avif`
- `it-assets/images/build-tools/artifact-repositories.avif`
- `it-assets/images/build-tools/bom-bill-of-materials.avif`
- `it-assets/images/build-tools/build-plugins.avif`
- `it-assets/images/build-tools/build-profiles.avif`
- `it-assets/images/build-tools/build-tools-course-cover.avif`
- `it-assets/images/build-tools/dependency-management.avif`
- `it-assets/images/build-tools/gradle-basics.avif`
- `it-assets/images/build-tools/maven-basics.avif`
- `it-assets/images/build-tools/multi-module-projects.avif`
- `it-assets/images/build-tools/packaging.avif`
- `it-assets/images/docker/containerization-fundamentals.avif`
- `it-assets/images/docker/data-persistence.avif`
- `it-assets/images/docker/docker-compose.avif`
- `it-assets/images/docker/docker-course-cover.avif`
- `it-assets/images/docker/docker-for-spring-boot-developers.avif`
- `it-assets/images/docker/docker-images.avif`
- `it-assets/images/docker/docker-networking.avif`
- `it-assets/images/docker/docker-security.avif`
- `it-assets/images/docker/dockerfile-deep-dive.avif`
- `it-assets/images/docker/production-docker.avif`
- `it-assets/images/docker/working-with-containers.avif`
- `it-assets/images/git/article-1-git-course.avif`
- `it-assets/images/git/article-2-git-course.avif`
- `it-assets/images/git/article-3-git-course.avif`
- `it-assets/images/git/article-7-git-course.avif`
- `it-assets/images/git/article-8-git-course.avif`
- `it-assets/images/git/article-9-git-course.avif`
- `it-assets/images/git/diagrams/git-branching-merging.avif`
- `it-assets/images/git/diagrams/git-merge-conflict.avif`
- `it-assets/images/git/diagrams/git-remotes-github.avif`
- `it-assets/images/git/preview-course.avif`
- `it-assets/images/java/diagrams/array-memory.avif`
- `it-assets/images/java/diagrams/class-dependency.avif`
- `it-assets/images/java/diagrams/collection-contract.avif`
- `it-assets/images/java/diagrams/concurrency-basics-models.avif`
- `it-assets/images/java/diagrams/exception-hierarchy.svg`
- `it-assets/images/java/diagrams/exception-propagation.svg`
- `it-assets/images/java/diagrams/garbage-collector.avif`
- `it-assets/images/java/diagrams/generics-type-safety.avif`
- `it-assets/images/java/diagrams/iterable-flow.avif`
- `it-assets/images/java/diagrams/java-basics-platform.avif`
- `it-assets/images/java/diagrams/jvm-jdk-jre.avif`
- `it-assets/images/java/diagrams/lambda-functional.avif`
- `it-assets/images/java/diagrams/list-storage-detailed.avif`
- `it-assets/images/java/diagrams/map-storage-detailed.avif`
- `it-assets/images/java/diagrams/memory-stack-heap.avif`
- `it-assets/images/java/diagrams/oop-abstraction.avif`
- `it-assets/images/java/diagrams/oop-encapsulation.avif`
- `it-assets/images/java/diagrams/oop-inheritance.avif`
- `it-assets/images/java/diagrams/oop-object-interactions.avif`
- `it-assets/images/java/diagrams/oop-pillars.avif`
- `it-assets/images/java/diagrams/oop-polymorphism.avif`
- `it-assets/images/java/diagrams/queue-storage-detailed.avif`
- `it-assets/images/java/diagrams/race-condition-vs-lock.avif`
- `it-assets/images/java/diagrams/set-storage-detailed.avif`
- `it-assets/images/java/diagrams/simple-class-diagram.avif`
- `it-assets/images/java/diagrams/static-members.avif`
- `it-assets/images/java/diagrams/stream-pipeline.avif`
- `it-assets/images/java/diagrams/thread-scheduling-timeslice.avif`
- `it-assets/images/java/diagrams/variables-box.avif`
- `it-assets/images/java/java-core.avif`
- `it-assets/images/jpa/diagrams/crud-service-flow.avif`
- `it-assets/images/jpa/diagrams/entity-relationships.avif`
- `it-assets/images/jpa/diagrams/entity-table-mapping.avif`
- `it-assets/images/jpa/diagrams/fetch-types.avif`
- `it-assets/images/jpa/diagrams/jpa-introduction-orm-flow.avif`
- `it-assets/images/jpa/diagrams/jpql-vs-sql.avif`
- `it-assets/images/jpa/diagrams/n-plus-one.avif`
- `it-assets/images/jpa/diagrams/repository-pattern.avif`
- `it-assets/images/jpa/diagrams/transaction-boundary.avif`
- `it-assets/images/jpa/jpa-hibernate-fundamentals-preview.avif`
- `it-assets/images/prompt/prompt-engineering-course-cover.avif`
- `it-assets/images/prompt/prompt-evaluation-loop.avif`
- `it-assets/images/prompt/prompt-injection-defense.avif`
- `it-assets/images/prompt/prompt-pipeline.avif`
- `it-assets/images/spring-http/diagrams/auth-strategies-comparison.avif`
- `it-assets/images/spring-http/diagrams/browser-server-lifecycle.avif`
- `it-assets/images/spring-http/diagrams/cookies-model.avif`
- `it-assets/images/spring-http/diagrams/cors-preflight-flow.avif`
- `it-assets/images/spring-http/diagrams/http-https-client-server-flow.avif`
- `it-assets/images/spring-http/diagrams/json-api-clients-map.avif`
- `it-assets/images/spring-http/diagrams/jwt-flow-client-gateway.avif`
- `it-assets/images/spring-http/diagrams/jwt-flow-service-validation.avif`
- `it-assets/images/spring-http/diagrams/jwt-structure.avif`
- `it-assets/images/spring-http/diagrams/rest-basics-for-beginners.avif`
- `it-assets/images/spring-http/diagrams/session-lifecycle.avif`
- `it-assets/images/spring-http/diagrams/status-codes-map.avif`
- `it-assets/images/spring-http/http-basics-cover.avif`
- `it-assets/images/spring/diagrams/spring-application-context-beans.avif`
- `it-assets/images/spring/diagrams/spring-bean-lifecycle.avif`
- `it-assets/images/spring/diagrams/spring-boot-autoconfig.avif`
- `it-assets/images/spring/diagrams/spring-boot-profile-config.avif`
- `it-assets/images/spring/diagrams/spring-framework-architecture.avif`
- `it-assets/images/spring/diagrams/spring-jpa-context.avif`
- `it-assets/images/spring/diagrams/spring-jpa-entity-table-mapping.avif`
- `it-assets/images/spring/diagrams/spring-layered-application-flow.avif`
- `it-assets/images/spring/diagrams/spring-mock-replacement-scheme.avif`
- `it-assets/images/spring/diagrams/spring-mvc-flow.avif`
- `it-assets/images/spring/diagrams/spring-mvc-model-view-controller.avif`
- `it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif`
- `it-assets/images/spring/diagrams/spring-order-service-bean-graph.avif`
- `it-assets/images/spring/diagrams/spring-security-auth-flow.avif`
- `it-assets/images/spring/diagrams/spring-security-chain.avif`
- `it-assets/images/spring/diagrams/spring-testing-pyramid.avif`
- `it-assets/images/spring/spring-boot-basic-cover.avif`
- `it-assets/images/sql/diagrams/db-acid.avif`
- `it-assets/images/sql/diagrams/db-transactional.avif`
- `it-assets/images/sql/diagrams/er-diagram-example.avif`
- `it-assets/images/sql/diagrams/er-to-sql-mapping.avif`
- `it-assets/images/sql/diagrams/explain-query-plan.avif`
- `it-assets/images/sql/diagrams/group-by-having.avif`
- `it-assets/images/sql/diagrams/isolation-levels.avif`
- `it-assets/images/sql/diagrams/join-full.avif`
- `it-assets/images/sql/diagrams/join-inner.avif`
- `it-assets/images/sql/diagrams/join-left.avif`
- `it-assets/images/sql/diagrams/join-right.avif`
- `it-assets/images/sql/diagrams/normalization-1nf-2nf-3nf.avif`
- `it-assets/images/sql/diagrams/relational-model-overview.avif`
- `it-assets/images/sql/diagrams/select-filter-order.avif`
- `it-assets/images/sql/index-db.avif`
- `it-assets/images/sql/sql-course-cover.avif`
- `it-assets/images/svg-blue-circle.avif`
- `it-assets/images/svg-course-ant-blurry.avif`
- `it-assets/images/svg-course-ant.avif`
- `it-assets/images/svg-course-aspect-ratio-sample.avif`
- `it-assets/images/svg-course-broke-view-box.avif`
- `it-assets/images/svg-course-display-sequence.avif`
- `it-assets/images/svg-course-view-box-fixed.avif`
- `it-assets/logo.avif`
- `it-assets/svg-course-main.avif`

</details>

<details>
<summary>src/main/resources/static (249)</summary>

- `favicon.svg`
- `icons/categories.svg`
- `images/bear-hibernation-cover.avif`
- `images/bear-hibernation-point-2.avif`
- `images/bear-hibernation-point-5.avif`
- `images/bear-hibernation-point-8.avif`
- `images/bees-small-part-of-huge-system-colony.avif`
- `images/bees-small-part-of-huge-system-worker-roles.avif`
- `images/bone-decorated-buildings-capuchin-crypt-side-right.avif`
- `images/bone-decorated-buildings-evora-chapel.avif`
- `images/bone-decorated-buildings-faro-chapel.avif`
- `images/bone-decorated-buildings-hallstatt-skulls.avif`
- `images/bone-decorated-buildings-paris-catacombs.avif`
- `images/bone-decorated-buildings-san-bernardino-alle-ossa.avif`
- `images/bone-decorated-buildings-sedlec-ossuary.avif`
- `images/california-gold-rush-before-it-began.avif`
- `images/california-gold-rush-forty-niners.avif`
- `images/california-gold-rush-gold-runs-out.avif`
- `images/california-gold-rush-news-spreads.avif`
- `images/california-gold-rush-secret-discovery.avif`
- `images/chained-books-and-old-libraries-cover.avif`
- `images/chained-books-and-old-libraries-point-2.avif`
- `images/chained-books-and-old-libraries-point-4.avif`
- `images/chained-books-and-old-libraries-point-5.avif`
- `images/chained-books-and-old-libraries-point-6.avif`
- `images/chained-books-and-old-libraries-point-7.avif`
- `images/chemistry-of-leaves-fall-colors-cover.avif`
- `images/chemistry-of-leaves-fall-colors-point-1.avif`
- `images/chemistry-of-leaves-fall-colors-point-3.avif`
- `images/chemistry-of-leaves-fall-colors-point-5.avif`
- `images/cozy-autumn-dishes-cover.avif`
- `images/cozy-autumn-dishes-point-2-side-left.avif`
- `images/cozy-autumn-dishes-point-4.avif`
- `images/cozy-autumn-dishes-point-5-side-right.avif`
- `images/echolocation-animals-see-with-sound-point-11.avif`
- `images/echolocation-animals-see-with-sound-point-2.avif`
- `images/echolocation-animals-see-with-sound-point-5-side-right.avif`
- `images/echolocation-animals-see-with-sound-point-7-side-right.avif`
- `images/eiffel-tower-project-with-obstacles-cover.avif`
- `images/eiffel-tower-project-with-obstacles-point-1-side-left.avif`
- `images/eiffel-tower-project-with-obstacles-point-3-side-right.avif`
- `images/eiffel-tower-project-with-obstacles-point-7-side-right.avif`
- `images/eiffel-tower-project-with-obstacles-point-9-side-left.avif`
- `images/elephants-are-true-friends-comfort.avif`
- `images/elephants-are-true-friends-cover.avif`
- `images/elephants-are-true-friends-helping.avif`
- `images/elephants-are-true-friends-memory.avif`
- `images/fire-rainbow-rare-phenomenon-cover.avif`
- `images/fire-rainbow-rare-phenomenon-point-3.avif`
- `images/first-ten-domesticated-animals-point-1.avif`
- `images/first-ten-domesticated-animals-point-10.avif`
- `images/first-ten-domesticated-animals-point-2.avif`
- `images/first-ten-domesticated-animals-point-3.avif`
- `images/first-ten-domesticated-animals-point-4.avif`
- `images/first-ten-domesticated-animals-point-5.avif`
- `images/first-ten-domesticated-animals-point-6.avif`
- `images/first-ten-domesticated-animals-point-7.avif`
- `images/first-ten-domesticated-animals-point-8.avif`
- `images/first-ten-domesticated-animals-point-9.avif`
- `images/five-extreme-nature-records-atacama-desert.avif`
- `images/five-extreme-nature-records-barrow-island-wind.avif`
- `images/five-extreme-nature-records-cherrapunji-rainfall.avif`
- `images/five-extreme-nature-records-death-valley.avif`
- `images/five-extreme-nature-records-vostok-station.avif`
- `images/five-unique-water-dwellers-archerfish.avif`
- `images/five-unique-water-dwellers-axolotl.avif`
- `images/five-unique-water-dwellers-basilisk.avif`
- `images/five-unique-water-dwellers-snapping-shrimp.avif`
- `images/from-electric-carriages-to-modern-electric-cars-point-1.avif`
- `images/from-electric-carriages-to-modern-electric-cars-point-4.avif`
- `images/from-electric-carriages-to-modern-electric-cars-point-7.avif`
- `images/headless-horseman-closing.avif`
- `images/headless-horseman-cover.avif`
- `images/headless-horseman-middle.avif`
- `images/history-of-ballpoint-pens-cover.avif`
- `images/history-of-ballpoint-pens-point-3.avif`
- `images/history-of-ballpoint-pens-point-5.avif`
- `images/history-of-ballpoint-pens-point-8.avif`
- `images/history-of-friday-the-13th-cover.avif`
- `images/history-of-friday-the-13th-does-friday-the-13th-bring-more-misfortune.avif`
- `images/history-of-halloween-arrives-in-america.avif`
- `images/history-of-halloween-cover.avif`
- `images/history-of-halloween-jack-o-lantern.avif`
- `images/history-of-halloween-trick-or-treat.avif`
- `images/history-of-hourglasses-cover.avif`
- `images/history-of-hourglasses-point-3.avif`
- `images/history-of-hourglasses-point-6.avif`
- `images/home-cleaning-hacks-point-1.avif`
- `images/home-cleaning-hacks-point-2.avif`
- `images/home-cleaning-hacks-point-3.avif`
- `images/home-cleaning-hacks-point-4.avif`
- `images/home-cleaning-hacks-point-5.avif`
- `images/home-cleaning-hacks-point-6.avif`
- `images/how-barcodes-work-cover.avif`
- `images/how-barcodes-work-point-1.avif`
- `images/how-barcodes-work-point-4.avif`
- `images/how-barcodes-work-point-5.avif`
- `images/how-clouds-and-rain-form-cover.avif`
- `images/how-clouds-and-rain-form-point-4-side-left.avif`
- `images/how-clouds-and-rain-form-point-4-side-right.avif`
- `images/how-clouds-and-rain-form-point-7.avif`
- `images/how-clouds-and-rain-form-point-9.avif`
- `images/how-mirages-form-cover.avif`
- `images/how-mirages-form-point-3.avif`
- `images/how-mirages-form-point-5.avif`
- `images/how-mirages-form-point-9.avif`
- `images/how-mycelium-works-cover.avif`
- `images/how-mycelium-works-point-2-side-right.avif`
- `images/how-mycelium-works-point-5-side-left.avif`
- `images/how-mycelium-works-point-8-side-right.avif`
- `images/how-painkillers-work-different-medicines.avif`
- `images/how-painkillers-work-early-painkillers.avif`
- `images/how-painkillers-work-pain-site-action.avif`
- `images/how-the-body-grows-and-ages-cover.avif`
- `images/how-the-body-grows-and-ages-point-3.avif`
- `images/how-the-body-grows-and-ages-point-5.avif`
- `images/how-the-brain-tricks-vision-cover.avif`
- `images/how-the-brain-tricks-vision-point-2-side-right.avif`
- `images/how-the-brain-tricks-vision-point-4-side-left.avif`
- `images/how-the-brain-tricks-vision-point-5.avif`
- `images/how-the-brain-tricks-vision-point-9.avif`
- `images/how-to-welcome-autumn-harvest-festival-britain.avif`
- `images/how-to-welcome-autumn-harvest-festival-france-grapes.avif`
- `images/how-to-welcome-autumn-harvest-festival-germany.avif`
- `images/how-to-welcome-autumn-harvest-festival-japan-rice.avif`
- `images/how-to-welcome-autumn-harvest-festival-thanksgiving.avif`
- `images/hydrogel-tissue-regeneration-cover.avif`
- `images/hydrogel-tissue-regeneration-point-4-side-right.avif`
- `images/hydrogel-tissue-regeneration-point-6.avif`
- `images/interesting-facts-about-goats-1.avif`
- `images/interesting-facts-about-goats-5.avif`
- `images/interesting-facts-about-goats-7.avif`
- `images/interesting-facts-about-goats-9.avif`
- `images/interesting-facts-about-squirrels-flying-squirrel-gliding.avif`
- `images/interesting-facts-about-squirrels-planting-trees.avif`
- `images/interesting-facts-about-squirrels-power-outages.avif`
- `images/interesting-facts-about-squirrels-prairie-dog-town.avif`
- `images/interesting-facts-about-squirrels-size-comparison.avif`
- `images/interesting-facts-about-squirrels-winter-shelter.avif`
- `images/islands-that-are-gradually-disappearing-fiji.avif`
- `images/islands-that-are-gradually-disappearing-kiribati-side-left.avif`
- `images/islands-that-are-gradually-disappearing-maldives-side-right.avif`
- `images/islands-that-are-gradually-disappearing-tuvalu-side-right.avif`
- `images/islands-that-are-gradually-disappearing-vanuatu.avif`
- `images/kombucha-living-tea-drink-cover.avif`
- `images/kombucha-living-tea-drink-point-4.avif`
- `images/kombucha-living-tea-drink-point-7.avif`
- `images/niesen-stairway-longer-than-a-skyscraper-funicular-history.avif`
- `images/niesen-stairway-longer-than-a-skyscraper-niesen-mountain.avif`
- `images/niesen-stairway-longer-than-a-skyscraper-stairway-run.avif`
- `images/northern-white-rhino-cover.avif`
- `images/northern-white-rhino-point-11.avif`
- `images/northern-white-rhino-point-3.avif`
- `images/northern-white-rhino-point-7.avif`
- `images/ol-doinyo-lengai-black-lava-cover.avif`
- `images/ol-doinyo-lengai-black-lava-point-3.avif`
- `images/ol-doinyo-lengai-black-lava-point-5.avif`
- `images/ol-doinyo-lengai-black-lava-point-7.avif`
- `images/panda-predator-that-eats-bamboo-cover.avif`
- `images/panda-predator-that-eats-bamboo-point-3.avif`
- `images/panda-predator-that-eats-bamboo-point-5-side-right.avif`
- `images/panda-predator-that-eats-bamboo-point-8.avif`
- `images/petrichor-smell-after-rain-cover.avif`
- `images/petrichor-smell-after-rain-point-4.avif`
- `images/petrichor-smell-after-rain-point-8.avif`
- `images/potato-sweet-potato-or-jerusalem-artichoke-jerusalem-artichoke.avif`
- `images/potato-sweet-potato-or-jerusalem-artichoke-other-root-crops.avif`
- `images/potato-sweet-potato-or-jerusalem-artichoke-potato.avif`
- `images/potato-sweet-potato-or-jerusalem-artichoke-sweet-potato.avif`
- `images/running-against-autumn-blues-point-1.avif`
- `images/running-against-autumn-blues-point-3-side-right.avif`
- `images/running-against-autumn-blues-point-6.avif`
- `images/running-against-autumn-blues-point-9.avif`
- `images/saffron-red-gold-most-expensive-spice-cover.avif`
- `images/saffron-red-gold-most-expensive-spice-point-4-side-right.avif`
- `images/saffron-red-gold-most-expensive-spice-point-7-side-left.avif`
- `images/seaweed-baths-cover.avif`
- `images/seaweed-baths-point-3.avif`
- `images/seaweed-baths-point-5.avif`
- `images/sentinelese-isolated-tribe-contact-risk.avif`
- `images/sentinelese-isolated-tribe-first-contact.avif`
- `images/sentinelese-isolated-tribe-north-sentinel-island.avif`
- `images/space-debris-scientists-warn-cover.avif`
- `images/space-debris-scientists-warn-point-2.avif`
- `images/sun-now-what-happens-to-our-star-cover.avif`
- `images/sun-now-what-happens-to-our-star-point-10-side-right.avif`
- `images/sun-now-what-happens-to-our-star-point-14.avif`
- `images/sun-now-what-happens-to-our-star-point-3.avif`
- `images/sun-now-what-happens-to-our-star-point-5-side-right.avif`
- `images/sun-now-what-happens-to-our-star-point-8.avif`
- `images/sunflower-sun-among-plants-heliotropism.avif`
- `images/sunflower-sun-among-plants-origin.avif`
- `images/sunflower-sun-among-plants-seeds.avif`
- `images/ten-nutrient-rich-foods-point-1.avif`
- `images/ten-nutrient-rich-foods-point-10.avif`
- `images/ten-nutrient-rich-foods-point-2.avif`
- `images/ten-nutrient-rich-foods-point-3.avif`
- `images/ten-nutrient-rich-foods-point-4.avif`
- `images/ten-nutrient-rich-foods-point-5.avif`
- `images/ten-nutrient-rich-foods-point-6.avif`
- `images/ten-nutrient-rich-foods-point-7.avif`
- `images/ten-nutrient-rich-foods-point-8.avif`
- `images/ten-nutrient-rich-foods-point-9.avif`
- `images/top-5-garden-pests-aphids.avif`
- `images/top-5-garden-pests-cabbage-white.avif`
- `images/top-5-garden-pests-colorado-beetle.avif`
- `images/top-5-garden-pests-slugs.avif`
- `images/top-5-garden-pests-spider-mite.avif`
- `images/twenty-six-hour-time-difference-cover.avif`
- `images/twenty-six-hour-time-difference-point-3.avif`
- `images/types-of-football-point-1.avif`
- `images/types-of-football-point-10.avif`
- `images/types-of-football-point-2.avif`
- `images/types-of-football-point-3.avif`
- `images/types-of-football-point-5.avif`
- `images/types-of-football-point-7.avif`
- `images/useful-garden-tips-pest-control-alt.avif`
- `images/useful-garden-tips-pest-control.avif`
- `images/useful-garden-tips-soil-care.avif`
- `images/useful-garden-tips-watering-methods.avif`
- `images/useful-garden-tips-weed-control.avif`
- `images/uses-of-seaweed-cover.avif`
- `images/uses-of-seaweed-point-1.avif`
- `images/uses-of-seaweed-point-3.avif`
- `images/uses-of-seaweed-point-7.avif`
- `images/voynich-manuscript-unreadable-book-cover.avif`
- `images/voynich-manuscript-unreadable-book-point-2-side-right.avif`
- `images/voynich-manuscript-unreadable-book-point-6-side-right.avif`
- `images/water-in-the-body-benefits-balance-and-needs-body-water.avif`
- `images/water-in-the-body-benefits-balance-and-needs-dehydration.avif`
- `images/water-in-the-body-benefits-balance-and-needs-hydration-signs.avif`
- `images/what-do-you-know-about-earthquakes-cover.avif`
- `images/what-do-you-know-about-earthquakes-point-4.avif`
- `images/what-do-you-know-about-earthquakes-point-6.avif`
- `images/who-are-yankees-cover.avif`
- `images/who-are-yankees-point-3.avif`
- `images/who-are-yankees-point-6.avif`
- `images/who-invented-the-washing-machine-automatic.avif`
- `images/who-invented-the-washing-machine-cover.avif`
- `images/who-invented-the-washing-machine-drum.avif`
- `images/who-invented-the-washing-machine-electric.avif`
- `images/who-invented-the-washing-machine-schaeffer.avif`
- `images/why-conductors-use-batons-cover.avif`
- `images/why-conductors-use-batons-point-5.avif`
- `images/why-conductors-use-batons-point-8.avif`
- `images/wind-turbines-energy-created-by-wind-cover.avif`
- `images/wind-turbines-energy-created-by-wind-how-it-works-side-right.avif`
- `images/wind-turbines-energy-created-by-wind-wind-farm.avif`
- `logo.svg`

</details>

## Промпт-инжиниринг, 12 декабря 2026 года

[Обложка, натюрморт и десять локализованных схем](prompt-engineering-images.md). Общая папка схем — `src/main/resources/static/articles/shared/prompt-engineering/`. Пути, исходники, способы создания и запросы приведены в приложении.

## Математические парадоксы, 12 декабря 2026 года

- [Обложка](../src/main/resources/static/images/mathematical-paradoxes-cover.avif) — встроенный ImageGen, исходник `exec-dba5b937-d868-4b62-95b4-188d3c97ae8e.png`, без загруженных референсов. При визуальной проверке не обнаружены сторонние персонажи, логотипы, узнаваемые заимствования или водяные знаки. ImageMagick, 1200 × 800, AVIF. Файлы `src/main/resources/static/images/previews/mathematical-paradoxes-cover-{320,640,960}.avif` получены из этой обложки скриптом `scripts/build-cover-previews.py`.
  - Запрос: Use case: illustration-story. Original landscape 3:2 editorial art for a popular mathematics magazine on the paradox of infinity. A tiny solitary traveler in a saffron yellow coat stands on the near corner of a broad flat floating square of pale ivory limestone, viewed obliquely from above. A vivid vermilion straight line inlaid from the near corner to the opposite corner divides the square into two triangles. Beyond the far edge a trail of smaller and smaller square stepping stones recedes in perspective into a deep luminous petrol-blue mist. Vast calm, soft warm raking sunlight, crisp long shadows, exquisite textured screen print and gouache with fine grain, elegant clear negative space. Bold legible thumbnail composition with the entire main square in frame. No text, numbers, symbols, branding or watermark. No reference images.
- [Чертёж треугольника](../src/main/resources/static/articles/mathematical-paradoxes/diagrams/diagonal.svg) — собственная разметка SVG из геометрических примитивов. Опубликованный файл служит исходником. Катеты по 240 единиц.
- [Переселение в отеле Гильберта](../src/main/resources/static/articles/mathematical-paradoxes/diagrams/hilbert-hotel.svg) — собственная векторная иллюстрация, написанная вручную в SVG без сторонних материалов. Исходник совпадает с опубликованным файлом `hilbert-hotel.svg`.
- Схемы линейки и лестницы удалены из обеих версий статьи. Исходная разметка HTML, CSS и SVG сохранена в истории проекта в коммите `7f71b92`.

### Staircase comparison, 2026-12-19

- [step-length.svg](../src/main/resources/static/articles/mathematical-paradoxes/diagrams/step-length.svg) — original hand-coded SVG. The published file is the source. Two 240-unit squares use equal horizontal and vertical increments of 120 and 30 respectively. No third-party artwork or uploaded references.

### Making Fire — campfire layouts

- [fire-layouts.avif](../explore-mode/src/main/resources/static/images/learning/fire-layouts.avif) — ImageGen source `exec-2596247c-9dca-4ace-92d7-00d65ad9d725.png`, no reference uploads. Cropped vertical padding and exported with alpha. Reviewed for recognizable borrowed characters, marks and watermarks. None seen.
- Prompt — Transparent wide landscape 3:2 educational plate for a vintage outdoor field guide. Three separate small UNLIT campfire wood arrangements side by side in a single horizontal row, equal width and separate clear gaps, aligned along the same baseline centered vertically. Each fully visible. Same slightly elevated three quarter view. LEFT a tall open teepee of thin dry branches leaning together meeting at their tips, with a triangular entrance showing curled wood shavings inside. CENTER a very low square log cabin of short round bark-covered logs, two parallel logs per layer alternating at right angles, hollow center with loose twigs and shavings inside. RIGHT a solid stepped pyramid stack of split firewood, four thick split logs side by side on bottom, a full layer of smaller pieces running crosswise above, small twigs and curled tinder on top. Clearly show the difference between hollow square and full stack. Hand-colored engraving with intricate dark brown ink hatching, warm honey ochre wood grain, russet bark and cream cut ends. Only isolated wood arrangements on genuine transparent alpha. No fire, no smoke, no scenery, no stones, no text, no labels, no border, no ground or background.

### How to Find Water — field illustrations

ImageGen originals without uploaded references. Resized to 1296 × 864 and exported as transparent AVIF. Visual review found no watermarks, recognizable characters or branding.

- [water-collection.avif](../explore-mode/src/main/resources/static/images/learning/water-collection.avif) — `exec-7f51346c-a6c1-48df-a3dd-5330b61a1e80.png`. Prompt — Draw one miniature landscape vignette from a high oblique birds-eye view. A clear narrow blue mountain brook winds from upper left distant pine woods down to lower right foreground, ripples around rounded granite stones. In the middle, on the right, a low flat dry pebble bank accessible by a woodland path borders the moving water. Farther downstream at bottom right a single small ochre canvas tent on grassy land well away from the water. Tell a geography story of choosing a collection point upstream of camp. No human figures, no equipment in water. Isolated floating vignette with natural feathered irregular edges. Wide landscape 3:2 transparent educational illustration in a vintage wilderness field guide. Hand-colored engraving, crisp dark brown hatching, muted ochre and sage washes and cool blue water, readable at a small size. True transparent background with clear margins. No lettering, numbers, arrows, borders, paper, logos or labels.
- [water-treatment.avif](../explore-mode/src/main/resources/static/images/learning/water-treatment.avif) — `exec-080ab565-a0ff-4f0a-a733-022d82402eda.png`. Prompt — Three separate evenly spaced objects in a single horizontal row with aligned bases. LEFT a transparent glass jar of pale faintly cloudy water with a clearly visible thin layer of dark sediment settled on the bottom. CENTER an open stainless steel camping pot with two short handles, seen from above at an angle to show vigorously bubbling rolling water across the entire surface, wisps of steam, no lid or stove. RIGHT a clean closed silver metal hiking water bottle with dark green screw cap, upright. Show every object completely, with generous clear gaps. This is a sequence illustrating settling, boiling and storing drinking water. Wide landscape 3:2 transparent educational illustration in a vintage wilderness field guide. Hand-colored engraving, crisp dark brown hatching, muted ochre and sage washes and cool blue water, readable at a small size. True transparent background with clear margins. No lettering, numbers, arrows, borders, paper, logos or labels.

### How Memory Works and Why We Forget

Original ImageGen watercolors with no uploaded reference files. The locally illustrated cell article informed the palette. Reviewed each illustration for watermarks, recognizable characters and branding. None found. Converted to AVIF with ImageMagick. Cover derivatives `images/previews/memory-cover-{320,640,960}.avif` use the same cover source and the project preview script.

- [images/memory-cover.avif](../src/main/resources/static/images/memory-cover.avif) — `exec-38bbce2a-aa14-4383-bf16-992c76cfc410.png`. Prompt — Original illustrated science encyclopedia plate, landscape 3:2, exquisitely detailed hand painted watercolor with fine colored pencil textures, subtle natural shading, jewel tones of turquoise, violet, warm orange, like a beautiful biology atlas. No text, no numbers, no symbols, no labels, no arrows, no watermark. Cover. Immersive microscopy view of a small network of human neurons. One large turquoise pyramidal neuron with lavender nucleus at left branching out into finely tapered dendrites, a second smaller turquoise neuron at upper right, delicate interlacing neurites in varying depths. A few orange-gold points at contacts between branches as a visual metaphor for active synapses. Luminous against deep petrol blue watercolor background full bleed, high contrast, memorable elegant diagonal composition.
- [articles/how-memory-works/images/synapse.avif](../src/main/resources/static/articles/how-memory-works/images/synapse.avif) — `exec-e7af68dc-0f95-4640-87e4-5543b4d368fd.png`. Prompt — Original illustrated science encyclopedia plate, landscape 3:2, exquisitely detailed hand painted watercolor with fine colored pencil textures, subtle natural shading, jewel tones of turquoise, violet, warm orange, like a beautiful biology atlas. No text, no numbers, no symbols, no labels, no arrows, no watermark. Clean white background. Close-up biological cutaway of ONE chemical synapse, very clear in profile, upper turquoise bulb-shaped axon terminal entering from upper left packed with spherical pale violet vesicles, one vesicle fusing with lower membrane and releasing small orange dots into the narrow white synaptic cleft. Lower pink curved dendritic spine below with purple receptor proteins embedded in upper edge facing the gap. Show distinct separation of membranes. Small orange particles travel only between the two cells. Keep full contact visible.
- [articles/how-memory-works/images/interference.avif](../src/main/resources/static/articles/how-memory-works/images/interference.avif) — `exec-1ba94e67-9d3d-4414-a235-bbdf16c7e696.png`. Prompt — Original illustrated science encyclopedia plate, landscape 3:2, exquisitely detailed hand painted watercolor with fine colored pencil textures, subtle natural shading, jewel tones of turquoise, violet, warm orange, like a beautiful biology atlas. No text, no numbers, no symbols, no labels, no arrows, no watermark. Clean white background. Two small distinct scenes side by side illustrating interference between memories. In both, identical elegant teal city bicycle with a wicker basket locked to a low black metal stand. LEFT the bike parked beside a single red brick arch with terracotta pots. RIGHT the same bicycle parked by a pale limestone fountain splashing blue water with violet flowers. Show the landmarks, clearly apart, natural vignette edges fading to white. No people, no split line.
- [articles/how-memory-works/images/sleep.avif](../src/main/resources/static/articles/how-memory-works/images/sleep.avif) — `exec-aa2b33ae-7a20-4bfa-8496-58001925f2e9.png`. Prompt — Original illustrated science encyclopedia plate, landscape 3:2, exquisitely detailed hand painted watercolor with fine colored pencil textures, subtle natural shading, jewel tones of turquoise, violet, warm orange, like a beautiful biology atlas. No text, no numbers, no symbols, no labels, no arrows, no watermark. Clean white background, horizontal vignette about sleep and memory. A young adult woman with dark wavy brown hair sleeping peacefully on her side on a pale lavender pillow under a rich teal quilt. On a nearby small wooden bedside table is a closed violet book with a golden bookmark. Soft indigo night shadows, a serene crescent moon and a few soft gold stars above, delicately fading edges. No brain overlay, anatomically natural pose.

## Article diagrams, 21 December 2026

Original SVG source files written for the article audit. Each filename is its source ID. The task for each illustration is listed below. All shapes and labels were constructed from geometry and the accompanying article text. No external artwork, image references, characters or watermarks were used. The seismogram is synthetic.

- [arrivals](../src/main/resources/static/articles/what-do-you-know-about-earthquakes/diagrams/arrivals.svg) — Illustrative seismogram with an S wave five seconds after the P wave
- [ray-paths](../src/main/resources/static/articles/how-mirages-form/diagrams/ray-paths.svg) — Light bends toward cooler air above a hot road and toward cooler air below a warm layer at sea
- [entry](../src/main/resources/static/articles/why-conductors-use-batons/diagrams/entry.svg) — A rising preparation followed by the downward stroke marking the first beat
- [roller](../src/main/resources/static/articles/history-of-ballpoint-pens/diagrams/roller.svg) — Ink coats the rotating ball inside its socket and transfers onto the paper
- [shelf](../src/main/resources/static/articles/chained-books-and-old-libraries/diagrams/shelf.svg) — Top view of the cover hinge at the spine and the chain attached near the exposed page edges
- [sky](../src/main/resources/static/articles/fire-rainbow-rare-phenomenon/diagrams/sky.svg) — Red lies above the other colours in the ice arc and outside the primary rainbow
- [field](../src/main/resources/static/articles/sunflower-sun-among-plants/diagrams/field.svg) — The young bud turns west by evening while a mature flower stays facing east
- [storage](../src/main/resources/static/articles/potato-sweet-potato-or-jerusalem-artichoke/diagrams/storage.svg) — Cut sections show the eyes on a potato, a tapered sweet potato root and the lobes of a Jerusalem artichoke
- [ice](../src/main/resources/static/articles/winter-under-the-microscope/diagrams/ice.svg) — Snow grains joined by a narrow bridge, branching frost on glass and a floating layer of ice

## Rescue signalling diagrams, 22 December 2026

Original SVG source under `explore-mode/src/main/resources/static/images/learning/`, written directly for the requested English lessons. Each file contains its own vector geometry and system-font labels. No external artwork, embedded media, logos, characters, watermarks or traced illustrations. The supplied Craig Caudill text provided topic ideas only.

- `signal-call.svg` shows a fictional Pine Trail bend and footbridge on a schematic phone map.
- `signal-whistle.svg` pairs an original whistle drawing with two groups of three sound marks.
- `signal-light.svg` shows reflected sunlight and the relative durations in SOS, based on the [NPS emergency plan](https://www.nps.gov/articles/gtgemergencyplan.htm).
- `signal-ground.svg` illustrates the public [FAA survivor signal code](https://www.faa.gov/Air_Traffic/publications/media/AIM_Basic_w_Chg_1_dtd_8-7-25.pdf#page=474) using plain letter shapes on contrasting terrain.

## Emergency shelter, 22 December 2026

These four original Imagegen illustrations replace the retired campsite plates linked at their historical revision above. The task was to draw one stranded adult in an orange jacket in autumn woodland, using ink and gouache with a white margin. Text prompts only, no input artwork or photos. Reviewed for copied elements, recognisable characters, watermarks and logos. Each PNG was resized proportionally to 1440 × 720 and encoded as AVIF. Paths are relative to `explore-mode/src/main/resources/static/images/learning/`.

| File | Imagegen source | Scene requested |
| --- | --- | --- |
| shelter-runoff.avif | exec-122e0218-e8d1-4e7e-9ad6-9b72acd08176 | Phone call on higher ground beside a gully in rain |
| shelter-leaves.avif | exec-016aebe3-247d-4065-b269-89c8c7aa40f5 | Cutaway of dry leaf insulation compressed beneath a seated person |
| shelter-frame.avif | exec-62673ed5-1f0f-43c1-aec4-94802a992910 | Bare sloping ridgepole, branch ribs and crosswise twigs |
| shelter-cover.avif | exec-950a2dd7-6185-46cd-bff3-e52e312925cb | Leaf-covered emergency shelter and whistle at the open entrance |

## Perpetual motion lesson, 22 December 2026

- [Water returned in two trials](../explore-mode/src/main/resources/static/images/learning/water-return.svg) — Original SVG drawn in code from the five-litre example. Tank scales, bulb outlines and water levels were constructed from geometric primitives.
- [Waterwheel demonstration and laboratory](../laboratory-ui/src/experiments/mechanics/perpetual-motion/index.tsx) — Original inline SVG showing a wheel, generator, lamp, pump and three water readings. It updates the previous project-owned tank and lamp scene. Quantities come from the adjacent simulation model.

Both diagrams were authored for the requested replacement lesson. No external images, logos, characters, fonts or third-party assets were imported.

## Lesson picker and Space, 22 December 2026

- [Catalog symbols](../explore-mode/src/main/resources/static/icons/learning.svg) — Lucide Icons and Contributors and Cole Bemis (Feather), [lucide-static 1.95.0](https://www.npmjs.com/package/lucide-static/v/1.95.0), [ISC and MIT terms](https://lucide.dev/license). The upstream SVG name is recorded in each symbol’s `data-lucide` attribute. The licensed paths were converted into symbols with inherited colours and stroke weights. The package [notices](../explore-mode/src/main/resources/static/icons/learning-license.txt) accompany the sprite, are embedded in it and linked from the catalog. These licences allow commercial use and modification with the notices retained.
- The lever symbol and scroll chevrons in [the catalog](../explore-mode/src/main/resources/templates/explore/catalog.html) were drawn directly from geometric primitives for the requested topic navigation.
- [Moon phases](../explore-mode/src/main/resources/static/images/learning/moon-phases.svg) and [satellite paths](../explore-mode/src/main/resources/static/images/learning/satellite-orbits.svg) — original schematic vector illustrations made in code for the two new Space lessons. Disc shading, decorative craters, land shapes and paths were drawn from scratch. No external image references, logos, characters or watermarks. The NASA lesson links support the science only.

## Perpetual motion and thermodynamics, 22 December 2026

- [Falling weight](../explore-mode/src/main/resources/static/images/learning/motion-lift.svg), [heat engine](../explore-mode/src/main/resources/static/images/learning/motion-heat.svg) and [cooling steps](../explore-mode/src/main/resources/static/images/learning/motion-zero.svg) are original SVG drawings with CSS keyframes for this lesson. The task was to animate an energy balance, reversible heat flow and a sequence approaching zero.
- [Rotors and laboratory readouts](../laboratory-ui/src/experiments/mechanics/perpetual-motion/scenes.tsx) are original SVG geometry driven by the [lesson model](../laboratory-ui/src/experiments/mechanics/perpetual-motion/model.ts). These replace the earlier waterwheel demonstration.

The files contain the source geometry and animation instructions. No external artwork, image references, logos, characters or watermarks were used.

## Energy predictions, 22 December 2026

[Perpetual motion scenes](../laboratory-ui/src/experiments/mechanics/perpetual-motion/scenes.tsx) replace the bar charts with four original interactive SVG diagrams. The task was to show a lamp drawing energy from a wheel, a battery lifting a weight, a steam pipe warming a tank and a shrinking temperature gap. Drawn with paths, circles and rectangles in source code, reusing the lesson’s own wheel and bulb shapes. No external artwork, image references, characters or watermarks.

## One lamp or two?

The [energy comparison](../laboratory-ui/src/experiments/mechanics/perpetual-motion/scenes.tsx) replaces the battery diagram with two original SVG winches, matching weights and the existing Prokhover bulb. Drawn in code to compare how fast equal weights descend under different electrical loads. No external imagery, logos, characters or watermarks.

### Healing Herbs

Original ImageGen illustrations for `explore-mode/src/main/resources/static/images/learning/`, made from the author's written briefs in a pen-and-watercolour botanical style. No reference images were supplied to the model. The [USDA profile](https://www.fs.usda.gov/nsl/Wpsm/Serenoa.pdf) was consulted for saw palmetto identification. Historic scenes are imagined. Reviewed all ten for recognisable copied elements, characters, logos and watermarks. None seen. Converted the complete PNGs to AVIF.

- [healing-herbs-papyrus.avif](../explore-mode/src/main/resources/static/images/learning/healing-herbs-papyrus.avif) — `exec-ebb95d87-f0d7-406f-93a3-4517973aeec0.png`. Paint aloe, plantain, juniper, castor bean and chamomile across a sheet of papyrus.
- [echinacea.avif](../explore-mode/src/main/resources/static/images/learning/echinacea.avif) — `exec-57b8eda2-62ef-439f-ab73-49279a70bdd2.png`. Draw two purple coneflowers and their leaves in portrait format.
- [chamomile-tea.avif](../explore-mode/src/main/resources/static/images/learning/chamomile-tea.avif) — `exec-ad290faf-4f89-496c-a3c2-98376039b063.png`. Place a tied bunch of chamomile next to an earthenware cup of tea.
- [lavender-field.avif](../explore-mode/src/main/resources/static/images/learning/lavender-field.avif) — `exec-376b65ef-62b6-4df2-bae0-d0385de59d81.png`. Show flowering rows in Provence with a stone farmhouse and detailed foreground spikes.
- [valerian-bee.avif](../explore-mode/src/main/resources/static/images/learning/valerian-bee.avif) — `exec-b54fdaed-8018-488e-85e4-29a220564d47.png`. Show a honeybee feeding on pale pink valerian flowers.
- [peppermint.avif](../explore-mode/src/main/resources/static/images/learning/peppermint.avif) — `exec-3407bd72-5b61-4b71-939b-785912e312e2.png`. Pair peppermint sprigs with mint tea and an amber oil bottle.
- [aloe-gel.avif](../explore-mode/src/main/resources/static/images/learning/aloe-gel.avif) — `exec-0e0e8062-0b2f-4a9e-8722-ff96dcccecf5.png`. Show a cut aloe leaf and an open jar of clear gel.
- [herbal-books.avif](../explore-mode/src/main/resources/static/images/learning/herbal-books.avif) — `exec-0fe27dca-d95b-432a-b127-6ff79eb096b1.png`. Imagine three herbals as a parchment codex, bamboo slips and thread-bound books.
- [saw-palmetto.avif](../explore-mode/src/main/resources/static/images/learning/saw-palmetto.avif) — `exec-393291a3-a0ca-404a-985c-2c19376f5685.png`. Draw Serenoa repens with fruit in Florida pine flatwoods.
- [dandelion-remedy.avif](../explore-mode/src/main/resources/static/images/learning/dandelion-remedy.avif) — `exec-d9413306-25e9-495f-a9bf-df4477162c06.png`. Show a whole dandelion, old glass bottles and hands crushing leaves in a mortar.

### Penicillin

Original ImageGen illustrations for `explore-mode/src/main/resources/static/images/learning/`. Text prompts requested hand-coloured textbook engravings on transparent backgrounds, without lettering. No uploaded or third-party reference images. The historical objects are imagined and the cell comparison is schematic. Reviewed on white for visible copied elements, characters, branding and watermarks. None seen. Exported as AVIF with alpha.

- [penicillin-vials.avif](../explore-mode/src/main/resources/static/images/learning/penicillin-vials.avif) — `exec-e26e1793-d804-447b-ba1b-66482d539cf3.png`. Three wartime-style vials of powder on a laboratory notebook with a fountain pen.
- [penicillin-mould.avif](../explore-mode/src/main/resources/static/images/learning/penicillin-mould.avif) — `exec-2b92edfc-c112-462b-b41f-220d6becad2d.png`. A period microscope and blue-green mould on citrus fruit, an illustrative still life.
- [penicillin-forms.avif](../explore-mode/src/main/resources/static/images/learning/penicillin-forms.avif) — `exec-5750f9a4-aaac-4f85-9873-a9aeaa730fe7.png`. Compare capsules and an injection vial beside a pharmacy bottle.
- [penicillin-wall.avif](../explore-mode/src/main/resources/static/images/learning/penicillin-wall.avif) — `exec-9484fcad-b9d1-4b15-9b4f-890505e71cf9.png`. Compare a cell enclosed by a mesh wall with a cell whose membrane bulges through a gap. Trimmed transparent vertical margins.

### Dentistry

Original illustrations for `explore-mode/src/main/resources/static/images/learning/`. ImageGen used text descriptions of hand-coloured engravings with transparent backgrounds. No external image files were supplied. Historical illustrations are imagined, informed by the [Giza account](https://gizamedia.rc.fas.harvard.edu/images/MFA-images/Giza/GizaImage/full/library/filce-leek_jea_53_1967.pdf) and [Fauchard biography](https://pmc.ncbi.nlm.nih.gov/articles/PMC11484655/). No copied elements, branding, watermarks or unrelated characters apparent. Full PNGs exported to AVIF with alpha.

- [dentistry-fauchard.avif](../explore-mode/src/main/resources/static/images/learning/dentistry-fauchard.avif) — `exec-719d3f1b-4516-4bd0-9c3b-218a7f4795ca.png`. Imagine Pierre Fauchard in period dress with forceps, scalers and a book in Paris around 1728.
- [dentistry-egypt.avif](../explore-mode/src/main/resources/static/images/learning/dentistry-egypt.avif) — `exec-fb117132-70d1-4130-ba48-e9c31e006611.png`. Imagine an Egyptian oral examination alongside two molars connected at the necks by a double loop of gold wire.
- [dentistry-tooth.avif](../explore-mode/src/main/resources/static/images/learning/dentistry-tooth.avif) — `exec-547c6574-4f64-4d3b-b4d1-c27d45e57265.png`. Show a single-rooted premolar in section with enamel, dentine, pulp, root covering, gum and bone.
- [dentistry-arches.avif](../explore-mode/src/main/resources/static/images/learning/dentistry-arches.avif) — original [vector source](dentistry-arches.svg) constructed from four hand-drawn tooth shapes, mirrored to show all quadrants. Rendered with Chromium and converted to transparent AVIF. The [lesson](../explore-mode/src/main/resources/explore/dentistry/en.md) supplies the FDI numbers and original tooth anatomy leader lines and labels. [Leeds Teaching Hospitals numbering reference](https://www.leedsth.nhs.uk/wp-content/uploads/2023/07/dental-implant-referral-form.pdf). No borrowed graphics.

### Epidemics

Original ImageGen illustrations for `explore-mode/src/main/resources/static/images/learning/`. Text-only prompts requested hand-coloured engraved illustrations on transparent backgrounds. No source images or third-party map tiles were supplied. The route is hypothetical and the historical scenes are imagined. Reviewed on white for copied details, unrelated characters, logos and watermarks. None seen. Full PNGs exported to AVIF with alpha.

- [epidemics-map.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-map.avif) — `exec-a172019c-4130-4ea5-bbcd-c1dd254fd011.png`. Draw an illustrative Atlantic crossing with a single red arrow connecting hypothetical clusters in North America and Europe.
- [epidemics-pump.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-pump.avif) — `exec-2db94c0f-12c4-433e-a4c8-2cd6cac5e667.png`. Imagine London residents drawing water beside an ill neighbour at a shared street pump in 1854.
- [epidemics-hong-kong.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-hong-kong.avif) — `exec-062bea61-fdd7-46dd-b1e8-18443d3df169.png`. Show a dock worker helping an ill companion in Hong Kong harbour in 1894.
- [epidemics-mechnikov.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-mechnikov.avif) — `exec-7c43ab20-3c0b-4c94-b792-fb124492e4a5.png`. Imagine Ilya Mechnikov holding a medal and diploma folder to commemorate the 1908 Nobel Prize.
- [epidemics-constantinople.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-constantinople.avif) — `exec-16422505-4e0e-4169-b12f-835c35833c29.png`. Imagine a companion caring for a sick man near the Byzantine harbour in Constantinople in 542 CE.
- [epidemics-catherine.avif](../explore-mode/src/main/resources/static/images/learning/epidemics-catherine.avif) — `exec-4e7f45cb-d057-4eaa-bc1e-58a9bc89ee5c.png`. Show Catherine II and Thomas Dimsdale in conversation in Russia in 1768, before smallpox inoculation.
