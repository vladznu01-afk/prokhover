#!/usr/bin/env python3
"""Render the course's original AVIF diagrams using Pillow and ImageMagick."""

import argparse
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageDraw, ImageFont


OUTPUT = Path(__file__).resolve().parents[1] / 'it/src/main/resources/static/it-assets/images/linux'
WIDTH, HEIGHT = 840, 420

# Each row pairs an input or a diagnostic result with its interpretation.
DIAGRAMS = {
    'terminal-basics': (
        'Что показывает терминал', 'What the terminal shows',
        (('stdout', 'Обычный вывод', 'Regular output'),
         ('stderr', 'Сообщения об ошибках', 'Error messages'),
         ('$?', 'Код завершения команды', 'Command exit status')),
    ),
    'navigation': (
        'Пути из каталога service', 'Paths from the service directory',
        (('.', 'Текущий каталог', 'Current directory'),
         ('logs', 'Дочерний каталог', 'Child directory'),
         ('..', 'Родительский каталог', 'Parent directory')),
    ),
    'file-operations': (
        'Что происходит с файлом', 'What happens to the file',
        (('cp source copy', 'Два отдельных файла', 'Two separate files'),
         ('mv copy saved', 'Копия получила новое имя', 'The copy gets a new name'),
         ('rm -i saved', 'Удаление с подтверждением', 'Confirm before removing')),
    ),
    'grep-search': (
        'Как читать результат grep', 'How to read a grep result',
        (('-F', 'Ищет буквальный текст', 'Matches literal text'),
         ('-n', 'Показывает номер строки', 'Shows the line number'),
         ('2:ERROR', 'Совпадение на строке 2', 'Match on line 2')),
    ),
    'curl': (
        'Как читать HTTP-ответ', 'How to read an HTTP response',
        (('200', 'Сервер отдал документ', 'The server sent the document'),
         ('404', 'Ресурс не найден', 'Resource not found'),
         ('curl: (7)', 'Соединение не установлено', 'Could not connect')),
    ),
    'environment-variables': (
        'Кто получает значение', 'Who receives the value',
        (('PORT=8000', 'Текущий Bash', 'The current Bash shell'),
         ('export PORT', 'Новые дочерние процессы', 'New child processes'),
         ('PORT=9000 bash', 'Один новый процесс Bash', 'One new Bash process')),
    ),
    'processes': (
        'Жизнь фонового процесса', 'Life of a background process',
        (('sleep 120 &', 'Запуск в фоне', 'Start in the background'),
         ('ps -p PID', 'Проверка процесса', 'Inspect the process'),
         ('kill -TERM PID', 'Запрос на завершение', 'Request shutdown')),
    ),
    'ports': (
        'Проверка TCP и HTTP', 'Checking TCP and HTTP',
        (('127.0.0.1:8000', 'Локальный адрес и порт', 'Local address and port'),
         ('ss', 'Проверка слушателя', 'Check for a listener'),
         ('curl', 'Проверка HTTP-ответа', 'Check the HTTP response')),
    ),
    'ssh': (
        'От поиска сервера до входа', 'From finding the host to login',
        (('server.example', 'Имя сервера и его адрес', 'Host name and address'),
         ('Host key', 'Проверка сервера', 'Verify the server'),
         ('User key', 'Проверка пользователя', 'Authenticate the user')),
    ),
}


def render(title, pairs, fonts, destination):
    heading, code, label = fonts
    image = Image.new('RGB', (WIDTH, HEIGHT), '#132925')
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((24, 23, 816, 397), radius=25, fill='#1b342e', outline='#416458', width=2)
    draw.text((53, 65), title, font=heading, fill='#f8fbf6')
    draw.line((55, 121, 784, 121), fill='#416458', width=2)
    for index, (left, right) in enumerate(pairs):
        y = 143 + index * 80
        draw.rounded_rectangle((52, y, 787, y + 64), radius=12, fill='#243f37')
        draw.rounded_rectangle((64, y + 10, 324, y + 54), radius=8, fill='#102520')
        left_font = code.font_variant(size=min(code.size, int(code.size * 230 / code.getlength(left))))
        right_font = label.font_variant(size=min(label.size, int(label.size * 355 / label.getlength(right))))
        draw.text((79, y + 33), left, font=left_font, fill='#b9eed3', anchor='lm')
        draw.line((350, y + 33, 381, y + 33), fill='#e8b17c', width=3)
        draw.polygon(((380, y + 26), (393, y + 33), (380, y + 40)), fill='#e8b17c')
        draw.text((415, y + 33), right, font=right_font, fill='#f0f7f1', anchor='lm')
    image.save(destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--font', required=True, help='Path to a sans-serif font supporting Cyrillic')
    parser.add_argument('--mono', required=True, help='Path to a monospace font')
    args = parser.parse_args()
    fonts = (
        ImageFont.truetype(args.font, 36),
        ImageFont.truetype(args.mono, 26),
        ImageFont.truetype(args.font, 27),
    )

    OUTPUT.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as work:
        bitmap = Path(work) / 'diagram.png'
        output = [
            (f'{slug}-{language}', titles_and_rows[language_index],
             [(row[0], row[language_index + 1]) for row in titles_and_rows[2]])
            for slug, titles_and_rows in DIAGRAMS.items()
            for language_index, language in enumerate(('ru', 'en'))
        ]
        output.append(('course-cover', 'Linux / Bash', [
            ('$ pwd', '/home/alex/service'),
            ('$ grep ERROR app.log', 'ERROR database unavailable'),
            ('$ curl -i localhost', 'HTTP/1.1 200 OK'),
        ]))
        for name, title, rows in output:
            render(title, rows, fonts, bitmap)
            subprocess.run(
                ['magick', str(bitmap), '-strip', '-quality', '66', str(OUTPUT / f'{name}.avif')],
                check=True,
            )


if __name__ == '__main__':
    main()
