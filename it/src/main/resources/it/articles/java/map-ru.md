# Как map() преобразует элементы потока Java

Как map() преобразует каждый элемент потока Java и почему тип результата может отличаться от типа исходных данных.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Lin", "Jo").stream().map(String::length).toList());
    }
}
~~~

Результат

~~~text
[3, 3, 2]
~~~

## Как получается результат

Каждое имя заменяется его длиной. И Ada, и Lin дают 3, поэтому в списке остаются обе тройки. Вместо строк теперь идут целые числа.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Замените String::length на String::toUpperCase. Получится [ADA, LIN, JO]. Число элементов прежнее, а тип результата теперь остаётся String.

[Как отбирать элементы потока Java с помощью filter()](/category/it-tech/articles/java/filter)
