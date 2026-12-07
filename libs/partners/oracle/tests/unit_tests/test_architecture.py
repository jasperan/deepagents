"""Architecture checks that keep repository conventions mechanical instead of prose."""

from __future__ import annotations

import ast
import importlib
import inspect
import pkgutil
import textwrap
import tomllib
from pathlib import Path
from typing import TYPE_CHECKING

from deepagents.backends.protocol import BackendProtocol

import deepagents_oracle
from deepagents_oracle.backend import OracleStoreBackend

if TYPE_CHECKING:
    from collections.abc import Callable
    from types import ModuleType

PROJECT_ROOT = Path(deepagents_oracle.__file__).resolve().parent.parent

# Optional parameters that were positional before the keyword-only convention applied.
# New optional parameters must be keyword-only (`*, name: type = default`), so this set may only shrink.
LEGACY_POSITIONAL_DEFAULTS = frozenset(
    {
        "deepagents_oracle.agent.create_oracle_deep_agent.model",
        "deepagents_oracle.agent.create_oracle_deep_agent.tools",
        "deepagents_oracle.backend.OracleStoreBackend.__init__.namespace",
        "deepagents_oracle.vector.OracleVectorBackend.__init__.namespace",
        "deepagents_oracle.vector.OracleVectorBackend.semantic_grep.path",
    }
)

_POSITIONAL_KINDS = (inspect.Parameter.POSITIONAL_ONLY, inspect.Parameter.POSITIONAL_OR_KEYWORD)


def _defaulted_positionals(function: Callable[..., object]) -> set[str]:
    """Names of parameters that take a default but can still be passed positionally."""
    parameters = inspect.signature(function).parameters.values()
    return {p.name for p in parameters if p.default is not inspect.Parameter.empty and p.kind in _POSITIONAL_KINDS}


def _is_public(name: str) -> bool:
    return not name.startswith("_") or name == "__init__"


def _public_members(module: ModuleType) -> list[tuple[str, Callable[..., object]]]:
    """Public functions and public-class methods defined in *module*, as ``(qualified name, function)``."""
    members: list[tuple[str, Callable[..., object]]] = []
    for name, obj in vars(module).items():
        if name.startswith("_") or getattr(obj, "__module__", None) != module.__name__:
            continue
        if inspect.isfunction(obj):
            members.append((name, obj))
        elif inspect.isclass(obj):
            members.extend((f"{name}.{attr}", fn) for attr, fn in vars(obj).items() if inspect.isfunction(fn) and _is_public(attr))
    return members


def _protocol_exempt(module: ModuleType, qualified: str) -> set[str]:
    """Parameters that `BackendProtocol` itself declares positionally, for methods overriding it."""
    class_name, _, method = qualified.rpartition(".")
    cls = getattr(module, class_name, None)
    if cls is None or not (inspect.isclass(cls) and issubclass(cls, BackendProtocol)) or not hasattr(BackendProtocol, method):
        return set()
    return _defaulted_positionals(getattr(BackendProtocol, method))


def _positional_defaults_in_public_api() -> set[str]:
    found: set[str] = set()
    for info in pkgutil.iter_modules(deepagents_oracle.__path__):
        if info.name.startswith("_"):
            continue
        module = importlib.import_module(f"{deepagents_oracle.__name__}.{info.name}")
        for qualified, function in _public_members(module):
            names = _defaulted_positionals(function) - _protocol_exempt(module, qualified)
            found.update(f"{module.__name__}.{qualified}.{name}" for name in names)
    return found


def _raises_not_implemented(node: ast.AST) -> bool:
    if not isinstance(node, ast.Raise) or node.exc is None:
        return False
    target = node.exc.func if isinstance(node.exc, ast.Call) else node.exc
    return isinstance(target, ast.Name) and target.id == "NotImplementedError"


def _protocol_stub_methods() -> set[str]:
    """Names of `BackendProtocol` methods that have no default implementation (they raise ``NotImplementedError``)."""
    tree = ast.parse(textwrap.dedent(inspect.getsource(BackendProtocol)))
    protocol = tree.body[0]
    assert isinstance(protocol, ast.ClassDef)
    return {node.name for node in protocol.body if isinstance(node, ast.FunctionDef) and any(_raises_not_implemented(n) for n in ast.walk(node))}


def test_store_backend_overrides_every_protocol_stub():
    stubs = _protocol_stub_methods()
    assert {"read", "write", "edit", "ls", "glob", "grep", "upload_files", "download_files"} <= stubs

    inherited = sorted(name for name in stubs if name not in vars(OracleStoreBackend))
    assert not inherited, f"OracleStoreBackend must implement every BackendProtocol method itself; inherits stubs for {inherited}"


def test_optional_parameters_are_keyword_only():
    found = _positional_defaults_in_public_api()

    new = sorted(found - LEGACY_POSITIONAL_DEFAULTS)
    assert not new, f"New optional parameters must be keyword-only (`*, name: type = default`): {new}"
    stale = sorted(LEGACY_POSITIONAL_DEFAULTS - found)
    assert not stale, f"Already keyword-only or removed; drop from LEGACY_POSITIONAL_DEFAULTS: {stale}"


def test_per_file_ignores_are_categorical():
    config = tomllib.loads((PROJECT_ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    patterns = config["tool"]["ruff"]["lint"]["per-file-ignores"]

    single_files = sorted(pattern for pattern in patterns if not any(char in pattern for char in "*?["))
    assert not single_files, f"per-file-ignores is for categories of files (e.g. 'tests/**'); use an inline `# noqa: RULE` for {single_files}"
