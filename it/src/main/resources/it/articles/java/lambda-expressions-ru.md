# Как работают лямбда-выражения в Java

Lambda expression — это анонимная реализация functional interface. Java может передать небольшой фрагмент поведения как value: передать его в метод, сохранить в переменной или соединить с другой операцией. У lambda нет самостоятельного типа: target type определяется контекстом, в котором она используется.

![Lambda expressions как функции в Java pipeline](/it-assets/images/java/diagrams/lambda-functional.avif)

## Синтаксис и target type

Базовая форма — `(parameters) -> expression`. Для одного inferred-параметра скобки можно не писать. В block body используются фигурные скобки, а для результата нужен `return`.

```java
Function<Integer, Integer> doubleValue = x -> x * 2;
BiFunction<Integer, Integer, Integer> add = (left, right) -> left + right;
Supplier<String> greeting = () -> "Hello";
Function<String, String> normalize = text -> {
    String trimmed = text.trim();
    return trimmed.toLowerCase();
};
```

Компилятор выводит типы параметров из `Function`, `BiFunction` или другого target interface. Явный тип можно написать для ясности: `(String text) -> text.trim()`. В одном списке параметров нельзя смешивать inferred и explicit types.

| Форма | Пример | Использование |
|---|---|---|
| одно expression | `x -> x * 2` | Результат возвращается неявно |
| несколько параметров | `(a, b) -> a + b` | Нужны скобки |
| без параметров | `() -> clock.instant()` | Пустой список обязателен |
| block body | `x -> { log(x); return x; }` | Несколько statements или local variables |

## Захваченные переменные

Lambda может читать local variables, только если они final или effectively final. Это не даёт lambda наблюдать неконтролируемую изменяемую переменную после продолжения внешнего метода.

```java
String prefix = "user:";
Function<Long, String> key = id -> prefix + id;
```

`prefix` — effectively final, потому что присваивается один раз. Lambda может изменить объект, на который указывает захваченная переменная, но это не делает код безопасным для concurrent execution. Предпочитайте lambda, зависящую от параметров и не имеющую скрытого state.

## Method references и читаемость

Lambda подходит для небольшого правила. Method reference лучше, когда готовый метод уже выражает это правило: `users.stream().map(User::name)`. Избегайте глубоко вложенных lambda и side effects, например изменения общего списка внутри `forEach`: порядок и поведение ошибки становится труднее понять.
