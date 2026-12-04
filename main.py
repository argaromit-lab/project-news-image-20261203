"""Emit the reviewed, committed news image without external dependencies."""

import os
from pathlib import Path
import struct


def main():
    source = Path(__file__).resolve().with_name("entry.png")
    destination = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    destination.mkdir(mode=0o755, parents=True, exist_ok=True)
    image = source.read_bytes()
    if not image.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError("The reviewed artifact is not a PNG")
    width, height = struct.unpack(">II", image[16:24])
    if (width, height) != (1024, 1024) or len(image) > 1048576:
        raise ValueError("The reviewed artifact exceeds the competition image limits")
    target = destination / "entry.png"
    target.write_bytes(image)
    target.chmod(0o644)


if __name__ == "__main__":
    main()
