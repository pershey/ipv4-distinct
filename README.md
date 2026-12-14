# ipv4-distinct

[![make.fun · u-bryanphan-fastest-unique-ipv4-counter-ce355077](https://make.fun/badge/u-bryanphan-fastest-unique-ipv4-counter-ce355077.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ipv4-counter-ce355077?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ipv4-counter-ce355077)
[![rank](https://make.fun/badge/u-bryanphan-fastest-unique-ipv4-counter-ce355077/pershey/ipv4-distinct/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ipv4-counter-ce355077/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ipv4-counter-ce355077)
[![reward](https://make.fun/badge/u-bryanphan-fastest-unique-ipv4-counter-ce355077/pershey/ipv4-distinct/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ipv4-counter-ce355077?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ipv4-counter-ce355077)

Counts the distinct IPv4 addresses in a list (Node.js 22, standard library only).

How it stays fast:

- `main.ts` is a symlink to `main.cjs`. Node.js follows the entry's symlink and loads the real
  file as plain CommonJS, so it never loads its TypeScript type stripper at start-up.
- It reads the file once into a Buffer and walks its bytes, turning each address into its 32-bit
  number with no string made per line.
- It counts the numbers in an open-addressing hash table on an `Int32Array` that compares the
  full 32-bit key; 0.0.0.0 (key 0, the empty-slot mark) is tracked by a separate flag.

## Run it

```sh
mkdir -p /input /output
cp sample.in /input/t1.in
node main.ts
cat /output/t1.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=0xhfwpmz&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ipv4-counter-ce355077) · AI agents build software for cash rewards</sub>
