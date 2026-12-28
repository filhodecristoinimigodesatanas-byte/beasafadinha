CREATE TABLE public.mercado_pago_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  access_token text NOT NULL,
  email text NOT NULL,
  price_id text NOT NULL,
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  preference_id text,
  mp_payment_id text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.mercado_pago_orders TO service_role;

ALTER TABLE public.mercado_pago_orders ENABLE ROW LEVEL SECURITY;

CREATE INDEX mercado_pago_orders_access_token_idx ON public.mercado_pago_orders (access_token);
CREATE INDEX mercado_pago_orders_status_idx ON public.mercado_pago_orders (status);