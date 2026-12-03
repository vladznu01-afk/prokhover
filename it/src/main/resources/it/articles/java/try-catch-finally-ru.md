# try, catch, finally и try-with-resources

`try`, `catch` и `finally` описывают, что Java должна сделать, если операция может завершиться ошибкой. Важно запомнить не набор ключевых слов, а алгоритм: сохранить обычный результат, восстановиться после известного сбоя или освободить ресурс перед выходом из метода.

![Распространение исключения по цепочке вызовов](/it-assets/images/java/diagrams/exception-propagation.svg)

## Базовый поток выполнения

Сначала выполняется код внутри `try`. Если он завершился успешно, блоки `catch` пропускаются, а затем выполняется `finally`. Если выброшено исключение, Java проверяет `catch` сверху вниз. Подходящий блок обрабатывает исключение, после чего всё равно выполняется `finally`. Если подходящего обработчика нет, `finally` выполняется, а исключение продолжает путь к вызывающему методу.

```java
static int parseAge(String text) {
    try {
        return Integer.parseInt(text);
    } catch (NumberFormatException ex) {
        return 0; // fallback выбран специально для примера
    } finally {
        System.out.println("parse attempt finished");
    }
}
```

Ловите самый конкретный тип, который вы способны обработать. В multi-catch типы должны быть независимыми: `catch (IOException | SecurityException ex)`. Переменная имеет общий статический тип, поэтому multi-catch используйте только при одинаковой реакции. Ставьте `catch (IOException)` раньше `catch (Exception)`: широкий блок первым сделает конкретный недостижимым.

## `finally` и return

`finally` предназначен для очистки, а не для изменения результата метода. Он выполняется даже после `return` из `try` или `catch`, но `return` внутри `finally` переопределяет предыдущий результат и скрывает исключение. Поэтому в production-коде нельзя возвращать значение из `finally`.

```java
static int example() {
    try {
        return 1;
    } finally {
        // return 2; // так делать нельзя
        System.out.println("cleanup");
    }
}
```

## Ресурсы и try-with-resources

Ресурс — это объект, который нужно закрыть: `InputStream`, `Reader` или JDBC statement. `try-with-resources` автоматически закрывает каждый объект `AutoCloseable`, в том числе если чтение завершилось ошибкой. Ресурсы закрываются в обратном порядке объявления. Если ошибка произошла и в теле, и в `close()`, основным остаётся исключение тела, а ошибка закрытия добавляется как suppressed exception.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

static String readConfig(Path path) throws IOException {
    try (var reader = Files.newBufferedReader(path)) {
        return reader.readLine();
    }
}
```

| Ситуация | Результат |
|---|---|
| `try` успешен | `catch` пропущен, `finally` выполнен |
| найденный тип исключения | выполняется подходящий `catch`, затем `finally` |
| нет подходящего `catch` | `finally` выполнен, исключение передано выше |
| ресурс в try-with-resources | ресурс закрыт автоматически |
| ошибка при закрытии | становится suppressed, если уже есть другая ошибка |

Не оставляйте пустой catch. Если текущий слой не может восстановиться, добавьте контекст и выбросьте исключение снова либо передайте его уровню выше. Не закрывайте ресурс вручную внутри try-with-resources, если этого специально не требует API.
