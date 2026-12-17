# Как обрабатывать отсутствующие значения с Optional в Java

Как Optional в Java представляет отсутствующее значение и как выбрать запасной результат при пустом Optional.

## Пример для Java 17 и новее

~~~java
import java.util.Optional;

class Example {
    public static void main(String[] args) {
        System.out.println(Optional.ofNullable("  Ana  ").map(String::trim).orElse("guest"));
    }
}
~~~

Результат

~~~text
Ana
~~~

## Как получается результат

Значение есть, поэтому map убирает пробелы по краям, а orElse возвращает очищенное имя. В Optional может быть только одно значение или ни одного.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Подставьте (String) null вместо имени и получите guest. Строка из пробелов после trim станет пустой строкой. Чтобы и тогда получить guest, добавьте после map вызов .filter(s -> !s.isEmpty()).

[Как map() преобразует элементы потока Java](/category/it-tech/articles/java/map)
