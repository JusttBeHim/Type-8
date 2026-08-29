# Type-8

> **A bare-metal CHIP-8 emulator built from scratch in TypeScript.**

## About
Type-8 is a custom virtual machine designed to explore low-level CPU architecture, raw memory management, and bitwise operations. It recreates the classic 1970s CHIP-8 system byte-by-byte to understand the core Fetch-Decode-Execute heartbeat of computer hardware.

## Current Progress
The foundation of the CPU is built and successfully boots:

* **Virtual Hardware:** Initialized a 4096-byte memory map and set the Program Counter (the reading bookmark) to `0x200`, matching original hardware specs.
* **ROM Loader:** Safely reads `.ch8` binary files from the disk and maps the game data directly into the CPU's memory.
* **The Fetch Phase:** The CPU reads memory slot by slot, using bitwise shifts (`<< 8`) and OR (`|`) to glue 8-bit memory pieces into 16-bit machine instructions.
