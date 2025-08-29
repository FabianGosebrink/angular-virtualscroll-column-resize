# Virtual Resize Demo (Angular + CDK)

This is a minimal Angular CLI project that shows how to keep **CDK Virtual Scroll** while allowing **draggable column resizing**.

## Run locally

```bash
npm install
npm start
# then open http://localhost:4200
```

## Header width alignment

The header is outside the virtual viewport, so when the viewport shows a vertical scrollbar, we measure its width and add the same right padding to the header (`--sbw` CSS var). That ensures header cells align exactly with body cells.

## How it works

- Header table is outside the viewport (not virtualized), wrapped in `.header-wrap`.
- Body rows are inside `<cdk-virtual-scroll-viewport>`.
- Column widths are controlled by CSS variables on a shared wrapper.
- Drag handles (`cdkDrag`) update those variables, so newly rendered virtual rows pick up the latest widths automatically.
