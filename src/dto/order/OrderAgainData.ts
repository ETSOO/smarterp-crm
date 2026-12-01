/**
 * Order again line data
 * 再来一单行数据
 */
export type OrderAgainLineData = {
  /**
   * Product id
   * 产品编号
   */
  productId: number;

  /**
   * Title
   * 标题
   */
  title?: string;

  /**
   * Description
   * 描述
   */
  description?: string;

  /**
   * Price
   * 价格
   */
  price?: number;

  /**
   * Qty
   * 数量
   */
  qty: number;
};

/**
 * Order again data
 * 再来一单数据
 */
export type OrderAgainData = {
  /**
   * Customer id
   * 客户编号
   */
  customerId: number;

  /**
   * Currency
   * 币种
   */
  currency: string;

  /**
   * Culture
   * 文化
   */
  culture: string;

  /**
   * Lines
   * 行数据
   */
  lines: OrderAgainLineData[];
};
