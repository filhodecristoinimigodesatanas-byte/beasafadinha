import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AgeGate } from "@/components/site/AgeGate";

const OPENING_KEY = "bea-pereira:opening-seen";
const ACCEPTED_KEY = "bea-pereira:age-accepted";
const DENIED_KEY = "bea-pereira:age-denied";

const CONTENT = "CONTEÚDO DO SITE";

function renderGate() {
  return render(
    <AgeGate>
      <p>{CONTENT}</p>
    </AgeGate>,
  );
}

function passOpening() {
  act(() => {
    vi.advanceTimersByTime(2200);
  });
}

describe("Portão de idade", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("não entrega o conteúdo antes da confirmação de idade", () => {
    renderGate();
    expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
  });

  it("pede a confirmação depois da abertura", () => {
    renderGate();
    passOpening();

    expect(screen.getByRole("dialog", { name: /maiores de 18 anos/i })).toBeInTheDocument();
    expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
  });

  it("libera o conteúdo quando a pessoa declara ter 18 anos ou mais", () => {
    renderGate();
    passOpening();

    fireEvent.click(screen.getByRole("button", { name: /sim, tenho 18 anos ou mais/i }));

    expect(screen.getByText(CONTENT)).toBeInTheDocument();
    expect(sessionStorage.getItem(ACCEPTED_KEY)).toBe("1");
  });

  it("mantém o conteúdo bloqueado para quem declara ser menor de idade", () => {
    renderGate();
    passOpening();

    fireEvent.click(screen.getByRole("button", { name: /não, sou menor de idade/i }));

    expect(screen.queryByText(CONTENT)).not.toBeInTheDocument();
    expect(screen.getByText("Acesso encerrado")).toBeInTheDocument();
    expect(sessionStorage.getItem(DENIED_KEY)).toBe("1");
  });

  it("não repete a abertura na mesma sessão", () => {
    const first = renderGate();
    passOpening();
    expect(sessionStorage.getItem(OPENING_KEY)).toBe("1");
    first.unmount();

    renderGate();

    expect(screen.getByRole("dialog", { name: /maiores de 18 anos/i })).toBeInTheDocument();
  });

  it("entra direto quando a idade já foi confirmada na sessão", () => {
    sessionStorage.setItem(ACCEPTED_KEY, "1");

    renderGate();

    expect(screen.getByText(CONTENT)).toBeInTheDocument();
  });
});
