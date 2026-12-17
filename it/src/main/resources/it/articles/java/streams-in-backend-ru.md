# Stream API в Backend

Как применять потоки Java в серверном коде для отбора объектов, преобразования данных и подготовки ответа клиенту.

## Пример для Java 17 и новее

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        record Order(long userId, String item) {}
        var orders = List.of(new Order(7, "pen"), new Order(8, "book"));
        System.out.println(orders.stream().filter(o -> o.userId() == 7).map(Order::item).toList());
    }
}
~~~

Результат

~~~text
[pen]
~~~

## Как получается результат

Сначала остаётся заказ пользователя 7. Затем из него извлекается название товара. Если сразу извлечь название, следующая операция получит строку и уже не сможет проверить номер пользователя.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Измените одно условие

Выберите пользователя 9. Список будет пуст, так как подходящих заказов нет. Пример работает с данными, уже загруженными в память. В большой таблице отберите записи запросом к базе данных.

[Как отбирать элементы потока Java с помощью filter()](/category/it-tech/articles/java/filter)
