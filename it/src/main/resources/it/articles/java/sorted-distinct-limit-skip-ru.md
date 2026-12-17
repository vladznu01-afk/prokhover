# Сортировка и выборка в Java Stream с помощью sorted, distinct, skip и limit

Как сортировать поток Java, убирать повторы и выбирать часть элементов. Почему порядок вызовов skip() и limit() влияет на результат.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(4, 2, 4, 1, 3).stream().distinct().sorted().skip(1).limit(2).toList());
    }
}
~~~

Результат

~~~text
[2, 3]
~~~

## Как получается результат

После удаления повторов и сортировки получится [1, 2, 3, 4]. Пропускаем первое число, остаётся [2, 3, 4]. Ограничение оставляет первые два из них.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Поменяйте местами skip и limit. Сначала останется [1, 2], затем только [2]. Чтобы получить страницу из двух элементов, сначала пропустите нужное количество записей.

[Как работает конвейер Java Stream](/category/it-tech/articles/java/stream-api)
