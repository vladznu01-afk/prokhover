# Функциональные интерфейсы в Java

Functional interface — это interface ровно с одним abstract method. Этот метод описывает операцию, которую должна реализовать lambda. `default` и `static` методы не нарушают правило. Аннотация `@FunctionalInterface` просит компилятор проверить такой контракт.

![Functional interfaces связывают lambda с операциями Java](/it-assets/images/java/diagrams/lambda-functional.avif)

```java
@FunctionalInterface
interface IdFormatter {
    String format(long id);
}

IdFormatter formatter = id -> "user-" + id;
System.out.println(formatter.format(42));
```

Lambda — это объект, совместимый с `IdFormatter`, а не свободная функция. Target interface задаёт типы параметров и результата. Поэтому `x -> x * 2` в разных контекстах может означать `Function<Integer, Integer>` или `ToIntFunction<Integer>`.

| Interface | Method | Главный вопрос |
|---|---|---|
| `Predicate<T>` | `boolean test(T)` | Подходит ли value под условие? |
| `Function<T, R>` | `R apply(T)` | Как преобразовать value? |
| `Consumer<T>` | `void accept(T)` | Какое действие выполнить? |
| `Supplier<T>` | `T get()` | Как лениво создать value? |

Выбирайте самый узкий interface, который описывает поведение. Predicate не должен менять объект, consumer не должен скрытно вычислять нужный вызывающему result, а supplier должен создавать или получать value только по запросу. Называйте variables по роли: `activeUser`, `toDto`, `sendEmail`, `newRequestId`.

```java
Predicate<User> activeUser = User::active;
Function<User, UserDto> toDto = user -> new UserDto(user.id(), user.name());
Consumer<User> audit = user -> log.info("user={}", user.id());
Supplier<UUID> newRequestId = UUID::randomUUID;
```

Стандартные interfaces универсальны, но domain-specific interface может быть яснее, если операция имеет business name или дополнительные доменные ограничения.
