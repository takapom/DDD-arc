import { ExpenseReport } from "../src/domain/expense-report/ExpenseReport";
import {
  EmployeeId,
  ExpenseItemId,
  ExpenseReportId,
} from "../src/domain/expense-report/ids";
import { Money } from "../src/domain/expense-report/Money";

describe("ExpenseReport", () => {
  test("明細がない経費申請は申請できない", () => {
    const report = ExpenseReport.create({
      id: ExpenseReportId.of("report-1"),
      employeeId: EmployeeId.of("emp-1"),
    });

    expect(() => report.submit(new Date())).toThrow(
      "明細がない経費申請は申請できません",
    );
  });

  test("明細を追加して申請できる", () => {
    const report = ExpenseReport.create({
      id: ExpenseReportId.of("report-1"),
      employeeId: EmployeeId.of("emp-1"),
    });

    report.addItem({
      id: ExpenseItemId.of("item-1"),
      category: "TRANSPORT",
      description: "電車代",
      amount: Money.jpy(1200),
      occurredAt: new Date("2026-05-01"),
    });

    report.submit(new Date("2026-05-02"));

    expect(report.getStatus()).toBe("SUBMITTED");
    expect(report.totalAmount().amount).toBe(1200);
  });

  test("申請後は明細を追加できない", () => {
    const report = ExpenseReport.create({
      id: ExpenseReportId.of("report-1"),
      employeeId: EmployeeId.of("emp-1"),
    });

    report.addItem({
      id: ExpenseItemId.of("item-1"),
      category: "TRANSPORT",
      description: "電車代",
      amount: Money.jpy(1200),
      occurredAt: new Date("2026-05-01"),
    });

    report.submit(new Date("2026-05-02"));

    expect(() =>
      report.addItem({
        id: ExpenseItemId.of("item-2"),
        category: "MEAL",
        description: "昼食",
        amount: Money.jpy(1000),
        occurredAt: new Date("2026-05-03"),
      }),
    ).toThrow("下書き状態の経費申請だけ変更できます");
  });

  test("100,000円を超える経費申請は通常フローでは申請できない", () => {
    const report = ExpenseReport.create({
      id: ExpenseReportId.of("report-1"),
      employeeId: EmployeeId.of("emp-1"),
    });

    report.addItem({
      id: ExpenseItemId.of("item-1"),
      category: "HOTEL",
      description: "出張宿泊費",
      amount: Money.jpy(120000),
      occurredAt: new Date("2026-05-01"),
    });

    expect(() => report.submit(new Date())).toThrow(
      "100,000円を超える経費申請は通常フローでは申請できません",
    );
  });
});