"""Data structure helpers for the local practice runner.

Provides default node classes plus converters between LeetCode-style array
serializations and the corresponding linked list / tree / graph structures.

The converters duck-type on ``val``/``next``/``left``/``right``/``neighbors``
attributes, so they work transparently whether the user pasted their own
``ListNode`` / ``TreeNode`` / ``Node`` into the solution file or not.
"""

from __future__ import annotations

from collections import deque


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class GraphNode:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


class RandomNode:
    def __init__(self, x=0, next=None, random=None):
        self.val = int(x)
        self.next = next
        self.random = random


class Interval:
    def __init__(self, start=0, end=0):
        self.start = start
        self.end = end


def list_to_linked(values, node_class=ListNode):
    if not values:
        return None
    head = node_class(values[0])
    current = head
    for value in values[1:]:
        current.next = node_class(value)
        current = current.next
    return head


def linked_to_list(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out


def lists_to_linked_array(arrays, node_class=ListNode):
    return [list_to_linked(arr, node_class) for arr in arrays]


def list_to_linked_cycle(values, pos, node_class=ListNode):
    if not values:
        return None
    nodes = [node_class(value) for value in values]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if pos is not None and pos >= 0:
        nodes[-1].next = nodes[pos]
    return nodes[0]


def list_to_tree(values, node_class=TreeNode):
    if not values or values[0] is None:
        return None
    root = node_class(values[0])
    queue = deque([root])
    i = 1
    n = len(values)
    while queue and i < n:
        node = queue.popleft()
        if i < n and values[i] is not None:
            node.left = node_class(values[i])
            queue.append(node.left)
        i += 1
        if i < n and values[i] is not None:
            node.right = node_class(values[i])
            queue.append(node.right)
        i += 1
    return root


def tree_to_list(root):
    if root is None:
        return []
    out = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            queue.append(node.left)
            queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


def find_tree_node_by_val(root, val):
    if root is None:
        return None
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            continue
        if node.val == val:
            return node
        if node.left is not None:
            queue.append(node.left)
        if node.right is not None:
            queue.append(node.right)
    return None


def adj_to_graph(adj, node_class=GraphNode):
    if not adj:
        return None
    nodes = [node_class(i + 1) for i in range(len(adj))]
    for i, neighbors in enumerate(adj):
        nodes[i].neighbors = [nodes[j - 1] for j in neighbors]
    return nodes[0]


def graph_to_adj(node):
    if node is None:
        return []
    visited = {}
    queue = deque([node])
    while queue:
        current = queue.popleft()
        if current.val in visited:
            continue
        visited[current.val] = current
        for neighbor in current.neighbors:
            if neighbor.val not in visited:
                queue.append(neighbor)
    if not visited:
        return []
    max_val = max(visited.keys())
    out = []
    for i in range(1, max_val + 1):
        if i in visited:
            out.append([neighbor.val for neighbor in visited[i].neighbors])
        else:
            out.append([])
    return out


def list_to_random(values, node_class=RandomNode):
    if not values:
        return None
    nodes = [node_class(item[0]) for item in values]
    for i, item in enumerate(values):
        if i + 1 < len(nodes):
            nodes[i].next = nodes[i + 1]
        random_index = item[1]
        nodes[i].random = None if random_index is None else nodes[random_index]
    return nodes[0]


def random_to_list(head):
    if head is None:
        return []
    nodes = []
    index_by_id = {}
    current = head
    while current is not None:
        index_by_id[id(current)] = len(nodes)
        nodes.append(current)
        current = current.next
    out = []
    for node in nodes:
        random_index = None if node.random is None else index_by_id.get(id(node.random))
        out.append([node.val, random_index])
    return out


def lists_to_intervals(values, interval_class=Interval):
    return [interval_class(start, end) for start, end in values]
