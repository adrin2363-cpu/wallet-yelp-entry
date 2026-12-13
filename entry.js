// Your Wallet's One-Line Yelp Review of Your Spending bounty entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const line = "★☆☆☆☆ Emptied me at 2 a.m. for a 'limited-time' sword skin, then asked why I'm always broke; I contain one expired coupon and trust issues.";

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, line, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') === line) return;
    } catch (_) {
      // The write failure path is reported below.
    }
    throw new Error(`Failed to write ${filePath}`, { cause: writeError });
  }
}

const repositoryOutputDir = path.join(__dirname, 'output');
fs.mkdirSync(repositoryOutputDir, { recursive: true });
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeOrVerify(path.join(repositoryOutputDir, 'entry.txt'));
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log(Array.from(line).length);
