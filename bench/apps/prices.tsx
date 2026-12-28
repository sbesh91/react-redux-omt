import React, { memo } from "react";
import { dispatch, useSelect } from "./connect";
import { text } from "./dom";
import { Quote, symbol, ticksReceived } from "./prices.state";

const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;

const QuoteRow = memo(({ id }: { id: string }) => {
  const quote = useSelect("quote", id);
  return (
    <tr>
      <td>{id}</td>
      <td>{quote && dollars(quote.last)}</td>
      <td>{quote && dollars(quote.last - quote.open)}</td>
      <td>{quote?.volume}</td>
    </tr>
  );
});

function Portfolio() {
  const portfolio = useSelect("portfolio");
  return portfolio ? (
    <p>
      {dollars(portfolio.value)} ({dollars(portfolio.gain)}), update{" "}
      <span id="as-of">{portfolio.asOf}</span>
    </p>
  ) : null;
}

function Movers() {
  const movers = useSelect("movers") ?? [];
  return (
    <ol>
      {movers.map((quote) => (
        <li key={quote.id}>
          {quote.id} {dollars(quote.last)}
        </li>
      ))}
    </ol>
  );
}

const WATCHED = Array.from({ length: 100 }, (_, i) => symbol(i));

/** A tenth of the market moves in each batch, as a socket message would deliver it. */
const batch = (symbols: number, tick: number): Quote[] =>
  Array.from({ length: symbols / 10 }, (_, n) => {
    const i = (n * 10 + tick) % symbols;
    const open = 1_000 + ((i * 7919) % 50_000);
    return {
      id: symbol(i),
      last: open + ((i * 31 + tick * 97) % 900) - 450,
      open,
      volume: tick * 100,
    };
  });

export const pricesApp = (symbols: number) => ({
  App: () => (
    <>
      <Portfolio />
      <Movers />
      <table>
        <tbody>
          {WATCHED.map((id) => (
            <QuoteRow key={id} id={id} />
          ))}
        </tbody>
      </table>
    </>
  ),
  step: (tick: number) =>
    dispatch(ticksReceived({ asOf: tick, quotes: batch(symbols, tick) })),
  done: (tick: number) => Number(text("as-of") ?? -1) >= tick,
});
