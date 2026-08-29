import * as fs from "fs";
import { CPU } from "./cpu";

const cpu = new CPU();

try {
  const romBuffer = fs.readFileSync("ibm.ch8");
  cpu.loadGame(romBuffer);
  cpu.cycle();
} catch (error) {
  console.log("Error: Could not find the ibm.ch8 file.");
}
