# Как отбирать элементы потока Java с помощью filter()

Как filter() проверяет элементы потока Java по условию и какие объекты переходят на следующий этап обработки.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(17, 18, 21).stream().filter(age -> age >= 18).toList());
    }
}
~~~

Результат

~~~text
[18, 21]
~~~

## Как получается результат

Условие проверяет каждый возраст по очереди. Для 17 оно ложно, для 18 и 21 истинно. В результате остаются исходные числа, прошедшие проверку.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Замените >= на >. Останется только 21. Если проверить лишь 17 и 21, ошибку на границе заметить не получится.

[Как map() преобразует элементы потока Java](/category/it-tech/articles/java/map)
