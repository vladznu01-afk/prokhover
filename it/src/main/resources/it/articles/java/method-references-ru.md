# Ссылки на методы и лямбда-выражения в Java

Когда лямбду в Java можно заменить ссылкой на метод и как читать запись с двумя двоеточиями.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ana", "Li").stream().map(String::length).toList());
    }
}
~~~

Результат

~~~text
[3, 2]
~~~

## Как получается результат

Ссылка String::length берёт объект из потока. Для Ana метод length() вызывается у строки Ana. То же действие записывается лямбда-выражением s -> s.length().

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

## Измените одно условие

Чтобы прибавить единицу к каждой длине, укажите s -> s.length() + 1. Получится [4, 3]. Лямбда позволяет сразу добавить второе действие.

[Как map() преобразует элементы потока Java](/category/it-tech/articles/java/map)
