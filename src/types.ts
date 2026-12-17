export type THeaders = {
  'Content-Type': string;
  'x-api-key': string;
  'x-signature': string;
  'x-timestamp': string;
};

export type TSignResult = {
  headers: THeaders;
  body: string;
};

export type TContent = Record<string, any> | string | undefined | null;

export type TMethod = 'POST' | 'PUT' | 'GET' | 'DELETE' | 'PATCH';

export interface ISigner {
  signRequest (path: string, method: TMethod, content: TContent): {
    headers: THeaders;
    body: string;
  };
}

export type TCreateOrderRequest = {
  title: string;
  description: string;
  fiatAmount?: string;
  fiatCurrency?: string;
  cryptoCurrency?: string;
  cryptoBlockchain?: string;
  cryptoAmount?: string;
  clientEmail?: string;
  projectDataMeta?: string;
  projectDataOrderId?: string;
  projectDataUserEmail?: string;
  projectDataUserId?: string;
  url?: string;
};

export type TCustomerOrderDeposit = {
  id: string;
  confirmations: number;
  amount: string;
  isVerified: boolean;
  isSuspended: boolean;
  expectedAmount: string;
  remainingAmount: string;
  overpaidAmount: string;
  canPayRemaining: boolean;
};

export type TCustomerOrderInfo = {
  id: string;
  status: string;
  cryptoTicker: string;
  cryptoBlockchainId: number;
  cryptoAmount: string;
  depositAddress?: string;
  expiresAt?: number;
  depositsList: TCustomerOrderDeposit[];
  summary: Record<string, any>;
};

export type TCurrencyEntry = {
  cryptoCurrency: string;
  cryptoBlockchain: string;
  cryptoMinAmount: string;
  cryptoMaxAmount: string;
  transferFee?: string;
  serviceFeePercent?: string;
  depositEnabled: boolean;
  withdrawalEnabled: boolean;
  currencyLogoUrl: string;
  blockchainLogoUrl: string;
};

export type TGetCurrenciesResponse = TCurrencyEntry[];

export type TFeeSide = 'customer' | 'merchant';

export type TWithdrawalCurrencyEntry = {
  cryptoCurrency: string;
  cryptoBlockchain: string;
  transferFee: string;
  transferFeeMin: string;
};

export type TGetProjectResponse = {
  id: string;
  title: string | null;
  balance: string;
  canWithdraw: boolean;
  isActive: boolean;
  transferFeeSide: TFeeSide;
  serviceFeeSide: TFeeSide;
  withdrawalCurrencies: TWithdrawalCurrencyEntry[];
};

export type TWithdrawRequest = {
  currency: string;
  blockchain: string;
  address: string;
  extra?: string | null;
  amount: string;
};

export type TWithdrawResponse = {
  id: string;
  amount: string;
  transferFee: string | null;
};

export type TEstimateWithdrawalRequest = {
  currency: string;
  blockchain: string;
  address: string;
};

export type TEstimateWithdrawalResponse = {
  transferFee: string;
  isAddressDependent: boolean;
  balance: string;
  maxAmount: string;
};

export type TGetWithdrawalRequest = {
  id: string;
};

export type TGetWithdrawalResponse = {
  status: string;
  amount: string;
  transferFee: string | null;
  hash?: string;
};

export type TSuccessResponse<T> = {
  data: T;
  errorObject: null;
};

export type TErrorResponse = {
  data: null;
  errorObject: {
    httpCode: number;
    appCode: number;
    data?: any;
    message?: string;
    retryAfter?: number;
  };
};

export type TResponse<T> = TSuccessResponse<T> | TErrorResponse;

export type TCreateOrderResponse = {
  id: string;
  project: {
    id: string;
    feePercent: number;
    logoUrl: string;
    title: string;
    url: string;
  };
  expiresAt: number;
  customerOrderRequest: {
    fiatTicker: string;
    fiatAmount: string;
    title: string;
    description: string;
    url: string;
    projectData: Record<string, any>;
  };
  customerOrder?: TCustomerOrderInfo | null;
};

export type TGetOrderResponse = {
  id: string;
  project: {
    id: string;
    feePercent: number;
    logoUrl: string;
    title: string;
    url: string;
  };
  expiresAt: number;
  customerOrderRequest: {
    fiatTicker: string;
    fiatAmount: string;
    title: string;
    description: string;
    url: string;
    projectData: Record<string, any>;
  };
  hasCustomerOrder: boolean;
  customerOrder?: TCustomerOrderInfo | null;
  financeSummary?: {
    status: number;
    accrued: boolean;
    income?: {
      amount: string;
      currency: string;
    } | undefined;
  } | undefined;
};
