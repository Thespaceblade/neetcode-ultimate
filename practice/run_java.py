#!/usr/bin/env python3
"""Compile and run Java solutions against the local Python test metadata."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent
SOLUTIONS = ROOT / "java"
sys.path.insert(0, str(ROOT))

from test_cases import TESTS


class JavaPracticeError(Exception):
    pass


def java_value(value):
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int):
        return str(value)
    if isinstance(value, str):
        return json.dumps(value)
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "new int[]{" + ", ".join(str(item) for item in value) + "}"
        if all(isinstance(item, str) for item in value):
            return "new String[]{" + ", ".join(json.dumps(item) for item in value) + "}"
    raise JavaPracticeError(f"Unsupported Java test value: {value!r}")


def java_arg_type(value):
    if isinstance(value, int):
        return "int.class"
    if isinstance(value, str):
        return "String.class"
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "int[].class"
        if all(isinstance(item, str) for item in value):
            return "String[].class"
    raise JavaPracticeError(f"Unsupported Java argument type: {value!r}")


def java_equals_expr(actual: str, expected, check: str, first_arg: str) -> str:
    if isinstance(expected, bool):
        return f"((Boolean) {actual}) == {java_value(expected)}"
    if isinstance(expected, int):
        return f"((Integer) {actual}) == {expected}"
    if isinstance(expected, str):
        return f"java.util.Objects.equals({actual}, {java_value(expected)})"
    if isinstance(expected, list) and all(isinstance(item, int) for item in expected):
        expected_expr = java_value(expected)
        if check == "prefix_exact":
            return f"((Integer) {actual}) == {len(expected)} && java.util.Arrays.equals(java.util.Arrays.copyOf({first_arg}, (Integer) {actual}), {expected_expr})"
        if check == "prefix_multiset":
            return f"((Integer) {actual}) == {len(expected)} && sortedEquals(java.util.Arrays.copyOf({first_arg}, (Integer) {actual}), {expected_expr})"
        return f"java.util.Arrays.equals((int[]) {actual}, {expected_expr})"
    raise JavaPracticeError(f"Unsupported Java expected value: {expected!r}")


def generate_main(slug: str, config: dict) -> str:
    if config["kind"] != "solution_method":
        raise JavaPracticeError(f"Java runner currently supports solution_method tests only: {slug}")

    method_names = config.get("methods") or [config["method"]]
    methods_array = "new String[]{" + ", ".join(json.dumps(name) for name in method_names) + "}"
    check = config.get("check", "equals")
    body: list[str] = [
        "import java.lang.reflect.*;",
        "import java.util.*;",
        "",
        "public class Main {",
        "  static int passed = 0;",
        "  static int total = 0;",
        "  public static void main(String[] args) throws Exception {",
        "    Solution solution = new Solution();",
        f"    String[] methodNames = {methods_array};",
    ]

    for index, case in enumerate(config["cases"], start=1):
        arg_decls = []
        arg_names = []
        for arg_index, arg in enumerate(case["args"]):
            name = f"arg{index}_{arg_index}"
            arg_decls.append(f"    {java_decl_type(arg)} {name} = {java_value(arg)};")
            arg_names.append(name)
        arg_types = ", ".join(java_arg_type(arg) for arg in case["args"])
        invoke_args = ", ".join(arg_names)
        first_arg = arg_names[0] if arg_names else "null"
        equals_expr = java_equals_expr("actual", case["expected"], check, first_arg)
        body.extend([
            f"    total++;",
            "    try {",
            *arg_decls,
            f"      Method method = findMethod(Solution.class, methodNames, new Class<?>[]{{{arg_types}}});",
            f"      Object actual = method.invoke(solution, new Object[]{{{invoke_args}}});",
            f"      if ({equals_expr}) {{",
            f"        passed++; System.out.println(\"PASS {slug} case {index}\");",
            "      } else {",
            f"        System.out.println(\"FAIL {slug} case {index}\");",
            f"        System.out.println(\"  expected: {case['expected']!r}\");",
            "        System.out.println(\"  actual:   \" + stringify(actual));",
            "      }",
            "    } catch (Throwable error) {",
            f"      System.out.println(\"ERROR {slug} case {index}: \" + rootMessage(error));",
            "    }",
        ])

    body.extend([
        "    System.out.println();",
        "    System.out.println(passed + \"/\" + total + \" cases passed\");",
        "    if (passed != total) System.exit(1);",
        "  }",
        "  static Method findMethod(Class<?> cls, String[] names, Class<?>[] types) throws Exception {",
        "    for (String name : names) {",
        "      try { return cls.getDeclaredMethod(name, types); } catch (NoSuchMethodException ignored) {}",
        "    }",
        "    throw new NoSuchMethodException(\"Expected one of \" + Arrays.toString(names));",
        "  }",
        "  static boolean sortedEquals(int[] a, int[] b) {",
        "    Arrays.sort(a); Arrays.sort(b); return Arrays.equals(a, b);",
        "  }",
        "  static String stringify(Object value) {",
        "    if (value instanceof int[]) return Arrays.toString((int[]) value);",
        "    return String.valueOf(value);",
        "  }",
        "  static String rootMessage(Throwable error) {",
        "    Throwable root = error instanceof InvocationTargetException ? ((InvocationTargetException) error).getTargetException() : error;",
        "    return root.getClass().getSimpleName() + \": \" + String.valueOf(root.getMessage());",
        "  }",
        "}",
    ])
    return "\n".join(body) + "\n"


def java_decl_type(value) -> str:
    if isinstance(value, int):
        return "int"
    if isinstance(value, str):
        return "String"
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "int[]"
        if all(isinstance(item, str) for item in value):
            return "String[]"
    raise JavaPracticeError(f"Unsupported Java declaration type: {value!r}")


def run_problem(slug: str) -> int:
    if shutil.which("javac") is None or shutil.which("java") is None:
        raise JavaPracticeError("Java is not installed or javac/java are not on PATH")
    if slug not in TESTS:
        available = ", ".join(sorted(TESTS))
        raise JavaPracticeError(f"No local tests for {slug}. Available tests: {available}")

    solution_path = SOLUTIONS / f"{slug}.java"
    if not solution_path.exists():
        raise JavaPracticeError(f"No Java solution file found: {solution_path}")

    config = TESTS[slug]
    with tempfile.TemporaryDirectory(prefix=f"dsa-{slug}-") as tmp:
        tmp_path = Path(tmp)
        solution_code = solution_path.read_text(encoding="utf8")
        (tmp_path / "Solution.java").write_text("import java.util.*;\nimport java.io.*;\n\n" + solution_code, encoding="utf8")
        (tmp_path / "Main.java").write_text(generate_main(slug, config), encoding="utf8")
        compile_result = subprocess.run(["javac", "Solution.java", "Main.java"], cwd=tmp_path, text=True, capture_output=True, timeout=15)
        if compile_result.returncode:
            print(compile_result.stderr or compile_result.stdout)
            return compile_result.returncode
        run_result = subprocess.run(["java", "Main"], cwd=tmp_path, text=True, capture_output=True, timeout=15)
        print(run_result.stdout, end="")
        if run_result.stderr:
            print(run_result.stderr, end="")
        return run_result.returncode


def main(argv: list[str]) -> int:
    if len(argv) not in (2, 3):
        print("Usage: python3 practice/run_java.py <problem-slug> [run|submit]")
        return 2
    try:
        return run_problem(argv[1])
    except Exception as exc:
        print(f"ERROR {argv[1]}: {exc}")
        return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
