CREATE FUNCTION public.confirm_mercado_pago_access(p_order_id uuid, p_payment_id text, p_amount numeric, p_currency text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE
  v_token text;
  v_order public.mercado_pago_orders%ROWTYPE;
  v_until timestamptz;
BEGIN
  SELECT access_token INTO v_token FROM public.mercado_pago_orders WHERE id = p_order_id;
  IF v_token IS NULL THEN RETURN false; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(v_token, 0));
  SELECT * INTO v_order FROM public.mercado_pago_orders WHERE id = p_order_id FOR UPDATE;
  IF v_order.amount <> p_amount OR v_order.currency <> p_currency THEN RETURN false; END IF;
  IF v_order.status = 'paid' THEN RETURN v_order.mp_payment_id = p_payment_id; END IF;
  IF v_order.status <> 'pending' THEN RETURN false; END IF;
  IF v_order.order_type = 'subscription' THEN
    SELECT max(access_until) INTO v_until FROM public.mercado_pago_orders
      WHERE access_token = v_token AND order_type = 'subscription' AND status = 'paid';
    v_until := (greatest(coalesce(v_until, now()), now()) AT TIME ZONE 'UTC' + interval '1 month') AT TIME ZONE 'UTC';
  END IF;
  UPDATE public.mercado_pago_orders SET status = 'paid', mp_payment_id = p_payment_id,
    access_until = v_until, updated_at = now() WHERE id = p_order_id AND status = 'pending';
  RETURN FOUND;
END;
$$;
REVOKE ALL ON FUNCTION public.confirm_mercado_pago_access(uuid, text, numeric, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.confirm_mercado_pago_access(uuid, text, numeric, text) TO service_role;