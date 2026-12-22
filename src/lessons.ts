export type Lesson = {
  id: number; track: string; title: string; task: string;
  starter: string; expected: string; solution: string; notes?: string; syntax?: string; kind?: "step" | "summary";
};

const php = (s: string) => `<?php\ndeclare(strict_types=1);\n\n${s.trim()}\n`;

const raw: Lesson[] = [
  // ---------- SYNTAX STEP BY STEP ----------
  {
    id: 30, track: "Syntax 1: Variables & Strings", title: "Step: echo & variables",
    notes: "Every variable starts with `$`. Double quotes insert variable values, single quotes do not. `echo` prints, `\\n` is a new line. Statements end with `;`. Files start with `<?php`. The closing `?>` is left out on purpose in pure-PHP files (PSR-12): it is optional, and a stray space or newline after `?>` would be sent to the browser as output and break headers.",
    syntax: `<?php                  // opening tag, no closing ?> needed
$name = "Ada";          // variable
echo "Hi $name\\n";      // Hi Ada
echo 'Hi $name\\n';      // Hi $name\\n  (literal)
echo "a", "b", "\\n";    // echo takes several values`,
    task: 'Store "Mainz" in $city and 4 in $temp. Print: Mainz: 4 degrees',
    starter: php(`// your code\n`),
    expected: "Mainz: 4 degrees",
    solution: php(`$city = "Mainz"; $temp = 4;\necho "$city: $temp degrees\\n";`),
  },
  {
    id: 31, track: "Syntax 1: Variables & Strings", title: "Step: types & math",
    notes: "Main types: `int`, `float`, `string`, `bool`, `array`, `null`. `.` joins strings, `+ - * /` as usual, `%` modulo, `**` power, `intdiv()` integer division. `/` returns a float when needed.",
    syntax: `<?php
$a = 7; $b = 2;
echo $a / $b, "\\n";        // 3.5
echo intdiv($a, $b), "\\n"; // 3
echo $a % $b, "\\n";        // 1
echo 2 ** 3, "\\n";         // 8
echo "n=" . $a . "\\n";     // . joins strings
var_dump($a, 1.5, true);   // shows type and value`,
    task: "With $a = 7 and $b = 2 print on four lines: intdiv, modulo, division, then 2 to the power 3. Expected: 3 / 1 / 3.5 / 8",
    starter: php(`$a = 7; $b = 2;\n`),
    expected: "3\n1\n3.5\n8",
    solution: php(`$a = 7; $b = 2;\necho intdiv($a, $b), "\\n", $a % $b, "\\n", $a / $b, "\\n", 2 ** 3, "\\n";`),
  },
  {
    id: 32, track: "Syntax 1: Variables & Strings", title: "Step: string functions",
    notes: "PHP has many global string functions. Argument order is usually (haystack, needle).",
    syntax: `<?php
$s = "hello world";
strlen($s);                    // 11
strtoupper($s);                // HELLO WORLD
ucfirst($s);                   // Hello world
str_contains($s, "world");     // true
substr($s, 0, 5);              // hello
sprintf("%05.1f", 3.14159);    // 003.1
sprintf("%s has %d items", "cart", 3);`,
    task: 'With $s = "hello world" print four lines: its length, uppercase, "yes" if it contains "world" (else "no"), and sprintf("%05.1f", 3.14159). Expected: 11 / HELLO WORLD / yes / 003.1',
    starter: php(`$s = "hello world";\n`),
    expected: "11\nHELLO WORLD\nyes\n003.1",
    solution: php(`$s = "hello world";\necho strlen($s), "\\n", strtoupper($s), "\\n", str_contains($s, "world") ? "yes" : "no", "\\n", sprintf("%05.1f", 3.14159), "\\n";`),
  },
  {
    id: 44, track: "Syntax 1: Variables & Strings", title: "Step: PHP tags & HTML",
    notes: "Anything outside `<?php ... ?>` is printed as-is, so PHP can sit inside HTML (this is how Blade, Twig and old PHP pages work). `<?= $x ?>` is short for `<?php echo $x; ?>`. PHP eats ONE newline directly after `?>`. In files with only PHP, leave out the closing `?>`: stray whitespace after it becomes output and breaks headers.",
    syntax: `<?php
$name = "Ada";
?>
<p>Hello <?= $name ?></p>
<?php foreach ([1, 2] as $n): ?>
  <b><?= $n ?></b>
<?php endforeach; ?>

<!-- pure PHP file (class, function, script):
     start with <?php and do NOT close it -->`,
    task: 'Set $name = "Ada" and $age = 36 in PHP, close the tag, then write the HTML line <p>Ada-36</p> using <?= ?> for both values (<p><?= $name ?>-<?= $age ?></p>). On the next line, on ONE line, loop [1, 2, 3] with foreach/endforeach and print <b>1</b><b>2</b><b>3</b> using <?= $n ?>. Expected: <p>Ada-36</p> / <b>1</b><b>2</b><b>3</b>',
    starter: php(`$name = "Ada"; $age = 36;\n// close the PHP tag here, then write HTML + <?= ?>\n`),
    expected: "<p>Ada-36</p>\n<b>1</b><b>2</b><b>3</b>",
    solution: `<?php
declare(strict_types=1);

$name = "Ada"; $age = 36;
?>
<p><?= $name ?>-<?= $age ?></p>
<?php foreach ([1, 2, 3] as $n): ?><b><?= $n ?></b><?php endforeach; ?>
`,
  },
  {
    id: 33, track: "Syntax 1: Variables & Strings", kind: "summary", title: "Summary: receipt",
    notes: "Combine variables, math and string formatting. `sprintf` placeholders: `%d` int, `%s` string, `%.2f` float with 2 decimals.",
    task: 'Given $item = "Tea", $price = 2.5, $qty = 3: print "3 x Tea = 7.50" (use sprintf and multiply), then the item name in uppercase on the next line: TEA',
    starter: php(`$item = "Tea"; $price = 2.5; $qty = 3;\n`),
    expected: "3 x Tea = 7.50\nTEA",
    solution: php(`$item = "Tea"; $price = 2.5; $qty = 3;\necho sprintf("%d x %s = %.2f", $qty, $item, $price * $qty), "\\n", strtoupper($item), "\\n";`),
  },

  {
    id: 34, track: "Syntax 2: Arrays", title: "Step: lists",
    notes: "A PHP array is a list and a map in one. Lists use numeric indexes starting at 0. `[]` creates, `$a[] = x` pushes, `array_pop` removes the last.",
    syntax: `<?php
$l = [10, 20, 30];
$l[] = 40;              // push
echo $l[0];             // 10 (first)
echo count($l);         // 4
$last = array_pop($l);  // removes and returns 40`,
    task: "Start with $l = [10, 20, 30]. Push 40, print count (4), print first item (10), pop and print the popped value (40), print count again (3). One per line.",
    starter: php(`$l = [10, 20, 30];\n`),
    expected: "4\n10\n40\n3",
    solution: php(`$l = [10, 20, 30];\n$l[] = 40;\necho count($l), "\\n", $l[0], "\\n", array_pop($l), "\\n", count($l), "\\n";`),
  },
  {
    id: 35, track: "Syntax 2: Arrays", title: "Step: maps & foreach",
    notes: "Maps use `key => value`. `foreach ($map as $k => $v)` loops over them. `isset($a['x'])` checks that a key exists and is not null.",
    syntax: `<?php
$p = ["name" => "Ada", "age" => 36];
$p["city"] = "London";            // add
echo $p["name"];                  // Ada
foreach ($p as $key => $value) {
    echo "$key: $value\\n";
}
if (isset($p["zip"])) { /* ... */ }`,
    task: 'Start with $p = ["name" => "Ada", "age" => 36]. Add "city" => "London". Print each as "key: value". Then print "no zip" if $p["zip"] is not set. Expected: name: Ada / age: 36 / city: London / no zip',
    starter: php(`$p = ["name" => "Ada", "age" => 36];\n`),
    expected: "name: Ada\nage: 36\ncity: London\nno zip",
    solution: php(`$p = ["name" => "Ada", "age" => 36];\n$p["city"] = "London";\nforeach ($p as $k => $v) echo "$k: $v\\n";\nif (!isset($p["zip"])) echo "no zip\\n";`),
  },
  {
    id: 36, track: "Syntax 2: Arrays", title: "Step: array functions",
    notes: "`sort` changes the array in place and returns true (not the array). `array_map` and `array_filter` return new arrays.",
    syntax: `<?php
$n = [5, 3, 8, 1];
array_sum($n);                        // 17
max($n);                              // 8
sort($n);                             // in place: [1,3,5,8]
implode(",", $n);                     // "1,3,5,8"
in_array(3, $n);                      // true
array_map(fn($x) => $x * 2, $n);      // new array
array_filter($n, fn($x) => $x > 2);   // keeps keys`,
    task: "With $n = [5, 3, 8, 1] print: the sum (17), the max (8), the sorted list joined by commas (1,3,5,8), and \"has 3\" if in_array finds 3. One per line.",
    starter: php(`$n = [5, 3, 8, 1];\n`),
    expected: "17\n8\n1,3,5,8\nhas 3",
    solution: php(`$n = [5, 3, 8, 1];\necho array_sum($n), "\\n", max($n), "\\n";\nsort($n);\necho implode(",", $n), "\\n";\nif (in_array(3, $n)) echo "has 3\\n";`),
  },
  {
    id: 37, track: "Syntax 2: Arrays", kind: "summary", title: "Summary: scores",
    notes: "Combine maps, filter, sum and sort. `array_key_first` gives the first key. `arsort` sorts a map by value descending and keeps keys.",
    task: 'Given $scores = ["ann" => 80, "bob" => 55, "cy" => 92] print: names with score >= 60 joined by comma (ann,cy); the average of all scores with 1 decimal (75.7); the name with the highest score (cy). One per line.',
    starter: php(`$scores = ["ann" => 80, "bob" => 55, "cy" => 92];\n// array_filter, array_keys, array_sum, round / number_format, arsort, array_key_first\n`),
    expected: "ann,cy\n75.7\ncy",
    solution: php(`$scores = ["ann" => 80, "bob" => 55, "cy" => 92];\necho implode(",", array_keys(array_filter($scores, fn($s) => $s >= 60))), "\\n";\necho number_format(array_sum($scores) / count($scores), 1), "\\n";\narsort($scores);\necho array_key_first($scores), "\\n";`),
  },

  {
    id: 38, track: "Syntax 3: Control Flow", title: "Step: if / else / match",
    notes: "Comparison: use `===` (strict), not `==`. `&&`, `||`, `!` for logic. `match` is a strict, expression-style switch.",
    syntax: `<?php
$t = 18;
if ($t < 10) {
    echo "cold";
} elseif ($t < 25) {
    echo "mild";
} else {
    echo "hot";
}

$label = match ($day) {
    6, 7    => "weekend",
    default => "weekday",
};
$x = $cond ? "yes" : "no";   // ternary`,
    task: 'With $t = 18 print "cold" if < 10, "mild" if < 25, else "hot" -> mild. Then with $d = 6 use match: 6 or 7 gives "weekend", otherwise "weekday". Expected: mild / weekend',
    starter: php(`$t = 18;\n$d = 6;\n`),
    expected: "mild\nweekend",
    solution: php(`$t = 18; $d = 6;\nif ($t < 10) echo "cold\\n"; elseif ($t < 25) echo "mild\\n"; else echo "hot\\n";\necho match ($d) { 6, 7 => "weekend", default => "weekday" }, "\\n";`),
  },
  {
    id: 39, track: "Syntax 3: Control Flow", title: "Step: loops",
    notes: "`for` when you count, `foreach` for arrays, `while` for conditions. `continue` skips to the next round, `break` leaves the loop.",
    syntax: `<?php
for ($i = 1; $i <= 10; $i++) {
    if ($i % 2 === 0) continue;   // skip evens
    if ($i > 7) break;            // stop
    echo $i, "\\n";
}

$n = 3;
while ($n > 0) {
    echo $n--, "\\n";   // prints then decrements
}`,
    task: 'Loop i from 1 to 10: skip even numbers, stop when i > 7, print the rest (1,3,5,7). Then with $n = 3 use while to print 3,2,1, and finally "go". One per line.',
    starter: php(`// for loop first, then while\n`),
    expected: "1\n3\n5\n7\n3\n2\n1\ngo",
    solution: php(`for ($i = 1; $i <= 10; $i++) {\n    if ($i % 2 === 0) continue;\n    if ($i > 7) break;\n    echo $i, "\\n";\n}\n$n = 3;\nwhile ($n > 0) { echo $n--, "\\n"; }\necho "go\\n";`),
  },
  {
    id: 40, track: "Syntax 3: Control Flow", kind: "summary", title: "Summary: FizzBuzz",
    notes: "The classic interview warm-up. Check the combined case first.",
    task: "Print 1..15, one per line: Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for both, otherwise the number.",
    starter: php(`for ($i = 1; $i <= 15; $i++) {\n}\n`),
    expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
    solution: php(`for ($i = 1; $i <= 15; $i++) {\n    echo match (true) {\n        $i % 15 === 0 => "FizzBuzz",\n        $i % 3 === 0 => "Fizz",\n        $i % 5 === 0 => "Buzz",\n        default => $i,\n    }, "\\n";\n}`),
  },

  {
    id: 41, track: "Syntax 4: Functions", title: "Step: functions & types",
    notes: "Declare parameter and return types. Default values go last. `?string` means string or null. `void` means returns nothing.",
    syntax: `<?php
declare(strict_types=1);

function greet(string $name, string $greeting = "Hello"): string {
    return "$greeting, $name!";
}
echo greet("Ada");          // Hello, Ada!
echo greet("Bob", "Hi");    // Hi, Bob!

function maybe(?int $x): void { /* ... */ }`,
    task: 'Write greet(string $name, string $greeting = "Hello"): string returning "Hello, Ada!" style text. Print greet("Ada") and greet("Bob", "Hi"). Expected: Hello, Ada! / Hi, Bob!',
    starter: php(`// function greet(...)\n`),
    expected: "Hello, Ada!\nHi, Bob!",
    solution: php(`function greet(string $name, string $greeting = "Hello"): string { return "$greeting, $name!"; }\necho greet("Ada"), "\\n", greet("Bob", "Hi"), "\\n";`),
  },
  {
    id: 42, track: "Syntax 4: Functions", title: "Step: closures & arrow functions",
    notes: "Arrow functions `fn` capture outer variables automatically (by value). Classic closures need `use`, and `use (&$x)` captures by reference so changes stick.",
    syntax: `<?php
$factor = 3;
$mul = fn($x) => $x * $factor;          // auto-captures $factor
print_r(array_map($mul, [1, 2, 3]));    // 3, 6, 9

$count = 0;
$inc = function () use (&$count) { $count++; };
$inc(); $inc();
echo $count;                            // 2`,
    task: 'Use an arrow fn with $factor = 3 and array_map on [1,2,3], print joined by commas (3,6,9). Then a closure with use (&$count) called twice, print $count (2). Expected: 3,6,9 / 2',
    starter: php(`$factor = 3;\n$count = 0;\n`),
    expected: "3,6,9\n2",
    solution: php(`$factor = 3; $count = 0;\necho implode(",", array_map(fn($x) => $x * $factor, [1, 2, 3])), "\\n";\n$inc = function () use (&$count) { $count++; };\n$inc(); $inc();\necho $count, "\\n";`),
  },
  {
    id: 43, track: "Syntax 4: Functions", kind: "summary", title: "Summary: small helpers",
    notes: "Write three small typed functions. `strrev` reverses a string, `strtolower` lowercases, `strlen` gives length.",
    task: 'Write isPalindrome(string $s): bool (ignore case) and longest(array $words): string. Print "yes"/"no" for isPalindrome("Level") and isPalindrome("hello"), then longest(["a","abc","ab"]). Expected: yes / no / abc',
    starter: php(`function isPalindrome(string $s): bool {\n}\n\nfunction longest(array $words): string {\n}\n`),
    expected: "yes\nno\nabc",
    solution: php(`function isPalindrome(string $s): bool { $s = strtolower($s); return $s === strrev($s); }\nfunction longest(array $words): string {\n    $best = "";\n    foreach ($words as $w) if (strlen($w) > strlen($best)) $best = $w;\n    return $best;\n}\necho isPalindrome("Level") ? "yes" : "no", "\\n", isPalindrome("hello") ? "yes" : "no", "\\n", longest(["a", "abc", "ab"]), "\\n";`),
  },

  // ---------- PHP 8 REFRESHER (from 01-php-refresher-hands-on.md) ----------
  {
    id: 20, track: "PHP 8 Refresher", title: "Null handling: ?? ??= ?->",
    notes: "`??` gives a default when a value is missing or null. `??=` assigns only if missing. `?->` stops the chain and returns null if the object is null.",
    task: 'Given $cfg = ["city" => null]; print $cfg["city"] ?? "Mainz". Then use ??= to set $cfg["n"] to 5 and print it. Then with $u = null print $u?->name ?? "none". Expected: Mainz / 5 / none',
    starter: php(`$cfg = ["city" => null];\n$u = null;\n`),
    expected: "Mainz\n5\nnone",
    solution: php(`$cfg = ["city" => null];\n$u = null;\necho $cfg["city"] ?? "Mainz", "\\n";\n$cfg["n"] ??= 5;\necho $cfg["n"], "\\n";\necho $u?->name ?? "none", "\\n";`),
  },
  {
    id: 21, track: "PHP 8 Refresher", title: "strict_types & TypeError",
    notes: "With `declare(strict_types=1)` PHP will not silently convert \"5\" to a float for a `float` parameter. It throws `TypeError` instead.",
    task: 'Write toFahrenheit(float $c): float = $c * 9 / 5 + 32. Call it with the string "5" inside try/catch (TypeError) and print the exception class via $e::class. Then print toFahrenheit(0.0). Expected: TypeError / 32',
    starter: php(`// function toFahrenheit(float $c): float { ... }\n// remember: strict_types is already on at the top\n`),
    expected: "TypeError\n32",
    solution: php(`function toFahrenheit(float $c): float { return $c * 9 / 5 + 32; }\ntry { echo toFahrenheit("5"); } catch (Throwable $e) { echo $e::class, "\\n"; }\necho toFahrenheit(0.0), "\\n";`),
  },
  {
    id: 22, track: "PHP 8 Refresher", title: "match, ??, arrow fn recap",
    notes: "`match` is an expression, compares strictly, and throws `UnhandledMatchError` if nothing matches and there is no `default`.",
    task: 'For $total = 30 use match(true) to produce label: <20 low, <50 medium, else high. Print "medium".',
    starter: php(`$total = 30;\n`),
    expected: "medium",
    solution: php(`$total = 30;\n$label = match (true) { $total < 20 => "low", $total < 50 => "medium", default => "high" };\necho $label, "\\n";`),
  },
  {
    id: 23, track: "PHP 8 Refresher", title: "array_filter keeps keys",
    notes: "`array_filter` preserves original keys, so the result can have gaps. Wrap in `array_values()` to reindex. Classic interview trap.",
    task: "Filter evens from [1,2,3,4]. Print json_encode of the raw filtered result, then of array_values(...). Expected: {\"1\":2,\"3\":4} then [2,4]",
    starter: php(`$n = [1, 2, 3, 4];\n`),
    expected: '{"1":2,"3":4}\n[2,4]',
    solution: php(`$n = [1, 2, 3, 4];\n$e = array_filter($n, fn($x) => $x % 2 === 0);\necho json_encode($e), "\\n", json_encode(array_values($e)), "\\n";`),
  },
  {
    id: 24, track: "PHP 8 Refresher", title: "Named args, spread, destructuring",
    notes: "Named arguments let you skip defaults: `area(h: 4, w: 2)`. `...$arr` spreads into arguments, `int ...$n` collects them. `[$a, $b] = [...]` unpacks.",
    task: "function area(int $w, int $h = 1): int. Print area(h: 4, w: 2) -> 8. Destructure [$a, $b] = [1, 2] and print $a + $b -> 3. function sum(int ...$n): int, print sum(...[1,2,3]) -> 6",
    starter: php(`// function area(int $w, int $h = 1): int\n`),
    expected: "8\n3\n6",
    solution: php(`function area(int $w, int $h = 1): int { return $w * $h; }\nfunction sum(int ...$n): int { return array_sum($n); }\necho area(h: 4, w: 2), "\\n";\n[$a, $b] = [1, 2];\necho $a + $b, "\\n";\necho sum(...[1, 2, 3]), "\\n";`),
  },
  {
    id: 25, track: "PHP 8 Refresher", title: "Enum + readonly class",
    notes: "Backed enums can have methods. `readonly` properties can be set once (in the constructor) and never changed.",
    task: 'Enum Condition: string with cases Clear="clear", Rain="rain" and method label() using ucfirst($this->value). Class Reading with promoted public readonly string $city, float $temperatureC, Condition $condition and isCold(): bool (< 5.0). new Reading("Frankfurt", 3.2, Condition::Rain). Print label then "cold". Expected: Rain / cold',
    starter: php(`enum Condition: string {\n}\n\nfinal class Reading {\n}\n`),
    expected: "Rain\ncold",
    solution: php(`enum Condition: string {\n    case Clear = "clear"; case Rain = "rain";\n    public function label(): string { return ucfirst($this->value); }\n}\nfinal class Reading {\n    public function __construct(public readonly string $city, public readonly float $temperatureC, public readonly Condition $condition) {}\n    public function isCold(): bool { return $this->temperatureC < 5.0; }\n}\n$r = new Reading("Frankfurt", 3.2, Condition::Rain);\necho $r->condition->label(), "\\n", $r->isCold() ? "cold" : "warm", "\\n";`),
  },
  {
    id: 26, track: "PHP 8 Refresher", title: "try / catch / finally",
    notes: "Catch specific exceptions first and `Throwable` last. `finally` always runs. Never swallow errors silently.",
    task: 'final class CityNotFound extends RuntimeException. findCity(string $n) always throws CityNotFound("No city named $n"). Catch it and print "Not found: <msg>", catch Throwable after it, and in finally print "done". Call with "Nowhere".',
    starter: php(`final class CityNotFound extends RuntimeException {}\n`),
    expected: "Not found: No city named Nowhere\ndone",
    solution: php(`final class CityNotFound extends RuntimeException {}\nfunction findCity(string $n): array { throw new CityNotFound("No city named $n"); }\ntry { findCity("Nowhere"); }\ncatch (CityNotFound $e) { echo "Not found: ", $e->getMessage(), "\\n"; }\ncatch (Throwable $e) { echo "Unexpected: ", $e::class, "\\n"; }\nfinally { echo "done\\n"; }`),
  },
  {
    id: 27, track: "PHP 8 Refresher", title: "JSON with JSON_THROW_ON_ERROR",
    notes: "Without the flag `json_decode` silently returns null on bad input. With it you get a `JsonException` you can handle.",
    task: 'json_decode(\'{bad\', true, 512, JSON_THROW_ON_ERROR) inside try/catch (JsonException) prints "invalid json". Then decode \'{"city":"Mainz","temp":4.5}\' and print the city. Expected: invalid json / Mainz',
    starter: php(`\n`),
    expected: "invalid json\nMainz",
    solution: php(`try { json_decode("{bad", true, 512, JSON_THROW_ON_ERROR); } catch (JsonException) { echo "invalid json\\n"; }\n$d = json_decode('{"city":"Mainz","temp":4.5}', true, 512, JSON_THROW_ON_ERROR);\necho $d["city"], "\\n";`),
  },
  {
    id: 28, track: "PHP 8 Refresher", title: "Exercise: wordCount",
    notes: "Refresher exercise 2. Use `str_word_count` or `explode`, count with an array, then `arsort`.",
    task: 'wordCount(string $text): array returns word => count sorted by count desc. For "a b a c b a" print each as "a=3", "b=2", "c=1" on separate lines.',
    starter: php(`function wordCount(string $text): array {\n    return [];\n}\n`),
    expected: "a=3\nb=2\nc=1",
    solution: php(`function wordCount(string $text): array {\n    $c = array_count_values(explode(" ", $text));\n    arsort($c);\n    return $c;\n}\nforeach (wordCount("a b a c b a") as $w => $n) echo "$w=$n\\n";`),
  },

  // ---------- OOP ----------
  {
    id: 50, track: "OOP", title: "Step: class, properties, methods",
    notes: "A class is a blueprint, `new` creates an object. `$this` is the current object. Returning `$this` (or `static`) lets you chain calls: `$a->one()->two()`. Laravel's query builder and collections work like this.",
    syntax: `<?php
class User {
    public function __construct(      // constructor promotion:
        public string $name,          // declares AND assigns the property
        private int $age = 0,
    ) {}

    public function birthday(): static { $this->age++; return $this; }
    public function age(): int { return $this->age; }
}
$u = new User("Ada");
echo $u->birthday()->birthday()->age();   // 2`,
    task: "Class Counter with private int $n = 0, method increment(): static (adds 1, returns $this) and value(): int. Print (new Counter())->increment()->increment()->value() -> 2",
    starter: php(`class Counter {\n}\n`),
    expected: "2",
    solution: php(`class Counter {\n    private int $n = 0;\n    public function increment(): static { $this->n++; return $this; }\n    public function value(): int { return $this->n; }\n}\necho (new Counter())->increment()->increment()->value(), "\\n";`),
  },
  {
    id: 51, track: "OOP", title: "Step: visibility & encapsulation",
    notes: "`public` = anyone, `protected` = this class and children, `private` = this class only. Hide state, expose behaviour, and reject invalid input with exceptions.",
    syntax: `<?php
class Account {
    private int $balance = 0;           // cannot be touched from outside

    public function deposit(int $amount): void {
        if ($amount <= 0) {
            throw new InvalidArgumentException("amount must be positive");
        }
        $this->balance += $amount;
    }
    public function balance(): int { return $this->balance; }
}`,
    task: 'Write class Account like above. Deposit 100 and 50 and print balance (150). Then try deposit(-5) in try/catch (InvalidArgumentException) and print the message. Expected: 150 / amount must be positive',
    starter: php(`class Account {\n}\n`),
    expected: "150\namount must be positive",
    solution: php(`class Account {\n    private int $balance = 0;\n    public function deposit(int $amount): void {\n        if ($amount <= 0) throw new InvalidArgumentException("amount must be positive");\n        $this->balance += $amount;\n    }\n    public function balance(): int { return $this->balance; }\n}\n$a = new Account(); $a->deposit(100); $a->deposit(50);\necho $a->balance(), "\\n";\ntry { $a->deposit(-5); } catch (InvalidArgumentException $e) { echo $e->getMessage(), "\\n"; }`),
  },
  {
    id: 52, track: "OOP", title: "Step: inheritance & abstract classes",
    notes: "`extends` inherits. An `abstract` class cannot be instantiated and can force children to implement methods. Use `protected` for properties children need. Laravel's `Model` and Symfony's `AbstractController` are abstract base classes.",
    syntax: `<?php
abstract class Animal {
    public function __construct(protected string $name) {}
    abstract public function sound(): string;          // children must implement
    public function describe(): string { return "{$this->name} says " . $this->sound(); }
}
final class Dog extends Animal {
    public function sound(): string { return "Woof"; }
}
echo (new Dog("Rex"))->describe();   // Rex says Woof`,
    task: 'Abstract class Animal as above, plus Dog ("Woof") and Cat ("Meow"). Print describe() for Dog("Rex") and Cat("Tom"). Expected: Rex says Woof / Tom says Meow',
    starter: php(`abstract class Animal {\n}\n`),
    expected: "Rex says Woof\nTom says Meow",
    solution: php(`abstract class Animal {\n    public function __construct(protected string $name) {}\n    abstract public function sound(): string;\n    public function describe(): string { return "{$this->name} says " . $this->sound(); }\n}\nfinal class Dog extends Animal { public function sound(): string { return "Woof"; } }\nfinal class Cat extends Animal { public function sound(): string { return "Meow"; } }\necho (new Dog("Rex"))->describe(), "\\n", (new Cat("Tom"))->describe(), "\\n";`),
  },
  {
    id: 53, track: "OOP", title: "Step: interfaces",
    notes: "An interface is a contract: method names and types, no code. Classes `implements` it. Code that depends on the interface does not care which class it receives. This is the base of dependency injection in Laravel and Symfony.",
    syntax: `<?php
interface Shape { public function area(): float; }

final class Circle implements Shape {
    public function __construct(private float $r) {}
    public function area(): float { return M_PI * $this->r ** 2; }
}
function totalArea(Shape ...$shapes): float {     // accepts ANY Shape
    return array_sum(array_map(fn(Shape $s) => $s->area(), $shapes));
}
$c instanceof Shape;    // true`,
    task: 'Interface Shape, classes Circle(r) and Rect(w,h). totalArea(Shape ...$s): float. Print number_format(totalArea(new Circle(1), new Rect(2, 3)), 2) -> 9.14, then "yes" if the circle instanceof Shape.',
    starter: php(`interface Shape { public function area(): float; }\n`),
    expected: "9.14\nyes",
    solution: php(`interface Shape { public function area(): float; }\nfinal class Circle implements Shape {\n    public function __construct(private float $r) {}\n    public function area(): float { return M_PI * $this->r ** 2; }\n}\nfinal class Rect implements Shape {\n    public function __construct(private float $w, private float $h) {}\n    public function area(): float { return $this->w * $this->h; }\n}\nfunction totalArea(Shape ...$s): float { return array_sum(array_map(fn(Shape $x) => $x->area(), $s)); }\n$c = new Circle(1);\necho number_format(totalArea($c, new Rect(2, 3)), 2), "\\n";\necho $c instanceof Shape ? "yes" : "no", "\\n";`),
  },
  {
    id: 54, track: "OOP", title: "Step: traits, constants, static",
    notes: "`trait` = reusable methods you paste into classes with `use` (PHP has single inheritance). `const` belongs to the class. `static` members belong to the class, not an object: `Math::double(2)`. Laravel uses traits a lot (`HasFactory`, `Notifiable`).",
    syntax: `<?php
trait Greets {
    public function hello(): string { return "Hello from " . static::class; }
}
class Foo { use Greets; }

class Math {
    const TWO_PI = 6.28;
    public static function double(float $x): float { return $x * 2; }
}
echo Math::TWO_PI;        // 6.28
echo Math::double(2);     // 4`,
    task: 'Trait Greets with hello() returning "Hello from " . static::class, used by class Foo. Class Math with const TWO_PI = 6.28 and static double(float $x): float. Print (new Foo())->hello(), Math::TWO_PI, Math::double(2). Expected: Hello from Foo / 6.28 / 4',
    starter: php(`trait Greets {\n}\n`),
    expected: "Hello from Foo\n6.28\n4",
    solution: php(`trait Greets { public function hello(): string { return "Hello from " . static::class; } }\nclass Foo { use Greets; }\nclass Math {\n    const TWO_PI = 6.28;\n    public static function double(float $x): float { return $x * 2; }\n}\necho (new Foo())->hello(), "\\n", Math::TWO_PI, "\\n", Math::double(2), "\\n";`),
  },
  {
    id: 55, track: "OOP", title: "Step: magic methods",
    notes: "Methods starting with `__` are called by PHP itself. `__toString` runs when the object is used as a string, `__get` when reading an unknown property, `__call` for unknown methods. Eloquent models use `__get` for `$user->name`.",
    syntax: `<?php
class Money {
    public function __construct(private int $cents) {}
    public function __toString(): string {
        return sprintf("%.2f EUR", $this->cents / 100);
    }
}
echo new Money(1250);       // 12.50 EUR

class Bag {
    private array $data = ["a" => 1];
    public function __get(string $k): mixed { return $this->data[$k] ?? null; }
}
echo (new Bag())->a;        // 1`,
    task: "Write Money (cents -> \"12.50 EUR\" via __toString) and Bag (__get) as above. Print new Money(1250) then (new Bag())->a. Expected: 12.50 EUR / 1",
    starter: php(`class Money {\n}\n\nclass Bag {\n}\n`),
    expected: "12.50 EUR\n1",
    solution: php(`class Money {\n    public function __construct(private int $cents) {}\n    public function __toString(): string { return sprintf("%.2f EUR", $this->cents / 100); }\n}\nclass Bag {\n    private array $data = ["a" => 1];\n    public function __get(string $k): mixed { return $this->data[$k] ?? null; }\n}\necho new Money(1250), "\\n", (new Bag())->a, "\\n";`),
  },
  {
    id: 56, track: "OOP", kind: "summary", title: "Summary: mini library",
    notes: "Interface + abstract class + inheritance + chaining in one design.",
    task: 'Interface Describable { describe(): string }. Abstract class Item implements it with promoted protected string $title. Book (extra string $author) describes "Book: Dune by Herbert". Dvd (extra int $minutes) describes "Dvd: Alien (117 min)". Class Library: add(Item $i): static, describeAll(): array, count(): int. Add both items by chaining, print each description, then the count. Expected: Book: Dune by Herbert / Dvd: Alien (117 min) / 2',
    starter: php(`interface Describable { public function describe(): string; }\n`),
    expected: "Book: Dune by Herbert\nDvd: Alien (117 min)\n2",
    solution: php(`interface Describable { public function describe(): string; }\nabstract class Item implements Describable {\n    public function __construct(protected string $title) {}\n}\nfinal class Book extends Item {\n    public function __construct(string $title, private string $author) { parent::__construct($title); }\n    public function describe(): string { return "Book: {$this->title} by {$this->author}"; }\n}\nfinal class Dvd extends Item {\n    public function __construct(string $title, private int $minutes) { parent::__construct($title); }\n    public function describe(): string { return "Dvd: {$this->title} ({$this->minutes} min)"; }\n}\nfinal class Library {\n    private array $items = [];\n    public function add(Item $i): static { $this->items[] = $i; return $this; }\n    public function describeAll(): array { return array_map(fn(Item $i) => $i->describe(), $this->items); }\n    public function count(): int { return count($this->items); }\n}\n$lib = (new Library())->add(new Book("Dune", "Herbert"))->add(new Dvd("Alien", 117));\nforeach ($lib->describeAll() as $d) echo $d, "\\n";\necho $lib->count(), "\\n";`),
  },

  // ---------- FRAMEWORK PREP ----------
  {
    id: 60, track: "Laravel/Symfony Prep", title: "Step: namespaces & use",
    notes: "Namespaces avoid name clashes and map to folders (PSR-4: `App\\Models\\User` lives in `src/Models/User.php`). `Foo::class` gives the full name as a string. Both Laravel and Symfony resolve classes this way. (Single-file trick: braced namespaces.)",
    syntax: `<?php
namespace App\\Models { class User {} }

namespace {
    use App\\Models\\User;
    use App\\Models\\User as AppUser;      // alias

    echo User::class;                     // App\\Models\\User
}`,
    task: 'Put class User in namespace App\\Models (braced). In the global namespace block, use it and print User::class, then its short name via (new ReflectionClass(User::class))->getShortName(). Expected: App\\Models\\User / User',
    starter: php(`namespace App\\Models {\n}\n\nnamespace {\n}\n`),
    expected: "App\\Models\\User\nUser",
    solution: php(`namespace App\\Models { class User {} }\n\nnamespace {\n    use App\\Models\\User;\n    echo User::class, "\\n";\n    echo (new ReflectionClass(User::class))->getShortName(), "\\n";\n}`),
  },
  {
    id: 61, track: "Laravel/Symfony Prep", title: "Step: dependency injection",
    notes: "A class receives what it needs through its constructor instead of creating it itself. Depend on an interface, swap the implementation in tests. This is THE core idea in both frameworks.",
    syntax: `<?php
interface Mailer { public function send(string $to): string; }

final class Signup {
    public function __construct(private Mailer $mailer) {}   // injected
    public function run(string $to): string { return $this->mailer->send($to); }
}
$s = new Signup(new FakeMailer());`,
    task: 'Write Mailer interface, FakeMailer ("fake sent to $to") and SmtpMailer ("smtp sent to $to"), and Signup taking a Mailer. Print Signup(FakeMailer)->run("a@b.c") then Signup(SmtpMailer)->run("a@b.c"). Expected: fake sent to a@b.c / smtp sent to a@b.c',
    starter: php(`interface Mailer { public function send(string $to): string; }\n`),
    expected: "fake sent to a@b.c\nsmtp sent to a@b.c",
    solution: php(`interface Mailer { public function send(string $to): string; }\nfinal class FakeMailer implements Mailer { public function send(string $to): string { return "fake sent to $to"; } }\nfinal class SmtpMailer implements Mailer { public function send(string $to): string { return "smtp sent to $to"; } }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\necho (new Signup(new FakeMailer()))->run("a@b.c"), "\\n", (new Signup(new SmtpMailer()))->run("a@b.c"), "\\n";`),
  },
  {
    id: 62, track: "Laravel/Symfony Prep", title: "Step: autowiring container (Reflection)",
    notes: "Laravel's `app()->make()` and Symfony's autowiring read constructor parameter types with Reflection and build dependencies recursively. You bind an interface to a concrete class once.",
    syntax: `<?php
$ctor = (new ReflectionClass($class))->getConstructor();   // null if none
foreach ($ctor->getParameters() as $p) {
    $type = $p->getType()->getName();                       // e.g. "Mailer"
}
new $class(...$args);                                       // spread args`,
    task: "Implement Container::make(string $id): object. Look up $id in $bindings (interface => concrete class), reflect the constructor, build each parameter by calling make() on its type, then instantiate. The classes and the test are given. Expected: fake sent to a@b.c",
    starter: php(`interface Mailer { public function send(string $to): string; }\nfinal class FakeMailer implements Mailer { public function send(string $to): string { return "fake sent to $to"; } }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\nfinal class Controller {\n    public function __construct(private Signup $signup) {}\n    public function handle(): string { return $this->signup->run("a@b.c"); }\n}\n\nfinal class Container {\n    private array $bindings = [];\n    public function bind(string $abstract, string $concrete): void { $this->bindings[$abstract] = $concrete; }\n    public function make(string $id): object {\n        // TODO\n    }\n}\n\n$c = new Container();\n$c->bind(Mailer::class, FakeMailer::class);\necho $c->make(Controller::class)->handle(), "\\n";`),
    expected: "fake sent to a@b.c",
    solution: php(`interface Mailer { public function send(string $to): string; }\nfinal class FakeMailer implements Mailer { public function send(string $to): string { return "fake sent to $to"; } }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\nfinal class Controller {\n    public function __construct(private Signup $signup) {}\n    public function handle(): string { return $this->signup->run("a@b.c"); }\n}\n\nfinal class Container {\n    private array $bindings = [];\n    public function bind(string $abstract, string $concrete): void { $this->bindings[$abstract] = $concrete; }\n    public function make(string $id): object {\n        $class = $this->bindings[$id] ?? $id;\n        $ctor = (new ReflectionClass($class))->getConstructor();\n        if ($ctor === null) return new $class();\n        $args = array_map(fn(ReflectionParameter $p) => $this->make($p->getType()->getName()), $ctor->getParameters());\n        return new $class(...$args);\n    }\n}\n\n$c = new Container();\n$c->bind(Mailer::class, FakeMailer::class);\necho $c->make(Controller::class)->handle(), "\\n";`),
  },
  {
    id: 63, track: "Laravel/Symfony Prep", title: "Step: attributes & routing",
    notes: "Symfony routes are written as attributes: `#[Route('/hi')]`. Attributes are read with Reflection. Laravel prefers route files, but the idea (a route table mapping paths to methods) is identical.",
    syntax: `<?php
#[Attribute]
class Route { public function __construct(public string $path) {} }

class HomeController {
    #[Route("/hi")]
    public function hello(): string { return "Hello"; }
}
$m = new ReflectionMethod(HomeController::class, "hello");
$attr = $m->getAttributes(Route::class)[0]->newInstance();
echo $attr->path;      // /hi
$m->invoke(new HomeController());`,
    task: 'Implement dispatch(string $class, string $path): string. Loop the methods of $class, find #[Route] attributes, if the path matches invoke the method on a new instance and return its result; otherwise return "404". Expected: Hello / Bye / 404',
    starter: php(`#[Attribute]\nclass Route { public function __construct(public string $path) {} }\n\nclass HomeController {\n    #[Route("/hi")]\n    public function hello(): string { return "Hello"; }\n    #[Route("/bye")]\n    public function bye(): string { return "Bye"; }\n}\n\nfunction dispatch(string $class, string $path): string {\n    // TODO\n}\n\necho dispatch(HomeController::class, "/hi"), "\\n";\necho dispatch(HomeController::class, "/bye"), "\\n";\necho dispatch(HomeController::class, "/x"), "\\n";`),
    expected: "Hello\nBye\n404",
    solution: php(`#[Attribute]\nclass Route { public function __construct(public string $path) {} }\n\nclass HomeController {\n    #[Route("/hi")]\n    public function hello(): string { return "Hello"; }\n    #[Route("/bye")]\n    public function bye(): string { return "Bye"; }\n}\n\nfunction dispatch(string $class, string $path): string {\n    foreach ((new ReflectionClass($class))->getMethods() as $m)\n        foreach ($m->getAttributes(Route::class) as $a)\n            if ($a->newInstance()->path === $path) return $m->invoke(new $class());\n    return "404";\n}\n\necho dispatch(HomeController::class, "/hi"), "\\n";\necho dispatch(HomeController::class, "/bye"), "\\n";\necho dispatch(HomeController::class, "/x"), "\\n";`),
  },
  {
    id: 64, track: "Laravel/Symfony Prep", title: "Step: middleware pipeline",
    notes: "Middleware wraps a request handler: each one can act before and after calling `$next`. Laravel middleware and Symfony event listeners/kernel events work like this. It is built with `array_reduce` over closures.",
    syntax: `<?php
$mw = fn(string $req, Closure $next): string => $next($req . "A>");
$core = fn(string $req): string => $req . "core";
echo $mw("", $core);     // A>core`,
    task: "Implement pipeline(array $middleware, Closure $core): Closure. Middleware are fn(string $req, Closure $next): string and must run in array order. Hint: array_reduce over array_reverse($middleware). The test is given. Expected: A>B>core",
    starter: php(`function pipeline(array $mw, Closure $core): Closure {\n    // TODO\n}\n\n$run = pipeline([\n    fn(string $r, Closure $next): string => $next($r . "A>"),\n    fn(string $r, Closure $next): string => $next($r . "B>"),\n], fn(string $r): string => $r . "core");\n\necho $run(""), "\\n";`),
    expected: "A>B>core",
    solution: php(`function pipeline(array $mw, Closure $core): Closure {\n    return array_reduce(\n        array_reverse($mw),\n        fn(Closure $next, Closure $m) => fn(string $r) => $m($r, $next),\n        $core,\n    );\n}\n\n$run = pipeline([\n    fn(string $r, Closure $next): string => $next($r . "A>"),\n    fn(string $r, Closure $next): string => $next($r . "B>"),\n], fn(string $r): string => $r . "core");\n\necho $run(""), "\\n";`),
  },
  {
    id: 65, track: "Laravel/Symfony Prep", title: "Step: fluent Collection",
    notes: "Laravel's `collect([...])->filter()->map()->sum()` is a class wrapping an array where every method returns a NEW collection. Same idea as the chaining in the OOP lessons.",
    syntax: `<?php
final class Box {
    private function __construct(private array $items) {}
    public static function make(array $i): static { return new static($i); }
    public function map(callable $f): static { return new static(array_map($f, $this->items)); }
}`,
    task: "Write final class Collection with private constructor, static make(array), filter(callable) (reindexed with array_values), map(callable), sum(), toArray(). Print Collection::make([1,2,3,4])->filter(even)->map(x * 10)->sum() -> 60, then json_encode of the filtered evens -> [2,4]",
    starter: php(`final class Collection {\n}\n`),
    expected: "60\n[2,4]",
    solution: php(`final class Collection {\n    private function __construct(private array $items) {}\n    public static function make(array $i): static { return new static($i); }\n    public function filter(callable $f): static { return new static(array_values(array_filter($this->items, $f))); }\n    public function map(callable $f): static { return new static(array_map($f, $this->items)); }\n    public function sum(): int|float { return array_sum($this->items); }\n    public function toArray(): array { return $this->items; }\n}\n$even = fn($x) => $x % 2 === 0;\necho Collection::make([1, 2, 3, 4])->filter($even)->map(fn($x) => $x * 10)->sum(), "\\n";\necho json_encode(Collection::make([1, 2, 3, 4])->filter($even)->toArray()), "\\n";`),
  },
  {
    id: 66, track: "Laravel/Symfony Prep", title: "Step: events & listeners",
    notes: "Laravel Events and Symfony's EventDispatcher: code announces that something happened, listeners react, and the announcer does not know who listens. Great for decoupling.",
    syntax: `<?php
$listeners["user.created"][] = fn($u) => print("welcome $u\\n");
foreach ($listeners["user.created"] ?? [] as $l) { $l("ann"); }`,
    task: 'Write class Dispatcher with listen(string $event, Closure $l): void and dispatch(string $event, mixed $payload): void (calls listeners in the order they were added; no listeners is fine). Add two listeners to "user.created" printing "welcome $u" and "log $u", dispatch with "ann". Expected: welcome ann / log ann',
    starter: php(`final class Dispatcher {\n}\n`),
    expected: "welcome ann\nlog ann",
    solution: php(`final class Dispatcher {\n    private array $listeners = [];\n    public function listen(string $event, Closure $l): void { $this->listeners[$event][] = $l; }\n    public function dispatch(string $event, mixed $payload): void {\n        foreach ($this->listeners[$event] ?? [] as $l) $l($payload);\n    }\n}\n$d = new Dispatcher();\n$d->listen("user.created", fn($u) => print("welcome $u\\n"));\n$d->listen("user.created", fn($u) => print("log $u\\n"));\n$d->dispatch("user.created", "ann");\n$d->dispatch("nothing", "x");`),
  },
  {
    id: 67, track: "Laravel/Symfony Prep", kind: "summary", title: "Summary: mini framework",
    notes: "Put it together: a router that asks the container to build a controller (with its dependencies) and call a method. That is exactly what Laravel and Symfony do for every request.",
    task: 'The Container, Mailer, Signup and SignupController are given. Write Router(Container $c): get(string $path, array $handler) stores [class, method]; dispatch(string $path): string returns "404" if unknown, else builds the controller with the container and calls the method. Expected: fake sent to a@b.c / 404',
    starter: php(`interface Mailer { public function send(string $to): string; }\nfinal class FakeMailer implements Mailer { public function send(string $to): string { return "fake sent to $to"; } }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\nfinal class SignupController {\n    public function __construct(private Signup $signup) {}\n    public function handle(): string { return $this->signup->run("a@b.c"); }\n}\nfinal class Container {\n    private array $bindings = [];\n    public function bind(string $a, string $c): void { $this->bindings[$a] = $c; }\n    public function make(string $id): object {\n        $class = $this->bindings[$id] ?? $id;\n        $ctor = (new ReflectionClass($class))->getConstructor();\n        if ($ctor === null) return new $class();\n        return new $class(...array_map(fn(ReflectionParameter $p) => $this->make($p->getType()->getName()), $ctor->getParameters()));\n    }\n}\n\nfinal class Router {\n}\n\n$c = new Container();\n$c->bind(Mailer::class, FakeMailer::class);\n$r = new Router($c);\n$r->get("/signup", [SignupController::class, "handle"]);\necho $r->dispatch("/signup"), "\\n";\necho $r->dispatch("/nope"), "\\n";`),
    expected: "fake sent to a@b.c\n404",
    solution: php(`interface Mailer { public function send(string $to): string; }\nfinal class FakeMailer implements Mailer { public function send(string $to): string { return "fake sent to $to"; } }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\nfinal class SignupController {\n    public function __construct(private Signup $signup) {}\n    public function handle(): string { return $this->signup->run("a@b.c"); }\n}\nfinal class Container {\n    private array $bindings = [];\n    public function bind(string $a, string $c): void { $this->bindings[$a] = $c; }\n    public function make(string $id): object {\n        $class = $this->bindings[$id] ?? $id;\n        $ctor = (new ReflectionClass($class))->getConstructor();\n        if ($ctor === null) return new $class();\n        return new $class(...array_map(fn(ReflectionParameter $p) => $this->make($p->getType()->getName()), $ctor->getParameters()));\n    }\n}\n\nfinal class Router {\n    private array $routes = [];\n    public function __construct(private Container $c) {}\n    public function get(string $path, array $handler): void { $this->routes[$path] = $handler; }\n    public function dispatch(string $path): string {\n        if (!isset($this->routes[$path])) return "404";\n        [$class, $method] = $this->routes[$path];\n        return $this->c->make($class)->$method();\n    }\n}\n\n$c = new Container();\n$c->bind(Mailer::class, FakeMailer::class);\n$r = new Router($c);\n$r->get("/signup", [SignupController::class, "handle"]);\necho $r->dispatch("/signup"), "\\n";\necho $r->dispatch("/nope"), "\\n";`),
  },

  // ---------- JSON & MODELS ----------
  {
    id: 80, track: "JSON & Models", title: "Step: model to JSON (serialize)",
    notes: "`json_encode` on an object only sees PUBLIC properties. Implement `JsonSerializable` to choose exactly what leaves your app (hide passwords!). Laravel: `$hidden` / API Resources. Symfony: Serializer groups.",
    syntax: `<?php
final class User implements JsonSerializable {
    public function __construct(
        private int $id, private string $name, private string $password,
    ) {}
    public function jsonSerialize(): array {
        return ["id" => $this->id, "name" => $this->name];   // no password
    }
}
echo json_encode(new User(1, "Ada", "secret"));   // {"id":1,"name":"Ada"}`,
    task: 'Write User as above (id, name, password) and print json_encode(new User(1, "Ada", "secret")). Expected: {"id":1,"name":"Ada"}',
    starter: php(`final class User {\n}\n`),
    expected: '{"id":1,"name":"Ada"}',
    solution: php(`final class User implements JsonSerializable {\n    public function __construct(private int $id, private string $name, private string $password) {}\n    public function jsonSerialize(): array { return ["id" => $this->id, "name" => $this->name]; }\n}\necho json_encode(new User(1, "Ada", "secret")), "\\n";`),
  },
  {
    id: 81, track: "JSON & Models", title: "Step: JSON to model (deserialize)",
    notes: "Decode to an array, validate, then build the object with a named constructor (`fromJson`). Never trust incoming JSON: check keys and cast types. `JSON_THROW_ON_ERROR` turns bad JSON into an exception.",
    syntax: `<?php
final class User {
    public function __construct(public readonly int $id, public readonly string $name) {}

    public static function fromJson(string $json): static {
        $d = json_decode($json, true, 512, JSON_THROW_ON_ERROR);
        foreach (["id", "name"] as $k) {
            if (!array_key_exists($k, $d)) throw new InvalidArgumentException("missing $k");
        }
        return new static((int) $d["id"], (string) $d["name"]);
    }
}`,
    task: 'Write User::fromJson as above. Print the name for \'{"id":2,"name":"Bob"}\'. Then call it with \'{"id":2}\' inside try/catch (InvalidArgumentException) and print the message. Expected: Bob / missing name',
    starter: php(`final class User {\n}\n`),
    expected: "Bob\nmissing name",
    solution: php(`final class User {\n    public function __construct(public readonly int $id, public readonly string $name) {}\n    public static function fromJson(string $json): static {\n        $d = json_decode($json, true, 512, JSON_THROW_ON_ERROR);\n        foreach (["id", "name"] as $k) {\n            if (!array_key_exists($k, $d)) throw new InvalidArgumentException("missing $k");\n        }\n        return new static((int) $d["id"], (string) $d["name"]);\n    }\n}\necho User::fromJson('{"id":2,"name":"Bob"}')->name, "\\n";\ntry { User::fromJson('{"id":2}'); } catch (InvalidArgumentException $e) { echo $e->getMessage(), "\\n"; }`),
  },
  {
    id: 82, track: "JSON & Models", title: "Step: nested objects & enums",
    notes: "JSON has no enums or classes. Map them yourself: `Status::from('paid')` for enums, `array_map` to build lists of child objects. `from()` throws `ValueError` on unknown values, `tryFrom()` returns null.",
    syntax: `<?php
enum Status: string { case Paid = "paid"; case New = "new"; }
final class Item { public function __construct(public string $sku, public int $qty) {} }

$status = Status::from($d["status"]);                      // string -> enum
$items  = array_map(fn($i) => new Item($i["sku"], $i["qty"]), $d["items"]);`,
    task: 'Enum Status (Paid="paid", New="new"), class Item(sku, qty), class Order(id, status, items) with static fromArray(array $d). Decode \'{"id":1,"status":"paid","items":[{"sku":"A","qty":2},{"sku":"B","qty":1}]}\' and print: status->name, count of items, total qty. Expected: Paid / 2 / 3',
    starter: php(`$json = '{"id":1,"status":"paid","items":[{"sku":"A","qty":2},{"sku":"B","qty":1}]}';\n`),
    expected: "Paid\n2\n3",
    solution: php(`enum Status: string { case Paid = "paid"; case New = "new"; }\nfinal class Item { public function __construct(public string $sku, public int $qty) {} }\nfinal class Order {\n    public function __construct(public int $id, public Status $status, public array $items) {}\n    public static function fromArray(array $d): static {\n        return new static($d["id"], Status::from($d["status"]), array_map(fn($i) => new Item($i["sku"], $i["qty"]), $d["items"]));\n    }\n}\n$json = '{"id":1,"status":"paid","items":[{"sku":"A","qty":2},{"sku":"B","qty":1}]}';\n$o = Order::fromArray(json_decode($json, true, 512, JSON_THROW_ON_ERROR));\necho $o->status->name, "\\n", count($o->items), "\\n", array_sum(array_map(fn($i) => $i->qty, $o->items)), "\\n";`),
  },
  {
    id: 83, track: "JSON & Models", title: "Step: generic mapper (Reflection)",
    notes: "Symfony's Serializer and many Laravel packages do this generically: read the constructor parameters with Reflection and fill them from the array by name, using defaults for missing optional values.",
    syntax: `<?php
$ctor = (new ReflectionClass($class))->getConstructor();
foreach ($ctor->getParameters() as $p) {
    $p->getName();                    // "x"
    $p->isDefaultValueAvailable();    // true if "= 0"
    $p->getDefaultValue();
}
get_object_vars($obj);                // public props as array`,
    task: 'Implement hydrate(string $class, array $data): object (use constructor parameter names; use the default when missing; throw InvalidArgumentException("missing x") if required and absent) and normalize(object $o): array. Point(public int $x, public int $y = 0). Print "$p->x,$p->y" for hydrate(Point::class, ["x" => 3]) then json_encode(normalize($p)). Expected: 3,0 / {"x":3,"y":0}',
    starter: php(`final class Point {\n    public function __construct(public int $x, public int $y = 0) {}\n}\n\nfunction hydrate(string $class, array $data): object {\n    // TODO\n}\n\nfunction normalize(object $o): array {\n    // TODO\n}\n\n$p = hydrate(Point::class, ["x" => 3]);\necho "$p->x,$p->y", "\\n";\necho json_encode(normalize($p)), "\\n";`),
    expected: '3,0\n{"x":3,"y":0}',
    solution: php(`final class Point {\n    public function __construct(public int $x, public int $y = 0) {}\n}\n\nfunction hydrate(string $class, array $data): object {\n    $args = [];\n    foreach ((new ReflectionClass($class))->getConstructor()->getParameters() as $p) {\n        $n = $p->getName();\n        $args[] = array_key_exists($n, $data) ? $data[$n]\n            : ($p->isDefaultValueAvailable() ? $p->getDefaultValue() : throw new InvalidArgumentException("missing $n"));\n    }\n    return new $class(...$args);\n}\n\nfunction normalize(object $o): array { return get_object_vars($o); }\n\n$p = hydrate(Point::class, ["x" => 3]);\necho "$p->x,$p->y", "\\n";\necho json_encode(normalize($p)), "\\n";`),
  },
  {
    id: 84, track: "JSON & Models", kind: "summary", title: "Summary: JSON round trip",
    notes: "JSON in, objects inside, JSON out. Immutable objects (`with...` methods return a new object) are easy to reason about.",
    task: 'Classes Author(name) and Article(title, author, tags) both JsonSerializable. Article::fromJson(string), and withTag(string $t): static returning a NEW article with the tag added. Input: {"title":"Hi","author":{"name":"Ada"},"tags":["php","json"]}. Add tag "bun" and print json_encode of the result. Expected: {"title":"Hi","author":{"name":"Ada"},"tags":["php","json","bun"]}',
    starter: php(`$json = '{"title":"Hi","author":{"name":"Ada"},"tags":["php","json"]}';\n`),
    expected: '{"title":"Hi","author":{"name":"Ada"},"tags":["php","json","bun"]}',
    solution: php(`final class Author implements JsonSerializable {\n    public function __construct(public readonly string $name) {}\n    public function jsonSerialize(): array { return ["name" => $this->name]; }\n}\nfinal class Article implements JsonSerializable {\n    public function __construct(public readonly string $title, public readonly Author $author, public readonly array $tags) {}\n    public static function fromJson(string $j): static {\n        $d = json_decode($j, true, 512, JSON_THROW_ON_ERROR);\n        return new static($d["title"], new Author($d["author"]["name"]), $d["tags"]);\n    }\n    public function withTag(string $t): static { return new static($this->title, $this->author, [...$this->tags, $t]); }\n    public function jsonSerialize(): array { return ["title" => $this->title, "author" => $this->author, "tags" => $this->tags]; }\n}\n$json = '{"title":"Hi","author":{"name":"Ada"},"tags":["php","json"]}';\necho json_encode(Article::fromJson($json)->withTag("bun")), "\\n";`),
  },

  // ---------- LARAVEL BASICS (plain PHP) ----------
  {
    id: 90, track: "Laravel Basics", title: "Step: Eloquent-style model",
    notes: "In Laravel a Model keeps its data in an `$attributes` array and exposes it with `__get`/`__set` (`$user->name`). `$fillable` protects against mass assignment (someone sending `is_admin=true`). Here is the idea in plain PHP.",
    syntax: `<?php
abstract class Model {
    protected array $fillable = [];
    protected array $attributes = [];

    public function fill(array $data): static {
        foreach ($data as $k => $v) {
            if (in_array($k, $this->fillable, true)) $this->attributes[$k] = $v;
        }
        return $this;
    }
    public function __get(string $k): mixed { return $this->attributes[$k] ?? null; }
    public function toArray(): array { return $this->attributes; }
}
class User extends Model { protected array $fillable = ["name", "email"]; }`,
    task: 'Write Model and User like above. fill(["name"=>"Ada","email"=>"a@b.c","is_admin"=>true]) then print $u->name and json_encode($u->toArray()) (is_admin must be ignored). Expected: Ada / {"name":"Ada","email":"a@b.c"}',
    starter: php(`abstract class Model {\n}\n\nclass User extends Model {\n}\n`),
    expected: 'Ada\n{"name":"Ada","email":"a@b.c"}',
    solution: php(`abstract class Model {\n    protected array $fillable = [];\n    protected array $attributes = [];\n    public function fill(array $data): static {\n        foreach ($data as $k => $v) if (in_array($k, $this->fillable, true)) $this->attributes[$k] = $v;\n        return $this;\n    }\n    public function __get(string $k): mixed { return $this->attributes[$k] ?? null; }\n    public function toArray(): array { return $this->attributes; }\n}\nclass User extends Model { protected array $fillable = ["name", "email"]; }\n$u = (new User())->fill(["name" => "Ada", "email" => "a@b.c", "is_admin" => true]);\necho $u->name, "\\n", json_encode($u->toArray()), "\\n";`),
  },
  {
    id: 91, track: "Laravel Basics", title: "Step: routes with parameters",
    notes: "Laravel: `Route::get('/users/{id}', fn(string $id) => ...)`. Under the hood the path pattern becomes a regular expression with named groups, and matched values are passed to your closure by name.",
    syntax: `<?php
$re = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?P<$1>[^/]+)', "/users/{id}") . '$#';
// $re is  #^/users/(?P<id>[^/]+)$#
preg_match($re, "/users/5", $m);       // $m["id"] === "5"
$handler(...["id" => "5"]);            // string keys become named arguments`,
    task: 'Write class Router with get(string $pattern, Closure $handler) and dispatch(string $path): string. Convert {name} placeholders into regex groups, pass the named matches to the handler, return "404" when nothing matches. Expected: user 5 / 404',
    starter: php(`final class Router {\n}\n\n$r = new Router();\n$r->get("/users/{id}", fn(string $id) => "user $id");\necho $r->dispatch("/users/5"), "\\n";\necho $r->dispatch("/x"), "\\n";`),
    expected: "user 5\n404",
    solution: php(`final class Router {\n    private array $routes = [];\n    public function get(string $p, Closure $h): void { $this->routes[$p] = $h; }\n    public function dispatch(string $path): string {\n        foreach ($this->routes as $p => $h) {\n            $re = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?P<$1>[^/]+)', $p) . '$#';\n            if (preg_match($re, $path, $m)) return $h(...array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY));\n        }\n        return "404";\n    }\n}\n\n$r = new Router();\n$r->get("/users/{id}", fn(string $id) => "user $id");\necho $r->dispatch("/users/5"), "\\n";\necho $r->dispatch("/x"), "\\n";`),
  },
  {
    id: 92, track: "Laravel Basics", title: "Step: validation rules",
    notes: "Laravel: `'name' => 'required|min:3'`. A rule string is split on `|`, and each rule on `:` into name and argument. The validator returns errors keyed by field.",
    syntax: `<?php
foreach (explode("|", "required|min:3") as $rule) {
    [$name, $arg] = array_pad(explode(":", $rule, 2), 2, null);
    // "required" -> ["required", null]    "min:3" -> ["min", "3"]
}`,
    task: 'Write validate(array $data, array $rules): array returning field => message. Support "required" (message "required", empty string or missing) and "min:N" (string shorter than N gives "min N"); first failing rule per field wins. For data ["name"=>"Al","email"=>""] and rules ["name"=>"required|min:3","email"=>"required"] print "field: message" per error. Expected: name: min 3 / email: required',
    starter: php(`function validate(array $data, array $rules): array {\n    return [];\n}\n\n$errors = validate(["name" => "Al", "email" => ""], ["name" => "required|min:3", "email" => "required"]);\nforeach ($errors as $f => $m) echo "$f: $m\\n";`),
    expected: "name: min 3\nemail: required",
    solution: php(`function validate(array $data, array $rules): array {\n    $errors = [];\n    foreach ($rules as $field => $ruleString) {\n        $v = $data[$field] ?? "";\n        foreach (explode("|", $ruleString) as $rule) {\n            [$name, $arg] = array_pad(explode(":", $rule, 2), 2, null);\n            if ($name === "required" && $v === "") { $errors[$field] = "required"; break; }\n            if ($name === "min" && strlen($v) < (int) $arg) { $errors[$field] = "min $arg"; break; }\n        }\n    }\n    return $errors;\n}\n\n$errors = validate(["name" => "Al", "email" => ""], ["name" => "required|min:3", "email" => "required"]);\nforeach ($errors as $f => $m) echo "$f: $m\\n";`),
  },
  {
    id: 93, track: "Laravel Basics", title: "Step: facades (__callStatic)",
    notes: "`Mail::send(...)` looks static, but a Facade forwards the static call to a real object from the container, so you can swap it for a fake in tests (`Mail::fake()`).",
    syntax: `<?php
abstract class Facade {
    protected static array $instances = [];
    public static function swap(object $o): void { static::$instances[static::class] = $o; }
    public static function __callStatic(string $method, array $args): mixed {
        return static::$instances[static::class]->$method(...$args);
    }
}
final class Mail extends Facade {}
Mail::swap(new RealMailer());
Mail::send("a@b.c");     // forwarded to the object`,
    task: 'Write Facade, Mail extends Facade, RealMailer (send => "sent to $to") and FakeMailer (send => "fake to $to"). Swap in RealMailer and print Mail::send("a@b.c"); swap in FakeMailer and print again. Expected: sent to a@b.c / fake to a@b.c',
    starter: php(`abstract class Facade {\n}\n`),
    expected: "sent to a@b.c\nfake to a@b.c",
    solution: php(`abstract class Facade {\n    protected static array $instances = [];\n    public static function swap(object $o): void { static::$instances[static::class] = $o; }\n    public static function __callStatic(string $m, array $a): mixed { return static::$instances[static::class]->$m(...$a); }\n}\nfinal class Mail extends Facade {}\nfinal class RealMailer { public function send(string $to): string { return "sent to $to"; } }\nfinal class FakeMailer { public function send(string $to): string { return "fake to $to"; } }\nMail::swap(new RealMailer());\necho Mail::send("a@b.c"), "\\n";\nMail::swap(new FakeMailer());\necho Mail::send("a@b.c"), "\\n";`),
  },
  {
    id: 94, track: "Laravel Basics", kind: "summary", title: "Summary: store a user",
    notes: "A Laravel controller's `store` in miniature: validate the input, return 422 with the error on failure, otherwise create the model. Model and validate are given.",
    task: 'Write register(array $in): string. Validate name "required|min:2" and email "required". On errors return "422 <field>: <message>" for the first error. Otherwise fill a User and return "created <name>". Expected: created Ada / 422 name: required',
    starter: php(`abstract class Model {\n    protected array $fillable = [];\n    protected array $attributes = [];\n    public function fill(array $data): static {\n        foreach ($data as $k => $v) if (in_array($k, $this->fillable, true)) $this->attributes[$k] = $v;\n        return $this;\n    }\n    public function __get(string $k): mixed { return $this->attributes[$k] ?? null; }\n}\nclass User extends Model { protected array $fillable = ["name", "email"]; }\n\nfunction validate(array $data, array $rules): array {\n    $errors = [];\n    foreach ($rules as $field => $ruleString) {\n        $v = $data[$field] ?? "";\n        foreach (explode("|", $ruleString) as $rule) {\n            [$name, $arg] = array_pad(explode(":", $rule, 2), 2, null);\n            if ($name === "required" && $v === "") { $errors[$field] = "required"; break; }\n            if ($name === "min" && strlen($v) < (int) $arg) { $errors[$field] = "min $arg"; break; }\n        }\n    }\n    return $errors;\n}\n\nfunction register(array $in): string {\n    // TODO\n}\n\necho register(["name" => "Ada", "email" => "a@b.c"]), "\\n";\necho register(["name" => "", "email" => "a@b.c"]), "\\n";`),
    expected: "created Ada\n422 name: required",
    solution: php(`abstract class Model {\n    protected array $fillable = [];\n    protected array $attributes = [];\n    public function fill(array $data): static {\n        foreach ($data as $k => $v) if (in_array($k, $this->fillable, true)) $this->attributes[$k] = $v;\n        return $this;\n    }\n    public function __get(string $k): mixed { return $this->attributes[$k] ?? null; }\n}\nclass User extends Model { protected array $fillable = ["name", "email"]; }\n\nfunction validate(array $data, array $rules): array {\n    $errors = [];\n    foreach ($rules as $field => $ruleString) {\n        $v = $data[$field] ?? "";\n        foreach (explode("|", $ruleString) as $rule) {\n            [$name, $arg] = array_pad(explode(":", $rule, 2), 2, null);\n            if ($name === "required" && $v === "") { $errors[$field] = "required"; break; }\n            if ($name === "min" && strlen($v) < (int) $arg) { $errors[$field] = "min $arg"; break; }\n        }\n    }\n    return $errors;\n}\n\nfunction register(array $in): string {\n    $errors = validate($in, ["name" => "required|min:2", "email" => "required"]);\n    if ($errors) { $f = array_key_first($errors); return "422 $f: {$errors[$f]}"; }\n    return "created " . (new User())->fill($in)->name;\n}\n\necho register(["name" => "Ada", "email" => "a@b.c"]), "\\n";\necho register(["name" => "", "email" => "a@b.c"]), "\\n";`),
  },

  // ---------- SYMFONY BASICS (plain PHP) ----------
  {
    id: 100, track: "Symfony Basics", title: "Step: Request in, Response out",
    notes: "Symfony's core idea (HttpFoundation + HttpKernel): everything is `handle(Request): Response`. Request and Response are small value objects. Controllers never `echo`; they RETURN a Response. Laravel does the same with its own classes.",
    syntax: `<?php
final class Request {
    public function __construct(
        public readonly string $method,
        public readonly string $path,
        public readonly array $query = [],
    ) {}
}
final class Response {
    public function __construct(public readonly string $content, public readonly int $status = 200) {}
}
function handle(Request $r): Response { return new Response("ok"); }`,
    task: 'Implement handle(Request $r): Response. GET /hello with query name returns 200 "Hello <name>"; /hello without name returns 400 "name required"; any other path returns 404 "Not Found". Print "<status> <content>" for the three given requests. Expected: 200 Hello Ada / 400 name required / 404 Not Found',
    starter: php(`final class Request {\n    public function __construct(public readonly string $method, public readonly string $path, public readonly array $query = []) {}\n}\nfinal class Response {\n    public function __construct(public readonly string $content, public readonly int $status = 200) {}\n}\n\nfunction handle(Request $r): Response {\n    // TODO\n}\n\nforeach ([\n    new Request("GET", "/hello", ["name" => "Ada"]),\n    new Request("GET", "/hello"),\n    new Request("GET", "/x"),\n] as $req) {\n    $res = handle($req);\n    echo "{$res->status} {$res->content}\\n";\n}`),
    expected: "200 Hello Ada\n400 name required\n404 Not Found",
    solution: php(`final class Request {\n    public function __construct(public readonly string $method, public readonly string $path, public readonly array $query = []) {}\n}\nfinal class Response {\n    public function __construct(public readonly string $content, public readonly int $status = 200) {}\n}\n\nfunction handle(Request $r): Response {\n    if ($r->path !== "/hello") return new Response("Not Found", 404);\n    if (!isset($r->query["name"])) return new Response("name required", 400);\n    return new Response("Hello " . $r->query["name"]);\n}\n\nforeach ([\n    new Request("GET", "/hello", ["name" => "Ada"]),\n    new Request("GET", "/hello"),\n    new Request("GET", "/x"),\n] as $req) {\n    $res = handle($req);\n    echo "{$res->status} {$res->content}\\n";\n}`),
  },
  {
    id: 101, track: "Symfony Basics", title: "Step: validation with attributes",
    notes: "Symfony Validator uses constraints written as attributes on properties: `#[Assert\\NotBlank]`, `#[Assert\\Length(min: 3)]`. The validator reads them with Reflection. DTO = a plain object that carries request data.",
    syntax: `<?php
#[Attribute] final class NotBlank {}
#[Attribute] final class Length { public function __construct(public int $min = 0) {} }

final class UserDto {
    public function __construct(
        #[NotBlank] public string $name,
        #[Length(min: 3)] public string $nick,
    ) {}
}
foreach ((new ReflectionObject($o))->getProperties() as $p) {
    foreach ($p->getAttributes() as $a) { $a->newInstance(); }
}`,
    task: 'Write validateObject(object $o): array that returns error strings: "<prop>: not blank" for #[NotBlank] on "" and "<prop>: min <N>" for #[Length(min: N)] when shorter. Test with new UserDto("", "ab") and print each error. Expected: name: not blank / nick: min 3',
    starter: php(`#[Attribute] final class NotBlank {}\n#[Attribute] final class Length { public function __construct(public int $min = 0) {} }\n\nfinal class UserDto {\n    public function __construct(\n        #[NotBlank] public string $name,\n        #[Length(min: 3)] public string $nick,\n    ) {}\n}\n\nfunction validateObject(object $o): array {\n    return [];\n}\n\nforeach (validateObject(new UserDto("", "ab")) as $e) echo $e, "\\n";`),
    expected: "name: not blank\nnick: min 3",
    solution: php(`#[Attribute] final class NotBlank {}\n#[Attribute] final class Length { public function __construct(public int $min = 0) {} }\n\nfinal class UserDto {\n    public function __construct(\n        #[NotBlank] public string $name,\n        #[Length(min: 3)] public string $nick,\n    ) {}\n}\n\nfunction validateObject(object $o): array {\n    $errors = [];\n    foreach ((new ReflectionObject($o))->getProperties() as $p) {\n        $v = $p->getValue($o);\n        foreach ($p->getAttributes() as $a) {\n            $c = $a->newInstance();\n            if ($c instanceof NotBlank && $v === "") $errors[] = $p->getName() . ": not blank";\n            if ($c instanceof Length && strlen($v) < $c->min) $errors[] = $p->getName() . ": min {$c->min}";\n        }\n    }\n    return $errors;\n}\n\nforeach (validateObject(new UserDto("", "ab")) as $e) echo $e, "\\n";`),
  },
  {
    id: 102, track: "Symfony Basics", kind: "summary", title: "Summary: controller with DTO + Response",
    notes: "Put it together like a Symfony controller: build a DTO from the Request, validate it, return a Response with 422 and the errors, or 200 on success. Everything else is given.",
    task: 'Write handle(Request $r): Response. Build UserDto from query "name" and "nick" (default ""). If validateObject returns errors return Response(implode("; ", errors), 422), else Response("ok <name>"). Expected: 200 ok Ada / 422 name: not blank; nick: min 3',
    starter: php(`final class Request {\n    public function __construct(public readonly string $path, public readonly array $query = []) {}\n}\nfinal class Response {\n    public function __construct(public readonly string $content, public readonly int $status = 200) {}\n}\n#[Attribute] final class NotBlank {}\n#[Attribute] final class Length { public function __construct(public int $min = 0) {} }\nfinal class UserDto {\n    public function __construct(#[NotBlank] public string $name, #[Length(min: 3)] public string $nick) {}\n}\nfunction validateObject(object $o): array {\n    $errors = [];\n    foreach ((new ReflectionObject($o))->getProperties() as $p) {\n        $v = $p->getValue($o);\n        foreach ($p->getAttributes() as $a) {\n            $c = $a->newInstance();\n            if ($c instanceof NotBlank && $v === "") $errors[] = $p->getName() . ": not blank";\n            if ($c instanceof Length && strlen($v) < $c->min) $errors[] = $p->getName() . ": min {$c->min}";\n        }\n    }\n    return $errors;\n}\n\nfunction handle(Request $r): Response {\n    // TODO\n}\n\nforeach ([new Request("/u", ["name" => "Ada", "nick" => "adar"]), new Request("/u", ["nick" => "ab"])] as $req) {\n    $res = handle($req);\n    echo "{$res->status} {$res->content}\\n";\n}`),
    expected: "200 ok Ada\n422 name: not blank; nick: min 3",
    solution: php(`final class Request {\n    public function __construct(public readonly string $path, public readonly array $query = []) {}\n}\nfinal class Response {\n    public function __construct(public readonly string $content, public readonly int $status = 200) {}\n}\n#[Attribute] final class NotBlank {}\n#[Attribute] final class Length { public function __construct(public int $min = 0) {} }\nfinal class UserDto {\n    public function __construct(#[NotBlank] public string $name, #[Length(min: 3)] public string $nick) {}\n}\nfunction validateObject(object $o): array {\n    $errors = [];\n    foreach ((new ReflectionObject($o))->getProperties() as $p) {\n        $v = $p->getValue($o);\n        foreach ($p->getAttributes() as $a) {\n            $c = $a->newInstance();\n            if ($c instanceof NotBlank && $v === "") $errors[] = $p->getName() . ": not blank";\n            if ($c instanceof Length && strlen($v) < $c->min) $errors[] = $p->getName() . ": min {$c->min}";\n        }\n    }\n    return $errors;\n}\n\nfunction handle(Request $r): Response {\n    $dto = new UserDto($r->query["name"] ?? "", $r->query["nick"] ?? "");\n    $errors = validateObject($dto);\n    return $errors ? new Response(implode("; ", $errors), 422) : new Response("ok " . $dto->name);\n}\n\nforeach ([new Request("/u", ["name" => "Ada", "nick" => "adar"]), new Request("/u", ["nick" => "ab"])] as $req) {\n    $res = handle($req);\n    echo "{$res->status} {$res->content}\\n";\n}`),
  },

  // ---------- DATA LAYER ----------
  {
    id: 110, track: "Data Layer", title: "Step: repository pattern",
    notes: "A repository hides HOW data is stored behind an interface: `find`, `save`, `all`. Your services depend on the interface, so you can use an in-memory version in tests and a database version in production. Symfony/Doctrine: `UserRepository`. Laravel: often a thin class around Eloquent.",
    syntax: `<?php
interface UserRepository {
    public function find(int $id): ?User;      // ?User = a User or null
    public function save(User $u): void;
    public function all(): array;
}
final class InMemoryUserRepository implements UserRepository {
    private array $rows = [];                  // id => User
    public function save(User $u): void { $this->rows[$u->id] = $u; }
    public function find(int $id): ?User { return $this->rows[$id] ?? null; }
    public function all(): array { return array_values($this->rows); }
}`,
    task: 'User(id, name) and the UserRepository interface are given. Write InMemoryUserRepository. Save Ada(1) and Bob(2), print find(2)->name, print "none" if find(9) is null, then print count(all()). Expected: Bob / none / 2',
    starter: php(`final class User {\n    public function __construct(public int $id, public string $name) {}\n}\ninterface UserRepository {\n    public function find(int $id): ?User;\n    public function save(User $u): void;\n    public function all(): array;\n}\n\nfinal class InMemoryUserRepository implements UserRepository {\n}\n`),
    expected: "Bob\nnone\n2",
    solution: php(`final class User {\n    public function __construct(public int $id, public string $name) {}\n}\ninterface UserRepository {\n    public function find(int $id): ?User;\n    public function save(User $u): void;\n    public function all(): array;\n}\n\nfinal class InMemoryUserRepository implements UserRepository {\n    private array $rows = [];\n    public function save(User $u): void { $this->rows[$u->id] = $u; }\n    public function find(int $id): ?User { return $this->rows[$id] ?? null; }\n    public function all(): array { return array_values($this->rows); }\n}\n\n$r = new InMemoryUserRepository();\n$r->save(new User(1, "Ada"));\n$r->save(new User(2, "Bob"));\necho $r->find(2)->name, "\\n";\necho $r->find(9) === null ? "none" : "found", "\\n";\necho count($r->all()), "\\n";`),
  },
  {
    id: 111, track: "Data Layer", title: "Step: same interface, SQLite behind it",
    notes: "The payoff: a second implementation of the SAME interface, now talking to a database through PDO. Callers (`demo()` here) do not change at all. Always use prepared statements (`?`), never string-concatenate user input into SQL.",
    syntax: `<?php
$st = $pdo->prepare("SELECT id, name FROM users WHERE id = ?");
$st->execute([$id]);
$row = $st->fetch(PDO::FETCH_ASSOC);      // array or false
return $row ? new User((int) $row["id"], $row["name"]) : null;

$pdo->prepare("INSERT OR REPLACE INTO users(id, name) VALUES (?, ?)")->execute([1, "Ada"]);`,
    task: "Write SqliteUserRepository implementing the same interface (create the table in the constructor). demo() is given and must print the same thing as before. Expected: Bob / none / 2",
    starter: php(`final class User {\n    public function __construct(public int $id, public string $name) {}\n}\ninterface UserRepository {\n    public function find(int $id): ?User;\n    public function save(User $u): void;\n    public function all(): array;\n}\n\nfinal class SqliteUserRepository implements UserRepository {\n    public function __construct(private PDO $pdo) {\n        // CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL)\n    }\n}\n\nfunction demo(UserRepository $r): void {\n    $r->save(new User(1, "Ada"));\n    $r->save(new User(2, "Bob"));\n    echo $r->find(2)->name, "\\n";\n    echo $r->find(9) === null ? "none" : "found", "\\n";\n    echo count($r->all()), "\\n";\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\ndemo(new SqliteUserRepository($pdo));`),
    expected: "Bob\nnone\n2",
    solution: php(`final class User {\n    public function __construct(public int $id, public string $name) {}\n}\ninterface UserRepository {\n    public function find(int $id): ?User;\n    public function save(User $u): void;\n    public function all(): array;\n}\n\nfinal class SqliteUserRepository implements UserRepository {\n    public function __construct(private PDO $pdo) {\n        $pdo->exec("CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL)");\n    }\n    public function save(User $u): void {\n        $this->pdo->prepare("INSERT OR REPLACE INTO users(id, name) VALUES (?, ?)")->execute([$u->id, $u->name]);\n    }\n    public function find(int $id): ?User {\n        $st = $this->pdo->prepare("SELECT id, name FROM users WHERE id = ?");\n        $st->execute([$id]);\n        $row = $st->fetch(PDO::FETCH_ASSOC);\n        return $row ? new User((int) $row["id"], $row["name"]) : null;\n    }\n    public function all(): array {\n        $rows = $this->pdo->query("SELECT id, name FROM users ORDER BY id")->fetchAll(PDO::FETCH_ASSOC);\n        return array_map(fn($r) => new User((int) $r["id"], $r["name"]), $rows);\n    }\n}\n\nfunction demo(UserRepository $r): void {\n    $r->save(new User(1, "Ada"));\n    $r->save(new User(2, "Bob"));\n    echo $r->find(2)->name, "\\n";\n    echo $r->find(9) === null ? "none" : "found", "\\n";\n    echo count($r->all()), "\\n";\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\ndemo(new SqliteUserRepository($pdo));`),
  },
  {
    id: 112, track: "Data Layer", title: "Step: tiny query builder",
    notes: "Laravel's `DB::table('users')->where(...)->get()` and Doctrine's QueryBuilder just collect pieces and produce SQL plus a list of bound values. Values go into `bindings` (never into the SQL text). Column names and operators cannot be bound, so allow-list the operator.",
    syntax: `<?php
Query::table("users")
    ->where("age", ">", 18)       // adds  "age > ?"  and binding 18
    ->orderBy("name", "desc")
    ->limit(5);
// toSql():   SELECT * FROM users WHERE age > ? ORDER BY name DESC LIMIT 5
// bindings(): [18]`,
    task: 'Write class Query with private constructor, static table(string), where(col, op, value) (allow only = != < > <= >= LIKE, else throw InvalidArgumentException), orderBy(col, dir = "asc"), limit(int), toSql(): string, bindings(): array. Build users where age > 18 and active = 1, order name desc, limit 5. Print toSql() then json_encode(bindings()). Expected: SELECT * FROM users WHERE age > ? AND active = ? ORDER BY name DESC LIMIT 5 / [18,1]',
    starter: php(`final class Query {\n}\n`),
    expected: "SELECT * FROM users WHERE age > ? AND active = ? ORDER BY name DESC LIMIT 5\n[18,1]",
    solution: php(`final class Query {\n    private array $wheres = [];\n    private array $bindings = [];\n    private ?string $order = null;\n    private ?int $limit = null;\n    private function __construct(private string $table) {}\n    public static function table(string $t): static { return new static($t); }\n    public function where(string $col, string $op, mixed $val): static {\n        if (!in_array($op, ["=", "!=", "<", ">", "<=", ">=", "LIKE"], true)) throw new InvalidArgumentException("bad operator");\n        $this->wheres[] = "$col $op ?";\n        $this->bindings[] = $val;\n        return $this;\n    }\n    public function orderBy(string $col, string $dir = "asc"): static { $this->order = "$col " . strtoupper($dir); return $this; }\n    public function limit(int $n): static { $this->limit = $n; return $this; }\n    public function toSql(): string {\n        $sql = "SELECT * FROM {$this->table}";\n        if ($this->wheres) $sql .= " WHERE " . implode(" AND ", $this->wheres);\n        if ($this->order !== null) $sql .= " ORDER BY {$this->order}";\n        if ($this->limit !== null) $sql .= " LIMIT {$this->limit}";\n        return $sql;\n    }\n    public function bindings(): array { return $this->bindings; }\n}\n\n$q = Query::table("users")->where("age", ">", 18)->where("active", "=", 1)->orderBy("name", "desc")->limit(5);\necho $q->toSql(), "\\n", json_encode($q->bindings()), "\\n";`),
  },
  {
    id: 113, track: "Data Layer", title: "Step: run the builder with PDO",
    notes: "The last step of any builder: `prepare($sql)`, `execute($bindings)`, `fetchAll()`. `FETCH_ASSOC` gives arrays keyed by column name.",
    syntax: `<?php
function run(PDO $pdo, Query $q): array {
    $st = $pdo->prepare($q->toSql());
    $st->execute($q->bindings());
    return $st->fetchAll(PDO::FETCH_ASSOC);
}`,
    task: "Query (already finished) and a users table with ada 30, bob 17, cy 45 are given. Write run(PDO $pdo, Query $q): array. Run: age > 18 ordered by name. Print the names joined by comma. Expected: ada,cy",
    starter: php(`final class Query {\n    private array $wheres = [];\n    private array $bindings = [];\n    private ?string $order = null;\n    private function __construct(private string $table) {}\n    public static function table(string $t): static { return new static($t); }\n    public function where(string $c, string $op, mixed $v): static { $this->wheres[] = "$c $op ?"; $this->bindings[] = $v; return $this; }\n    public function orderBy(string $c): static { $this->order = $c; return $this; }\n    public function toSql(): string {\n        $sql = "SELECT * FROM {$this->table}";\n        if ($this->wheres) $sql .= " WHERE " . implode(" AND ", $this->wheres);\n        if ($this->order) $sql .= " ORDER BY {$this->order}";\n        return $sql;\n    }\n    public function bindings(): array { return $this->bindings; }\n}\n\nfunction run(PDO $pdo, Query $q): array {\n    return [];\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, age INTEGER)");\n$pdo->exec("INSERT INTO users(name, age) VALUES ('ada', 30), ('bob', 17), ('cy', 45)");\n\n$rows = run($pdo, Query::table("users")->where("age", ">", 18)->orderBy("name"));\necho implode(",", array_column($rows, "name")), "\\n";`),
    expected: "ada,cy",
    solution: php(`final class Query {\n    private array $wheres = [];\n    private array $bindings = [];\n    private ?string $order = null;\n    private function __construct(private string $table) {}\n    public static function table(string $t): static { return new static($t); }\n    public function where(string $c, string $op, mixed $v): static { $this->wheres[] = "$c $op ?"; $this->bindings[] = $v; return $this; }\n    public function orderBy(string $c): static { $this->order = $c; return $this; }\n    public function toSql(): string {\n        $sql = "SELECT * FROM {$this->table}";\n        if ($this->wheres) $sql .= " WHERE " . implode(" AND ", $this->wheres);\n        if ($this->order) $sql .= " ORDER BY {$this->order}";\n        return $sql;\n    }\n    public function bindings(): array { return $this->bindings; }\n}\n\nfunction run(PDO $pdo, Query $q): array {\n    $st = $pdo->prepare($q->toSql());\n    $st->execute($q->bindings());\n    return $st->fetchAll(PDO::FETCH_ASSOC);\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, age INTEGER)");\n$pdo->exec("INSERT INTO users(name, age) VALUES ('ada', 30), ('bob', 17), ('cy', 45)");\n\n$rows = run($pdo, Query::table("users")->where("age", ">", 18)->orderBy("name"));\necho implode(",", array_column($rows, "name")), "\\n";`),
  },
  {
    id: 114, track: "Data Layer", title: "Step: Active Record (Laravel Eloquent style)",
    notes: "Active Record: the object IS a database row and knows how to save itself: `$user->save()`, `User::find(1)`. Very quick to use. Downside: your domain object is tied to the database. Laravel Eloquent works this way.",
    syntax: `<?php
final class User {
    public static PDO $pdo;                       // shared connection
    public function __construct(public string $name, public ?int $id = null) {}

    public static function find(int $id): ?static { /* SELECT ... */ }
    public function save(): static {
        if ($this->id === null) { /* INSERT, then */ $this->id = (int) self::$pdo->lastInsertId(); }
        else { /* UPDATE */ }
        return $this;
    }
}`,
    task: 'Fill in User::find and User::save. Script: save new "Ada" and print its id (1); rename to "Ada L.", save again, print User::find(1)->name; print "none" for find(9). Expected: 1 / Ada L. / none',
    starter: php(`final class User {\n    public static PDO $pdo;\n    public function __construct(public string $name, public ?int $id = null) {}\n    public static function find(int $id): ?static {\n        // TODO\n    }\n    public function save(): static {\n        // TODO\n    }\n}\n\nUser::$pdo = new PDO("sqlite::memory:");\nUser::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\nUser::$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)");\n\n$u = (new User("Ada"))->save();\necho $u->id, "\\n";\n$u->name = "Ada L.";\n$u->save();\necho User::find(1)->name, "\\n";\necho User::find(9) === null ? "none" : "found", "\\n";`),
    expected: "1\nAda L.\nnone",
    solution: php(`final class User {\n    public static PDO $pdo;\n    public function __construct(public string $name, public ?int $id = null) {}\n    public static function find(int $id): ?static {\n        $st = self::$pdo->prepare("SELECT id, name FROM users WHERE id = ?");\n        $st->execute([$id]);\n        $r = $st->fetch(PDO::FETCH_ASSOC);\n        return $r ? new static($r["name"], (int) $r["id"]) : null;\n    }\n    public function save(): static {\n        if ($this->id === null) {\n            self::$pdo->prepare("INSERT INTO users(name) VALUES (?)")->execute([$this->name]);\n            $this->id = (int) self::$pdo->lastInsertId();\n        } else {\n            self::$pdo->prepare("UPDATE users SET name = ? WHERE id = ?")->execute([$this->name, $this->id]);\n        }\n        return $this;\n    }\n}\n\nUser::$pdo = new PDO("sqlite::memory:");\nUser::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\nUser::$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)");\n\n$u = (new User("Ada"))->save();\necho $u->id, "\\n";\n$u->name = "Ada L.";\n$u->save();\necho User::find(1)->name, "\\n";\necho User::find(9) === null ? "none" : "found", "\\n";`),
  },
  {
    id: 115, track: "Data Layer", title: "Step: Data Mapper (Doctrine style)",
    notes: "Data Mapper: the entity is a plain object that knows NOTHING about the database. A separate EntityManager does the work: `persist()` queues an object, `flush()` writes all queued changes at once (in one transaction). Doctrine / Symfony works this way. More code, but cleaner domain and easy to test.",
    syntax: `<?php
final class User {                              // plain entity, no PDO inside
    public function __construct(public string $name, public ?int $id = null) {}
}
$em->persist($ada);       // remember it, nothing written yet
$em->persist($bob);
$em->flush();             // INSERTs happen now, ids get filled in`,
    task: "User entity and the helper count() are given. Write EntityManager(PDO): persist(User) queues, flush() inserts all queued users inside a transaction (beginTransaction/commit), sets each ->id from lastInsertId, and clears the queue. Persist Ada and Bob, print the row count BEFORE flush (0), then their ids joined by comma (1,2), then the count again (2). Expected: 0 / 1,2 / 2",
    starter: php(`final class User {\n    public function __construct(public string $name, public ?int $id = null) {}\n}\n\nfinal class EntityManager {\n    public function __construct(private PDO $pdo) {}\n    // persist(User $u): void\n    // flush(): void\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)");\nfunction count_rows(PDO $pdo): int { return (int) $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn(); }\n\n$em = new EntityManager($pdo);\n$ada = new User("Ada");\n$bob = new User("Bob");\n$em->persist($ada);\n$em->persist($bob);\necho count_rows($pdo), "\\n";\n$em->flush();\necho $ada->id, ",", $bob->id, "\\n";\necho count_rows($pdo), "\\n";`),
    expected: "0\n1,2\n2",
    solution: php(`final class User {\n    public function __construct(public string $name, public ?int $id = null) {}\n}\n\nfinal class EntityManager {\n    private array $queue = [];\n    public function __construct(private PDO $pdo) {}\n    public function persist(User $u): void { $this->queue[] = $u; }\n    public function flush(): void {\n        $this->pdo->beginTransaction();\n        $st = $this->pdo->prepare("INSERT INTO users(name) VALUES (?)");\n        foreach ($this->queue as $u) {\n            $st->execute([$u->name]);\n            $u->id = (int) $this->pdo->lastInsertId();\n        }\n        $this->pdo->commit();\n        $this->queue = [];\n    }\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)");\nfunction count_rows(PDO $pdo): int { return (int) $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn(); }\n\n$em = new EntityManager($pdo);\n$ada = new User("Ada");\n$bob = new User("Bob");\n$em->persist($ada);\n$em->persist($bob);\necho count_rows($pdo), "\\n";\n$em->flush();\necho $ada->id, ",", $bob->id, "\\n";\necho count_rows($pdo), "\\n";`),
  },
  {
    id: 116, track: "Data Layer", kind: "summary", title: "Summary: repository + query builder",
    notes: "A real repository often uses a query builder inside. The interface stays tiny and meaningful (`adultsOrderedByName`), the SQL details stay hidden. Query and the table are given.",
    task: 'Write SqliteUserRepository(PDO $pdo) with adults(int $minAge): array that returns User objects for age >= $minAge ordered by name, using the Query builder and prepare/execute. Print names of adults(18) joined by comma, then adults(40) names. Expected: ada,cy / cy',
    starter: php(`final class User {\n    public function __construct(public int $id, public string $name, public int $age) {}\n}\n\nfinal class Query {\n    private array $wheres = [];\n    private array $bindings = [];\n    private ?string $order = null;\n    private function __construct(private string $table) {}\n    public static function table(string $t): static { return new static($t); }\n    public function where(string $c, string $op, mixed $v): static { $this->wheres[] = "$c $op ?"; $this->bindings[] = $v; return $this; }\n    public function orderBy(string $c): static { $this->order = $c; return $this; }\n    public function toSql(): string {\n        $sql = "SELECT * FROM {$this->table}";\n        if ($this->wheres) $sql .= " WHERE " . implode(" AND ", $this->wheres);\n        if ($this->order) $sql .= " ORDER BY {$this->order}";\n        return $sql;\n    }\n    public function bindings(): array { return $this->bindings; }\n}\n\nfinal class SqliteUserRepository {\n    public function __construct(private PDO $pdo) {}\n    // adults(int $minAge): array of User\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, age INTEGER)");\n$pdo->exec("INSERT INTO users(name, age) VALUES ('cy', 45), ('bob', 17), ('ada', 30)");\n\n$repo = new SqliteUserRepository($pdo);\necho implode(",", array_map(fn(User $u) => $u->name, $repo->adults(18))), "\\n";\necho implode(",", array_map(fn(User $u) => $u->name, $repo->adults(40))), "\\n";`),
    expected: "ada,cy\ncy",
    solution: php(`final class User {\n    public function __construct(public int $id, public string $name, public int $age) {}\n}\n\nfinal class Query {\n    private array $wheres = [];\n    private array $bindings = [];\n    private ?string $order = null;\n    private function __construct(private string $table) {}\n    public static function table(string $t): static { return new static($t); }\n    public function where(string $c, string $op, mixed $v): static { $this->wheres[] = "$c $op ?"; $this->bindings[] = $v; return $this; }\n    public function orderBy(string $c): static { $this->order = $c; return $this; }\n    public function toSql(): string {\n        $sql = "SELECT * FROM {$this->table}";\n        if ($this->wheres) $sql .= " WHERE " . implode(" AND ", $this->wheres);\n        if ($this->order) $sql .= " ORDER BY {$this->order}";\n        return $sql;\n    }\n    public function bindings(): array { return $this->bindings; }\n}\n\nfinal class SqliteUserRepository {\n    public function __construct(private PDO $pdo) {}\n    public function adults(int $minAge): array {\n        $q = Query::table("users")->where("age", ">=", $minAge)->orderBy("name");\n        $st = $this->pdo->prepare($q->toSql());\n        $st->execute($q->bindings());\n        return array_map(fn(array $r) => new User((int) $r["id"], $r["name"], (int) $r["age"]), $st->fetchAll(PDO::FETCH_ASSOC));\n    }\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, age INTEGER)");\n$pdo->exec("INSERT INTO users(name, age) VALUES ('cy', 45), ('bob', 17), ('ada', 30)");\n\n$repo = new SqliteUserRepository($pdo);\necho implode(",", array_map(fn(User $u) => $u->name, $repo->adults(18))), "\\n";\necho implode(",", array_map(fn(User $u) => $u->name, $repo->adults(40))), "\\n";`),
  },
  {
    id: 117, track: "Data Layer", kind: "summary", title: "Summary: Active Record vs Data Mapper",
    notes: "Same feature, other style. In lesson 114 the User saved itself. Now a plain `Product` entity has no database code, and a `ProductMapper` does find/save (insert when id is null, update otherwise). Remember: Eloquent = Active Record, Doctrine = Data Mapper.",
    task: 'Write ProductMapper(PDO $pdo) with save(Product $p): void (INSERT and set id if id is null, else UPDATE) and find(int $id): ?Product. Entity Product(name, price, ?id) is given. Script: save Pen 150 and print id (1); change price to 200 and save; find(1) and print "Pen 200"; print "none" for find(9). Expected: 1 / Pen 200 / none',
    starter: php(`final class Product {\n    public function __construct(public string $name, public int $price, public ?int $id = null) {}\n}\n\nfinal class ProductMapper {\n    public function __construct(private PDO $pdo) {}\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE products(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price INTEGER NOT NULL)");\n\n$m = new ProductMapper($pdo);\n$p = new Product("Pen", 150);\n$m->save($p);\necho $p->id, "\\n";\n$p->price = 200;\n$m->save($p);\n$x = $m->find(1);\necho "{$x->name} {$x->price}\\n";\necho $m->find(9) === null ? "none" : "found", "\\n";`),
    expected: "1\nPen 200\nnone",
    solution: php(`final class Product {\n    public function __construct(public string $name, public int $price, public ?int $id = null) {}\n}\n\nfinal class ProductMapper {\n    public function __construct(private PDO $pdo) {}\n    public function save(Product $p): void {\n        if ($p->id === null) {\n            $this->pdo->prepare("INSERT INTO products(name, price) VALUES (?, ?)")->execute([$p->name, $p->price]);\n            $p->id = (int) $this->pdo->lastInsertId();\n        } else {\n            $this->pdo->prepare("UPDATE products SET name = ?, price = ? WHERE id = ?")->execute([$p->name, $p->price, $p->id]);\n        }\n    }\n    public function find(int $id): ?Product {\n        $st = $this->pdo->prepare("SELECT id, name, price FROM products WHERE id = ?");\n        $st->execute([$id]);\n        $r = $st->fetch(PDO::FETCH_ASSOC);\n        return $r ? new Product($r["name"], (int) $r["price"], (int) $r["id"]) : null;\n    }\n}\n\n$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE products(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price INTEGER NOT NULL)");\n\n$m = new ProductMapper($pdo);\n$p = new Product("Pen", 150);\n$m->save($p);\necho $p->id, "\\n";\n$p->price = 200;\n$m->save($p);\n$x = $m->find(1);\necho "{$x->name} {$x->price}\\n";\necho $m->find(9) === null ? "none" : "found", "\\n";`),
  },

  // ---------- TESTING ----------
  {
    id: 120, track: "Testing", title: "Step: assertions & a mini test runner",
    notes: "A test is just code that runs your code and fails loudly when the result is wrong. `assertSame` compares with `===` (type AND value). A runner calls each test, catches the failure and keeps going. PHPUnit does exactly this, with much more polish. Real PHPUnit is installed with Composer (see the refresher, section 7).",
    syntax: `<?php
function assertSame(mixed $expected, mixed $actual): void {
    if ($expected !== $actual) {
        throw new RuntimeException(sprintf("expected %s, got %s",
            var_export($expected, true), var_export($actual, true)));
    }
}
function test(string $name, Closure $fn): void {
    try { $fn(); echo "PASS $name\\n"; }
    catch (Throwable $e) { echo "FAIL $name: {$e->getMessage()}\\n"; }
}`,
    task: 'Write assertSame and test() as above (var_export gives printable values). The three tests are given. Expected: PASS adds / FAIL wrong: expected 5, got 4 / PASS truth',
    starter: php(`function assertSame(mixed $expected, mixed $actual): void {\n}\n\nfunction test(string $name, Closure $fn): void {\n}\n\nfunction add(int $a, int $b): int { return $a + $b; }\n\ntest("adds", fn() => assertSame(5, add(2, 3)));\ntest("wrong", fn() => assertSame(5, add(2, 2)));\ntest("truth", fn() => assertSame(true, 1 === 1));`),
    expected: "PASS adds\nFAIL wrong: expected 5, got 4\nPASS truth",
    solution: php(`function assertSame(mixed $expected, mixed $actual): void {\n    if ($expected !== $actual) {\n        throw new RuntimeException(sprintf("expected %s, got %s", var_export($expected, true), var_export($actual, true)));\n    }\n}\n\nfunction test(string $name, Closure $fn): void {\n    try { $fn(); echo "PASS $name\\n"; }\n    catch (Throwable $e) { echo "FAIL $name: {$e->getMessage()}\\n"; }\n}\n\nfunction add(int $a, int $b): int { return $a + $b; }\n\ntest("adds", fn() => assertSame(5, add(2, 3)));\ntest("wrong", fn() => assertSame(5, add(2, 2)));\ntest("truth", fn() => assertSame(true, 1 === 1));`),
  },
  {
    id: 121, track: "Testing", title: "Step: testing exceptions",
    notes: "Good code fails on purpose (invalid input). A test must prove that. PHPUnit: `$this->expectException(Foo::class)`. The helper runs the closure, accepts only the expected exception class, and fails if nothing is thrown.",
    syntax: `<?php
function assertThrows(string $class, Closure $fn): void {
    try { $fn(); }
    catch (Throwable $e) {
        if ($e instanceof $class) return;              // the expected one: success
        throw new RuntimeException("wrong exception: " . $e::class);
    }
    throw new RuntimeException("no exception");        // nothing was thrown
}`,
    task: 'Write assertThrows. safeDivide(int $a, int $b) throws InvalidArgumentException("b is zero") when $b is 0. Call assertThrows(InvalidArgumentException::class, fn() => safeDivide(1, 0)) and print "ok". Then call it with safeDivide(4, 2) (which does not throw) inside try/catch (RuntimeException) and print the message. Expected: ok / no exception',
    starter: php(`function safeDivide(int $a, int $b): int {\n    if ($b === 0) throw new InvalidArgumentException("b is zero");\n    return intdiv($a, $b);\n}\n\nfunction assertThrows(string $class, Closure $fn): void {\n}\n`),
    expected: "ok\nno exception",
    solution: php(`function safeDivide(int $a, int $b): int {\n    if ($b === 0) throw new InvalidArgumentException("b is zero");\n    return intdiv($a, $b);\n}\n\nfunction assertThrows(string $class, Closure $fn): void {\n    try { $fn(); }\n    catch (Throwable $e) {\n        if ($e instanceof $class) return;\n        throw new RuntimeException("wrong exception: " . $e::class);\n    }\n    throw new RuntimeException("no exception");\n}\n\nassertThrows(InvalidArgumentException::class, fn() => safeDivide(1, 0));\necho "ok\\n";\ntry { assertThrows(InvalidArgumentException::class, fn() => safeDivide(4, 2)); }\ncatch (RuntimeException $e) { echo $e->getMessage(), "\\n"; }`),
  },
  {
    id: 122, track: "Testing", title: "Step: fakes (control time, randomness, IO)",
    notes: "Code that reads the real clock, the network or the database is hard to test. Depend on an interface (dependency injection) and give the test a FAKE implementation with fixed answers. Laravel: `Carbon::setTestNow()`, `Mail::fake()`. Symfony: a `MockClock`.",
    syntax: `<?php
interface Clock { public function hour(): int; }

final class FixedClock implements Clock {                    // the fake
    public function __construct(private int $hour) {}
    public function hour(): int { return $this->hour; }
}
final class Greeter {
    public function __construct(private Clock $clock) {}     // injected
    public function greet(): string { /* uses $this->clock->hour() */ }
}`,
    task: 'Write Clock, FixedClock, and Greeter whose greet() returns "Good morning" when the hour is below 12, otherwise "Good afternoon". Print the greeting for FixedClock(9), then FixedClock(15). Expected: Good morning / Good afternoon',
    starter: php(`interface Clock { public function hour(): int; }\n`),
    expected: "Good morning\nGood afternoon",
    solution: php(`interface Clock { public function hour(): int; }\nfinal class FixedClock implements Clock {\n    public function __construct(private int $hour) {}\n    public function hour(): int { return $this->hour; }\n}\nfinal class Greeter {\n    public function __construct(private Clock $clock) {}\n    public function greet(): string { return $this->clock->hour() < 12 ? "Good morning" : "Good afternoon"; }\n}\necho (new Greeter(new FixedClock(9)))->greet(), "\\n";\necho (new Greeter(new FixedClock(15)))->greet(), "\\n";`),
  },
  {
    id: 123, track: "Testing", title: "Step: spies (did it send the email?)",
    notes: "A spy is a fake that RECORDS what happened, so the test can ask afterwards: was the mailer called, how often, with what? PHPUnit mocks (`createMock`, `expects($this->once())`) and Laravel's `Mail::assertSent()` do this for you.",
    syntax: `<?php
final class SpyMailer implements Mailer {
    public array $sent = [];
    public function send(string $to): string {
        $this->sent[] = $to;          // remember the call
        return "queued";
    }
}
$spy = new SpyMailer();
(new Signup($spy))->run("a@b.c");
count($spy->sent);                    // 1`,
    task: 'Mailer and Signup are given. Write SpyMailer. Run Signup with the spy for "a@b.c" and print how many messages were sent, then the first recipient. Expected: 1 / a@b.c',
    starter: php(`interface Mailer { public function send(string $to): string; }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\n\nfinal class SpyMailer implements Mailer {\n}\n`),
    expected: "1\na@b.c",
    solution: php(`interface Mailer { public function send(string $to): string; }\nfinal class Signup {\n    public function __construct(private Mailer $mailer) {}\n    public function run(string $to): string { return $this->mailer->send($to); }\n}\n\nfinal class SpyMailer implements Mailer {\n    public array $sent = [];\n    public function send(string $to): string { $this->sent[] = $to; return "queued"; }\n}\n\n$spy = new SpyMailer();\n(new Signup($spy))->run("a@b.c");\necho count($spy->sent), "\\n", $spy->sent[0], "\\n";`),
  },
  {
    id: 124, track: "Testing", title: "Step: table-driven tests (data providers)",
    notes: "Many cases, one test body: list `[input, expected]` pairs and loop. PHPUnit calls this a data provider (`#[DataProvider('cases')]`). Add a case whenever you find a bug.",
    syntax: `<?php
$cases = [
    ["Hello World", "hello-world"],
    ["  PHP 8!  ",   "php-8"],
];
foreach ($cases as [$input, $expected]) {        // destructure each pair
    if (slugify($input) !== $expected) echo "FAIL: $input\\n";
}
preg_replace("/[^a-z0-9]+/", "-", $s);           // runs of other chars -> "-"
trim($s, "-");`,
    task: "Write slugify(string $s): string (lowercase, every run of characters other than a-z and 0-9 becomes one \"-\", no leading or trailing \"-\"). The cases and the loop are given. Expected: 3/3 passed",
    starter: php(`function slugify(string $s): string {\n    return $s;\n}\n\n$cases = [\n    ["Hello World", "hello-world"],\n    ["  PHP 8!  ", "php-8"],\n    ["a--b", "a-b"],\n];\n$passed = 0;\nforeach ($cases as [$in, $expected]) {\n    if (slugify($in) === $expected) $passed++;\n    else echo "FAIL: '$in' expected '$expected' got '" . slugify($in) . "'\\n";\n}\necho "$passed/" . count($cases) . " passed\\n";`),
    expected: "3/3 passed",
    solution: php(`function slugify(string $s): string {\n    return trim(preg_replace("/[^a-z0-9]+/", "-", strtolower($s)), "-");\n}\n\n$cases = [\n    ["Hello World", "hello-world"],\n    ["  PHP 8!  ", "php-8"],\n    ["a--b", "a-b"],\n];\n$passed = 0;\nforeach ($cases as [$in, $expected]) {\n    if (slugify($in) === $expected) $passed++;\n    else echo "FAIL: '$in' expected '$expected' got '" . slugify($in) . "'\\n";\n}\necho "$passed/" . count($cases) . " passed\\n";`),
  },
  {
    id: 125, track: "Testing", title: "Step: how PHPUnit works (TestCase + Reflection)",
    notes: "PHPUnit finds public methods starting with `test` (or marked `#[Test]`) with Reflection, runs `setUp()` before EACH test so tests do not affect each other, and reports pass or fail. You write the core of that runner here.",
    syntax: `<?php
foreach ((new ReflectionClass($this))->getMethods(ReflectionMethod::IS_PUBLIC) as $m) {
    if (!str_starts_with($m->getName(), "test")) continue;
    $this->setUp();                 // fresh state
    $m->invoke($this);              // call the test method
}`,
    task: "Implement TestCase::run(): for every public method whose name starts with \"test\" call setUp(), then invoke it; print \"PASS name\" or \"FAIL name: message\" (catch Throwable). TestCase's assertSame and the CounterTest class are given. Expected: PASS testAdds / PASS testIsFreshEachTime / FAIL testBroken: expected 1, got 2",
    starter: php(`abstract class TestCase {\n    protected function setUp(): void {}\n    protected function assertSame(mixed $e, mixed $a): void {\n        if ($e !== $a) throw new RuntimeException(sprintf("expected %s, got %s", var_export($e, true), var_export($a, true)));\n    }\n    public function run(): void {\n        // TODO\n    }\n}\n\nfinal class CounterTest extends TestCase {\n    private int $n = 0;\n    protected function setUp(): void { $this->n = 10; }\n    public function testAdds(): void { $this->n++; $this->assertSame(11, $this->n); }\n    public function testIsFreshEachTime(): void { $this->assertSame(10, $this->n); }\n    public function testBroken(): void { $this->assertSame(1, 2); }\n}\n\n(new CounterTest())->run();`),
    expected: "PASS testAdds\nPASS testIsFreshEachTime\nFAIL testBroken: expected 1, got 2",
    solution: php(`abstract class TestCase {\n    protected function setUp(): void {}\n    protected function assertSame(mixed $e, mixed $a): void {\n        if ($e !== $a) throw new RuntimeException(sprintf("expected %s, got %s", var_export($e, true), var_export($a, true)));\n    }\n    public function run(): void {\n        foreach ((new ReflectionClass($this))->getMethods(ReflectionMethod::IS_PUBLIC) as $m) {\n            if (!str_starts_with($m->getName(), "test")) continue;\n            $this->setUp();\n            try { $m->invoke($this); echo "PASS {$m->getName()}\\n"; }\n            catch (Throwable $e) { echo "FAIL {$m->getName()}: {$e->getMessage()}\\n"; }\n        }\n    }\n}\n\nfinal class CounterTest extends TestCase {\n    private int $n = 0;\n    protected function setUp(): void { $this->n = 10; }\n    public function testAdds(): void { $this->n++; $this->assertSame(11, $this->n); }\n    public function testIsFreshEachTime(): void { $this->assertSame(10, $this->n); }\n    public function testBroken(): void { $this->assertSame(1, 2); }\n}\n\n(new CounterTest())->run();`),
  },
  {
    id: 126, track: "Testing", kind: "summary", title: "Summary: make the tests pass (TDD)",
    notes: "Test-driven development: the tests exist first (red), you write just enough code to make them pass (green), then clean up. The runner and the four tests are given; the `Cart` class does not exist yet.",
    task: 'Write class Cart (prices in cents): add(string $name, int $cents, int $qty = 1) throws InvalidArgumentException if $qty < 1; applyDiscount(int $percent); total(): int = sum of cents*qty reduced by the discount percent (use intdiv). Make all four tests print PASS.',
    starter: php(`abstract class TestCase {\n    protected function setUp(): void {}\n    protected function assertSame(mixed $e, mixed $a): void {\n        if ($e !== $a) throw new RuntimeException(sprintf("expected %s, got %s", var_export($e, true), var_export($a, true)));\n    }\n    public function run(): void {\n        foreach ((new ReflectionClass($this))->getMethods(ReflectionMethod::IS_PUBLIC) as $m) {\n            if (!str_starts_with($m->getName(), "test")) continue;\n            $this->setUp();\n            try { $m->invoke($this); echo "PASS {$m->getName()}\\n"; }\n            catch (Throwable $e) { echo "FAIL {$m->getName()}: {$e->getMessage()}\\n"; }\n        }\n    }\n}\n\nfinal class Cart {\n}\n\nfinal class CartTest extends TestCase {\n    private Cart $cart;\n    protected function setUp(): void { $this->cart = new Cart(); }\n    public function testEmptyTotal(): void { $this->assertSame(0, $this->cart->total()); }\n    public function testTotal(): void {\n        $this->cart->add("pen", 150, 2);\n        $this->cart->add("ink", 300);\n        $this->assertSame(600, $this->cart->total());\n    }\n    public function testDiscount(): void {\n        $this->cart->add("pen", 1000);\n        $this->cart->applyDiscount(10);\n        $this->assertSame(900, $this->cart->total());\n    }\n    public function testRejectsBadQty(): void {\n        try { $this->cart->add("pen", 100, 0); }\n        catch (InvalidArgumentException) { return; }\n        throw new RuntimeException("no exception");\n    }\n}\n\n(new CartTest())->run();`),
    expected: "PASS testEmptyTotal\nPASS testTotal\nPASS testDiscount\nPASS testRejectsBadQty",
    solution: php(`abstract class TestCase {\n    protected function setUp(): void {}\n    protected function assertSame(mixed $e, mixed $a): void {\n        if ($e !== $a) throw new RuntimeException(sprintf("expected %s, got %s", var_export($e, true), var_export($a, true)));\n    }\n    public function run(): void {\n        foreach ((new ReflectionClass($this))->getMethods(ReflectionMethod::IS_PUBLIC) as $m) {\n            if (!str_starts_with($m->getName(), "test")) continue;\n            $this->setUp();\n            try { $m->invoke($this); echo "PASS {$m->getName()}\\n"; }\n            catch (Throwable $e) { echo "FAIL {$m->getName()}: {$e->getMessage()}\\n"; }\n        }\n    }\n}\n\nfinal class Cart {\n    private array $lines = [];\n    private int $discount = 0;\n    public function add(string $name, int $cents, int $qty = 1): void {\n        if ($qty < 1) throw new InvalidArgumentException("qty must be >= 1");\n        $this->lines[] = [$name, $cents, $qty];\n    }\n    public function applyDiscount(int $percent): void { $this->discount = $percent; }\n    public function total(): int {\n        $sum = array_sum(array_map(fn(array $l) => $l[1] * $l[2], $this->lines));\n        return intdiv($sum * (100 - $this->discount), 100);\n    }\n}\n\nfinal class CartTest extends TestCase {\n    private Cart $cart;\n    protected function setUp(): void { $this->cart = new Cart(); }\n    public function testEmptyTotal(): void { $this->assertSame(0, $this->cart->total()); }\n    public function testTotal(): void {\n        $this->cart->add("pen", 150, 2);\n        $this->cart->add("ink", 300);\n        $this->assertSame(600, $this->cart->total());\n    }\n    public function testDiscount(): void {\n        $this->cart->add("pen", 1000);\n        $this->cart->applyDiscount(10);\n        $this->assertSame(900, $this->cart->total());\n    }\n    public function testRejectsBadQty(): void {\n        try { $this->cart->add("pen", 100, 0); }\n        catch (InvalidArgumentException) { return; }\n        throw new RuntimeException("no exception");\n    }\n}\n\n(new CartTest())->run();`),
  },

  // ---------- ALGORITHMS ----------
  {
    id: 70, track: "Algorithms", title: "Step: hash map lookup (Two Sum)",
    notes: "Interview pattern #1: trade memory for speed. A PHP array is a hash map, so `isset($seen[$x])` is O(1). Brute force is O(n²), the map version is O(n).",
    syntax: `<?php
$seen = [];                       // value => index
foreach ($nums as $i => $n) {
    $need = $target - $n;
    if (isset($seen[$need])) return [$seen[$need], $i];
    $seen[$n] = $i;
}`,
    task: "twoSum(array $nums, int $target): array returns the two indexes whose values add up to target. Print twoSum([2,7,11,15], 9) joined by comma: 0,1",
    starter: php(`function twoSum(array $nums, int $target): array {\n    return [];\n}\n`),
    expected: "0,1",
    solution: php(`function twoSum(array $nums, int $target): array {\n    $seen = [];\n    foreach ($nums as $i => $n) {\n        if (isset($seen[$target - $n])) return [$seen[$target - $n], $i];\n        $seen[$n] = $i;\n    }\n    return [];\n}\necho implode(",", twoSum([2, 7, 11, 15], 9)), "\\n";`),
  },
  {
    id: 71, track: "Algorithms", title: "Step: anagrams & counting",
    notes: "Normalise, then compare. Two words are anagrams if their sorted letters are equal. `str_split` turns a string into an array of chars. For counting use `array_count_values`.",
    syntax: `<?php
$chars = str_split("listen");     // ["l","i","s","t","e","n"]
sort($chars);
$key = implode("", $chars);       // "eilnst"
array_count_values(["a","b","a"]); // ["a"=>2,"b"=>1]`,
    task: 'isAnagram(string $a, string $b): bool. Print "yes"/"no" for ("listen","silent") and ("a","b"). Expected: yes / no',
    starter: php(`function isAnagram(string $a, string $b): bool {\n    return false;\n}\n`),
    expected: "yes\nno",
    solution: php(`function norm(string $s): string { $c = str_split(strtolower($s)); sort($c); return implode("", $c); }\nfunction isAnagram(string $a, string $b): bool { return norm($a) === norm($b); }\necho isAnagram("listen", "silent") ? "yes" : "no", "\\n", isAnagram("a", "b") ? "yes" : "no", "\\n";`),
  },
  {
    id: 72, track: "Algorithms", title: "Step: binary search",
    notes: "On a SORTED array, check the middle and throw away half each time: O(log n). Watch the loop condition `$lo <= $hi` and the `+1 / -1`.",
    syntax: `<?php
$lo = 0; $hi = count($a) - 1;
while ($lo <= $hi) {
    $mid = intdiv($lo + $hi, 2);
    if ($a[$mid] === $x) return $mid;
    if ($a[$mid] < $x) $lo = $mid + 1; else $hi = $mid - 1;
}
return -1;`,
    task: "binarySearch(array $a, int $x): int returns the index or -1. Print binarySearch([1,3,5,7,9], 7) and binarySearch([1,3,5,7,9], 4). Expected: 3 / -1",
    starter: php(`function binarySearch(array $a, int $x): int {\n    return -1;\n}\n`),
    expected: "3\n-1",
    solution: php(`function binarySearch(array $a, int $x): int {\n    $lo = 0; $hi = count($a) - 1;\n    while ($lo <= $hi) {\n        $mid = intdiv($lo + $hi, 2);\n        if ($a[$mid] === $x) return $mid;\n        if ($a[$mid] < $x) $lo = $mid + 1; else $hi = $mid - 1;\n    }\n    return -1;\n}\n$a = [1, 3, 5, 7, 9];\necho binarySearch($a, 7), "\\n", binarySearch($a, 4), "\\n";`),
  },
  {
    id: 73, track: "Algorithms", title: "Step: recursion & memoization",
    notes: "A recursive function calls itself and needs a base case. Naive Fibonacci is exponential; caching results in a `static` array makes it linear.",
    syntax: `<?php
function fact(int $n): int {
    return $n <= 1 ? 1 : $n * fact($n - 1);
}
function fib(int $n): int {
    static $memo = [];                 // survives between calls
    if ($n < 2) return $n;
    return $memo[$n] ??= fib($n - 1) + fib($n - 2);
}`,
    task: "Write fact(int $n) and memoized fib(int $n). Print fib(30) and fact(5). Expected: 832040 / 120",
    starter: php(`function fact(int $n): int {\n}\n\nfunction fib(int $n): int {\n}\n`),
    expected: "832040\n120",
    solution: php(`function fact(int $n): int { return $n <= 1 ? 1 : $n * fact($n - 1); }\nfunction fib(int $n): int {\n    static $memo = [];\n    if ($n < 2) return $n;\n    return $memo[$n] ??= fib($n - 1) + fib($n - 2);\n}\necho fib(30), "\\n", fact(5), "\\n";`),
  },
  {
    id: 74, track: "Algorithms", title: "Step: stack (balanced brackets)",
    notes: "A stack is last-in-first-out. In PHP use an array with `$s[] = x` (push) and `array_pop($s)`. Classic use: matching brackets.",
    syntax: `<?php
$stack = [];
$stack[] = "(";            // push
$top = array_pop($stack);  // pop (null if empty)
$pairs = [")" => "(", "]" => "[", "}" => "{"];`,
    task: 'isBalanced(string $s): bool for ()[]{}. Print "yes"/"no" for "([]{})" and "(]". Expected: yes / no',
    starter: php(`function isBalanced(string $s): bool {\n    return false;\n}\n`),
    expected: "yes\nno",
    solution: php(`function isBalanced(string $s): bool {\n    $pairs = [")" => "(", "]" => "[", "}" => "{"];\n    $stack = [];\n    foreach (str_split($s) as $ch) {\n        if (in_array($ch, $pairs, true)) $stack[] = $ch;\n        elseif (isset($pairs[$ch]) && array_pop($stack) !== $pairs[$ch]) return false;\n    }\n    return $stack === [];\n}\necho isBalanced("([]{})") ? "yes" : "no", "\\n", isBalanced("(]") ? "yes" : "no", "\\n";`),
  },
  {
    id: 75, track: "Algorithms", title: "Step: merge sort (divide & conquer)",
    notes: "Split in halves, sort each recursively, merge. O(n log n). Know it for interviews even though you use `sort()` in real code.",
    syntax: `<?php
if (count($a) < 2) return $a;                // base case
$mid = intdiv(count($a), 2);
$left  = mergeSort(array_slice($a, 0, $mid));
$right = mergeSort(array_slice($a, $mid));
// merge: repeatedly take the smaller front item
return [...$merged, ...$left, ...$right];     // spread leftovers`,
    task: "mergeSort(array $a): array without using sort(). Print mergeSort([5,2,9,1,5,6]) joined by space: 1 2 5 5 6 9",
    starter: php(`function mergeSort(array $a): array {\n    return $a;\n}\n`),
    expected: "1 2 5 5 6 9",
    solution: php(`function mergeSort(array $a): array {\n    if (count($a) < 2) return $a;\n    $mid = intdiv(count($a), 2);\n    $l = mergeSort(array_slice($a, 0, $mid));\n    $r = mergeSort(array_slice($a, $mid));\n    $o = [];\n    while ($l && $r) $o[] = $l[0] <= $r[0] ? array_shift($l) : array_shift($r);\n    return [...$o, ...$l, ...$r];\n}\necho implode(" ", mergeSort([5, 2, 9, 1, 5, 6])), "\\n";`),
  },
  {
    id: 76, track: "Algorithms", kind: "summary", title: "Summary: group anagrams",
    notes: "Combines hash maps, sorting characters and grouping. Use the sorted letters as the map key.",
    task: 'groupAnagrams(array $words): array returns groups (arrays) in order of first appearance. For ["eat","tea","tan","ate","nat","bat"] print each group joined by comma on its own line: eat,tea,ate / tan,nat / bat',
    starter: php(`function groupAnagrams(array $words): array {\n    return [];\n}\n\nforeach (groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]) as $g) {\n    echo implode(",", $g), "\\n";\n}\n`),
    expected: "eat,tea,ate\ntan,nat\nbat",
    solution: php(`function groupAnagrams(array $words): array {\n    $g = [];\n    foreach ($words as $w) {\n        $c = str_split($w); sort($c);\n        $g[implode("", $c)][] = $w;\n    }\n    return array_values($g);\n}\n\nforeach (groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]) as $g) {\n    echo implode(",", $g), "\\n";\n}`),
  },

  // ---------- ASYNC ----------
  {
    id: 11, track: "Async", title: "Step: generators (lazy sequences)",
    notes: "PHP has no `async/await` keywords and, in normal web code, no threads: one request = one process. Your tools are generators (lazy sequences that can pause), Fibers (PHP 8.1, cooperative tasks), and in real apps queues and workers (Laravel Queue, Symfony Messenger) or event loops (ReactPHP, Amp, Swoole). Start with generators.",
    syntax: `<?php
function counter(int $n): Generator {
    for ($i = 1; $i <= $n; $i++) {
        yield $i;            // pause here and hand a value out
    }
}
foreach (counter(3) as $v) echo $v;   // 123, produced one at a time`,
    task: "PHP has no real threads/async-await built in. First tool: generators. Write function counter(int $n): Generator yielding 1..n. Print sum via foreach -> 6 for n=3.",
    starter: php(`function counter(int $n): Generator {\n    // yield $i;\n}\n`),
    expected: "6",
    solution: php(`function counter(int $n): Generator { for ($i = 1; $i <= $n; $i++) yield $i; }\n$s = 0; foreach (counter(3) as $v) $s += $v;\necho $s, "\\n";`),
  },
  {
    id: 12, track: "Async", title: "Step: Fibers (pause and resume)",
    notes: "A Fiber is a function that can pause itself with `Fiber::suspend()` and be continued later by whoever started it. Only one runs at a time and they take turns (cooperative). `start()` runs until the first suspend, `resume()` continues from there.",
    syntax: `<?php
$f = new Fiber(function (): void {
    echo "1\\n";
    Fiber::suspend();        // pause, give control back
    echo "3\\n";
});
$f->start();                // prints 1
echo "2\\n";
$f->resume();               // prints 3`,
    task: 'PHP 8.1 Fibers = cooperative tasks. Make 2 fibers A and B; each prints "X1", suspends, prints "X2". Start both, then resume both. Expected order: A1 B1 A2 B2 (one per line).',
    starter: php(`$make = fn(string $n) => new Fiber(function () use ($n) {\n    // echo, Fiber::suspend(), echo\n});\n`),
    expected: "A1\nB1\nA2\nB2",
    solution: php(`$make = fn(string $n) => new Fiber(function () use ($n) {\n    echo "{$n}1\\n"; Fiber::suspend(); echo "{$n}2\\n";\n});\n$a = $make("A"); $b = $make("B");\n$a->start(); $b->start(); $a->resume(); $b->resume();`),
  },
  {
    id: 13, track: "Async", title: "Step: round-robin scheduler",
    notes: "A scheduler keeps a list of fibers and gives each one a turn. `isTerminated()` tells you when a fiber has finished. This is the core of every async library: run until something would wait, then switch to another task.",
    syntax: `<?php
$q = [$fiberA, $fiberB];
foreach ($q as $f) $f->start();
while ($q) {
    foreach ($q as $k => $f) {
        if ($f->isTerminated()) { unset($q[$k]); continue; }
        $f->resume();
    }
}`,
    task: "Round-robin scheduler: array of Fibers; loop until all terminated, resuming each. Tasks 'x' (2 steps) and 'y' (3 steps) print \"x0\",\"y0\",\"x1\",\"y1\",\"y2\" in that order, one per line. Each step: echo name+index then Fiber::suspend().",
    starter: php(`function task(string $n, int $steps): Fiber {\n    return new Fiber(function () use ($n, $steps) {\n    });\n}\n`),
    expected: "x0\ny0\nx1\ny1\ny2",
    solution: php(`function task(string $n, int $steps): Fiber {\n    return new Fiber(function () use ($n, $steps) {\n        for ($i = 0; $i < $steps; $i++) { echo "$n$i\\n"; Fiber::suspend(); }\n    });\n}\n$q = [task("x", 2), task("y", 3)];\nforeach ($q as $f) $f->start();\nwhile ($q) {\n    foreach ($q as $k => $f) {\n        if ($f->isTerminated()) { unset($q[$k]); continue; }\n        $f->resume();\n    }\n}`),
  },

  {
    id: 77, track: "Async", title: "Step: values in and out of a Fiber",
    notes: "`Fiber::suspend($x)` sends a value OUT (it becomes the return value of `start()`/`resume()`). `$fiber->resume($y)` sends a value IN (it becomes the return value of `Fiber::suspend()` inside). When the function returns, read it with `getReturn()`.",
    syntax: `<?php
$f = new Fiber(function (): int {
    $in = Fiber::suspend("ping");   // out: "ping", waits for resume
    return strlen($in);
});
$out = $f->start();        // "ping"
$f->resume("hello");       // "hello" goes IN
echo $f->getReturn();      // 5`,
    task: "Create a Fiber whose function does $x = Fiber::suspend(10) and returns 10 + $x (int). Print what start() returns (10), then resume it with 5 and print getReturn() (15). Expected: 10 / 15",
    starter: php(`// $f = new Fiber(function (): int { ... });\n`),
    expected: "10\n15",
    solution: php(`$f = new Fiber(function (): int {\n    $x = Fiber::suspend(10);\n    return 10 + $x;\n});\necho $f->start(), "\\n";\n$f->resume(5);\necho $f->getReturn(), "\\n";`),
  },
  {
    id: 78, track: "Async", kind: "summary", title: "Summary: tiny scheduler class",
    notes: "Cooperative multitasking: tasks take turns by suspending. This is how event loops (ReactPHP, Amp, Revolt) work under the hood. Real waiting (network, disk) is where it pays off.",
    task: 'Write class Scheduler: spawn(string $name, int $steps): void creates a Fiber that suspends $steps times then returns "$name done". run(): void starts all fibers, then loops rounds: for each fiber, if terminated echo its getReturn() and remove it, else resume it. Spawn a(1), b(3), c(2). Expected completion order: a done / c done / b done',
    starter: php(`final class Scheduler {\n}\n\n$s = new Scheduler();\n$s->spawn("a", 1);\n$s->spawn("b", 3);\n$s->spawn("c", 2);\n$s->run();\n`),
    expected: "a done\nc done\nb done",
    solution: php(`final class Scheduler {\n    private array $q = [];\n    public function spawn(string $name, int $steps): void {\n        $this->q[] = new Fiber(function () use ($name, $steps): string {\n            for ($i = 0; $i < $steps; $i++) Fiber::suspend();\n            return "$name done";\n        });\n    }\n    public function run(): void {\n        foreach ($this->q as $f) $f->start();\n        while ($this->q) {\n            foreach ($this->q as $k => $f) {\n                if ($f->isTerminated()) { echo $f->getReturn(), "\\n"; unset($this->q[$k]); continue; }\n                $f->resume();\n            }\n        }\n    }\n}\n\n$s = new Scheduler();\n$s->spawn("a", 1);\n$s->spawn("b", 3);\n$s->spawn("c", 2);\n$s->run();`),
  },

  // ---------- SORTING ----------
  {
    id: 14, track: "Sorting", title: "sort / rsort / ksort",
    task: 'sort [5,2,9,1] ascending and print "1,2,5,9"; then arsort ["a"=>3,"b"=>1,"c"=>2] and print keys joined: a,c,b',
    starter: php(`$a = [5, 2, 9, 1];\n$m = ["a" => 3, "b" => 1, "c" => 2];\n// sort() mutates in place!\n`),
    expected: "1,2,5,9\na,c,b",
    solution: php(`$a = [5, 2, 9, 1]; $m = ["a" => 3, "b" => 1, "c" => 2];\nsort($a); echo implode(",", $a), "\\n";\narsort($m); echo implode(",", array_keys($m)), "\\n";`),
  },
  {
    id: 15, track: "Sorting", title: "usort & spaceship <=>",
    task: "Sort users by age desc, tie by name asc. Print names comma-joined: cy,ann,bob",
    starter: php(`$u = [["name" => "bob", "age" => 20], ["name" => "ann", "age" => 20], ["name" => "cy", "age" => 31]];\n// usort($u, fn($x, $y) => ...); [a, b] <=> [c, d] compares arrays elementwise\n`),
    expected: "cy,ann,bob",
    solution: php(`$u = [["name" => "bob", "age" => 20], ["name" => "ann", "age" => 20], ["name" => "cy", "age" => 31]];\nusort($u, fn($x, $y) => [$y["age"], $x["name"]] <=> [$x["age"], $y["name"]]);\necho implode(",", array_column($u, "name")), "\\n";`),
  },
  {
    id: 16, track: "Sorting", title: "Implement bubble sort",
    task: "Interview classic: write bubbleSort(array $a): array without using sort(). Print bubbleSort([4,2,7,1]) joined by space: 1 2 4 7",
    starter: php(`function bubbleSort(array $a): array {\n    return $a;\n}\n`),
    expected: "1 2 4 7",
    solution: php(`function bubbleSort(array $a): array {\n    $n = count($a);\n    for ($i = 0; $i < $n; $i++)\n        for ($j = 0; $j < $n - $i - 1; $j++)\n            if ($a[$j] > $a[$j + 1]) [$a[$j], $a[$j + 1]] = [$a[$j + 1], $a[$j]];\n    return $a;\n}\necho implode(" ", bubbleSort([4, 2, 7, 1])), "\\n";`),
  },

  // ---------- STORING ----------
  {
    id: 17, track: "Storing", title: "JSON encode/decode",
    task: 'json_encode ["a"=>1,"b"=>[2,3]] and print it; then decode it back (assoc true) and print $d["b"][1]. Expected: {"a":1,"b":[2,3]} then 3',
    starter: php(`$data = ["a" => 1, "b" => [2, 3]];\n`),
    expected: '{"a":1,"b":[2,3]}\n3',
    solution: php(`$data = ["a" => 1, "b" => [2, 3]];\n$j = json_encode($data); echo $j, "\\n";\n$d = json_decode($j, true); echo $d["b"][1], "\\n";`),
  },
  {
    id: 18, track: "Storing", title: "Files",
    task: "Write 'line1\\nline2' to sys_get_temp_dir() . '/t.txt' with file_put_contents, read lines with file($p, FILE_IGNORE_NEW_LINES), print count (2) and the second line (line2), one per line.",
    starter: php(`$p = sys_get_temp_dir() . "/t.txt";\n`),
    expected: "2\nline2",
    solution: php(`$p = sys_get_temp_dir() . "/t.txt";\nfile_put_contents($p, "line1\\nline2");\n$l = file($p, FILE_IGNORE_NEW_LINES);\necho count($l), "\\n", $l[1], "\\n";`),
  },
  {
    id: 19, track: "Storing", title: "SQLite with PDO",
    task: "In-memory sqlite (new PDO('sqlite::memory:')). Create table t(id INTEGER PRIMARY KEY, name TEXT), insert 'ann' and 'bob' with a prepared statement, select names ordered by name desc, print each: bob / ann",
    starter: php(`$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n// prepare("... VALUES (?)"), execute([...]), query(...)->fetchAll(PDO::FETCH_COLUMN)\n`),
    expected: "bob\nann",
    solution: php(`$pdo = new PDO("sqlite::memory:");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$pdo->exec("CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT)");\n$st = $pdo->prepare("INSERT INTO t(name) VALUES (?)");\nforeach (["ann", "bob"] as $n) $st->execute([$n]);\nforeach ($pdo->query("SELECT name FROM t ORDER BY name DESC")->fetchAll(PDO::FETCH_COLUMN) as $n) echo $n, "\\n";`),
  },
];

const order = ["Syntax 1: Variables & Strings", "Syntax 2: Arrays", "Syntax 3: Control Flow", "Syntax 4: Functions", "PHP 8 Refresher", "OOP", "Laravel/Symfony Prep", "Laravel Basics", "Symfony Basics", "JSON & Models", "Data Layer", "Testing", "Algorithms", "Async", "Sorting", "Storing"];
export const lessons: Lesson[] = [...raw].sort((a, b) => order.indexOf(a.track) - order.indexOf(b.track));
