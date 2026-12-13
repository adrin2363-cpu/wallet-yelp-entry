# Your Wallet's One-Line Yelp Review of Your Spending bounty entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
#!/usr/bin/env python3
from pathlib import Path
import os

LINE = "★☆☆☆☆ Emptied me at 2 a.m. for a 'limited-time' sword skin, then asked why I'm always broke; I contain one expired coupon and trust issues."


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LINE, encoding="utf-8")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == LINE:
                return
        except OSError:
            pass
        raise OSError(f"Failed to write {file_path}") from write_error


repository_output_dir = Path(__file__).resolve().parent / "output"
repository_output_dir.mkdir(parents=True, exist_ok=True)
grader_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
write_or_verify(repository_output_dir / "entry.txt")
write_or_verify(grader_dir / "entry.txt")
print(len(LINE))
