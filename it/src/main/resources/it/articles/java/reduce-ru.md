# Как вычислить сумму с помощью reduce() в Java

Как reduce() объединяет элементы потока Java в одно значение и какую роль играют начальное значение и операция накопления.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(4, 7, 2).stream().reduce(0, Integer::sum));
    }
}
~~~

Результат

~~~text
13
~~~

## Как получается результат

Начальное значение равно нулю. Прибавляя 4, затем 7 и 2, получаем промежуточные суммы 4, 11 и 13. Ноль нейтрален для сложения, потому что не меняет слагаемое.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Возьмите вместо исходного списка List.<Integer>of(). Сложений нет, результат равен 0. Вариант метода без начального значения вернёт для пустого потока пустой Optional.

[Как обрабатывать отсутствующие значения с Optional в Java](/category/it-tech/articles/java/optional)
