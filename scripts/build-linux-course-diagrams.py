#!/usr/bin/env python3
"""Draw the Linux course diagrams as localized AVIF files."""

import argparse
from math import atan2, cos, sin
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageDraw, ImageFont


OUTPUT = Path(__file__).resolve().parents[1] / 'it/src/main/resources/static/it-assets/images/linux'
WIDTH, HEIGHT = 760, 440
INK = '#172d34'
MUTED = '#496268'
LINE = '#b7c8c8'
GREEN = '#176451'
MINT = '#dff1e7'
BLUE = '#235889'
SKY = '#e4eef9'
RED = '#9b432f'
PEACH = '#faebdf'
WHITE = '#ffffff'


class Diagram:
    def __init__(self, locale, font_paths):
        self.locale = locale
        self.font_paths = font_paths
        self.image = Image.new('RGB', (WIDTH, HEIGHT), '#f3f6f7')
        self.draw = ImageDraw.Draw(self.image)

    def tr(self, ru, en):
        return ru if self.locale == 'ru' else en

    def text(self, x, y, value, *, size=25, color=INK, align='lm', mono=False, max_width=680):
        font = ImageFont.truetype(self.font_paths[mono], size)
        if font.getlength(value) > max_width:
            size = max(1, int(size * max_width / font.getlength(value)))
            font = font.font_variant(size=size)
        self.draw.text((x, y), value, font=font, fill=color, anchor=align)

    def title(self, ru, en):
        self.text(34, 39, self.tr(ru, en), size=36)
        self.draw.line((34, 69, 726, 69), fill=LINE, width=2)

    def box(self, bounds, fill=WHITE, stroke=LINE, radius=12):
        self.draw.rounded_rectangle(bounds, radius=radius, fill=fill, outline=stroke, width=2)

    def arrow(self, *points, color=BLUE):
        self.draw.line(points, fill=color, width=4, joint='curve')
        (x1, y1), (x, y) = points[-2:]
        theta = atan2(y - y1, x - x1)
        tip = [(x, y), (x - 14 * cos(theta - .54), y - 14 * sin(theta - .54)),
               (x - 14 * cos(theta + .54), y - 14 * sin(theta + .54))]
        self.draw.polygon(tip, fill=color)

    def node(self, bounds, title, detail=None, *, tint=WHITE, color=INK, monospace=False):
        self.box(bounds, tint)
        x1, y1, x2, y2 = bounds
        x, y = (x1 + x2) // 2, (y1 + y2) // 2
        max_width = x2 - x1 - 20
        self.text(x, y - 14 if detail else y, title, align='mm', size=26,
                  color=color, mono=monospace, max_width=max_width)
        if detail:
            self.text(x, y + 18, detail, size=22, align='mm', color=MUTED, max_width=max_width)

    def pane(self, bounds, heading, lines, *, selected=(), faded=()):
        """A terminal or file pane. Index lists mark the important and de-emphasized rows."""
        self.box(bounds)
        x1, y1, x2, _ = bounds
        self.text(x1 + 16, y1 + 23, heading, size=22, max_width=x2 - x1 - 32)
        self.draw.line((x1 + 12, y1 + 43, x2 - 12, y1 + 43), fill=LINE, width=2)
        for i, line in enumerate(lines):
            y = y1 + 65 + i * 36
            if i in selected:
                self.draw.rounded_rectangle((x1 + 9, y - 15, x2 - 9, y + 15), radius=5, fill=MINT)
            self.text(x1 + 16, y, line, size=22, mono=True,
                      color=MUTED if i in faded else INK, max_width=x2 - x1 - 32)

    def divider(self, x, top=95, bottom=418):
        self.draw.line((x, top, x, bottom), fill=LINE, width=2)


def command_parts(d):
    d.title('Из чего состоит команда ls', 'The parts of an ls command')
    d.text(64, 112, d.tr('Строка, которую вы ввели', 'The line you typed'), size=25, color=MUTED)
    for x, token, label, meaning, tint in (
        (53, 'ls', ('Команда', 'Command'), ('Что запустить', 'What to run'), MINT),
        (279, '-l', ('Опция', 'Option'), ('Как показать', 'How to show it'), SKY),
        (505, '/tmp', ('Аргумент', 'Argument'), ('Какой каталог', 'Which directory'), PEACH),
    ):
        d.node((x, 148, x + 202, 217), token, tint=tint, monospace=True)
        d.arrow((x + 101, 225), (x + 101, 270))
        d.node((x, 280, x + 202, 376), d.tr(*label), d.tr(*meaning))
    d.text(380, 411, 'ls -l /tmp', mono=True, align='mm', color=MUTED)


def output_streams(d):
    d.title('Что получает оболочка', 'What the shell receives')
    d.node((209, 92, 551, 158), 'ls "$lab/missing"', tint=SKY, monospace=True)
    d.arrow((296, 160), (296, 210), (139, 210), (139, 260))
    d.arrow((380, 160), (380, 260), color=RED)
    d.arrow((460, 160), (460, 210), (622, 210), (622, 260), color=GREEN)
    d.node((35, 270, 245, 372), 'stdout', d.tr('Пусто', 'Empty'))
    d.node((275, 270, 485, 372), 'stderr', d.tr('Сообщение об ошибке', 'Error message'), tint=PEACH)
    d.node((515, 270, 725, 372), '$? = 2', d.tr('Код GNU ls', 'GNU ls exit status'), tint=MINT)
    d.text(380, 411, d.tr('Три результата одного запуска', 'Three results from one run'), align='mm', color=MUTED)


def directory_tree(d):
    d.title('Куда перемещает cd', 'Where cd takes you')
    d.node((245, 89, 515, 146), '$lab', d.tr('Временный каталог', 'Temporary directory'), monospace=True)
    d.arrow((300, 149), (300, 169), (174, 169), (174, 204))
    d.arrow((457, 149), (457, 169), (579, 169), (579, 204))
    d.node((35, 210, 305, 273), 'service', d.tr('Вы здесь', 'You are here'), tint=MINT, monospace=True)
    d.node((451, 210, 720, 273), 'release notes', d.tr('Соседний каталог', 'Sibling directory'), monospace=True)
    d.arrow((108, 277), (108, 344))
    d.arrow((247, 344), (247, 277), color=GREEN)
    d.text(104, 312, 'cd logs', mono=True, align='rm', size=20)
    d.text(254, 312, 'cd ..', mono=True, size=20, color=GREEN)
    d.node((35, 352, 305, 415), 'logs', d.tr('Внутри service', 'Inside service'), monospace=True)


def path_resolution(d):
    d.title('Два способа найти logs', 'Two ways to locate logs')
    d.node((34, 97, 280, 164), d.tr('Откуда начать?', 'Where do you start?'))
    d.arrow((157, 167), (157, 206))
    d.arrow((283, 131), (550, 131), (550, 206), color=GREEN)
    d.node((35, 213, 349, 296), 'ls logs', d.tr('Из текущего service', 'From the current service directory'), tint=SKY, monospace=True)
    d.node((409, 213, 724, 296), 'ls "$lab/service/logs"', d.tr('От корня /', 'From the root /'), tint=MINT, monospace=True)
    d.arrow((193, 299), (193, 348), (281, 348))
    d.arrow((566, 299), (566, 348), (478, 348), color=GREEN)
    d.node((284, 320, 475, 395), 'logs', d.tr('Один каталог', 'Same directory'), monospace=True)


def file_copy(d):
    d.title('Что меняется после копирования', 'What changes after a copy')
    d.pane((35, 111, 330, 230), 'config/app.env', ['PORT=8080'])
    d.arrow((334, 172), (425, 172), color=GREEN)
    d.text(379, 143, 'cp', mono=True, align='mm', color=GREEN)
    d.pane((430, 111, 725, 230), 'backup/app.env', ['PORT=8080'])
    d.arrow((181, 234), (181, 287), color=RED)
    d.text(204, 260, '>', align='lm', size=28, mono=True, color=RED)
    d.arrow((576, 234), (576, 287), color=GREEN)
    d.pane((35, 293, 330, 417), 'config/app.env', ['PORT=9090'], selected=(0,))
    d.pane((430, 293, 725, 417), 'backup/app.env', ['PORT=8080'], selected=(0,))


def append_or_replace(d):
    d.title('Перезапись и дописывание', 'Replace or append')
    d.pane((237, 86, 523, 191), 'changes.log', ['created config'])
    d.arrow((296, 195), (296, 221), (202, 221), (202, 268), color=RED)
    d.arrow((464, 195), (464, 221), (557, 221), (557, 268), color=GREEN)
    d.text(167, 224, '>', color=RED, mono=True, size=33)
    d.text(576, 224, '>>', color=GREEN, mono=True, size=33)
    d.pane((35, 273, 365, 416), d.tr('Записать заново', 'Replace'), ['changed port'], selected=(0,))
    d.pane((394, 273, 724, 416), d.tr('Добавить в конец', 'Append'), ['created config', 'changed port'], selected=(1,))


def grep_filter(d):
    d.title('Как одна строка проходит фильтр', 'How one line passes the filter')
    d.pane((31, 108, 382, 287), 'logs/app.log', [
        '1  INFO started', '2  ERROR database unavailable', '3  INFO retry',
    ], selected=(1,), faded=(0, 2))
    d.arrow((386, 209), (451, 209), color=GREEN)
    d.pane((459, 155, 730, 266), 'grep -nF ERROR', ['2:ERROR database unavailable'], selected=(0,))
    d.arrow((186, 292), (186, 344), color=RED)
    d.node((35, 351, 343, 412), d.tr('Строки 1 и 3 пропущены', 'Lines 1 and 3 are skipped'), tint=PEACH)
    d.text(592, 321, d.tr('Номер + совпавшая строка', 'Line number + matching line'), align='mm', color=GREEN)


def grep_context(d):
    d.title('Почему видно строку перед ошибкой', 'Why grep shows the line before the error')
    d.pane((37, 105, 467, 289), 'logs/worker.log', [
        '1  INFO ready', '2  WARN disk usage high', '3  ERROR write failed',
    ], selected=(2,), faded=(0,))
    d.arrow((472, 205), (520, 205), (520, 325), (477, 325), color=BLUE)
    d.pane((37, 304, 467, 425), 'grep -B 1 ERROR', ['WARN disk usage high', 'ERROR write failed'], selected=(1,))
    d.text(522, 369, d.tr('Совпадение + 1 строка до', 'Match + 1 preceding line'), size=23, max_width=202)


def tcp_lanes(d, left, right, steps):
    """Show messages in time order between two endpoints."""
    d.node((38, 90, 233, 147), left, tint=SKY)
    d.node((527, 90, 722, 147), right, tint=MINT)
    d.draw.line((135, 148, 135, 412), fill=LINE, width=3)
    d.draw.line((625, 148, 625, 412), fill=LINE, width=3)
    for i, (direction, label, color) in enumerate(steps):
        y = 201 + i * 63
        start, end = (135, 625) if direction == 'out' else (625, 135)
        d.text(380, y - 19, label, align='mm', mono=True, size=23, color=color, max_width=452)
        d.arrow((start, y), (end, y), color=color)


def http_exchange(d):
    d.title('Один запрос, один ответ', 'One request, one response')
    d.node((38, 90, 233, 147), 'curl', tint=SKY)
    d.node((527, 90, 722, 147), d.tr('Python-сервер', 'Python server'), tint=MINT)
    d.draw.line((135, 148, 135, 410), fill=LINE, width=3)
    d.draw.line((625, 148, 625, 410), fill=LINE, width=3)
    d.text(380, 181, 'GET /health.json', align='mm', mono=True, color=BLUE)
    d.arrow((135, 204), (625, 204))
    d.arrow((625, 242), (135, 242), color=GREEN)
    d.pane((167, 257, 596, 421), d.tr('Один HTTP-ответ', 'One HTTP response'), [
        '200 OK', 'Content-Type: application/json', '{"status":"ok"}',
    ], selected=(0,))


def http_redirect(d):
    d.title('Что curl -L делает после 301', 'What curl -L does after a 301')
    tcp_lanes(d, 'curl -L', d.tr('Python-сервер', 'Python server'), [
        ('out', 'GET /guide', BLUE),
        ('in', '301  Location: /guide/', RED),
        ('out', 'GET /guide/', BLUE),
        ('in', '200 OK', GREEN),
    ])


def env_inheritance(d):
    d.title('Что дочерний Bash получает при запуске', 'What a child Bash gets at launch')
    d.node((186, 85, 574, 154), 'DEMO_PORT=8080', d.tr('Родительский Bash', 'Parent Bash'), tint=SKY, monospace=True)
    d.arrow((254, 159), (254, 196), (196, 196), (196, 268))
    d.arrow((509, 159), (509, 196), (566, 196), (566, 268), color=GREEN)
    d.text(66, 224, 'bash -c', mono=True, size=21)
    d.text(444, 224, 'export DEMO_PORT', mono=True, size=21, color=GREEN)
    d.node((34, 275, 347, 399), d.tr('Первый дочерний Bash', 'First child Bash'),
           d.tr('DEMO_PORT отсутствует', 'DEMO_PORT is absent'), tint=PEACH)
    d.node((414, 275, 726, 399), d.tr('Следующий дочерний Bash', 'A new child Bash'),
           'DEMO_PORT=8080', tint=MINT)


def env_override(d):
    d.title('Присваивание перед вызовом', 'An assignment before a command')
    d.pane((36, 104, 724, 220), d.tr('Текущий Bash', 'Current Bash'), ['DEMO_PORT=8080'], selected=(0,))
    d.arrow((175, 224), (175, 280), color=GREEN)
    d.arrow((575, 224), (575, 280))
    d.pane((35, 286, 352, 411), d.tr('Ровно один запуск', 'One invocation'), [
        'DEMO_PORT=9090 bash', '9090',
    ], selected=(1,))
    d.pane((408, 286, 725, 411), d.tr('Текущая оболочка', 'The current shell'), [
        'echo "$DEMO_PORT"', '8080',
    ], selected=(1,))


def process_spawn(d):
    d.title('Что меняет запуск с &', 'What & changes at launch')
    d.text(41, 106, d.tr('Время', 'Time'), size=23, color=MUTED)
    d.arrow((128, 107), (720, 107), color=MUTED)
    d.text(39, 183, 'Bash', mono=True)
    d.text(39, 321, 'sleep', mono=True)
    d.arrow((145, 183), (713, 183))
    d.arrow((260, 185), (260, 321), (689, 321), color=GREEN)
    d.node((171, 130, 350, 164), 'sleep 120 &', tint=SKY, monospace=True)
    d.node((363, 200, 595, 257), d.tr('Приглашение вернулось', 'The prompt is back'), tint=SKY)
    d.node((313, 339, 583, 395), d.tr('Процесс живёт отдельно', 'The process keeps running'), tint=MINT)
    d.text(268, 282, 'PID = $!', mono=True, color=GREEN, size=24)


def process_signal(d):
    d.title('Как TERM меняет список процессов', 'How TERM changes the process list')
    d.pane((35, 141, 307, 326), d.tr('Снимок ps до сигнала', 'ps before the signal'), [
        'PID  COMMAND', '2410 sleep 90', '2411 sleep 120',
    ], selected=(1,))
    d.arrow((315, 222), (445, 222), color=RED)
    d.text(380, 184, 'kill -TERM', mono=True, align='mm', color=RED, size=20)
    d.text(380, 249, '2410', mono=True, align='mm', color=RED)
    d.pane((452, 141, 725, 326), d.tr('Снимок ps после wait', 'ps after wait'), [
        'PID  COMMAND', '2411 sleep 120',
    ], selected=(1,))
    d.text(380, 376, d.tr('2411 продолжает работать', '2411 keeps running'), align='mm', color=GREEN)


def loopback(d):
    d.title('Кто может подключиться к 127.0.0.1', 'Who can connect to 127.0.0.1')
    d.box((31, 103, 492, 412), WHITE, BLUE)
    d.text(51, 132, d.tr('Один компьютер', 'One computer'), size=24, color=BLUE)
    d.node((66, 167, 455, 235), 'curl', d.tr('Запрос с этой машины', 'Request from this machine'), tint=SKY)
    d.arrow((254, 238), (254, 295), color=GREEN)
    d.node((66, 300, 455, 373), '127.0.0.1:8000', 'python3', tint=MINT, monospace=True)
    d.node((530, 169, 726, 244), d.tr('Другая машина', 'Another machine'), tint=PEACH)
    d.arrow((628, 248), (628, 333), (523, 333), color=RED)
    d.draw.line((502, 324, 517, 342), fill=RED, width=4)
    d.draw.line((517, 324, 502, 342), fill=RED, width=4)
    d.text(618, 365, d.tr('Доступа нет', 'Cannot connect'), align='mm', size=22, color=RED, max_width=210)


def two_listeners(d):
    d.title('Два порта, два независимых слушателя', 'Two ports, two independent listeners')
    d.node((36, 106, 349, 172), d.tr('Два сервера запущены', 'Both servers are running'), tint=SKY)
    d.node((409, 106, 724, 172), d.tr('Второй остановлен', 'The second server stopped'), tint=PEACH)
    d.arrow((354, 139), (403, 139), color=RED)
    d.pane((36, 200, 349, 350), 'ss', [':8000  LISTEN', ':8001  LISTEN'], selected=(0, 1))
    d.pane((409, 200, 724, 350), 'ss', [':8000  LISTEN'], selected=(0,))
    d.text(380, 396, d.tr('8000 продолжает принимать соединения', '8000 can still accept connections'), align='mm', color=GREEN)


def ssh_identity(d):
    d.title('Две проверки при входе по SSH', 'Two checks at SSH login')
    tcp_lanes(d, d.tr('Ваш компьютер', 'Your computer'), d.tr('Сервер', 'Server'), [
        ('out', 'ssh alex@server.example', BLUE),
        ('in', d.tr('Ключ хоста', 'Host key'), GREEN),
        ('out', d.tr('Подтверждение владения ключом', 'Proof of user key possession'), BLUE),
        ('in', d.tr('Вход разрешён', 'Login accepted'), GREEN),
    ])


def scp_directions(d):
    d.title('Порядок путей меняет направление scp', 'Path order changes scp direction')
    d.node((35, 91, 329, 150), d.tr('Локальный компьютер', 'Local computer'), tint=SKY)
    d.node((432, 91, 726, 150), d.tr('Удалённый сервер', 'Remote server'), tint=MINT)
    d.pane((35, 182, 291, 294), d.tr('Исходник', 'Source'), ['hello.txt'], selected=(0,))
    d.pane((468, 182, 726, 294), d.tr('Копия на сервере', 'Server copy'), ['linux-course-hello.txt'], selected=(0,))
    d.arrow((295, 230), (464, 230))
    d.text(380, 204, d.tr('Загрузить', 'Upload'), align='mm', color=BLUE)
    d.arrow((592, 299), (592, 357), (295, 357), color=GREEN)
    d.text(421, 333, d.tr('Скачать обратно', 'Download a copy'), align='mm', color=GREEN, size=22)
    d.node((35, 323, 291, 403), 'downloaded-hello.txt', tint=MINT, monospace=True)


def cover(d):
    d.title('Linux / Bash', 'Linux / Bash')
    d.pane((38, 97, 471, 410), 'alex@linux:~/service', [
        '$ pwd', '/home/alex/service', '$ grep -n ERROR logs/app.log',
        '2:ERROR database unavailable', '$ curl -i localhost:8000', 'HTTP/1.0 200 OK',
    ], selected=(1, 3, 5))
    d.arrow((478, 254), (530, 254), color=GREEN)
    d.node((537, 162, 722, 223), 'Bash', tint=SKY)
    d.node((537, 234, 722, 295), 'grep', tint=MINT)
    d.node((537, 306, 722, 367), 'curl', tint=PEACH)


DIAGRAMS = {
    'command-parts': command_parts,
    'output-streams': output_streams,
    'directory-tree': directory_tree,
    'path-resolution': path_resolution,
    'file-copy': file_copy,
    'append-or-replace': append_or_replace,
    'grep-filter': grep_filter,
    'grep-context': grep_context,
    'http-exchange': http_exchange,
    'http-redirect': http_redirect,
    'env-inheritance': env_inheritance,
    'env-override': env_override,
    'process-spawn': process_spawn,
    'process-signal': process_signal,
    'loopback': loopback,
    'two-listeners': two_listeners,
    'ssh-identity': ssh_identity,
    'scp-directions': scp_directions,
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--font', required=True, help='Path to a sans-serif font supporting Cyrillic')
    parser.add_argument('--mono', required=True, help='Path to a monospace font')
    args = parser.parse_args()
    fonts = (args.font, args.mono)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    versions = [
        (f'{name}-{locale}', drawing, locale)
        for name, drawing in DIAGRAMS.items()
        for locale in ('ru', 'en')
    ]
    versions.append(('course-overview', cover, 'en'))
    with TemporaryDirectory() as work:
        bitmap = Path(work) / 'diagram.png'
        for name, render, locale in versions:
            diagram = Diagram(locale, fonts)
            render(diagram)
            diagram.image.save(bitmap)
            subprocess.run(
                ['magick', str(bitmap), '-strip', '-quality', '68', str(OUTPUT / f'{name}.avif')],
                check=True,
            )


if __name__ == '__main__':
    main()
