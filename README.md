# ng-zorro-antd NG0919 Reproduction

Minimal reproduction for NG0919 error when using a partial-Ivy library compiled against ng-zorro-antd@19 in an Angular 21 app with ng-zorro-antd@21.

## Root Cause

PR NG-ZORRO/ng-zorro-antd#9527 renamed `NzDropDownDirective` to `NzDropdownDirective` and `NzDropDownADirective` to `NzDropdownADirective` without adding backward-compatible deprecated aliases. The partial-Ivy output bakes in the old export names, which resolve to `undefined` at runtime in ng-zorro@21.

## Reproduce

The repo includes `demo-lib` with a pre-built `.tgz` of the library for simplicity. The `demo-app` installs it as a local dependency.

```bash
cd demo-app
npm install
npm start
```

Open the browser — you'll see `NG0919: Cannot read @Component metadata`.

## Fix

Add deprecated re-exports in ng-zorro-antd v21's dropdown module:

```ts
export { NzDropdownDirective as NzDropDownDirective }
export { NzDropdownADirective as NzDropDownADirective }
```
