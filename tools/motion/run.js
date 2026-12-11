 
 
 
 
 
const cp = require('child_process'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..'), out = path.join(__dirname, 'out'), rec = path.join(out, 'cand'), sum = path.join(out, 'cand_summary.json');
const run = (file, args) => cp.execFileSync('node', [file, ...args], { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 28 }).toString();
console.log(run(path.join(root, 'build.js'), []).trim());
fs.rmSync(rec, { recursive: true, force: true });
process.stdout.write(run(path.join(__dirname, 'record.js'), [rec]));
fs.writeFileSync(path.join(out, 'cand_report.txt'), run(path.join(__dirname, 'analyze.js'), [rec, '--json', sum]));
console.log('完整报告：tools/motion/out/cand_report.txt\n');
 
const rom = () => { console.log('\n幅度尺（动作做得够不够大，和真人测量比；只打印，不算门槛）：\n'); console.log(run(path.join(__dirname, 'rom.js'), [rec]).trim()); };
if (process.argv.includes('--baseline')) {
  fs.writeFileSync(path.join(__dirname, 'baseline.json'), run(path.join(__dirname, 'gate.js'), ['--slim', sum]));
  console.log('已把这一轮存成新的基线 tools/motion/baseline.json'); rom();
} else {
  const r = cp.spawnSync('node', [path.join(__dirname, 'gate.js'), sum], { cwd: root, stdio: 'inherit' });
  rom(); process.exit(r.status == null ? 2 : r.status);
}
