//集約のルート本体

import { ExpenseItem, ExpenseCategory } from "./ExpenseItem";
import { ExpenseItemId, ExpenseReportId, EmployeeId } from "./ids";
import { Money } from "./Money";
import { DomainEvent, ExpenseReportSubmitted } from "./events";

type ExpenseReportStatus = "DRAFT" | "SUBMITTED" | "APPROVED" | "REJECTED";

export class ExpenseReport {
  private domainEvents: DomainEvent[] = [];

  private constructor(
    public readonly id: ExpenseReportId,
    public readonly employeeId: EmployeeId,
    private status: ExpenseReportStatus,
    private items: ExpenseItem[],
    private submittedAt: Date | null,
  ) {}

  static create(params: {
    id: ExpenseReportId;
    employeeId: EmployeeId;
  }): ExpenseReport {
    return new ExpenseReport(
      params.id,
      params.employeeId,
      "DRAFT",
      [],
      null,
    );
  }

  static rehydrate(params: {
    id: ExpenseReportId;
    employeeId: EmployeeId;
    status: ExpenseReportStatus;
    items: ExpenseItem[];
    submittedAt: Date | null;
  }): ExpenseReport {
    return new ExpenseReport(
      params.id,
      params.employeeId,
      params.status,
      params.items,
      params.submittedAt,
    );
  }

  addItem(params: {
    id: ExpenseItemId;
    category: ExpenseCategory;
    description: string;
    amount: Money;
    occurredAt: Date;
  }): void {
    this.assertDraft();

    const item = ExpenseItem.create({
      id: params.id,
      category: params.category,
      description: params.description,
      amount: params.amount,
      occurredAt: params.occurredAt,
    });

    this.items.push(item);
  }

  removeItem(itemId: ExpenseItemId): void {
    this.assertDraft();

    const beforeCount = this.items.length;

    this.items = this.items.filter((item) => item.id.value !== itemId.value);

    if (this.items.length === beforeCount) {
      throw new Error("指定された明細が存在しません");
    }
  }

  submit(now: Date): void {
    this.assertDraft();

    if (this.items.length === 0) {
      throw new Error("明細がない経費申請は申請できません");
    }

    const total = this.totalAmount();
    const limit = Money.jpy(100_000);

    if (total.isGreaterThan(limit)) {
      throw new Error("100,000円を超える経費申請は通常フローでは申請できません");
    }

    this.status = "SUBMITTED";
    this.submittedAt = now;

    this.domainEvents.push(
      new ExpenseReportSubmitted(
        this.id,
        this.employeeId,
        total,
        now,
      ),
    );
  }

  totalAmount(): Money {
    return this.items.reduce(
      (total, item) => total.add(item.amount),
      Money.jpy(0),
    );
  }

  isOwnedBy(employeeId: EmployeeId): boolean {
    return this.employeeId.value === employeeId.value;
  }

  getStatus(): ExpenseReportStatus {
    return this.status;
  }

  getItems(): readonly ExpenseItem[] {
    return [...this.items];
  }

  getSubmittedAt(): Date | null {
    return this.submittedAt;
  }

  pullDomainEvents(): DomainEvent[] {
    const events = [...this.domainEvents];
    this.domainEvents = [];
    return events;
  }

  private assertDraft(): void {
    if (this.status !== "DRAFT") {
      throw new Error("下書き状態の経費申請だけ変更できます");
    }
  }
}