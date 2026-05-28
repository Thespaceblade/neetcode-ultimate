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


JAVA_HELPERS = """
class ListNode {
  int val;
  ListNode next;
  ListNode() {}
  ListNode(int val) { this.val = val; }
  ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

class TreeNode {
  int val;
  TreeNode left;
  TreeNode right;
  TreeNode() {}
  TreeNode(int val) { this.val = val; }
  TreeNode(int val, TreeNode left, TreeNode right) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class Interval {
  public int start, end;
  public Interval(int start, int end) {
    this.start = start;
    this.end = end;
  }
}
"""


def java_char_board_literal(board) -> str:
    """Render a list[list[str]] of single-char strings as a Java char[][] literal."""
    rows = []
    for row in board:
        cells = []
        for cell in row:
            if not isinstance(cell, str) or len(cell) != 1:
                raise JavaPracticeError(f"char[][] cells must be single-character strings: {cell!r}")
            if cell == "'":
                cells.append("'\\''")
            elif cell == "\\":
                cells.append("'\\\\'")
            else:
                cells.append("'" + cell + "'")
        rows.append("{" + ", ".join(cells) + "}")
    return "new char[][]{" + ", ".join(rows) + "}"


def java_char_array_literal(values) -> str:
    return "new char[]{" + ", ".join(java_char_literal(value) for value in values) + "}"


def java_char_literal(value) -> str:
    if not isinstance(value, str) or len(value) != 1:
        raise JavaPracticeError(f"char values must be single-character strings: {value!r}")
    if value == "'":
        return "'\\''"
    if value == "\\":
        return "'\\\\'"
    return "'" + value + "'"


def java_int_matrix_literal(matrix) -> str:
    rows = ["{" + ", ".join(str(item) for item in row) + "}" for row in matrix]
    return "new int[][]{" + ", ".join(rows) + "}"


def java_string_matrix_literal(matrix) -> str:
    rows = ["{" + ", ".join(json.dumps(item) for item in row) + "}" for row in matrix]
    return "new String[][]{" + ", ".join(rows) + "}"


def java_integer_array_literal(values) -> str:
    cells = ["null" if value is None else str(value) for value in values]
    return "new Integer[]{" + ", ".join(cells) + "}"


def java_value(value, type_override: str | None = None):
    if type_override == "char[][]":
        return java_char_board_literal(value)
    if type_override == "char[]":
        return java_char_array_literal(value)
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, float):
        return repr(value)
    if isinstance(value, int):
        return str(value)
    if isinstance(value, str):
        return json.dumps(value)
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "new int[]{" + ", ".join(str(item) for item in value) + "}"
        if all(isinstance(item, str) for item in value):
            return "new String[]{" + ", ".join(json.dumps(item) for item in value) + "}"
        if all(isinstance(item, list) and all(isinstance(cell, int) for cell in item) for item in value):
            return java_int_matrix_literal(value)
        if all(isinstance(item, list) and all(isinstance(cell, str) for cell in item) for item in value):
            return java_string_matrix_literal(value)
    raise JavaPracticeError(f"Unsupported Java test value: {value!r}")


def java_arg_type(value, type_override: str | None = None):
    if type_override == "char[][]":
        return "char[][].class"
    if type_override == "char[]":
        return "char[].class"
    if isinstance(value, int):
        return "int.class"
    if isinstance(value, float):
        return "double.class"
    if isinstance(value, str):
        return "String.class"
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "int[].class"
        if all(isinstance(item, str) for item in value):
            return "String[].class"
        if all(isinstance(item, list) and all(isinstance(cell, int) for cell in item) for item in value):
            return "int[][].class"
        if all(isinstance(item, list) and all(isinstance(cell, str) for cell in item) for item in value):
            return "String[][].class"
    raise JavaPracticeError(f"Unsupported Java argument type: {value!r}")


def java_decl_type(value, type_override: str | None = None) -> str:
    if type_override == "char[][]":
        return "char[][]"
    if type_override == "char[]":
        return "char[]"
    if isinstance(value, int):
        return "int"
    if isinstance(value, float):
        return "double"
    if isinstance(value, str):
        return "String"
    if isinstance(value, list):
        if all(isinstance(item, int) for item in value):
            return "int[]"
        if all(isinstance(item, str) for item in value):
            return "String[]"
        if all(isinstance(item, list) and all(isinstance(cell, int) for cell in item) for item in value):
            return "int[][]"
        if all(isinstance(item, list) and all(isinstance(cell, str) for cell in item) for item in value):
            return "String[][]"
    raise JavaPracticeError(f"Unsupported Java declaration type: {value!r}")


def java_equals_expr(actual: str, expected, check: str, first_arg: str) -> str:
    if isinstance(expected, bool):
        return f"((Boolean) {actual}) == {java_value(expected)}"
    if isinstance(expected, int):
        return f"((Integer) {actual}) == {expected}"
    if isinstance(expected, float):
        return f"Math.abs(((Double) {actual}) - {repr(expected)}) <= 1e-5"
    if isinstance(expected, str):
        return f"java.util.Objects.equals({actual}, {java_value(expected)})"
    if isinstance(expected, list) and all(isinstance(item, int) for item in expected):
        expected_expr = java_value(expected)
        if check == "prefix_exact":
            return f"((Integer) {actual}) == {len(expected)} && java.util.Arrays.equals(java.util.Arrays.copyOf({first_arg}, (Integer) {actual}), {expected_expr})"
        if check == "prefix_multiset":
            return f"((Integer) {actual}) == {len(expected)} && sortedEquals(java.util.Arrays.copyOf({first_arg}, (Integer) {actual}), {expected_expr})"
        if check == "unordered":
            return f"sortedEquals((int[]) {actual}, {expected_expr})"
        return f"java.util.Arrays.equals((int[]) {actual}, {expected_expr})"
    if (
        check == "unordered_lists"
        and isinstance(expected, list)
        and all(isinstance(group, list) and all(isinstance(s, str) for s in group) for group in expected)
    ):
        rows = []
        for group in expected:
            rows.append("new String[]{" + ", ".join(json.dumps(s) for s in group) + "}")
        expected_expr = "new String[][]{" + ", ".join(rows) + "}"
        return f"unorderedListsEquals({actual}, {expected_expr})"
    raise JavaPracticeError(f"Unsupported Java expected value: {expected!r}")


def transform_kind(transform):
    if transform is None:
        return None
    if isinstance(transform, str):
        return transform
    return transform.get("type")


def java_arg_decl(name: str, arg, transform, type_override: str | None, arg_names: list[str]) -> tuple[str, str, str]:
    kind = transform_kind(transform)
    if kind == "binary_tree":
        return f"    TreeNode {name} = buildTree({java_integer_array_literal(arg)});", name, "TreeNode.class"
    if kind == "tree_node_by_val":
        tree_arg = transform["tree_arg"]
        return f"    TreeNode {name} = findTreeNodeByVal({arg_names[tree_arg]}, {java_value(arg)});", name, "TreeNode.class"
    if kind == "linked_list":
        return f"    ListNode {name} = buildList({java_value(arg)});", name, "ListNode.class"
    if kind == "linked_list_array":
        return f"    ListNode[] {name} = buildListArray({java_value(arg)});", name, "ListNode[].class"
    if kind == "linked_list_cycle":
        return f"    ListNode {name} = buildCycle({java_value(arg['values'])}, {arg['pos']});", name, "ListNode.class"
    if kind == "intervals":
        return f"    List<Interval> {name} = buildIntervals({java_value(arg)});", name, "List.class"
    return (
        f"    {java_decl_type(arg, type_override)} {name} = {java_value(arg, type_override)};",
        name,
        java_arg_type(arg, type_override),
    )


def generate_main(slug: str, config: dict) -> str:
    method_names = config.get("methods") or [config["method"]]
    methods_array = "new String[]{" + ", ".join(json.dumps(name) for name in method_names) + "}"
    check = config.get("check", "equals")
    arg_type_overrides = config.get("java_arg_types") or []
    input_transforms = config.get("input_transforms") or []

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
        arg_types_list = []
        for arg_index, arg in enumerate(case["args"]):
            override = arg_type_overrides[arg_index] if arg_index < len(arg_type_overrides) else None
            transform = input_transforms[arg_index] if arg_index < len(input_transforms) else None
            name = f"arg{index}_{arg_index}"
            decl, arg_name, arg_type = java_arg_decl(name, arg, transform, override, arg_names)
            arg_decls.append(decl)
            arg_names.append(arg_name)
            arg_types_list.append(arg_type)
        arg_types = ", ".join(arg_types_list)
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
        "  static ListNode buildList(int[] values) {",
        "    ListNode dummy = new ListNode(0);",
        "    ListNode current = dummy;",
        "    for (int value : values) { current.next = new ListNode(value); current = current.next; }",
        "    return dummy.next;",
        "  }",
        "  static ListNode[] buildListArray(int[][] values) {",
        "    ListNode[] out = new ListNode[values.length];",
        "    for (int i = 0; i < values.length; i++) out[i] = buildList(values[i]);",
        "    return out;",
        "  }",
        "  static ListNode buildCycle(int[] values, int pos) {",
        "    if (values.length == 0) return null;",
        "    ListNode[] nodes = new ListNode[values.length];",
        "    for (int i = 0; i < values.length; i++) nodes[i] = new ListNode(values[i]);",
        "    for (int i = 0; i + 1 < values.length; i++) nodes[i].next = nodes[i + 1];",
        "    if (pos >= 0) nodes[values.length - 1].next = nodes[pos];",
        "    return nodes[0];",
        "  }",
        "  static TreeNode buildTree(Integer[] values) {",
        "    if (values.length == 0 || values[0] == null) return null;",
        "    TreeNode root = new TreeNode(values[0]);",
        "    Queue<TreeNode> queue = new ArrayDeque<>();",
        "    queue.add(root);",
        "    int i = 1;",
        "    while (!queue.isEmpty() && i < values.length) {",
        "      TreeNode node = queue.remove();",
        "      if (i < values.length && values[i] != null) { node.left = new TreeNode(values[i]); queue.add(node.left); }",
        "      i++;",
        "      if (i < values.length && values[i] != null) { node.right = new TreeNode(values[i]); queue.add(node.right); }",
        "      i++;",
        "    }",
        "    return root;",
        "  }",
        "  static TreeNode findTreeNodeByVal(TreeNode root, int value) {",
        "    if (root == null) return null;",
        "    Queue<TreeNode> queue = new ArrayDeque<>();",
        "    queue.add(root);",
        "    while (!queue.isEmpty()) {",
        "      TreeNode node = queue.remove();",
        "      if (node.val == value) return node;",
        "      if (node.left != null) queue.add(node.left);",
        "      if (node.right != null) queue.add(node.right);",
        "    }",
        "    return null;",
        "  }",
        "  static List<Interval> buildIntervals(int[][] values) {",
        "    List<Interval> out = new ArrayList<>();",
        "    for (int[] interval : values) out.add(new Interval(interval[0], interval[1]));",
        "    return out;",
        "  }",
        "  @SuppressWarnings(\"unchecked\")",
        "  static boolean unorderedListsEquals(Object actualObj, String[][] expected) {",
        "    if (!(actualObj instanceof List)) return false;",
        "    List<List<String>> actual = (List<List<String>>) actualObj;",
        "    Comparator<List<String>> lexi = (a, b) -> {",
        "      int n = Math.min(a.size(), b.size());",
        "      for (int i = 0; i < n; i++) {",
        "        int cmp = a.get(i).compareTo(b.get(i));",
        "        if (cmp != 0) return cmp;",
        "      }",
        "      return Integer.compare(a.size(), b.size());",
        "    };",
        "    List<List<String>> actualNorm = new ArrayList<>();",
        "    for (List<String> group : actual) {",
        "      List<String> g = new ArrayList<>(group);",
        "      Collections.sort(g);",
        "      actualNorm.add(g);",
        "    }",
        "    actualNorm.sort(lexi);",
        "    List<List<String>> expectedNorm = new ArrayList<>();",
        "    for (String[] group : expected) {",
        "      List<String> g = new ArrayList<>(Arrays.asList(group));",
        "      Collections.sort(g);",
        "      expectedNorm.add(g);",
        "    }",
        "    expectedNorm.sort(lexi);",
        "    return actualNorm.equals(expectedNorm);",
        "  }",
        "  static String stringify(Object value) {",
        "    if (value instanceof int[]) return Arrays.toString((int[]) value);",
        "    if (value instanceof char[][]) return Arrays.deepToString((char[][]) value);",
        "    return String.valueOf(value);",
        "  }",
        "  static String rootMessage(Throwable error) {",
        "    Throwable root = error instanceof InvocationTargetException ? ((InvocationTargetException) error).getTargetException() : error;",
        "    return root.getClass().getSimpleName() + \": \" + String.valueOf(root.getMessage());",
        "  }",
        "}",
    ])
    return "\n".join(body) + "\n"


def generate_encode_decode_main(slug: str, config: dict) -> str:
    body: list[str] = [
        "import java.lang.reflect.*;",
        "import java.util.*;",
        "",
        "public class Main {",
        "  static int passed = 0;",
        "  static int total = 0;",
        "  public static void main(String[] args) throws Exception {",
        "    Solution solution = new Solution();",
    ]

    for index, case in enumerate(config["cases"], start=1):
        strs = case["args"][0]
        if not isinstance(strs, list) or not all(isinstance(s, str) for s in strs):
            raise JavaPracticeError(f"encode_decode case args[0] must be list[str]: {strs!r}")
        adds = "\n".join(f"      input{index}.add({json.dumps(s)});" for s in strs)
        body.extend([
            "    total++;",
            "    try {",
            f"      List<String> input{index} = new ArrayList<>();",
        ])
        if adds:
            body.append(adds)
        body.extend([
            f"      List<String> original{index} = new ArrayList<>(input{index});",
            f"      String encoded{index} = solution.encode(input{index});",
            f"      List<String> decoded{index} = solution.decode(encoded{index});",
            f"      if (decoded{index}.equals(original{index})) {{",
            f"        passed++; System.out.println(\"PASS {slug} case {index}\");",
            "      } else {",
            f"        System.out.println(\"FAIL {slug} case {index}\");",
            f"        System.out.println(\"  args:    \" + original{index});",
            f"        System.out.println(\"  encoded: \" + encoded{index});",
            f"        System.out.println(\"  decoded: \" + decoded{index});",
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
        "  static String rootMessage(Throwable error) {",
        "    Throwable root = error instanceof InvocationTargetException ? ((InvocationTargetException) error).getTargetException() : error;",
        "    return root.getClass().getSimpleName() + \": \" + String.valueOf(root.getMessage());",
        "  }",
        "}",
    ])
    return "\n".join(body) + "\n"


def build_main_source(slug: str, config: dict) -> str:
    kind = config["kind"]
    if kind == "solution_method":
        return generate_main(slug, config)
    if kind == "encode_decode":
        return generate_encode_decode_main(slug, config)
    raise JavaPracticeError(f"Java runner does not support kind={kind!r} for {slug}")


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
        (tmp_path / "Solution.java").write_text(
            "import java.util.*;\nimport java.io.*;\n\n" + solution_code + "\n" + JAVA_HELPERS,
            encoding="utf8",
        )
        (tmp_path / "Main.java").write_text(build_main_source(slug, config), encoding="utf8")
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
