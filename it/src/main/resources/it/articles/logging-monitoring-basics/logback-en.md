# Configuring Log Levels and Appenders in Logback

In Logback, a logger has a name, an effective level and a route to one or more output destinations. An appender is the component that writes a record to a destination such as the console.

## Why are debug messages missing from one package?

In this configuration fragment, CONSOLE is an appender defined elsewhere. A logger named com.example.orders.PriceService inherits DEBUG from its nearest configured parent. A logger under com.example.shipping inherits INFO from the root.

```xml
<logger name="com.example.orders" level="DEBUG"/>
<root level="INFO"><appender-ref ref="CONSOLE"/></root>
```

Assume the console has no extra filters. The first debug message reaches it through the parent hierarchy. The shipping debug message is discarded. If every order message appears twice, check whether the same appender is attached to the child and root with additivity enabled.
