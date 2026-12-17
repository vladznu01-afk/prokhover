# Predicate, Function, Consumer и Supplier

Как выбрать функциональный интерфейс Java для проверки условия, преобразования данных, выполнения действия или получения значения.

## Пример для Java 17 и новее

~~~java
import java.util.function.*;

class Example {
    public static void main(String[] args) {
        Supplier<String> source = () -> "Ada";
        Predicate<String> keep = s -> !s.isEmpty();
        Function<String, Integer> size = String::length;
        Consumer<Integer> show = System.out::println;
        String name = source.get();
        if (keep.test(name)) show.accept(size.apply(name));
    }
}
~~~

Результат

~~~text
3
~~~

## Как получается результат

Supplier даёт имя без входных данных. Predicate проверяет его. Function преобразует строку в число. Consumer выводит число и не возвращает значения.

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

## Измените одно условие

Верните из Supplier пустую строку. Условие ложно, и вывода не будет. Если бы мы вызвали функцию напрямую, она вернула бы ноль.

[Ссылки на методы и лямбда-выражения в Java](/category/it-tech/articles/java/method-references)
