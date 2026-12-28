ALTER TABLE public.mercado_pago_orders
  ADD COLUMN order_type text NOT NULL DEFAULT 'purchase',
  ADD COLUMN access_until timestamptz;

CREATE INDEX mercado_pago_orders_access_until_idx ON public.mercado_pago_orders (access_until);