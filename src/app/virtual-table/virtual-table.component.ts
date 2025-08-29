import {
  CdkDragEnd,
  CdkDragMove,
  DragDropModule,
} from "@angular/cdk/drag-drop";
import {
  CdkVirtualScrollViewport,
  ScrollingModule,
} from "@angular/cdk/scrolling";
import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, ElementRef, ViewChild } from "@angular/core";

type ColKey = "id" | "name" | "price";

@Component({
  selector: "app-virtual-table",
  standalone: true,
  imports: [CommonModule, DragDropModule, ScrollingModule],
  templateUrl: "./virtual-table.component.html",
  styleUrls: ["./virtual-table.component.css"],
})
export class VirtualTableComponent implements AfterViewInit {
  @ViewChild("wrap", { static: true }) wrapRef!: ElementRef<HTMLElement>;
  @ViewChild("viewport", { static: true })
  viewportRef!: CdkVirtualScrollViewport;

  rows = Array.from({ length: 700_000 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: Math.round(100 + Math.random() * 10000) / 100,
  }));

  private widths: Record<ColKey, number> = { id: 120, name: 240, price: 120 };
  private dragStartWidth: Partial<Record<ColKey, number>> = {};

  ngAfterViewInit(): void {
    (Object.keys(this.widths) as ColKey[]).forEach((k) =>
      this.setVar(k, this.widths[k])
    );
  }

  trackById = (_: number, row: any) => row.id;

  onDragStart(col: ColKey): void {
    this.dragStartWidth[col] = this.widths[col];
  }

  onDragMoved(ev: CdkDragMove, col: ColKey): void {
    const start = this.dragStartWidth[col] ?? this.widths[col];
    this.setVar(col, start + ev.distance.x);
  }

  onDragEnd(ev: CdkDragEnd, col: ColKey): void {
    this.widths[col] = Math.round(ev.distance.x);
    this.setVar(col, this.widths[col]);
    ev.source.reset();
  }

  private setVar(col: ColKey, px: number): void {
    this.wrapRef.nativeElement.style.setProperty(`--col-${col}-w`, `${px}px`);
  }
}
