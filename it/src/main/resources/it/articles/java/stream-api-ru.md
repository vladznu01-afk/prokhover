# Как работает конвейер Java Stream

Как устроен конвейер Java Stream API и чем промежуточные операции отличаются от операции, которая запускает обработку данных.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Jo", "Lin").stream().filter(s -> s.length() == 3).count());
    }
}
~~~

Результат

~~~text
2
~~~

## Как получается результат

Список даёт три имени. Фильтр задаёт условие отбора. Конечная операция count запускает вычисление и учитывает Ada и Lin. В исходном списке Jo остаётся.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Замените count() на toList(). То же условие даст [Ada, Lin]. Для второй конечной операции нужно создать новый поток.

[Как отбирать элементы потока Java с помощью filter()](/category/it-tech/articles/java/filter)
