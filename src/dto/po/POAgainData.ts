/**
 * Purchase order again line data
 * 采购再来一单行数据
 */
export type POAgainLineData = {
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
 * Purchase order again data
 * 采购再来一单数据
 */
export type POAgainData = {
  /**
   * Supplier id
   * 供应商编号
   */
  supplierId: number;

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
  lines: POAgainLineData[];
};
