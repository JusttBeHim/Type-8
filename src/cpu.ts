export class CPU {
  memory = new Uint8Array(4096);
  v = new Uint8Array(16);
  i: number = 0;
  pc: number = 0x200;

  constructor() {
    console.log("VM booted successfully");
  }

  loadGame(romData: Uint8Array) {
    for (let i = 0; i < romData.length; i++) {
      this.memory[0x200 + i] = romData[i];
    }
    console.log(`Loaded ${romData.length} bytes in memory`);
  }

  cycle() {
    // Fetch Phase
    const firstHalf = this.memory[this.pc] << 8;
    const secondHalf = this.memory[this.pc + 1];
    const opcode = firstHalf | secondHalf;

    console.log(
      `Fetched instruction: 0x${opcode.toString(16).padStart(4, "0")}`,
    );
  }
}
