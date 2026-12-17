# collect() и Collectors

Как собрать элементы потока в список, множество или карту и сгруппировать их по ключу с помощью collect() и Collectors.

## Пример для Java 17 и новее

~~~java
import java.util.List;
import java.util.stream.Collectors;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Li", "Jo").stream().collect(Collectors.groupingBy(String::length)));
    }
}
~~~

Результат

~~~text
{2=[Li, Jo], 3=[Ada]}
~~~

## Как получается результат

Длина имени служит ключом. У Li и Jo ключ одинаковый, и оба имени попадают в один список. Порядок вывода самих ключей может отличаться.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Передайте Collectors.counting() вторым аргументом groupingBy. Ключу 2 теперь соответствует количество 2, а ключу 3 соответствует 1. Это удобно, когда нужны только размеры групп.

[Как вычислить сумму с помощью reduce() в Java](/category/it-tech/articles/java/reduce)
