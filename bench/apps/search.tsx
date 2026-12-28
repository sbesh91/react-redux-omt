import React, { memo, useState } from "react";
import { dispatch, useSelect } from "./connect";
import { text, type } from "./dom";
import { Product, setQuery } from "./search.state";

const QUERY = "wireless keyboard";
const queryAt = (tick: number) => QUERY.slice(0, 1 + (tick % QUERY.length));

function SearchBox() {
  const [value, setValue] = useState("");
  return (
    <input
      id="query"
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        dispatch(setQuery(e.target.value));
      }}
    />
  );
}

function Facets() {
  const facets = useSelect("searchFacets") ?? [];
  return (
    <ul>
      {facets.map(({ name, count }) => (
        <li key={name}>
          {name} ({count})
        </li>
      ))}
    </ul>
  );
}

const Card = memo(({ product }: { product: Product }) => (
  <li>
    <h3>{product.name}</h3>
    <p>${product.price}</p>
    <p>{product.rating.toFixed(1)} stars</p>
    <button>Add to cart</button>
  </li>
));

function Results() {
  const results = useSelect("searchResults");
  if (!results) return <p>Loading</p>;
  return (
    <>
      <p>
        {results.count} results for <b id="shown">{results.query}</b>
      </p>
      <ul>
        {results.products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}

export const searchApp = {
  App: () => (
    <>
      <SearchBox />
      <Facets />
      <Results />
    </>
  ),
  step: (tick: number) => type("query", queryAt(tick)),
  done: (tick: number) => text("shown") === (tick ? queryAt(tick) : ""),
};
