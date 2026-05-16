//集約内のエンティティ

import { ExpenseItemId } from "./ids";
import { Money } from "./Money";

export type ExpenseCategory =
  | "TRANSPORT"
  | "MEAL"
  | "HOTEL"
  | "BOOK"
  | "OTHER";

export class ExpenseItem {
  private constructor(
    public readonly id: ExpenseItemId,
    public readonly category: ExpenseCategory,
    public readonly description: string,
    public readonly amount: Money,
    public readonly occurredAt: Date,
  ) {}

  // 作成時はかならずcreateメソッドを使う
  static create(params: {
    id: ExpenseItemId;
    category: ExpenseCategory;
    description: string;
    amount: Money;
    occurredAt: Date;
  }): ExpenseItem {
    if (params.amount.amount <= 0) {
      throw new Error("明細金額は1円以上である必要があります");
    }

    if (params.description.trim().length === 0) {
      throw new Error("明細の説明は必須です");
    }

    if (params.description.length > 200) {
      throw new Error("明細の説明は200文字以内です");
    }

    return new ExpenseItem(
      params.id,
      params.category,
      params.description,
      params.amount,
      params.occurredAt,
    );
  }

  // 再生成時はかならずrehydrateメソッドを使う
  // DB などに保存されていたデータからオブジェクトを復元する
  static rehydrate(params: {
    id: ExpenseItemId;
    category: ExpenseCategory;
    description: string;
    amount: Money;
    occurredAt: Date;
  }): ExpenseItem {
    return new ExpenseItem(
      params.id,
      params.category,
      params.description,
      params.amount,
      params.occurredAt,
    );
  }
}