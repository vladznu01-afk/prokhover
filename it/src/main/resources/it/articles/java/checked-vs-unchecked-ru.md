# Checked и unchecked exceptions

Java разделяет исключения по правилу, которое применяет компилятор. Checked exception нужно обработать или указать в объявлении метода. Для unchecked exception такого требования нет. Это различие касается ответственности на этапе компиляции, а не важности ошибки и не гарантии, что её можно восстановить.

![Ветви checked и unchecked в иерархии исключений](/it-assets/images/java/diagrams/exception-hierarchy.svg)

## Иерархия и правило компилятора

`Exception` наследуется от `Throwable`. Среди его прямых и косвенных наследников есть checked и unchecked-типы. Checked exception — это любой `Exception`, который не является `RuntimeException`. Типичные примеры — `IOException` и `SQLException`. `RuntimeException` и его наследники относятся к unchecked; к ним относятся `NullPointerException`, `IllegalArgumentException` и `IllegalStateException`.

Если метод может выбросить `IOException`, компилятор заставляет выбрать один из двух вариантов: поймать исключение и принять решение или объявить его через `throws IOException`. Для `IllegalArgumentException` такой обязанности нет, потому что этот тип обычно означает нарушение предусловия текущего вызова. Вызывающий код должен исправить аргумент или программную логику, а не пытаться универсально восстановиться в `catch`.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

static String readFirstLine(Path path) throws IOException {
    return Files.readAllLines(path).getFirst();
}

static int percentage(int value) {
    if (value < 0 || value > 100) {
        throw new IllegalArgumentException("value must be between 0 and 100");
    }
    return value;
}
```

`readFirstLine` передаёт вызывающему коду внешний сбой ввода-вывода. Вызывающий код может показать сообщение, выбрать другой файл или вернуть подходящий ответ API. `percentage` сразу отклоняет неверный аргумент. Для этого не нужен checked-тип: общий `catch` не сможет исправить уже переданное неправильное значение.

| Тип | Требование компилятора | Типичный смысл |
|---|---|---|
| checked exception | Обработать или объявить | Вызывающий код может осмысленно восстановиться |
| `IOException` | Checked | Сбой файла, сети или потока |
| `SQLException` | Checked | Сбой доступа к БД на JDBC-границе |
| `RuntimeException` | Нет правила catch-or-declare | Неверное состояние, аргумент или контракт |
| `NullPointerException` | Unchecked | Неожиданно использована null-ссылка |

## Как выбрать стиль

Используйте checked exception на границе, где вызывающий код действительно может восстановиться и где обязательное решение улучшает API. Код импорта файлов может использовать `IOException`, потому что вызывающий код способен попросить другой файл. Так же может поступать библиотека, предоставляющая низкоуровневый ресурс.

Unchecked exception подходит для нарушенных предусловий, недопустимого состояния домена или сбоя, который должен пройти через несколько слоёв до центрального обработчика. Современные Spring-приложения часто используют собственные `RuntimeException`: service-методы передают их в `@RestControllerAdvice`, не добавляя `throws` в каждый controller и метод, работающий с repository. Ошибка при этом не игнорируется — обработка централизуется на границе, которая знает HTTP-контракт.

Не оборачивайте исключения в `RuntimeException` без сохранения причины. Используйте `new ImportException("Cannot read import file", ex)`, чтобы в логах осталась исходная ошибка. Не выбирайте checked-тип только потому, что он звучит серьёзнее. Главный вопрос: какой вызывающий код способен принять конкретное решение о восстановлении?
