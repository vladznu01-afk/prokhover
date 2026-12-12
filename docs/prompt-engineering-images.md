# Промпт-инжиниринг. Иллюстрации для курса

12 декабря 2026 года. Оба растровых изображения созданы встроенным ImageGen без загруженных референсов. При визуальной проверке не обнаружены посторонние персонажи, логотипы, узнаваемые заимствования или водяные знаки. Сцены вымышленные.

## Обложка

[studio.avif](../it/src/main/resources/static/it-assets/images/prompt/studio.avif) · исходник `exec-99b1df09-b0ae-4269-a4dd-8066478a9460.png`. ImageMagick, уменьшение и обрезка по центру до 1200 × 675, экспорт в AVIF.

> Use case: illustration-story. Wide landscape 3:2 editorial cover for a bilingual course on designing AI prompts through a pottery workshop booking assistant. An exquisite tactile cut-paper diorama on deep petrol blue, centered around an open small teal laptop with a cream screen showing two simple overlapping speech bubbles, a terracotta bowl and a small ochre handled mug beside it. From the screen a graceful arc of folded ivory paper transforms into a single origami bird in flight carrying an orange envelope. Small hand-cut calendar and clay tools on the table. Luminous cream, vermilion, turquoise and gold, warm directional light casting delicate layered paper shadows, elegant crisp handmade forms, strong silhouette legible as a thumbnail, main objects central with generous breathing room. No letters, no words, no numbers, no logos or watermarks, no people. Original artwork, no references.

## Задание с тремя кружками

[mugs.avif](../it/src/main/resources/static/it-assets/images/prompt/mugs.avif) · исходник `exec-6de3d671-0bdb-4f4a-8c3d-2858f4b4823b.png`. ImageMagick, уменьшение до 1152 × 768, экспорт в AVIF.

> Use case: photorealistic-natural. Wide 3:2 editorial photograph for a visual observation exercise. Straightforward still life on a wooden pottery studio workbench in warm side light. Exactly three handmade ceramic mugs in a row, left speckled chalk white, middle deep turquoise, right terracotta, each with a single visible side handle, separated by generous space, no overlaps. A wooden modeling tool rests diagonally in foreground. Background pale warm plaster wall with a soft window shadow. Magazine photography on film, calm, tactile, beautiful glazes, no other vessels, no signage, no writing or watermark, no people. Original scene with no reference images.

## Схемы

В [папке схем](../src/main/resources/static/articles/shared/prompt-engineering/) имена файлов одновременно служат идентификаторами исходников. Для каждой схемы построены две версии из текста и геометрических примитивов SVG с помощью локального скрипта Python. Внешних изображений и референсов нет. Числа и примеры условные.

- `parts-ru.svg`, `parts-en.svg` — части запроса.
- `bill-ru.svg`, `bill-en.svg` — расчёт на одну группу.
- `dates-ru.svg`, `dates-en.svg` — срок действия прайса.
- `lookup-ru.svg`, `lookup-en.svg` — проверка наличия мест.
- `check-ru.svg`, `check-en.svg` — учебный пример оценки двух запросов.
