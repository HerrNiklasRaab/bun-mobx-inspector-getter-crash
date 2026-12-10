# Reproduce the Bun inspector MobX getter error

Reproduced with Bun 1.4.5 (`a7733435c`) and MobX 6.15.0 on macOS arm64. The original report used Bun 1.3.4. [Bun issue #25517](https://github.com/oven-sh/bun/issues/25517)

```sh
git clone https://github.com/HerrNiklasRaab/bun-mobx-inspector-getter-crash
cd bun-mobx-inspector-getter-crash
bun install --frozen-lockfile
bun --inspect-wait index.mjs
```

1. Open the inspector URL printed by Bun. Execution pauses at `debugger;` in `inspectRequest`.
2. Under **Scope Chain → Local Variables**, expand **req**.
3. Click **Invoke getter** beside **_updatedAt**. The expected value is a Date. The inspector displays the following error.

   ```text
   TypeError: undefined is not an object (evaluating 'this[$mobx].getObservablePropValue_')
   ```

4. Resume execution. Both `req._updatedAt` and `desc.get.call(req)` print the same date in the terminal.
