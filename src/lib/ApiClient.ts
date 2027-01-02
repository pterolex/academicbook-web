import { ApiError, ConnectionError } from "@/lib/api-error";

// Client-side API layer for mutations, auth, and admin queries.
// SSR catalog reads (books/categories) stay in `lib/api.ts` because they use
// Next.js fetch tags / ISR; this class owns everything that runs in the browser
// with a bearer token. Dependencies (base URL, token) are injected via the
// constructor so the same class works in tests with a mock config.

export interface SessionUser {
  email: string;
  fatherName: string | null;
  id: string;
  name: string | null;
  phone: string | null;
  role: "CUSTOMER" | "ADMIN";
  surname: string | null;
}

export interface AuthResult {
  accessToken: string;
  user: SessionUser;
}

export interface LoginInput {
  email: string;
  password: string;
  recaptchaToken: string;
}

export interface RegisterInput {
  email: string;
  fatherName?: string;
  name: string;
  password: string;
  phone: string;
  recaptchaToken: string;
  surname: string;
}

export type DeliveryType = "pickup" | "novaposhta";

// A city or a branch, identified by Nova Poshta's own ID.
export interface DeliveryPoint {
  name: string;
  ref: string;
}

// What can change about a book while it is in a cart.
export interface CurrentBook {
  code: string;
  price: string;
  stock: number;
}

export interface OrderInput {
  city?: string;
  cityRef?: string;
  createAccountPassword?: string;
  deliveryType: DeliveryType;
  email: string;
  // The total the customer saw, such as "250.00".
  expectedSubtotal: string;
  fatherName?: string;
  items: Array<{ code: string; qty: number }>;
  name: string;
  notes?: string;
  phone: string;
  recaptchaToken: string;
  surname: string;
  warehouse?: string;
  warehouseRef?: string;
}

export interface MyOrder {
  code: string;
  createdAt: string;
  id: string;
  items: Array<{ id: string; titleUa: string; qty: number; price: string }>;
  status: OrderStatus;
  subtotal: string | number;
}

export type OrderStatus =
  | "NEW"
  | "CONFIRMED"
  | "SHIPPED"
  | "DONE"
  | "CANCELLED";

export interface AdminOrder {
  city: string | null;
  code: string;
  createdAt: string;
  deliveryType: DeliveryType;
  email: string;
  fatherName: string | null;
  id: string;
  items: Array<{ id: string; titleUa: string; qty: number }>;
  name: string;
  notes: string | null;
  phone: string;
  status: OrderStatus;
  subtotal: string;
  surname: string | null;
  warehouse: string | null;
  warehouseRef: string | null;
}

// How many orders the API returns on one page of the admin list.
export const ADMIN_ORDERS_PAGE_SIZE = 200;

export interface AdminBook {
  author: string | null;
  category?: { nameUa: string };
  code: string;
  id: string;
  price: string;
  publisher: string | null;
  stock: number;
  titleUa: string;
}

export interface AdminBooksPage {
  items: AdminBook[];
  page: number;
  pageSize: number;
  total: number;
}

export interface AdminCategory {
  bookCount: number;
  id: string;
  nameUa: string;
  slug: string;
}

export interface DateRange {
  from: string;
  to: string;
}

export interface Stats {
  kpis: {
    revenueToday: string | number;
    revenue7d: string | number;
    revenueRange: string | number;
    ordersToday: number;
    orders7d: number;
    ordersNew: number;
    avgOrderValue: string | number;
    lowStockCount: number;
    newCustomers7d: number;
  };
  newOrders: Array<{
    id: string;
    code: string;
    name: string;
    surname: string | null;
    fatherName: string | null;
    email: string;
    phone: string;
    subtotal: string;
    status: OrderStatus;
    createdAt: string;
  }>;
  ordersByStatus: Array<{ status: OrderStatus; count: number }>;
  range: DateRange;
  revenueByDay: Array<{ day: string; revenue: number; orders: number }>;
  topBooks: Array<{
    titleUa: string;
    code: string;
    units: number;
    revenue: number;
  }>;
  topCategories: Array<{ nameUa: string; units: number; revenue: number }>;
}

export interface ImportReport {
  categoriesCreated: number;
  committed: boolean;
  errors: Array<{ line: number; message: string }>;
  needsDeleteConfirmation: boolean;
  parsed: number;
  toCreate: number;
  toDelete: number;
  toUpdate: number;
}

export interface ImportHistoryRow {
  categoriesCreated: number;
  committed: boolean;
  createdAt: string;
  durationMs: number | null;
  errors: Array<{ line: number; message: string }> | null;
  errorsCount: number;
  fileName: string | null;
  id: string;
  parsed: number;
  source: "url" | "file" | string;
  toCreate: number;
  toDelete: number;
  toUpdate: number;
  url: string | null;
}

const UNAUTHORIZED = 401;

interface RequestOpts extends Omit<RequestInit, "body"> {
  body?: BodyInit;
  json?: unknown;
}

function qs(
  params: Record<string, string | number | boolean | undefined>
): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) {
      sp.set(k, String(v));
    }
  }
  return sp.toString();
}

export interface ApiClientConfig {
  baseUrl: string;
  // Returns the current access token. Read for every request, so one client keeps
  // working when the token changes.
  getToken?: () => string | null;
  // Called when the API refuses the refresh cookie (missing/expired) — the session
  // is dead and the caller should clear auth state / redirect to login. Not called
  // when the refresh fails for another reason, such as a lost connection.
  onAuthExpired?: () => void;
  // Called with the new access token after a successful silent refresh. The caller
  // must save it where getToken finds it: the failed request is retried with it.
  onTokenRefreshed?: (token: string) => void;
}

export class ApiClient {
  // Dedupes concurrent refreshes: many requests can 401 at once, but only one
  // POST /auth/refresh should run; the rest await the same promise.
  private refreshPromise: Promise<string | null> | null = null;

  private readonly config: ApiClientConfig;

  constructor(config: ApiClientConfig) {
    this.config = config;
  }

  private async request<T>(
    path: string,
    opts: RequestOpts = {},
    retry = true
  ): Promise<T> {
    const { json, body, headers, ...rest } = opts;
    const token = this.config.getToken?.();
    const res = await fetch(`${this.config.baseUrl}${path}`, {
      ...rest,
      credentials: "include",
      headers: {
        ...(json === undefined ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(headers as Record<string, string> | undefined),
      },
      body: json === undefined ? body : JSON.stringify(json),
    }).catch((cause) => {
      throw new ConnectionError("No answer from the API", { cause });
    });

    if (!res.ok) {
      // Access token expired: silently refresh once, then retry the request.
      // Skip auth endpoints to avoid a refresh→refresh loop.
      if (res.status === UNAUTHORIZED && retry && !path.startsWith("/auth/")) {
        const newToken = await this.refreshToken();
        if (newToken) {
          return this.request<T>(path, opts, false);
        }
      }
      throw await ApiError.from(res);
    }
    if (res.status === 204) {
      return undefined as T;
    }
    return (await res.json()) as T;
  }

  // Exchanges the httpOnly refresh cookie for a fresh access token. Returns the
  // new token, or null if the session is no longer valid (triggers onAuthExpired).
  // Throws if the API could not be asked: the session may still be good, so the
  // user stays signed in and can try again.
  private refreshToken(): Promise<string | null> {
    this.refreshPromise ??= this.requestNewToken().finally(() => {
      this.refreshPromise = null;
    });
    return this.refreshPromise;
  }

  private async requestNewToken(): Promise<string | null> {
    try {
      const { accessToken } = await this.request<{ accessToken: string }>(
        "/auth/refresh",
        { method: "POST" }
      );
      this.config.onTokenRefreshed?.(accessToken);
      return accessToken;
    } catch (e) {
      if (e instanceof ApiError && e.status === UNAUTHORIZED) {
        this.config.onAuthExpired?.();
        return null;
      }
      throw e;
    }
  }

  auth = {
    login: (input: LoginInput) =>
      this.request<AuthResult>("/auth/login", { method: "POST", json: input }),
    register: (input: RegisterInput) =>
      this.request<AuthResult>("/auth/register", {
        method: "POST",
        json: input,
      }),
    logout: () => this.request<void>("/auth/logout", { method: "POST" }),
  };

  books = {
    // Leaves out books that are no longer sold.
    byCodes: (codes: string[]) => {
      const query = new URLSearchParams(codes.map((code) => ["codes", code]));
      return this.request<CurrentBook[]>(`/books/by-codes?${query}`);
    },
  };

  orders = {
    create: (input: OrderInput) =>
      this.request<{ code: string }>("/orders", {
        method: "POST",
        json: input,
      }),
    mine: () => this.request<MyOrder[]>("/me/orders"),
  };

  novaPoshta = {
    cities: (q: string) =>
      this.request<DeliveryPoint[]>(`/nova-poshta/cities?${qs({ q })}`),
    warehouses: (cityRef: string, q: string) =>
      this.request<DeliveryPoint[]>(
        `/nova-poshta/warehouses?${qs({ cityRef, q })}`
      ),
  };

  admin = {
    stats: (range: DateRange) =>
      this.request<Stats>(
        `/admin/stats?${qs({ from: range.from, to: range.to })}`
      ),
    orders: (page: number) =>
      this.request<AdminOrder[]>(`/admin/orders?${qs({ page })}`),
    setOrderStatus: (id: string, status: OrderStatus) =>
      this.request<void>(`/admin/orders/${id}/status`, {
        method: "PATCH",
        json: { status },
      }),
    deleteOrder: (id: string) =>
      this.request<void>(`/admin/orders/${id}`, {
        method: "DELETE",
      }),
    books: (q?: string, page?: number) =>
      this.request<AdminBooksPage>(`/admin/books?${qs({ q, page })}`),
    categories: () => this.request<AdminCategory[]>("/admin/categories"),
    importSource: () => this.request<{ url: string }>("/admin/import/source"),
    importHistory: (limit = 20) =>
      this.request<ImportHistoryRow[]>(
        `/admin/import/history?${qs({ limit })}`
      ),
    importFile: (file: File, dryRun: boolean, confirmDelete?: number) => {
      const fd = new FormData();
      fd.append("file", file);
      return this.request<ImportReport>(
        `/admin/import?${qs({ dryRun, confirmDelete })}`,
        {
          method: "POST",
          body: fd,
        }
      );
    },
    importUrl: (
      url: string | undefined,
      dryRun: boolean,
      confirmDelete?: number
    ) =>
      this.request<ImportReport>(
        `/admin/import/url?${qs({ dryRun, confirmDelete })}`,
        {
          method: "POST",
          json: url ? { url } : {},
        }
      ),
  };
}
